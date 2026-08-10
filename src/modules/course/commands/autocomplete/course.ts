import { type AutocompleteInteraction } from 'discord.js';

import { createAutocompleteOptions } from '@/common/commands/autocomplete.js';
import { getCourseSearchIndex } from '@/modules/course/utils/search.js';

export const name = 'course';

export const execute = async (interaction: AutocompleteInteraction) => {
  const focused = interaction.options.getFocused(true);
  const { entries } = getCourseSearchIndex();

  await interaction.respond(createAutocompleteOptions(entries, focused.value));
};
