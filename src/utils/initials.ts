/** Strips a leading "The" or honorific (e.g. "The Nguyen Family" → "Nguyen Family", "Ms. Carter" → "Carter"). */
function stripPrefix(name: string) {
  return name.replace(/^(The|Mr\.|Ms\.|Mrs\.|Dr\.)\s+/i, '');
}

/** Up to two initials from a name (e.g. "The Nguyen Family" → "NF"). */
export function getInitials(name: string) {
  return stripPrefix(name)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

/** How to address someone: first name, or the full name if it uses an honorific ("Ms. Carter"). */
export function getShortName(name: string) {
  return /^(Mr|Ms|Mrs|Dr)\.\s/.test(name) ? name : name.split(/\s+/)[0];
}
