type Props = {
  size?: number;
  className?: string;
};

export default function FilmReel({ size = 32, className }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="currentColor" />
      <circle cx="24" cy="24" r="4" fill="white" />
      <circle cx="24" cy="11" r="6" fill="white" />
      <circle cx="24" cy="37" r="6" fill="white" />
      <circle cx="11" cy="24" r="6" fill="white" />
      <circle cx="37" cy="24" r="6" fill="white" />
    </svg>
  );
}
