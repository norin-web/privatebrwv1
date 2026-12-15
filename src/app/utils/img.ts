const BASE = window.location.protocol === "file:" ? "./" : import.meta.env.BASE_URL;
export const img = (path: string) => BASE + path.replace(/^\//, "");
