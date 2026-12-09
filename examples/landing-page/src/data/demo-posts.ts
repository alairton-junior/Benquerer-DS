const isabellePortrait = 'feed/covers/feedBia.png';

export const isabelleReinbold = {
  id: 'isabelle-reinbold',
  name: 'Isabelle Reinbold',
  initials: 'IR',
  avatar: isabellePortrait,
  bio: 'Crochê, unhas e ideias feitas à mão.',
  followers: 128,
  following: 54,
};

export interface Post {
  id: string;
  creator: typeof isabelleReinbold;
  caption: string;
  video: string;
  cover: string;
  duration: string;
  category: 'crochet' | 'nails';
}

export const posts: readonly Post[] = [
  {
    id: 'amigurumi',
    creator: isabelleReinbold,
    caption: 'Amigurumi e escolha de fios para o próximo projeto de crochê.',
    video: 'feed/videos/feed-atelie.mp4',
    cover: isabellePortrait,
    duration: '3:28',
    category: 'crochet',
  },
  {
    id: 'croche',
    creator: isabelleReinbold,
    caption: 'Do primeiro ponto à peça pronta em crochê.',
    video: 'feed/videos/feed-lia.mp4',
    cover: 'feed/covers/croche.jpg',
    duration: '0:25',
    category: 'crochet',
  },
  {
    id: 'unhas-verde-metalico',
    creator: isabelleReinbold,
    caption: 'Do natural ao verde metálico nas unhas.',
    video: 'feed/videos/feed-isabelle-reinbold.mp4',
    cover: 'feed/covers/unhas-verde-metalico.jpg',
    duration: '0:10',
    category: 'nails',
  },
];
