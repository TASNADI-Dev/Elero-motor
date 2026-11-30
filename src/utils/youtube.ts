// Helpers that turn a YouTube web address (watch, short or embed form) into a video id and a thumbnail address.
export const getYoutubeId = (url: string) => {
	try {
		const { hostname, pathname, searchParams } = new URL(url);
		if (hostname === "youtu.be") return pathname.slice(1) || null;
		if (!hostname.endsWith("youtube.com") && !hostname.endsWith("youtube-nocookie.com")) return null;
		return searchParams.get("v") ?? pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1] ?? null;
	} catch {
		return null;
	}
};

// mqdefault (320x180) is a true 16:9 picture without black bars and exists for every video; hqdefault and sddefault are letterboxed, maxresdefault is missing for many videos.
export const getYoutubeThumbnail = (url: string) => {
	const id = getYoutubeId(url);
	return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : null;
};
