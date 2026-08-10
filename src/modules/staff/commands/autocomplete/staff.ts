import { type AutocompleteInteraction } from 'discord.js';

import { createAutocompleteOptions } from '@/common/commands/autocomplete.js';
import { getStaffSearchIndex } from '@/modules/staff/utils/search.js';

export const name = 'staff';

export const execute = async (interaction: AutocompleteInteraction) => {
  const focused = interaction.options.getFocused(true);
  const { entries } = getStaffSearchIndex();

  await interaction.respond(createAutocompleteOptions(entries, focused.value));
};
