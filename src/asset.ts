// Where a file comes from. The single offline file carries every file inside it (window.__offline);
// the website and the dev server load them from their folder.
declare global { interface Window { __offline?: Record<string, string> } }

export const asset = (path: string) => window.__offline?.[path] ?? `${import.meta.env.BASE_URL}${path}`
