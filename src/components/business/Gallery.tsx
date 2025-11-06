export function Gallery({ image }: { image: string }) {
  return (
    <img src={image} alt="business" className="object-cover w-full h-full" />
  );
}
