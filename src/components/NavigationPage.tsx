import { Compass, Search, LogIn, User, Heart, Star } from "lucide-react";
import { Link } from "wouter";

export function NavigationPage({ children }: { children: React.ReactNode }) {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white z-50 h-16">
      <ul className="flex flex-row justify-around items-center h-full border-t border-gray-200">
        {children}
      </ul>
    </nav>
  );
}

export function NavigationText({ text }: { text: string }) {
  return <span className="capitalize font-medium text-xs">{text}</span>;
}

export function NavigationButtonBase({
  url,
  children,
  active,
}: { url: string; active?: boolean; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={url}
        className={`
          ${active ? "text-plazzaa-primary" : "text-gray-500"}
          flex flex-col gap-1 justify-center items-center cursor-pointer`}
      >
        {children}
      </Link>
    </li>
  );
}

export function NavigationButtonSearch({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/search" active={active}>
      <Search />
      <NavigationText text="search" />
    </NavigationButtonBase>
  );
}

export function NavigationButtonDiscover({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/discover" active={active}>
      <Compass />
      <NavigationText text="discover" />
    </NavigationButtonBase>
  );
}

export function NavigationButtonLogin({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/login" active={active}>
      <LogIn />
      <NavigationText text="login" />
    </NavigationButtonBase>
  );
}

export function NavigationButtonMyPlazzaa({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/my-plazzaa" active={active}>
      <User />
      <NavigationText text="my plazzaa" />
    </NavigationButtonBase>
  );
}

export function NavigationButtonFavourites({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/favourites" active={active}>
      <Heart />
      <NavigationText text="favourites" />
    </NavigationButtonBase>
  );
}

export function NavigationButtonForYou({ active }: { active?: boolean }) {
  return (
    <NavigationButtonBase url="/for-you" active={active}>
      <Star />
      <NavigationText text="for you" />
    </NavigationButtonBase>
  );
}

export function NavigationPageDiscover() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover active />
      <NavigationButtonSearch />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageDiscoverUser() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover active />
      <NavigationButtonSearch />
      <NavigationButtonForYou />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}

export function NavigationPageFavourites() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonForYou />
      <NavigationButtonFavourites active />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}

export function NavigationPageForYou() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonForYou active />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}

export function NavigationPageLogin() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonLogin active />
    </NavigationPage>
  );
}

export function NavigationPageSearchUser() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch active />
      <NavigationButtonForYou />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}

export function NavigationPageSearch() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch active />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageHome() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonForYou />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa active />
    </NavigationPage>
  );
}

export function NavigationPageBusinessUser() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonForYou />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}

export function NavigationPageBusiness() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageFeedback() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageReview() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageDefault() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonLogin />
    </NavigationPage>
  );
}

export function NavigationPageDefaultUser() {
  return (
    <NavigationPage>
      <NavigationButtonDiscover />
      <NavigationButtonSearch />
      <NavigationButtonForYou />
      <NavigationButtonFavourites />
      <NavigationButtonMyPlazzaa />
    </NavigationPage>
  );
}
