export const isabelleRimbold = {
  id: 'isabelle-rimbold',
  name: 'Isabelle Rimbold',
  initials: 'IR',
  avatar: 'feed/avatars/isabelle-rimbold.jpg',
};

export interface Post {
  id: string;
  creator: typeof isabelleRimbold;
  caption: string;
  video: string;
  duration: string;
}

export const posts: readonly Post[] = [
  {
    id: 'amigurumi',
    creator: isabelleRimbold,
    caption: 'Amigurumi e escolha de fios para o próximo projeto de crochê.',
    video: 'feed/videos/feed-atelie.mp4',
    duration: '3:28',
  },
  {
    id: 'croche',
    creator: isabelleRimbold,
    caption: 'Do primeiro ponto à peça pronta em crochê.',
    video: 'feed/videos/feed-lia.mp4',
    duration: '0:25',
  },
];
