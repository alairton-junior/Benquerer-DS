import { useState } from 'react';
import type { LocalComment } from '../screens/comments-screen/comment-data';
import { toggleMembership } from './toggle-membership';

export function useApplicationComments() {
  const [entries, setEntries] = useState<
    Partial<Record<string, LocalComment[]>>
  >({});
  const [liked, setLiked] = useState<
    Partial<Record<string, ReadonlySet<string>>>
  >({});

  function publish(postId: string, comment: LocalComment) {
    setEntries((current) => ({
      ...current,
      [postId]: [...(current[postId] ?? []), comment],
    }));
  }

  function toggleLike(postId: string, commentId: string) {
    setLiked((current) => ({
      ...current,
      [postId]: toggleMembership(current[postId] ?? new Set(), commentId),
    }));
  }

  return { entries, liked, publish, toggleLike };
}
