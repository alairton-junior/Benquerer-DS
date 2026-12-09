import { asset } from '../assets/asset-url';

export function AssetImage({
  name,
  alt = '',
  className,
  loading,
}: {
  name: string;
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}) {
  const src = asset(name);
  return src ? (
    <img src={src} alt={alt} className={className} loading={loading} />
  ) : (
    <span className={className} data-missing-asset={name} aria-hidden="true" />
  );
}
