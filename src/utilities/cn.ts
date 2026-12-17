import { createCn } from 'cn/config';

export const cn = createCn({
  extend: {
    classGroups: {
      'prose-size': [{ prose: ['sm', 'base', 'lg', 'xl', '2xl'] }],
      'prose-color': [{ prose: ['battleship', 'azure'] }],
    },
  },
});
