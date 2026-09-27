type Props = {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
};

export default function StickyNote({ children, rotate = -3, className = "" }: Props) {
  return (
    <div
      className={`relative w-44 bg-accent px-4 py-4 font-hand text-lg leading-tight text-black shadow-[0_18px_35px_-15px_rgba(0,0,0,0.9)] ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        clipPath:
          "polygon(0% 2%, 48% 0%, 100% 3%, 98% 50%, 100% 98%, 52% 100%, 3% 97%, 0% 48%)",
      }}
    >
      <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black/40" />
      {children}
    </div>
  );
}
