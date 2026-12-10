import { IconButton, Text } from 'benquerer-ds';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { ApplicationNavigation } from '../../../../components/application-navigation/application-navigation';
import { isabelleReinbold, posts } from '../../../../data/demo-posts';
import { FeedPreviewPost } from './feed-preview-post';
import styles from './feed-preview.module.css';

export function FeedPreview() {
  const [muted, setMuted] = useState(true);
  const [currentPost, setCurrentPost] = useState(0);
  const screen = useRef<HTMLDivElement>(null);

  function showPost(index: number) {
    const element = screen.current;
    if (!element) return;
    element.scrollTo({ top: index * element.clientHeight });
  }

  return (
    <div className={styles.preview} id="demonstracao-feed">
      <div className={styles.phone}>
        <div
          className={styles.screen}
          ref={screen}
          role="region"
          tabIndex={0}
          aria-label={`Prévia do feed de ${isabelleReinbold.name}`}
          onScroll={(event) => {
            const element = event.currentTarget;
            setCurrentPost(
              Math.round(element.scrollTop / element.clientHeight),
            );
          }}
        >
          {posts.map((post) => (
            <FeedPreviewPost
              key={post.id}
              post={post}
              muted={muted}
              onToggleSound={() => setMuted((current) => !current)}
            />
          ))}
        </div>
        <ApplicationNavigation activeTab="feed" />
      </div>
      <nav
        className={styles.previewNavigation}
        aria-label="Vídeos da demonstração"
      >
        <IconButton
          emphasis="secondary"
          size="sm"
          icon={<ChevronLeft />}
          aria-label="Vídeo anterior"
          disabled={currentPost === 0}
          onClick={() => showPost(currentPost - 1)}
        />
        <Text as="span" variant="label-md" tone="inherit" aria-live="polite">
          {currentPost + 1} de {posts.length}
        </Text>
        <IconButton
          emphasis="secondary"
          size="sm"
          icon={<ChevronRight />}
          aria-label="Próximo vídeo"
          disabled={currentPost === posts.length - 1}
          onClick={() => showPost(currentPost + 1)}
        />
      </nav>
    </div>
  );
}
