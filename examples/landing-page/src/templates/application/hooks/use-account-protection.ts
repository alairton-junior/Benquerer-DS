import { useState } from 'react';
import type { ProtectionAction } from 'benquerer-ds';
import type { PrivacyPreferences } from '../screens/privacy-screen/privacy-screen';

export function useAccountProtection() {
  const [action, setAction] = useState<ProtectionAction>('block');
  const [accounts, setAccounts] = useState<
    Record<ProtectionAction, ReadonlySet<string>>
  >({ block: new Set(), mute: new Set(), restrict: new Set() });
  const [preferences, setPreferences] = useState<PrivacyPreferences>({
    approvedComments: true,
    quietAtNight: true,
  });

  function updateAccount(
    action: ProtectionAction,
    id: string,
    enabled: boolean,
  ) {
    setAccounts((current) => {
      const next = new Set(current[action]);
      if (enabled) next.add(id);
      else next.delete(id);
      return { ...current, [action]: next };
    });
  }

  return {
    action,
    setAction,
    preferences,
    setPreferences,
    accounts,
    updateAccount,
  };
}
