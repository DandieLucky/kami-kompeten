// Brand asset helpers — logo asli KAMI KOMPETEN (public/logo-*.png)
const BASE = import.meta.env.BASE_URL || '/';
const SIZES = [32, 64, 128, 180, 256, 512];

export const logoSrc = (size = 128) => {
  // pakai berkas terdekat >= 2x ukuran tampil → tajam di layar retina
  const need = size * 2;
  const pick = SIZES.find(s => s >= need) ?? SIZES[SIZES.length - 1];
  return `${BASE}logo-${pick}.png`;
};

export function Logo({ size = 40, className = '', style }) {
  return (
    <img
      src={logoSrc(size)}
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
