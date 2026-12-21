export function videoID(value: string) {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" || u.username || u.password) return;
    const host = u.hostname.replace(/^(www|m|music)\./, "");
    const id =
      host === "youtu.be"
        ? u.pathname.slice(1)
        : ["youtube.com", "youtube-nocookie.com"].includes(host)
          ? u.pathname === "/watch"
            ? u.searchParams.get("v")
            : u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})\/?$/)?.[1]
          : null;
    if (id && /^[\w-]{11}$/.test(id)) return id;
  } catch {
    return;
  }
}
