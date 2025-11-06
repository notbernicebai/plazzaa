export function PageTitle({
  title,
  children,
}: { title: string; children?: React.ReactNode }) {
  return (
    <>
      <div className="h-16"></div>
      <div className="flex items-center gap-2 fixed left-0 top-0 w-full px-6 h-16 bg-white z-50 border border-gray-100">
        <div className="capitalize text-xl flex-1 font-semibold">{title}</div>

        {children}
      </div>
    </>
  );
}
