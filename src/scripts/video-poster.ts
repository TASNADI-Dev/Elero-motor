// Swaps a video poster for the YouTube player (autoplay) only when the poster button is clicked.
const video = document.querySelector<HTMLElement>("[data-video]");
video?.querySelector("button")?.addEventListener("click", () => {
	const frame = document.createElement("iframe");
	frame.src = video.dataset.videoSrc ?? "";
	frame.title = "Az elero bemutatkozó videója";
	frame.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
	frame.referrerPolicy = "strict-origin-when-cross-origin";
	frame.allowFullscreen = true;
	frame.className = "absolute inset-0 size-full";
	video.replaceChildren(frame);
	frame.focus();
});
