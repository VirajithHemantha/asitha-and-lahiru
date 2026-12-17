// Personalized guest links: {baseURL}/{guestName}?p={prefixCode}
// The guest name lives in the path (URL-encoded). The prefix travels as a short code
// so the invitation can rebuild the same display name. "Dear" has no code: it is the plain name.

export const PREFIXES = [
  { label: "Mr.", code: "mr" },
  { label: "Mrs.", code: "mrs" },
  { label: "Miss", code: "miss" },
  { label: "Mr. & Mrs.", code: "mrmrs" },
  { label: "Family", code: "family" },
  { label: "Dear", code: "dear" },
] as const;

export type PrefixLabel = (typeof PREFIXES)[number]["label"];

const cleanName = (name: string) => name.trim().replace(/\s+/g, " ");

// "Dear" is deliberately not part of the display name: the greeting adds "Dear" itself.
export const buildDisplayName = (prefix: PrefixLabel, guestName: string) => {
  const name = cleanName(guestName);
  if (!name) return "";
  switch (prefix) {
    case "Mr.":
    case "Mrs.":
    case "Mr. & Mrs.":
      return `${prefix} ${name}`;
    case "Miss":
      return `Miss ${name}`;
    case "Family":
      return `${name} and Family`;
    case "Dear":
    default:
      return name;
  }
};

export const buildGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

export const buildGuestLink = (baseUrl: string, prefix: PrefixLabel, guestName: string) => {
  const name = cleanName(guestName);
  const code = PREFIXES.find((p) => p.label === prefix)?.code;
  const path = `${baseUrl.replace(/\/+$/, "")}/${encodeURIComponent(name)}`;
  return code && code !== "dear" ? `${path}?p=${code}` : path;
};

// Reads the guest from the current URL. Returns the display name, or null when there is no guest.
export const readGuestFromUrl = (location: Pick<Location, "pathname" | "search">): string | null => {
  const segment = location.pathname.replace(/^\/+|\/+$/g, "");
  if (!segment || segment.includes("/")) return null;

  let name: string;
  try {
    name = cleanName(decodeURIComponent(segment));
  } catch {
    return null;
  }
  if (!name || name.toLowerCase() === "admin" || name.toLowerCase() === "index.html") return null;

  const code = new URLSearchParams(location.search).get("p");
  const prefix = PREFIXES.find((p) => p.code === code)?.label ?? "Dear";
  return buildDisplayName(prefix, name);
};
