export type Category = Readonly<{
  name: string;
  id: string;
  types: Readonly<{
    name: string;
    id: string;
  }>[];
}>;
