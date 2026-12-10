import {
  Button,
  Chip,
  IconButton,
  PrePostWarning,
  Text,
  TextArea,
} from 'benquerer-ds';
import { X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { CommentThreadList } from './comment-thread-list';
import { reviewComment, sampleComments } from './comment-data';
import type { LocalComment } from './comment-data';
import { useCommentsPanel } from './use-comments-panel';
import styles from './application-comments.module.css';

export function ApplicationComments({
  container,
  postId,
  added,
  author,
  liked,
  onLike,
  onPublish,
  onClose,
}: {
  container: HTMLElement;
  postId: string;
  added: readonly LocalComment[];
  author: string;
  liked?: ReadonlySet<string>;
  onLike: (id: string) => void;
  onPublish: (comment: LocalComment) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState<LocalComment | null>(null);
  const [warningOpen, setWarningOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const pendingComment = useRef<string>(null);
  const warning = reviewComment(draft);
  const { panelRef, dragOffset, dragHandlers } = useCommentsPanel(
    container,
    onClose,
  );
  const visibleComments = [
    ...(postId === 'amigurumi' ? sampleComments : []),
    ...added,
  ];

  useEffect(() => {
    const id = pendingComment.current;
    if (!id) return;
    pendingComment.current = null;
    document
      .getElementById(`comment-${id}`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [added]);

  function publish() {
    const content = draft.trim();
    if (!content) return;
    const id = `local-${added.length}`;
    pendingComment.current = id;
    onPublish({
      id,
      author,
      timestamp: 'Agora',
      content,
      likeCount: 0,
      parentId: replyTo?.parentId ?? replyTo?.id,
    });
    setDraft('');
    setReplyTo(null);
    requestAnimationFrame(() => composer.current?.focus());
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim()) return;
    if (warning) setWarningOpen(true);
    else publish();
  }

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.commentsPanel}
          ref={panelRef}
          data-dragging={dragOffset !== null || undefined}
          style={{ translate: dragOffset ? `0 ${dragOffset}px` : undefined }}
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            heading.current?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(event) => event.preventDefault()}
        >
          <header className={styles.header}>
            <div
              className={styles.dragArea}
              aria-hidden="true"
              {...dragHandlers}
            >
              <span className={styles.handle} />
            </div>
            <div className={styles.panelTitle}>
              <Dialog.Title asChild>
                <Text as="h1" variant="title-md" tabIndex={-1} ref={heading}>
                  Comentários
                </Text>
              </Dialog.Title>
              <Dialog.Close asChild>
                <IconButton
                  className={styles.close}
                  emphasis="tertiary"
                  size="sm"
                  icon={<X />}
                  aria-label="Fechar comentários"
                />
              </Dialog.Close>
            </div>
          </header>
          <CommentThreadList
            comments={visibleComments}
            liked={liked}
            onLike={onLike}
            onReply={(comment) => {
              setReplyTo(comment);
              composer.current?.focus();
            }}
          />
          <form className={styles.commentForm} onSubmit={submit}>
            {replyTo && (
              <Chip
                className={styles.reply}
                type="removable"
                removeLabel="Cancelar resposta"
                onRemove={() => {
                  setReplyTo(null);
                  composer.current?.focus();
                }}
              >
                Respondendo a {replyTo.author}
              </Chip>
            )}
            <TextArea
              ref={composer}
              className={styles.composer}
              label={
                <span className={styles.visuallyHidden}>Seu comentário</span>
              }
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Adicione um comentário"
              maxLength={500}
              rows={1}
            />
            <Button type="submit" disabled={!draft.trim()}>
              Publicar
            </Button>
          </form>
          {warning && (
            <PrePostWarning
              presentation="sheet"
              open={warningOpen}
              onOpenChange={setWarningOpen}
              type={warning.type}
              excerpt={
                <>
                  {draft.slice(0, warning.index)}
                  <mark>{warning.text}</mark>
                  {draft.slice(warning.index + warning.text.length)}
                </>
              }
              onEdit={() =>
                requestAnimationFrame(() => composer.current?.focus())
              }
              onPublishAnyway={publish}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
