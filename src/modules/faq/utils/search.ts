import {
  createSearchIndex,
  searchClosest,
  type SearchIndex,
} from '@/common/utils/searchIndex.js';
import { createTransliterationSearchMap } from '@/common/utils/transliteration.js';

import {
  getLink,
  getLinkNames,
  getNthLink,
  getNthQuestion,
  getQuestion,
  getQuestionNames,
} from './api.js';

const questionSearchState: {
  index: null | SearchIndex;
  sourceKey: null | string;
} = {
  index: null,
  sourceKey: null,
};

const linkSearchState: {
  index: null | SearchIndex;
  sourceKey: null | string;
} = {
  index: null,
  sourceKey: null,
};

const getNamesSearchIndex = async (
  getNames: (useCache?: boolean) => Promise<null | string[]>,
  state: typeof questionSearchState,
): Promise<null | SearchIndex> => {
  const names = await getNames();

  if (names === null) {
    return null;
  }

  const sourceKey = names.join('\0');

  if (state.sourceKey === sourceKey && state.index !== null) {
    return state.index;
  }

  state.index = createSearchIndex(createTransliterationSearchMap(names));
  state.sourceKey = sourceKey;

  return state.index;
};

export const getClosestQuestion = async (question: number | string) => {
  const isNumber = typeof question === 'number';

  if (isNumber) {
    return getNthQuestion(question);
  }

  const index = await getNamesSearchIndex(
    getQuestionNames,
    questionSearchState,
  );

  if (index === null) {
    return null;
  }

  const closestQuestion = searchClosest(index, question);

  if (closestQuestion === null) {
    return null;
  }

  return getQuestion(closestQuestion);
};

export const getClosestLink = async (link: number | string) => {
  const isNumber = typeof link === 'number';

  if (isNumber) {
    return getNthLink(link);
  }

  const index = await getNamesSearchIndex(getLinkNames, linkSearchState);

  if (index === null) {
    return null;
  }

  const closestLink = searchClosest(index, link);

  if (closestLink === null) {
    return null;
  }

  return getLink(closestLink);
};
