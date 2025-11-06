import { Business } from "./business";
import { Review } from "./review";
import { Service } from "./service";

export type BusinessWithReviewsAndServices = Business & {
  reviews: readonly Review[];
  services: readonly Service[];
};
