import { useState } from 'react';
import { isabelleReinbold, posts } from '../../../data/demo-posts';
import type { FeedKind } from '../screens/feed-screen/application-feed';
import { toggleMembership } from './toggle-membership';

export function usePostCollections(
  hash: string,
  blocked: ReadonlySet<string>,
  mutedAccounts: ReadonlySet<string>,
) {
  const [profileName, setProfileName] = useState(isabelleReinbold.name);
  const [selectedId, selectPost] = useState(
    () => posts.find((post) => post.id === hash)?.id ?? posts[0].id,
  );
  const [feed, setFeed] = useState<FeedKind>('recommended');
  const [personalized, setPersonalized] = useState(true);
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set());
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [followed, setFollowed] = useState<ReadonlySet<string>>(
    new Set([isabelleReinbold.id]),
  );

  const profile = {
    ...isabelleReinbold,
    name: profileName,
    followers:
      isabelleReinbold.followers + Number(followed.has(isabelleReinbold.id)),
  };
  const publishedPosts = posts.map((post) => ({ ...post, creator: profile }));
  const selected =
    publishedPosts.find((post) => post.id === selectedId) ?? publishedPosts[0];
  const availablePosts = publishedPosts.filter(
    ({ creator }) => !blocked.has(creator.id) && !mutedAccounts.has(creator.id),
  );
  const explorePosts = availablePosts.filter(({ id }) => !hidden.has(id));
  const feedPosts =
    feed === 'following'
      ? explorePosts.filter(({ creator }) => followed.has(creator.id))
      : personalized
        ? explorePosts
        : [...explorePosts].reverse();

  function setPostHidden(id: string, hidden: boolean) {
    setHidden((current) => {
      const next = new Set(current);
      if (hidden) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return {
    profile,
    setProfileName,
    selected,
    selectPost,
    feed,
    setFeed,
    disablePersonalization: () => setPersonalized(false),
    feedPosts,
    explorePosts,
    publishedPosts,
    creatorPosts: publishedPosts.filter(
      ({ id, creator }) =>
        creator.id === selected.creator.id && !hidden.has(id),
    ),
    savedPosts: availablePosts.filter(({ id }) => saved.has(id)),
    liked,
    saved,
    following: followed.has(selected.creator.id),
    toggleLike: (id: string) =>
      setLiked((current) => toggleMembership(current, id)),
    toggleSave: (id: string) =>
      setSaved((current) => toggleMembership(current, id)),
    toggleFollow: (id: string) =>
      setFollowed((current) => toggleMembership(current, id)),
    setPostHidden,
  };
}
