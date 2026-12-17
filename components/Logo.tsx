type Props = { size?: number; className?: string; style?: React.CSSProperties };

const PETALS: [string, string][] = [
  ["M83.9 18.9A46 46 0 0 0 54.7 4.2Q62.9 16.4 65.2 34.1A22 22 0 0 1 71.9 48.3Q82.0 33.5 83.9 18.9Z", "#F7A062"],
  ["M50.7 4.0A46 46 0 0 0 19.9 15.2Q34.4 17.5 48.9 28.0A22 22 0 0 1 63.8 32.9Q59.9 15.4 50.7 4.0Z", "#F39050"],
  ["M17.0 17.9A46 46 0 0 0 4.0 48.0Q15.7 39.1 33.3 35.7A22 22 0 0 1 47.0 28.2Q31.7 19.0 17.0 17.9Z", "#ED8032"],
  ["M4.0 52.0A46 46 0 0 0 17.0 82.1Q18.5 67.4 28.1 52.4A22 22 0 0 1 32.1 37.2Q14.9 42.1 4.0 52.0Z", "#E26500"],
  ["M19.9 84.8A46 46 0 0 0 50.7 96.0Q41.1 84.9 36.7 67.5A22 22 0 0 1 28.4 54.3Q20.1 70.1 19.9 84.8Z", "#D85700"],
  ["M54.7 95.8A46 46 0 0 0 83.9 81.1Q69.2 80.4 53.6 71.7A22 22 0 0 1 38.3 68.6Q44.1 85.5 54.7 95.8Z", "#CE4900"],
];

export function LogoMark({ size, className, style }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className} style={style}>
      {PETALS.map(([d, fill]) => (
        <path key={fill} d={d} fill={fill} />
      ))}
    </svg>
  );
}
