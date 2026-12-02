// Drives the 404 page roller shutter: the remote buttons and the bottom rail handle move the curtain like a motor at constant speed.
const shutter = document.querySelector<HTMLElement>("[data-shutter]");
if (shutter) initShutter(shutter);

function initShutter(root: HTMLElement) {
	const glass = root.querySelector<HTMLElement>("[data-shutter-glass]");
	const handle = root.querySelector<HTMLElement>("[data-shutter-handle]");
	const led = root.querySelector<HTMLElement>("[data-shutter-led]");
	const status = root.querySelector<HTMLElement>("[data-shutter-status]");
	const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
	// Time a full travel takes, from closed to fully open.
	const TRAVEL_MS = 2400;

	let open = 0; // 0 = closed, 1 = fully open
	let target = 0;
	let frame = 0;
	let last = 0;
	let userActed = false;

	const clamp = (value: number) => Math.min(1, Math.max(0, value));
	const render = () => root.style.setProperty("--shutter-open", open.toFixed(4));

	function setMoving(moving: boolean) {
		led?.toggleAttribute("data-on", moving);
		if (!moving && userActed && status) {
			if (open >= 0.995) status.textContent = "Teljesen felhúzva – a 404 sajnos maradt";
			else if (open <= 0.005) status.textContent = "A redőny le van engedve";
			else status.textContent = `Megállítva ${Math.round(open * 100)}%-os nyitásnál`;
		}
	}

	function step(now: number) {
		const delta = (now - last) / TRAVEL_MS;
		last = now;
		open = target > open ? Math.min(target, open + delta) : Math.max(target, open - delta);
		render();
		if (open === target) {
			frame = 0;
			setMoving(false);
			return;
		}
		frame = requestAnimationFrame(step);
	}

	function moveTo(value: number) {
		target = clamp(value);
		if (reduceMotion.matches) {
			open = target;
			render();
			setMoving(false);
			return;
		}
		setMoving(true);
		if (!frame) {
			last = performance.now();
			frame = requestAnimationFrame(step);
		}
	}

	function stop() {
		cancelAnimationFrame(frame);
		frame = 0;
		target = open;
		setMoving(false);
	}

	root.querySelectorAll<HTMLButtonElement>("[data-shutter-command]").forEach((button) => {
		button.addEventListener("click", () => {
			userActed = true;
			const command = button.dataset.shutterCommand;
			if (command === "stop") stop();
			else moveTo(command === "up" ? 1 : 0);
		});
	});

	// Dragging the bottom rail: moving it down by the window height closes the shutter fully.
	handle?.addEventListener("pointerdown", (event) => {
		if (!glass) return;
		userActed = true;
		stop();
		const startY = event.clientY;
		const startOpen = open;
		handle.setPointerCapture(event.pointerId);
		const onMove = (move: PointerEvent) => {
			open = target = clamp(startOpen - (move.clientY - startY) / glass.clientHeight);
			render();
		};
		const onUp = () => {
			handle.removeEventListener("pointermove", onMove);
			setMoving(false);
		};
		handle.addEventListener("pointermove", onMove);
		handle.addEventListener("pointerup", onUp, { once: true });
		handle.addEventListener("pointercancel", onUp, { once: true });
	});

	// Teaser: the motor lifts the shutter a little after load to hint at what is behind it.
	if (!reduceMotion.matches) setTimeout(() => !userActed && moveTo(0.42), 900);
}
