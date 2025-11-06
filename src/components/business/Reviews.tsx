import { Review } from "../../types";
import { Plus, Rabbit, Star, Trash2, UserRound } from "lucide-react";

export function Reviews({ children }: { children: React.ReactNode[] }) {
  return (
    <section>
      <div className="flex flex-row justify-between">
        <h2 className="text-lg font-medium">Reviews</h2>
      </div>
      <div className="h-4" />
      {children.length === 0 ? (
        <div className="flex flex-col gap-2 justify-center items-center rounded-xl bg-blue-50 p-4 aspect-[3] text-plazzaa-primary">
          <div>
            <Rabbit className="size-8" />
          </div>
          <p className="text-center text-xs font-medium">No reviews</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-6">{children}</ul>
      )}
    </section>
  );
}

export function ReviewsWithCreate({
  children,
  handleClickCreate,
}: {
  children: React.ReactNode[];
  handleClickCreate: () => void;
}) {
  return (
    <section>
      <div className="flex flex-row justify-between">
        <h2 className="text-lg font-medium">Reviews</h2>
        <button
          onClick={handleClickCreate}
          className="h-full bg-plazzaa-primary text-white aspect-1 rounded-md p-1"
        >
          <Plus className="size-4" />
        </button>
      </div>
      <div className="h-8" />
      {children.length === 0 ? (
        <EmptyWithCreate handleClickCreate={handleClickCreate} />
      ) : (
        <ul className="flex flex-col gap-6">{children}</ul>
      )}
    </section>
  );
}

function EmptyWithCreate({
  handleClickCreate,
}: { handleClickCreate: () => void }) {
  return (
    <div className="flex flex-col gap-2 justify-center items-center rounded-xl bg-blue-50 p-4 aspect-[3] text-plazzaa-primary">
      <div>
        <button
          onClick={handleClickCreate}
          className="h-full rounded-full border-2 border-plazzaa-primary aspect-1 p-1"
        >
          <Plus className="size-4" />
        </button>
      </div>
      <p className="text-center text-xs font-medium">
        Be the first to add a review
      </p>
    </div>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <li className="flex flex-col gap-4">
      <div className="flex flex-row justify-between">
        <ReviewRating rating={review.reviewRating} />
        <ReviewDate date={review.createdOn} />
      </div>

      <ReviewBody text={review.reviewBody} />

      <ReviewUser name={review.reviewer.name} />
    </li>
  );
}

export function ReviewCardWithDelete({
  review,
  handleClickDelete,
}: { review: Review; handleClickDelete: (reviewId: string) => void }) {
  return (
    <li className="flex flex-col gap-4">
      <div className="flex flex-row justify-between">
        <ReviewRating rating={review.reviewRating} />
        <ReviewDate date={review.createdOn} />
      </div>

      <ReviewBody text={review.reviewBody} />

      <ReviewUserWithDelete
        name={review.reviewer.name}
        handleClickDelete={() => handleClickDelete(review.id)}
      />
    </li>
  );
}

function ReviewRating({ rating }: { rating: number }) {
  return (
    <ul className="flex flex-row gap-1">
      {Array(5)
        .fill(0)
        .map((_, index) => {
          return (
            <li key={index}>
              <Star
                className={`
                  size-4 stroke-plazzaa-primary 
                  ${index < rating && "fill-plazzaa-primary"} 
                `}
              />
            </li>
          );
        })}
    </ul>
  );
}

function ReviewBody({ text }: { text: string }) {
  return (
    <p className="text-gray-500 text-sm first-letter:capitalize">{text}</p>
  );
}

function ReviewUser({ name }: { name: string }) {
  return (
    <div className="flex flex-row gap-2 justify-start items-center border-b border-gray-200 pb-4">
      <div className="bg-gray-200 aspect-square text-gray-600 rounded-full p-1">
        <UserRound className="size-4" />
      </div>
      <div className="text-xs text-gray-600 font-medium capitalize">{name}</div>
    </div>
  );
}

function ReviewUserWithDelete({
  name,
  handleClickDelete,
}: { name: string; handleClickDelete: () => void }) {
  return (
    <div className="flex flex-row justify-between items-center border-b border-gray-200 pb-4">
      <div className="flex flex-row gap-2 justify-start items-center">
        <div className="bg-gray-200 aspect-square text-gray-600 rounded-full p-1">
          <UserRound className="size-4" />
        </div>
        <div className="text-xs text-gray-600 font-medium capitalize">
          {name}
        </div>
      </div>
      <button onClick={handleClickDelete}>
        <Trash2 className="size-4 stroke-red-500" />
      </button>
    </div>
  );
}

function ReviewDate({ date }: { date: Date }) {
  return (
    <div className="text-xs text-gray-600 font-medium capitalize">
      {new Intl.DateTimeFormat().format(date)}
    </div>
  );
}
