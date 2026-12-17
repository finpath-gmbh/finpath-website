/** Fine vertical lines on the four columns of the content grid (Stripe style). They line up with the StatsBar borders. */
export function Guides() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden="true">
      <div className="container-fp h-full">
        <div className="grid h-full grid-cols-4 border-r border-brand-purple/[0.07]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-l border-brand-purple/[0.07]" />
          ))}
        </div>
      </div>
    </div>
  );
}
