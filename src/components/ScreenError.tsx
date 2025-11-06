import { StatusError } from "./StatusError";
import { NavigationPageDefault } from "./NavigationPage";

export function ScreenError({ text }: { text: string }) {
  return (
    <div className="h-svh w-screen flex items-center justify-center p-6">
      <StatusError text={text} />
      <NavigationPageDefault />
    </div>
  );
}
