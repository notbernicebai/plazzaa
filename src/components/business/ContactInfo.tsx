import {
  type LucideIcon,
  Map,
  MapPin,
  MessageSquareText,
  Phone,
} from "lucide-react";

type ContactProps = {
  name: string;
  city: string;
  street: string;
  telephone: string;
};

export function ContactInfo({ details }: { details: ContactProps }) {
  const prefilledMessage = `Hello ${details.name},  I would like to make some enquiries!`;
  const url = `https://wa.me/${details.telephone}?text=${prefilledMessage}`;

  return (
    <List>
      <ListItem icon={Phone} text="call us" href={`tel:${details.telephone}`} />
      <ListItem
        icon={MessageSquareText}
        text="message us"
        href={new URL(url).toString()}
      />
      <ListItem icon={MapPin} text={details.city} href="#" />
      <ListItem
        icon={Map}
        text="find us"
        href={`https://maps.google.com/?q=${details.street}`}
      />
    </List>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="grid grid-cols-2 gap-4 gap-y-6 px-4">{children}</ul>;
}

function ListItem({
  text,
  href,
  icon: Icon,
}: { text: string; href: string; icon: LucideIcon }) {
  return (
    <li>
      <a
        href={href}
        className="h-full flex gap-4 items-center capitalize text-gray-500 font-medium leading-none"
        rel="noreferrer"
      >
        <Icon className="stroke-plazzaa-primary" />
        <div className="">{text}</div>
      </a>
    </li>
  );
}
