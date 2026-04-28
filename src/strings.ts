export function capitalize(str: string): string {
  if (str.length === 0) return str;
  return str[0].toUpperCase() + str.slice(1);
}

export function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen) + "...";
}

export function reverse(str: string): string {
  if (str.length === 0) return str;
  return str.split("").reverse().join("");
}

export function camelToKebab(str: string): string {
  if (str.length === 0) return str;
  return str.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "");
}
