import { ButtonBadge } from "@/components/button"
import { Icon } from "@/components/icon"
import { LinkBadge } from "@/components/link"
import {
  EyeIcon,
  EyeOffIcon,
  LoaderCircleIcon,
  RefreshCwIcon,
  Undo2Icon,
} from "lucide-react"
import type { ComponentProps } from "react"

type FieldPasswordToggleProps = {
  visible: boolean
  onVisibleChange: (pressed: boolean) => void
}

export function TogglePassword({
  visible: visible,
  onVisibleChange,
}: FieldPasswordToggleProps) {
  return (
    <button
      onClick={() => onVisibleChange(!visible)}
      type="button"
      className="cursor-pointer"
    >
      {visible ? (
        <Icon color="neutral" icon={EyeIcon} size="md" />
      ) : (
        <Icon color="neutral" icon={EyeOffIcon} size="md" />
      )}
    </button>
  )
}

export function Login() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Login
    </ButtonBadge>
  )
}
export function ShareYourFeedback() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Share your feedback!
    </ButtonBadge>
  )
}

export function ShareYourExperience() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Share your experience!
    </ButtonBadge>
  )
}

export function SignOut() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Yes, Sign Out
    </ButtonBadge>
  )
}

export function SignOutAbort() {
  return (
    <LinkBadge href="/user/profile" color="neutral" size="lg">
      No, Stay Signed In
    </LinkBadge>
  )
}

export function SignIn() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Sign In
    </ButtonBadge>
  )
}

export function SignUp() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Sign Up
    </ButtonBadge>
  )
}

export function TryAgain({ ...props }: ComponentProps<"button">) {
  return (
    <ButtonBadge {...props} type="submit" color="red" size="lg">
      Try Again
      <RefreshCwIcon className="size-5" />
    </ButtonBadge>
  )
}

export function Pending() {
  return (
    <ButtonBadge type="button" color="purple" size="lg">
      <LoaderCircleIcon className="animate-spin size-6" />
    </ButtonBadge>
  )
}
export function BackToHome({ ...props }: ComponentProps<"button">) {
  return (
    <ButtonBadge {...props} type="button" color="purple" size="lg">
      Back to Home
      <Undo2Icon className="size-5" />
    </ButtonBadge>
  )
}

export function SignOutSuccess() {
  return (
    <LinkBadge href="/discover" color="purple" size="lg">
      Discover Plazzaa
    </LinkBadge>
  )
}

export function SignInSuccess({ ...props }: ComponentProps<"button">) {
  return (
    <ButtonBadge {...props} type="button" color="purple" size="lg">
      Welcome Back!
    </ButtonBadge>
  )
}

export function AccountCreated({ ...props }: ComponentProps<"button">) {
  return (
    <ButtonBadge {...props} type="button" color="purple" size="lg">
      Account Created!
    </ButtonBadge>
  )
}

export function SaveChanges() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Save Changes
    </ButtonBadge>
  )
}

export function Saved() {
  return (
    <LinkBadge href="/user/profile" color="purple" size="lg">
      Done!
    </LinkBadge>
  )
}

export function Proceed() {
  return (
    <LinkBadge href="/auth/password/reset" color="purple" size="lg">
      Proceed
    </LinkBadge>
  )
}

export function Send() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Send Code
    </ButtonBadge>
  )
}

export function Resend() {
  return (
    <ButtonBadge type="submit" color="white" size="lg">
      Resend Code
    </ButtonBadge>
  )
}

export function ResetPassword() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Reset Password
    </ButtonBadge>
  )
}

export function PasswordResetSuccess() {
  return (
    <LinkBadge href="/auth/sign-in" color="purple" size="lg">
      Password Reset!
    </LinkBadge>
  )
}

export function Continue() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Continue
    </ButtonBadge>
  )
}
export function Done() {
  return (
    <ButtonBadge type="submit" color="purple" size="lg">
      Done
    </ButtonBadge>
  )
}
