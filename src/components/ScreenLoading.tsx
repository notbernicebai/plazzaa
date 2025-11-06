import { StatusLoading } from "./StatusLoading";
import { NavigationPageDefault } from "./NavigationPage";

export function ScreenLoading({ text }: { text: string }) {
  return (
    <div className="h-svh w-screen flex items-center justify-center p-6">
      <StatusLoading text={text} />
      <NavigationPageDefault />
    </div>
  );
}
