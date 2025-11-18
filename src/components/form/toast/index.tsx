import * as Information from "@/components/card/information"

export function FeedbackSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Thank you for your feedback!</Information.Title>
      <Information.Content>
        We really appreciate you taking the time to share your thoughts. Your
        feedback is vital and helps us make Plazzaa even better for everyone.
      </Information.Content>
    </Information.Root>
  )
}

export function FeedbackFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Oops! Something went wrong.</Information.Title>
      <Information.Content>
        We couldn't submit your feedback right now. Your thoughts are important
        to us, so please try again in a little bit.
      </Information.Content>
    </Information.Root>
  )
}
