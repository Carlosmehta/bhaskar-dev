const SHAPES = [
  "polygon(2% 6%, 34% 0%, 68% 5%, 100% 1%, 97% 40%, 100% 93%, 63% 100%, 28% 95%, 0% 99%, 3% 52%)",
  "polygon(0% 3%, 30% 7%, 61% 0%, 100% 6%, 96% 47%, 99% 96%, 66% 92%, 31% 100%, 2% 94%, 5% 48%)",
  "polygon(4% 0%, 38% 6%, 70% 1%, 98% 4%, 100% 45%, 96% 99%, 60% 94%, 25% 100%, 0% 95%, 2% 44%)",
  "polygon(0% 5%, 27% 1%, 64% 6%, 100% 0%, 98% 52%, 100% 97%, 68% 100%, 33% 93%, 3% 100%, 0% 46%)",
];

const ROTATIONS = [-2.5, 1.5, -1, 2, -1.8, 0.8, -2, 1.2];
const OFFSETS = [0, 6, -4, 3, -6, 2, 5, -3];

type Props = {
  text: string;
  /** zero-based indexes of letters printed on yellow paper */
  accents?: number[];
  className?: string;
};

export default function TornText({ text, accents = [], className = "" }: Props) {
  const letters = text.split("");

  return (
    <span className={`flex flex-nowrap items-end gap-x-[0.04em] ${className}`}>
      {letters.map((letter, index) => {
        if (letter === " ") {
          return <span key={index} className="w-4 md:w-8" />;
        }

        const isAccent = accents.includes(index);

        return (
          <span
            key={index}
            className={`inline-flex items-center justify-center px-[0.1em] pb-[0.14em] pt-[0.1em] font-display leading-[0.78] text-black ${
              isAccent ? "bg-accent" : "bg-paper"
            }`}
            style={{
              clipPath: SHAPES[index % SHAPES.length],
              transform: `rotate(${ROTATIONS[index % ROTATIONS.length]}deg) translateY(${
                OFFSETS[index % OFFSETS.length]
              }px)`,
            }}
          >
            {letter}
          </span>
        );
      })}
    </span>
  );
}
