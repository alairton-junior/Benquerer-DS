import { Text } from 'benquerer-ds';
import { ScreenHeader } from '../../components/screen-header';
import screenLayout from '../../screen-layout.module.css';

export function NoticesScreen({ activity }: { activity: readonly string[] }) {
  return (
    <section className={screenLayout.view}>
      <ScreenHeader title="Avisos" />
      <div className={screenLayout.simple}>
        {activity.length ? (
          <ul className={screenLayout.activity}>
            {activity.map((item, index) => (
              <li key={index}>
                <Text>{item}</Text>
              </li>
            ))}
          </ul>
        ) : (
          <Text tone="secondary">Você não tem avisos.</Text>
        )}
      </div>
    </section>
  );
}
