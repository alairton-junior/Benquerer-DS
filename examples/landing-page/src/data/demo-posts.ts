export const isabelleHandbold = {
  id: 'isabelle-handbold',
  name: 'Isabelle Handbold',
  initials: 'IH',
  avatar: 'feed/avatars/isabelle-handbold.jpg',
};

export interface Post {
  id: string;
  creator: typeof isabelleHandbold;
  caption: string;
  video: string;
  duration: string;
}

export const posts: readonly Post[] = [
  {
    id: 'amigurumi',
    creator: isabelleHandbold,
    caption: 'Amigurumi e escolha de fios para o próximo projeto de crochê.',
    video: 'feed/videos/feed-atelie.mp4',
    duration: '3:28',
  },
  {
    id: 'croche',
    creator: isabelleHandbold,
    caption: 'Do primeiro ponto à peça pronta em crochê.',
    video: 'feed/videos/feed-lia.mp4',
    duration: '0:25',
  },
];
