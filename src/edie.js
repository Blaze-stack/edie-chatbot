export function normalizeMessage(message) {
  return String(message)
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/<[@#&]?\d+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function uniquePatterns(patterns) {
  const seen = new Set();
  const output = [];
  for (const pattern of patterns) {
    const normalized = normalizeMessage(pattern);
    if (normalized.length < 2 || seen.has(normalized.toLowerCase())) {
      continue;
    }
    seen.add(normalized.toLowerCase());
    output.push(normalized);
  }
  return output;
}

export function chooseReply(patterns, message, random = Math.random) {
  const safePatterns = uniquePatterns(patterns);
  if (safePatterns.length === 0) {
    return "I need a little training data before I can reply.";
  }

  const cleaned = normalizeMessage(message).toLowerCase();
  const words = cleaned.split(" ").filter(Boolean);
  const match = safePatterns.find((pattern) => {
    const lower = pattern.toLowerCase();
    return words.some((word) => word.length > 3 && lower.includes(word));
  });

  if (match) {
    return match;
  }

  const index = Math.floor(random() * safePatterns.length);
  return safePatterns[Math.min(index, safePatterns.length - 1)];
}
