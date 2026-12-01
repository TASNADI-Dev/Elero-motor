// Wires a search dialog to the static product index: loads it once, filters as you type and renders result links.
type SearchEntry = {
	title: string;
	productType: string;
	shortDescription: string;
	href: string;
	image: { src: string; alt: string };
};

const INDEX_URL = "/search-index.json";
const MAX_RESULTS = 8;

let indexPromise: Promise<SearchEntry[]> | null = null;

const loadIndex = () => {
	indexPromise ??= fetch(INDEX_URL).then((response) => {
		if (!response.ok) throw new Error(`Search index failed: ${response.status}`);
		return response.json() as Promise<SearchEntry[]>;
	});
	// A failed load must not be cached, so the next open retries.
	indexPromise.catch(() => (indexPromise = null));
	return indexPromise;
};

// Lowercase and strip accents so "redonymotor" matches "Redőnymotor".
const normalize = (text: string) =>
	text
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.toLowerCase();

const search = (entries: SearchEntry[], query: string) => {
	const words = normalize(query).split(/\s+/).filter(Boolean);
	if (!words.length) return [];
	return entries
		.map((entry) => {
			const title = normalize(entry.title);
			const rest = normalize(`${entry.productType} ${entry.shortDescription}`);
			if (!words.every((word) => title.includes(word) || rest.includes(word))) return null;
			return { entry, score: words.filter((word) => title.includes(word)).length };
		})
		.filter((match): match is { entry: SearchEntry; score: number } => match !== null)
		.sort((a, b) => b.score - a.score)
		.slice(0, MAX_RESULTS)
		.map((match) => match.entry);
};

const renderResult = (entry: SearchEntry) => {
	const item = document.createElement("li");
	const link = document.createElement("a");
	link.href = entry.href;
	link.className =
		"flex items-center gap-4 rounded-2xl p-2 transition-colors duration-200 hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none motion-reduce:transition-none";

	const imageWrap = document.createElement("span");
	imageWrap.className = "size-14 shrink-0 overflow-hidden rounded-xl bg-surface-muted";
	const image = document.createElement("img");
	image.src = entry.image.src;
	image.alt = entry.image.alt;
	image.loading = "lazy";
	image.className = "size-full object-contain";
	imageWrap.append(image);

	const text = document.createElement("span");
	text.className = "flex min-w-0 flex-col";
	const type = document.createElement("span");
	type.className = "text-[0.8125rem]/[1.125rem] font-medium text-text-muted";
	type.textContent = entry.productType;
	const title = document.createElement("span");
	title.className = "truncate font-heading text-[1.0625rem]/6 font-medium text-text";
	title.textContent = entry.title;
	text.append(type, title);

	link.append(imageWrap, text);
	item.append(link);
	return item;
};

export const initProductSearch = (root: HTMLElement) => {
	const dialog = root.querySelector("dialog")!;
	const input = root.querySelector<HTMLInputElement>("input[type=search]")!;
	const results = root.querySelector<HTMLUListElement>("[data-search-results]")!;
	const status = root.querySelector<HTMLElement>("[data-search-status]")!;
	const panel = root.querySelector<HTMLElement>("[data-search-panel]")!;

	let timer: ReturnType<typeof setTimeout>;
	let requestId = 0;

	const show = (items: SearchEntry[], message: string) => {
		results.replaceChildren(...items.map(renderResult));
		status.textContent = message;
		panel.hidden = !items.length && !message;
	};

	const run = async () => {
		const query = input.value.trim();
		const id = ++requestId;
		if (!query) return show([], "");
		try {
			const entries = await loadIndex();
			if (id !== requestId) return;
			const matches = search(entries, query);
			show(matches, matches.length ? "" : "Nincs találat.");
		} catch {
			if (id === requestId) show([], "A keresés most nem érhető el. Kérjük, próbáld újra később.");
		}
	};

	root.querySelector("[data-search-open]")!.addEventListener("click", () => {
		input.value = "";
		show([], "");
		dialog.showModal();
		input.focus();
		// Preload the index so the first keystroke already has results.
		loadIndex().catch(() => {});
	});

	input.addEventListener("input", () => {
		clearTimeout(timer);
		timer = setTimeout(run, 120);
	});

	input.addEventListener("keydown", async (event) => {
		if (event.key !== "Enter") return;
		event.preventDefault();
		clearTimeout(timer);
		await run();
		results.querySelector<HTMLAnchorElement>("a")?.click();
	});
};
