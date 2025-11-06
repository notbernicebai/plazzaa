import { useLocation, useParams } from "wouter";

import { useLoginStatus } from "../../stores/auth";
import { BasePage } from "../../components/BasePage";
import {
  NavigationPageBusiness,
  NavigationPageBusinessUser,
} from "../../components/NavigationPage";
import { PageTitle } from "../../components/PageTitle";
import { Gallery } from "../../components/business/Gallery";
import { ContactInfo } from "../../components/business/ContactInfo";
import { Description } from "../../components/business/Description";
import { PaymentOptions } from "../../components/business/PaymentOptions";
import { Amenities } from "../../components/business/Amenities";
import { AMENITIES, PAYMENT_OPTIONS } from "../../config/icons";
import { prop } from "../../lib/record-helpers";
import { ContactBusiness } from "../../components/business/ContactBusiness";
import { Menu } from "../../components/business/Menu";
import { useBusiness } from "../../hooks";
import { useBaseUrl } from "../../stores/env";
import { StatusLoading } from "../../components/StatusLoading";
import { StatusError } from "../../components/StatusError";
import {
  ReviewCard,
  Reviews,
  ReviewsWithCreate,
} from "../../components/business/Reviews";
import { Themes } from "../../components/business/Themes";
import { OpeningHours } from "../../components/business/OpeningHours";

export function Business() {
  const { id } = useParams();

  if (id === undefined) {
    throw "id search parameter missing";
  }

  return (
    <BasePage>
      <PageTitle title="Business" />

      <Content id={id} />

      <Authenticated>
        <NavigationPageBusinessUser />
      </Authenticated>

      <Unauthenticated>
        <NavigationPageBusiness />
      </Unauthenticated>
    </BasePage>
  );
}

function Content({ id }: { id: string }) {
  const baseUrl = useBaseUrl();
  const request = useBusiness(baseUrl, id);
  const [, setLocation] = useLocation();

  if (request.status === "pending") {
    return <StatusLoading />;
  }

  if (request.status === "failure") {
    console.error(request);
    return <StatusError text="unable to fetch business" />;
  }

  const { value: business } = request;

  return (
    <>
      <Gallery image={business.logo} />
      <div className="p-6 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <OpeningHours weeklySchedule={business.openingHours} />
          <Themes
            themes={business.themes.map(prop("name"))}
            handleClickTheme={(theme) => setLocation(`/search?tag=${theme}`)}
          />
        </div>
        <header className="flex flex-col gap-4">
          <div className="flex justify-between items-center gap-4">
            <h1 className="text-2xl font-semibold capitalize">
              {business.name}
            </h1>
          </div>
        </header>

        <ContactInfo details={business} />

        <Description description={business.description} />

        <PaymentOptions
          icons={PAYMENT_OPTIONS}
          paymentOptions={business.paymentOptions}
        />

        <Amenities
          icons={AMENITIES}
          amenities={business.amenities.map(prop("name"))}
        />

        <ContactBusiness
          handleClickFeedback={() =>
            setLocation(`/business/feedback/${business.id}`)
          }
          handleClickPhone={() => {
            window.open(`tel:${business.telephone}`, "_blank");
          }}
          handleClickWhatsApp={() => {
            const prefilledMessage = `Hello ${business.name}, I would like to make some enquiries!`;
            const url = `https://wa.me/${business.telephone}?text=${prefilledMessage}`;
            window.open(new URL(url), "_blank");
          }}
        />

        <Menu services={business.services} />

        <Authenticated>
          <ReviewsWithCreate
            handleClickCreate={() =>
              setLocation(`/business/review/${business.id}`)
            }
          >
            {business.reviews.map((review) => {
              return <ReviewCard key={review.id} review={review} />;
            })}
          </ReviewsWithCreate>
        </Authenticated>

        <Unauthenticated>
          <Reviews>
            {business.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </Reviews>
        </Unauthenticated>
      </div>
    </>
  );
}

function Authenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated && <>{children}</>;
}

function Unauthenticated({ children }: { children: React.ReactNode }) {
  const authenticated = useLoginStatus() === "success";
  return authenticated || <>{children}</>;
}

// function ReviewCardOrWithDelete({ review }: { review: Review }) {
//   const { email } = useProfile();
//
//   if (email !== review.reviewer.email) {
//     return <ReviewCard review={review} />;
//   }
//
//   return (
//     <ReviewCardWithDelete
//       review={review}
//       handleClickDelete={(reviewId: string) => {
//         console.log(reviewId);
//       }}
//     />
//   );
// }
