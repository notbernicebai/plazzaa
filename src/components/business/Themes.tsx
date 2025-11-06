import { ButtonOne } from "../ButtonOne";

export function ThemesX({
  themes,
  handleClickTheme,
}: { themes: string[]; handleClickTheme: (theme: string) => void }) {
  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <div className="flex flex-row justify-between items-center">
        <h2 className="font-medium text-xs text-gray-600">Themes</h2>
      </div>

      <div className="h-4" />
      <div className="flex flex-row flex-wrap gap-2">
        {themes.map((theme) => {
          return (
            <ButtonOne
              key={theme}
              text={theme}
              handleClick={() => handleClickTheme(theme)}
              active={false}
            />
          );
        })}
      </div>
    </div>
  );
}

export function Themes({
  themes,
  handleClickTheme,
}: { themes: string[]; handleClickTheme: (theme: string) => void }) {
  return (
    <div className="flex flex-row flex-wrap gap-2">
      {themes.map((theme) => {
        return (
          <ButtonOne
            key={theme}
            text={theme}
            handleClick={() => handleClickTheme(theme)}
            active={false}
          />
        );
      })}
    </div>
  );
}
