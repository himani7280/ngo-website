type Props = { value: number; suffix?: string; className?: string };

export const Counter = ({ value, suffix = "", className }: Props) => (
  <span data-count={value} data-suffix={suffix} className={className}>{value.toLocaleString("en-US")}{suffix}</span>
);
