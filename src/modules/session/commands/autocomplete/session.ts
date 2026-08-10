import { type AutocompleteInteraction } from 'discord.js';

import { createAutocompleteOptions } from '@/common/commands/autocomplete.js';
import { getSessionSearchIndex } from '@/modules/session/utils/search.js';

export const name = 'session';

export const execute = async (interaction: AutocompleteInteraction) => {
  const focused = interaction.options.getFocused(true);
  const { entries } = getSessionSearchIndex();

  await interaction.respond(createAutocompleteOptions(entries, focused.value));
};
