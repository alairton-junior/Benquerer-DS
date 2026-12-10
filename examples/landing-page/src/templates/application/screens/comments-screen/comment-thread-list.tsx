import { Comment, Text } from 'benquerer-ds';
import type { LocalComment } from './comment-data';
import styles from './application-comments.module.css';

export function CommentThreadList({
  comments,
  liked,
  onLike,
  onReply,
}: {
  comments: readonly LocalComment[];
  liked?: ReadonlySet<string>;
  onLike: (id: string) => void;
  onReply: (comment: LocalComment) => void;
}) {
  const roots: LocalComment[] = [];
  const replies = new Map<string, LocalComment[]>();
  for (const comment of comments) {
    if (!comment.parentId) roots.push(comment);
    else {
      const thread = replies.get(comment.parentId) ?? [];
      thread.push(comment);
      replies.set(comment.parentId, thread);
    }
  }

  function renderComment(comment: LocalComment) {
    const isLiked = liked?.has(comment.id) ?? false;
    return (
      <Comment
        id={`comment-${comment.id}`}
        className={styles.commentItem}
        key={comment.id}
        author={comment.author}
        timestamp={comment.timestamp}
        content={comment.content}
        level={comment.parentId ? 'reply' : 'root'}
        liked={isLiked}
        likeCount={comment.likeCount + Number(isLiked)}
        onLike={() => onLike(comment.id)}
        onReply={() => onReply(comment)}
      />
    );
  }

  return (
    <div
      className={styles.commentList}
      role="region"
      aria-label="Lista de comentários"
      tabIndex={0}
    >
      {roots.length === 0 && (
        <Text tone="secondary">Ainda não há comentários.</Text>
      )}
      {roots.map((comment) => (
        <div className={styles.thread} key={comment.id}>
          {renderComment(comment)}
          {replies.get(comment.id)?.map(renderComment)}
        </div>
      ))}
    </div>
  );
}
