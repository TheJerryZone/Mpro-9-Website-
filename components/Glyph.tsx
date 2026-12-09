const paths = [
  "M100 30 40 70v60l60 40 60-40V70ZM40 70l60 40 60-40M100 110v60M100 30v80M40 130l60-20 60 20",
  "M30 60 110 30l60 30-80 32ZM30 95l60 32 80-32M30 130l60 32 80-32M90 92v70",
  "M45 170h80M70 170v-25h30v25M85 145 55 95l60-40 40 25M155 80l18-8M155 80l8 18M85 145m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0M55 95m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0M115 55m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0",
  "M70 80h60v50H70ZM100 80V45M100 130v35M70 105H30M130 105h40M100 45m-10 0a10 10 0 1 0 20 0 10 10 0 1 0-20 0M30 105l-8-14M170 105l8 14M60 55a56 56 0 0 1 25-18M140 155a56 56 0 0 1-25 18",
  "M30 40h140v120H30ZM55 40v35l30 25h40v60M30 120h40l20 20v20M170 70h-45l-20-20V40M70 70h20v20H70ZM125 95h25v25h-25Z",
  "M100 35 45 150h110ZM100 35v85l55 30M100 120 45 150M63 112h60M80 76h35M30 175h140",
  "M25 75h150v60h-45l-18-20H88l-18 20H25ZM62 100m-14 0a14 14 0 1 0 28 0 14 14 0 1 0-28 0M138 100m-14 0a14 14 0 1 0 28 0 14 14 0 1 0-28 0M25 75l20-28h150l-20 28M175 135l20-28V47",
];
export default function Glyph({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <path d={paths[i]} strokeWidth="1.2" strokeLinejoin="round" />
      <path d={paths[i]} strokeWidth="1" opacity=".2" transform="translate(7 7)" />
    </svg>
  );
}
