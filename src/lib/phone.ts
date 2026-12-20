export function digitsOnly(value: string) {
  return value.replace(/\D/g, "").slice(0, 10);
}

export function formatUsPhone(value: string) {
  const digits = digitsOnly(value);
  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidUsPhone(value: string) {
  return digitsOnly(value).length === 10;
}

export function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    name: parts.join(" "),
    first_name: parts[0] ?? "",
    last_name: parts.slice(1).join(" "),
  };
}
