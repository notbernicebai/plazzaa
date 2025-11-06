export type Review = Readonly<{
  id: string;
  createdOn: Date;
  reviewBody: string;
  reviewRating: number;
  reviewer: Readonly<Record<"name" | "email" | "telephone", string>>;
}>;
