import {
  Button,
  Chip,
  Comment,
  IconButton,
  PrePostWarning,
  Text,
  TextArea,
} from 'benquerer-ds';
import { X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, PointerEvent } from 'react';
import styles from './application-comments.module.css';

export interface LocalComment {
  id: string;
  author: string;
  timestamp: string;
  content: string;
  likeCount: number;
  parentId?: string;
}

const comments: LocalComment[] = [
  {
    id: 'bia',
    author: 'Bia Martins',
    timestamp: '2 h',
    content: 'Obrigada por compartilhar as dicas de crochê!',
    likeCount: 12,
  },
  {
    id: 'canal',
    author: 'Canal Ciência',
    timestamp: '1 h',
    content: 'Também gostei da escolha dos fios.',
    likeCount: 3,
    parentId: 'bia',
  },
  {
    id: 'joao',
    author: 'João Pedro',
    timestamp: '40 min',
    content: 'Qual fio você recomenda para começar?',
    likeCount: 5,
  },
];

function review(draft: string) {
  const personalData = draft.match(
    /(?:\+?55\s*)?(?:\(?\d{2}\)?[\s-]*)?\d{4,5}[\s-]\d{4}|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/iu,
  );
  const offensive = draft.match(
    /\b(?:rid[ií]cul[oa]|idiota|burro|burra|imbecil)\b/iu,
  );
  const match = personalData ?? offensive;
  return (
    match && {
      type: personalData
        ? ('personalData' as const)
        : ('offensiveLanguage' as const),
      text: match[0],
      index: match.index ?? 0,
    }
  );
}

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
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const gesture = useRef<{ id: number; start: number } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const pendingComment = useRef<string>(null);
  const warning = review(draft);
  const visibleComments = [
    ...(postId === 'amigurumi' ? comments : []),
    ...added,
  ];

  useEffect(() => {
    const viewport = window.visualViewport;
    const element = panel.current;
    if (!viewport || !element) return;

    const resizePanel = () => {
      const bottom = container.getBoundingClientRect().bottom;
      const inset = Math.max(0, bottom - viewport.offsetTop - viewport.height);
      element.style.setProperty('--comments-viewport-inset', `${inset}px`);
    };

    resizePanel();
    viewport.addEventListener('resize', resizePanel);
    viewport.addEventListener('scroll', resizePanel);
    return () => {
      viewport.removeEventListener('resize', resizePanel);
      viewport.removeEventListener('scroll', resizePanel);
    };
  }, [container]);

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

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, start: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragOffset(0);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    setDragOffset(Math.max(0, event.clientY - gesture.current.start));
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    const distance = event.clientY - gesture.current.start;
    gesture.current = null;
    setDragOffset(null);
    if (event.type === 'pointerup' && distance >= 80) onClose();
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
        onReply={() => {
          setReplyTo(comment);
          composer.current?.focus();
        }}
      />
    );
  }

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.commentsPanel}
          ref={panel}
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
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onLostPointerCapture={finishDrag}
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
          <div
            className={styles.commentList}
            role="region"
            aria-label="Lista de comentários"
            tabIndex={0}
          >
            {visibleComments.length === 0 && (
              <Text tone="secondary">Ainda não há comentários.</Text>
            )}
            {visibleComments
              .filter((comment) => !comment.parentId)
              .map((comment) => (
                <div className={styles.thread} key={comment.id}>
                  {renderComment(comment)}
                  {visibleComments
                    .filter((reply) => reply.parentId === comment.id)
                    .map(renderComment)}
                </div>
              ))}
          </div>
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
