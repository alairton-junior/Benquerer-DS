import { Avatar, Button, TextField } from 'benquerer-ds';
import { ScreenHeader } from '../../components/screen-header';
import screenLayout from '../../screen-layout.module.css';

export function EditProfileScreen({
  name,
  avatar,
  onName,
  onBack,
  onSave,
}: {
  name: string;
  avatar?: string;
  onName: (value: string) => void;
  onBack: () => void;
  onSave: (name: string) => void;
}) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader title="Editar perfil" onBack={onBack} />
      <form
        className={screenLayout.simple}
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          onSave(name.trim());
        }}
      >
        <Avatar size="xl" name={name} src={avatar} />
        <TextField
          label="Nome"
          value={name}
          onChange={(event) => onName(event.target.value)}
          maxLength={60}
        />
        <Button type="submit" disabled={!name.trim()}>
          Salvar perfil
        </Button>
      </form>
    </section>
  );
}
