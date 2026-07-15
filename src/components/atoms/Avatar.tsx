interface AvatarProps {
  initials: string;
  size?: number;
}

export function Avatar({ initials, size = 40 }: AvatarProps) {
  return (
    <div
      className="flex items-center justify-center rounded-full bg-surface-alt text-foreground font-bold shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}
