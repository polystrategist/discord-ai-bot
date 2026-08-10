import { createLruMap } from '@/common/utils/lruMap.js';

import type { ConversationTurn } from '../schemas/Chat.js';

// An answer can span several messages, which all map to one shared entry, so a
// reply to any of them continues the same conversation.

type ConversationEntry = {
  history: ConversationTurn[];
  updatedAt: number;
};

const MAX_TRACKED_MESSAGES = 1_000;
const MAX_HISTORY_TURNS = 9;

const conversations = createLruMap<string, ConversationEntry>(
  MAX_TRACKED_MESSAGES,
);

export const getConversationHistory = (
  messageId: string,
): ConversationTurn[] | undefined => conversations.get(messageId)?.history;

export const registerConversation = (
  messageIds: readonly string[],
  history: ConversationTurn[],
) => {
  if (messageIds.length === 0) {
    return;
  }

  const entry: ConversationEntry = {
    history: history.slice(-MAX_HISTORY_TURNS),
    updatedAt: Date.now(),
  };

  for (const messageId of messageIds) {
    conversations.set(messageId, entry);
  }
};
