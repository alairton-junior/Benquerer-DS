import { Button, IconButton, Text } from 'benquerer-ds';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { RefObject } from 'react';
import type { Post } from '../../../../data/demo-posts';
import { FeedPost } from './feed-post';
import type { FeedPostProps } from './feed-post';
import styles from './application-feed.module.css';

export type FeedKind = 'following' | 'recommended';
export type { PostAction } from './feed-post';

export function ApplicationFeed({
  scroller,
  feed,
  setFeed,
  captions,
  visiblePosts,
  liked,
  saved,
  active,
  commentsOpen,
  onExplore,
  onLike,
  onSave,
  onShare,
  onOpen,
}: {
  scroller: RefObject<HTMLDivElement | null>;
  feed: FeedKind;
  setFeed: (feed: FeedKind) => void;
  captions: boolean;
  visiblePosts: readonly Post[];
  liked: ReadonlySet<string>;
  saved: ReadonlySet<string>;
  active: boolean;
  commentsOpen: boolean;
  onExplore: () => void;
  onLike: (post: Post) => void;
  onSave: (post: Post) => void;
  onShare: (post: Post) => void;
  onOpen: FeedPostProps['onOpen'];
}) {
  const [muted, setMuted] = useState(true);

  return (
    <div className={styles.feed} data-comments={commentsOpen || undefined}>
      <div
        className={styles.scroller}
        role="region"
        aria-label="Feed de vídeos curtos"
        tabIndex={0}
        ref={scroller}
      >
        {visiblePosts.map((post) => (
          <FeedPost
            key={post.id}
            post={post}
            liked={liked.has(post.id)}
            saved={saved.has(post.id)}
            captions={captions}
            active={active}
            compact={commentsOpen}
            muted={muted}
            onToggleSound={() => setMuted((current) => !current)}
            onLike={() => onLike(post)}
            onSave={() => onSave(post)}
            onShare={() => onShare(post)}
            onOpen={onOpen}
          />
        ))}
        {visiblePosts.length === 0 && (
          <div className={styles.end}>
            <Text as="h2" variant="title-md">
              Este feed está sem publicações.
            </Text>
            <Button variant="surface" onClick={() => setFeed('recommended')}>
              Ver recomendações
            </Button>
          </div>
        )}
      </div>
      <div className={styles.filters}>
        <div
          role="group"
          aria-label="Escolha do feed"
          className={styles.filterChips}
        >
          <Button
            className={styles.feedOption}
            variant="ghost"
            size="sm"
            aria-pressed={feed === 'following'}
            onClick={() => setFeed('following')}
          >
            Seguindo
          </Button>
          <Button
            className={styles.feedOption}
            variant="ghost"
            size="sm"
            aria-pressed={feed === 'recommended'}
            onClick={() => setFeed('recommended')}
          >
            Para você
          </Button>
        </div>
        <IconButton
          className={styles.explore}
          emphasis="onMedia"
          size="sm"
          icon={<Search />}
          aria-label="Buscar no Explorar"
          onClick={onExplore}
        />
      </div>
    </div>
  );
}
