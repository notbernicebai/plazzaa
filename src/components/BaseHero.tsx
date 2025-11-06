export function BaseHero({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[url(/images/club.jpg)] bg-cover text-white">
      <div className="p-6 bg-black/25 backdrop-blur-sm">{children}</div>
    </div>
  );
}
