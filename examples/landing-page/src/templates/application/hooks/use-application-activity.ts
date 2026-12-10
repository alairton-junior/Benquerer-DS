import { useState } from 'react';

export function useApplicationActivity() {
  const [activity, setActivity] = useState<string[]>([]);
  const [notice, setNotice] = useState<{
    text: string;
    undo?: () => void;
  }>();

  function recordActivity(text: string) {
    setActivity((events) => [text, ...events].slice(0, 20));
  }

  function notify(text: string, undo?: () => void) {
    setNotice({ text, undo });
    recordActivity(text);
  }

  return {
    activity,
    notice,
    recordActivity,
    notify,
    clearNotice: () => setNotice(undefined),
  };
}
