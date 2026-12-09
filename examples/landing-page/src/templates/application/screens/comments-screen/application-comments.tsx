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
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { Post } from '../../../../data/demo-posts';
import { asset } from '../../../../assets/asset-url';
import styles from './application-comments.module.css';

export interface LocalComment {
  id: string;
  author: string;
  timestamp: string;
  content: string;
  level?: 'reply';
}

const comments: LocalComment[] = [
  {
    id: 'bia',
    author: 'Bia Martins',
    timestamp: '2 h',
    content: 'Obrigada por compartilhar as dicas de crochê!',
  },
  {
    id: 'canal',
    author: 'Canal Ciência',
    timestamp: '1 h',
    content: 'Também gostei da escolha dos fios.',
    level: 'reply',
  },
  {
    id: 'joao',
    author: 'João Pedro',
    timestamp: '40 min',
    content: 'Qual fio você recomenda para começar?',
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
  post,
  added,
  approvedOnly,
  author,
  onPublish,
  onClose,
}: {
  post: Post;
  added: readonly LocalComment[];
  approvedOnly: boolean;
  author: string;
  onPublish: (comment: LocalComment) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [warningOpen, setWarningOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const warning = review(draft);
  const visibleComments = [
    ...(post.id === 'amigurumi' ? comments : []),
    ...added,
  ];

  useEffect(() => heading.current?.focus(), []);

  function publish() {
    const content = draft.trim();
    if (!content) return;
    onPublish({
      id: `local-${added.length}`,
      author,
      timestamp: 'Agora',
      content,
      level: replyTo ? 'reply' : undefined,
    });
    setDraft('');
    setReplyTo('');
    requestAnimationFrame(() => composer.current?.focus());
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!approvedOnly || !draft.trim()) return;
    if (warning) setWarningOpen(true);
    else publish();
  }

  return (
    <div className={styles.commentsScreen}>
      <video
        className={styles.commentBackdrop}
        src={asset(post.video)}
        preload="metadata"
        muted
        playsInline
        aria-hidden="true"
      />
      <section
        aria-labelledby="comments-title"
        className={styles.commentsPanel}
      >
        <div className={styles.handle} aria-hidden="true" />
        <div className={styles.panelTitle}>
          <Text
            as="h1"
            variant="title-md"
            id="comments-title"
            tabIndex={-1}
            ref={heading}
          >
            Comentários
          </Text>
          <IconButton
            emphasis="tertiary"
            size="sm"
            icon={<X />}
            aria-label="Fechar comentários"
            onClick={onClose}
          />
        </div>
        <Chip type="category">
          Quem comenta: {approvedOnly ? 'seguidores aprovados' : 'ninguém'}
        </Chip>
        <div className={styles.commentList}>
          {visibleComments.length === 0 && (
            <Text tone="secondary">Ainda não há comentários.</Text>
          )}
          {visibleComments.map((comment) => (
            <Comment
              key={comment.id}
              author={comment.author}
              timestamp={comment.timestamp}
              content={comment.content}
              level={comment.level}
              liked={liked.has(comment.id)}
              onLike={() =>
                setLiked((current) => {
                  const next = new Set(current);
                  if (!next.delete(comment.id)) next.add(comment.id);
                  return next;
                })
              }
              onReply={
                approvedOnly
                  ? () => {
                      setReplyTo(comment.author);
                      composer.current?.focus();
                    }
                  : undefined
              }
            />
          ))}
        </div>
        <form className={styles.commentForm} onSubmit={submit}>
          {replyTo && (
            <Chip
              type="removable"
              removeLabel="Cancelar resposta"
              onRemove={() => setReplyTo('')}
            >
              Respondendo a {replyTo}
            </Chip>
          )}
          <TextArea
            ref={composer}
            label="Seu comentário"
            disabled={!approvedOnly}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={500}
            rows={3}
          />
          <Button type="submit" disabled={!approvedOnly || !draft.trim()}>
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
      </section>
    </div>
  );
}
