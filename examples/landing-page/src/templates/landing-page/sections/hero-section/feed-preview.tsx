import { useState } from 'react';
import { ApplicationNavigation } from '../../../../components/application-navigation/application-navigation';
import { isabelleReinbold, posts } from '../../../../data/demo-posts';
import { FeedPreviewPost } from './feed-preview-post';
import styles from './feed-preview.module.css';

export function FeedPreview() {
  const [muted, setMuted] = useState(true);

  return (
    <div className={styles.preview} id="demonstracao-feed">
      <div className={styles.phone}>
        <div
          className={styles.screen}
          role="region"
          tabIndex={0}
          aria-label={`Prévia do feed de ${isabelleReinbold.name}. Role para ver as publicações.`}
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
    </div>
  );
}
