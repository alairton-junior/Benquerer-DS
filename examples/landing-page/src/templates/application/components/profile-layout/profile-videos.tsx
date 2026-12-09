import { Text } from 'benquerer-ds';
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
          <a
            href={`#${post.id}`}
            className={styles.video}
            aria-label={post.caption}
            onClick={(event) => onOpenPost(event, post)}
          >
            <img src={asset(post.cover)} alt="" />
            <Text
              as="span"
              variant="label-sm"
              tone="inherit"
              className={styles.duration}
            >
              {post.duration}
            </Text>
          </a>
        </li>
      ))}
    </ul>
  );
}
