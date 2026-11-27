import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes with clsx */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Copy text to clipboard, return success */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Generate initials from a name: "Varun Pandya" → "VP" */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/** Split address into lines for display */
export function splitAddress(address: string): string[] {
  const parts = address.split(',').map((s) => s.trim());
  if (parts.length <= 3) return parts;
  // Group into logical lines
  const lines: string[] = [];
  let current = '';
  for (const part of parts) {
    if (current && current.length + part.length > 40) {
      lines.push(current);
      current = part;
    } else {
      current = current ? `${current}, ${part}` : part;
    }
  }
  if (current) lines.push(current);
  return lines;
}
