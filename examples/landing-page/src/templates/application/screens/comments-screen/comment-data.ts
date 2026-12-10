export interface LocalComment {
  id: string;
  author: string;
  timestamp: string;
  content: string;
  likeCount: number;
  parentId?: string;
}

export const sampleComments: readonly LocalComment[] = [
  {
    id: 'bia',
    author: 'Bia Martins',
    timestamp: '2 h',
    content: 'Obrigada por compartilhar as dicas de crochê!',
    likeCount: 12,
  },
  {
    id: 'canal',
    author: 'Canal Ciência',
    timestamp: '1 h',
    content: 'Também gostei da escolha dos fios.',
    likeCount: 3,
    parentId: 'bia',
  },
  {
    id: 'joao',
    author: 'João Pedro',
    timestamp: '40 min',
    content: 'Qual fio você recomenda para começar?',
    likeCount: 5,
  },
];

export function reviewComment(draft: string) {
  const personalData = draft.match(
    /(?:\+?55\s*)?(?:\(?\d{2}\)?[\s-]*)?\d{4,5}[\s-]\d{4}|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/iu,
  );
  const offensive = draft.match(
    /\b(?:rid[ií]cul[oa]|idiota|burro|burra|imbecil)\b/iu,
  );
  const match = personalData ?? offensive;
  return (
    match && {
      type: personalData
        ? ('personalData' as const)
        : ('offensiveLanguage' as const),
      text: match[0],
      index: match.index ?? 0,
    }
  );
}
