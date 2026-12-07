// Brand asset helpers — logo asli KAMI KOMPETEN (public/logo-*.png)
const BASE = import.meta.env.BASE_URL || '/';

export const logoSrc = (size = 128) => `${BASE}logo-${size}.png`;

export function Logo({ size = 40, className = '', style }) {
  return (
    <img
      src={logoSrc(size >= 180 ? 180 : size >= 128 ? 128 : size >= 64 ? 64 : 32)}
      width={size}
      height={size}
      alt="Logo KAMI KOMPETEN"
      className={`kk-logo ${className}`.trim()}
      style={{ width: size, height: size, objectFit: 'contain', ...style }}
      draggable="false"
    />
  );
}

export default Logo;
