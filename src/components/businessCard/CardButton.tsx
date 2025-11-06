import { Bookmark, LoaderCircle } from "lucide-react";

function BusinessCardButton({
  children,
  handleClick,
}: {
  children: React.ReactNode;
  handleClick: () => void;
}) {
  return (
    <button
      className="z-10 absolute top-2 right-2 text-white"
      onClick={(event) => {
        event.stopPropagation();
        handleClick();
      }}
    >
      {children}
    </button>
  );
}

export function ButtonNotSaved({ handleClick }: { handleClick: () => void }) {
  return (
    <BusinessCardButton handleClick={handleClick}>
      <Bookmark className="size-6" />
    </BusinessCardButton>
  );
}

export function ButtonSaved({ handleClick }: { handleClick: () => void }) {
  return (
    <BusinessCardButton handleClick={handleClick}>
      <Bookmark className="size-6 fill-white" />
    </BusinessCardButton>
  );
}

export function ButtonPending() {
  return (
    <BusinessCardButton handleClick={() => {}}>
      <LoaderCircle className="size-6 animate-spin" />
    </BusinessCardButton>
  );
}
