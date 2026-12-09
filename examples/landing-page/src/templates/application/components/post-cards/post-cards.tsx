import { Card } from 'benquerer-ds';
import type { MouseEvent, ReactNode } from 'react';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import layout from '../../screen-layout.module.css';

interface PostCardsProps {
  posts: readonly Post[];
  onSelect: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
  empty?: ReactNode;
}

export function PostCards({ posts, onSelect, empty }: PostCardsProps) {
  return (
    <div className={layout.cards}>
      {posts.length
        ? posts.map((post) => (
            <Card
              key={post.id}
              title={post.caption}
              author={post.creator.name}
              avatar={{
                src: asset(post.creator.avatar),
                initials: post.creator.initials,
              }}
              duration={post.duration}
              thumbnail={asset(post.cover)}
              href={`#${post.id}`}
              onClick={(event) => onSelect(event, post)}
            />
          ))
        : empty}
    </div>
  );
}
