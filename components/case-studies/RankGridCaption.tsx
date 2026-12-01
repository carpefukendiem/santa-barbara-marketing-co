export function RankGridCaption({ children }: { children: string }) {
  if (!children.trim()) {
    throw new Error('RankGridCaption requires non-empty caption text.');
  }

  return (
    <p className="mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone">
      {children}
    </p>
  );
}
