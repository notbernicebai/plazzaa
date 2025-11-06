import { MapPin } from "lucide-react";

export type PropsCardDetails = Readonly<{
  name: string;
  town: string;
  city: string;
  businessCategory: readonly string[];
}>;

export function CardDetails({ details }: { details: PropsCardDetails }) {
  return (
    <figcaption className="flex flex-col px-4 pt-4 pb-5 gap-2 text-left">
      <div className="text-xs text-gray-500 capitalize">
        {details.businessCategory[0]}
      </div>
      <h2 className="text-sm font-medium truncate">{details.name}</h2>
      <div className="flex flex-row gap-1 justify-start items-center">
        <MapPin className="stroke-gray-500 h-3 w-min" />
        <div className="text-xs text-gray-500 capitalize truncate">
          {details.town}, {details.city}
        </div>
      </div>
    </figcaption>
  );
}

export type PropsCardImage = Readonly<{ logo: string }>;

export function CardImage({ details }: { details: PropsCardImage }) {
  return (
    <div className="grow w-full rounded-t-2xl relative">
      <img
        alt="business"
        className="h-full w-full rounded-t-2xl object-cover aspect-[1.125]"
        src={details.logo}
      />
    </div>
  );
}

export function CardBase({
  children,
  handleClick,
}: React.PropsWithChildren<{ handleClick: () => void }>) {
  return (
    <div
      className="w-full rounded-2xl relative border border-gray-100 flex flex-col cursor-pointer"
      onClick={handleClick}
    >
      {children}
    </div>
  );
}
