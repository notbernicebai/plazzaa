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

export function SignUpFailureEmailTaken() {
  return (
    <Information.Root color="red">
      <Information.Title>Account Already Exists</Information.Title>
      <Information.Content>
        This email is already registered. Please sign in or use a different
        email address.
      </Information.Content>
    </Information.Root>
  )
}

export function SignUpFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Account Creation Failed.</Information.Title>
      <Information.Content>
        We couldn't sign you up. Please verify your details or try again in a
        few moments.
      </Information.Content>
    </Information.Root>
  )
}

export function SignUpSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>
        Congratulations! Your account is ready!
      </Information.Title>
      <Information.Content>
        Welcome aboard your account has been created successfully. Hang tight
        for just a moment while we log you in and get your personalized
        recommendations ready.
      </Information.Content>
    </Information.Root>
  )
}

export function SignInFailureEmailNotFound() {
  return (
    <Information.Root color="red">
      <Information.Title>Account Not Found.</Information.Title>
      <Information.Content>
        We couldn't find an account with that email address. Please check for
        typos or create a new account.
      </Information.Content>
    </Information.Root>
  )
}

export function SignInFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Sign In Failed.</Information.Title>
      <Information.Content>
        We couldn't sign you in. Please verify your details or try again in a
        few moments.
      </Information.Content>
    </Information.Root>
  )
}

export function SignInSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Sign In Complete</Information.Title>
      <Information.Content>
        Glad to have you back. Hang tight for just a moment while we log you in
        and get your personalized recommendations ready.
      </Information.Content>
    </Information.Root>
  )
}

export function SignOutFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Couldn't Sign Out</Information.Title>
      <Information.Content>
        We couldn't log you out right now. You are still signed in, so your
        account remains active. Please check your connection and try again.
      </Information.Content>
    </Information.Root>
  )
}

export function SignOutSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Signed Out Successfully</Information.Title>
      <Information.Content>
        You've been signed out, but the exploration continues. Feel free to
        browse businesses, find new places to go, and discover local gems as a
        guest.
      </Information.Content>
    </Information.Root>
  )
}

export function EditProfileFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Couldn't Update Profile.</Information.Title>
      <Information.Content>
        Something went wrong while saving your profile. Please check your
        connection or refresh the page and try again
      </Information.Content>
    </Information.Root>
  )
}

export function EditProfileSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Profile Updated.</Information.Title>
      <Information.Content>
        Your changes have been saved successfully. Your new profile details are
        now live.
      </Information.Content>
    </Information.Root>
  )
}

export function VerifcationCodeSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Verification Code Sent</Information.Title>
      <Information.Content>
        A one-time code has been sent to your inbox. Once you have received it,
        click the "Proceed" button below to continue.
      </Information.Content>
    </Information.Root>
  )
}

export function VerifcationCodeFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Couldn't Send Code</Information.Title>
      <Information.Content>
        We were unable to send the verification email right now. Please check
        your connection or refresh the page and try again.
      </Information.Content>
    </Information.Root>
  )
}

export function PasswordResetSuccess() {
  return (
    <Information.Root color="green">
      <Information.Title>Password Reset Successful</Information.Title>
      <Information.Content>
        Your password has been updated. You can now use your new password to
        sign in.
      </Information.Content>
    </Information.Root>
  )
}

export function PasswordResetFailure() {
  return (
    <Information.Root color="red">
      <Information.Title>Reset Failed</Information.Title>
      <Information.Content>
        We couldn't reset your password. Please check that your verification
        code is correct and hasn't expired, then try again.
      </Information.Content>
    </Information.Root>
  )
}
