import { type AutocompleteInteraction } from 'discord.js';

import { createAutocompleteOptions } from '@/common/commands/autocomplete.js';
import { getRoomSearchIndex } from '@/modules/room/utils/search.js';

export const handleRoomAutocomplete = async (
  interaction: AutocompleteInteraction,
) => {
  const focused = interaction.options.getFocused(true);
  const { entries } = getRoomSearchIndex();

  await interaction.respond(createAutocompleteOptions(entries, focused.value));
};
