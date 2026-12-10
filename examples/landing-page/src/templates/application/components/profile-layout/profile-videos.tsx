import { Card, Text } from 'benquerer-ds';
import type { MouseEvent } from 'react';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import styles from './profile-layout.module.css';

export function ProfileVideos({
  posts,
  onOpenPost,
  empty,
}: {
  posts: readonly Post[];
  onOpenPost: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
  empty: string;
}) {
  if (!posts.length) {
    return (
      <Text variant="body-sm" tone="secondary">
        {empty}
      </Text>
    );
  }

  return (
    <ul className={styles.videoGrid}>
      {posts.map((post) => (
        <li key={post.id}>
          <Card
            type="thumbnail"
            href={`#${post.id}`}
            title={post.caption}
            thumbnail={asset(post.cover)}
            duration={post.duration}
            onClick={(event) => onOpenPost(event, post)}
          />
        </li>
      ))}
    </ul>
  );
}
