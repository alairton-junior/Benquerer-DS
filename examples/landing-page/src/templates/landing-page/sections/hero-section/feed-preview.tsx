import { ApplicationNavigation } from '../../../../components/application-navigation/application-navigation';
import { posts } from '../../../../data/demo-posts';
import { FeedPreviewPost } from './feed-preview-post';
import styles from './feed-preview.module.css';

export function FeedPreview() {
  return (
    <div className={styles.preview} id="demonstracao-feed">
      <div className={styles.phone}>
        <div
          className={styles.screen}
          role="region"
          tabIndex={0}
          aria-label="Prévia do feed de Isabelle Handbold. Role para ver as publicações."
        >
          {posts.map((post) => (
            <FeedPreviewPost key={post.id} post={post} />
          ))}
        </div>
        <ApplicationNavigation activeTab="feed" />
      </div>
    </div>
  );
}
