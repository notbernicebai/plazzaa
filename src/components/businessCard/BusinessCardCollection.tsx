export function BusinessCardSlider({ children }: React.PropsWithChildren) {
  return (
    <ul className="flex flex-row gap-4 *:flex-shrink-0">
      {children}
      <div className="w-2" />
    </ul>
  );
}

export function BusinessCardSliderItem({ children }: React.PropsWithChildren) {
  return <li className="w-48">{children}</li>;
}

export function BusinessCardGrid({ children }: React.PropsWithChildren) {
  return <ul className="grid grid-cols-2 gap-4">{children}</ul>;
}

export function BusinessCardGridItem({ children }: React.PropsWithChildren) {
  return <li>{children}</li>;
}
