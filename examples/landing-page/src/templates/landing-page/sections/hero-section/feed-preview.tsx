import { Avatar, Text } from 'benquerer-ds';
import { asset } from '../../../../assets/asset-url';
import { posts } from '../../../../data/demo-posts';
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
          {posts.map(({ id, creator, video, caption }) => (
            <article className={styles.post} key={id} aria-label={caption}>
              <video
                className={styles.media}
                src={asset(video)}
                preload="metadata"
                muted
                playsInline
                disablePictureInPicture
                disableRemotePlayback
                aria-hidden="true"
              />
              <div className={styles.postDetails}>
                <div className={styles.author}>
                  <Avatar
                    name={creator.name}
                    initials={creator.initials}
                    src={asset(creator.avatar)}
                    size="sm"
                    aria-hidden="true"
                  />
                  <Text as="span" variant="label-lg" tone="inherit">
                    {creator.name}
                  </Text>
                </div>
                <Text variant="body-sm" tone="inherit">
                  {caption}
                </Text>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
