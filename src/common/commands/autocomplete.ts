export const createAutocompleteOptions = (
  options: Array<[string, string]>,
  term: string,
) => {
  const normalizedTerm = term.toLowerCase();
  const seenNames = new Set<string>();
  const choices: Array<{ name: string; value: string }> = [];

  for (const [key, value] of options) {
    if (!key.toLowerCase().includes(normalizedTerm)) {
      continue;
    }

    if (seenNames.has(value)) {
      continue;
    }

    seenNames.add(value);
    choices.push({ name: value, value });

    if (choices.length === 25) {
      break;
    }
  }

  return choices;
};
