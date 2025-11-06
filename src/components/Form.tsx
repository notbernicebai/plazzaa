import { Link } from "wouter";
import { StatusError } from "./StatusError.tsx";
import { Eye, EyeOff, Star } from "lucide-react";
import { useState } from "react";
import { invert } from "fp-ts-std/Boolean";

export function Form({
  children,
  handleSubmit,
}: {
  children: React.ReactNode;
  handleSubmit: React.FormEventHandler<HTMLFormElement>;
}) {
  return (
    <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 p-6">
      {children}
    </form>
  );
}

export function FormLogin({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldUsernameOrEmail />
      <FormFieldPassword />
      <FormRedirectResetPassword />

      <div className="flex justify-start">
        <input
          className="bg-plazzaa-primary rounded-md text-sm text-white font-semibold px-4 py-2 capitalize cursor-pointer"
          type="submit"
          value="login"
        />
      </div>

      <div className="flex-1" />
      <FormRedirectRegister />
    </Form>
  );
}

export function FormRegister({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldName />
      <FormFieldUsername />
      <FormFieldEmail />
      <FormFieldPassword />
      <FormFieldTelephone />

      <div className="flex-1" />

      <FormSubmit text="submit" />

      <FormRedirectLogin />
    </Form>
  );
}

export function FormResetToken({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldEmail />

      <FormSubmit text="send token" />
    </Form>
  );
}

export function FormResetPassword({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldEmail />
      <FormFieldPassword />
      <FormFieldOtp />
      <FormSubmit text="reset password" />

      <div className="flex-1" />

      <FormRedirectResetToken />
    </Form>
  );
}
export function FormFeedback({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldName />
      <FormFieldEmail />
      <>
        <FormLabel text="feedback" htmlFor="feedback" />
        <FormInputTextArea
          id="feedback"
          name="feedback"
          placeholder="enter your feedback"
        />
      </>

      <FormSubmit text="submit" />
    </Form>
  );
}

export function FormReview({
  handleSubmit,
}: {
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <Form handleSubmit={handleSubmit}>
      <FormFieldRating />
      <>
        <FormLabel text="review" htmlFor="review" />
        <FormInputTextArea
          id="review"
          name="review"
          placeholder="write your review"
        />
      </>
      <FormSubmit text="submit" />
    </Form>
  );
}

export function FormHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="p-6 bg-plazzaa-primary text-white">
      <h1 className="capitalize text-2xl font-semibold">{title}</h1>
      <div className="h-4" />
      <p className="font-medium text-sm">{subtitle}</p>
    </div>
  );
}

export function FormInputInput({
  id,
  name,
  type,
  placeholder,
}: {
  id: string;
  name: string;
  type: "text" | "password" | "tel" | "email" | "number";
  placeholder: string;
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required={true}
      placeholder={placeholder}
      className="
        placeholder:font-medium placeholder:text-gray-300 
        w-full border-2 border-gray-300 rounded-md px-2 py-2 font-semibold text-plazzaa-primary/75 
        focus:outline-none focus:border-plazzaa-primary/50 focus:placeholder:text-plazzaa-primary/50
      "
    />
  );
}

export function FormInputTextArea({
  id,
  name,
  placeholder,
}: {
  id: string;
  name: string;
  placeholder: string;
}) {
  return (
    <textarea
      id={id}
      name={name}
      required
      placeholder={placeholder}
      className="
        placeholder:font-medium placeholder:text-gray-300 
        focus:outline-none focus:border-plazzaa-primary/50 focus:placeholder:text-plazzaa-primary/50
        flex-1 w-full border-[3px] border-gray-300 rounded-md px-2 py-2  font-semibold text-plazzaa-primary/75 
      "
    />
  );
}

export function FormLabel({
  text,
  htmlFor,
}: {
  text: string;
  htmlFor: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="font-medium text-gray-500 capitalize flex justify-between items-center"
    >
      {text}
    </label>
  );
}

export function FormFieldRating() {
  const [rating, setRating] = useState(0);

  return (
    <div className="">
      <FormLabel text="rating" htmlFor="rating" />
      <div className="h-2" />
      <input
        hidden
        readOnly
        id="rating"
        type="number"
        name="rating"
        value={rating}
      />
      <ul className="flex flex-row gap-1">
        {[1, 2, 3, 4, 5].map((index) => {
          return (
            <li key={index}>
              <button
                onClick={(event) => {
                  event.preventDefault();
                  setRating(index);
                }}
              >
                <Star
                  className={`
                  size-6 stroke-plazzaa-primary 
                  ${index <= rating && "fill-plazzaa-primary"} 
                `}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function FormFieldUsernameOrEmail() {
  return (
    <div>
      <FormLabel text="email" htmlFor="usernameOrEmail" />
      <div className="h-2" />
      <FormInputInput
        type="text"
        id="usernameOrEmail"
        name="usernameOrEmail"
        placeholder="enter your email"
      />
    </div>
  );
}

export function FormFieldUsername() {
  return (
    <div>
      <FormLabel text="username" htmlFor="username" />
      <div className="h-2" />
      <FormInputInput
        id="username"
        name="username"
        type="text"
        placeholder="enter your username"
      />
    </div>
  );
}

export function FormFieldName() {
  return (
    <div>
      <FormLabel text="name" htmlFor="name" />
      <div className="h-2" />
      <FormInputInput
        id="name"
        name="name"
        type="text"
        placeholder="enter your name"
      />
    </div>
  );
}

export function FormFieldEmail() {
  return (
    <div>
      <FormLabel text="email" htmlFor="email" />
      <div className="h-2" />
      <FormInputInput
        id="email"
        name="email"
        type="email"
        placeholder="enter your email"
      />
    </div>
  );
}

export function FormFieldPassword() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <FormLabel text="password" htmlFor="password" />
      <div className="h-2" />

      <div className="relative">
        <FormInputInput
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          placeholder="enter your password"
        />
        <button
          className="absolute top-0 right-0 p-3"
          type="button"
          onClick={() => setVisible(invert)}
        >
          {visible ? (
            <Eye className="text-gray-300 size-5" />
          ) : (
            <EyeOff className="text-gray-300 size-5" />
          )}
        </button>
      </div>
    </div>
  );
}

export function FormFieldTelephone() {
  return (
    <div>
      <FormLabel text="telephone" htmlFor="telephone" />
      <div className="h-2" />
      <FormInputInput
        type="tel"
        id="telephone"
        name="telephone"
        placeholder="(+234)"
      />
    </div>
  );
}

export function FormFieldOtp() {
  return (
    <div>
      <FormLabel text="one time token" htmlFor="otpCode" />
      <div className="h-2" />
      <FormInputInput
        type="number"
        id="otpCode"
        name="otpCode"
        placeholder="enter token"
      />
    </div>
  );
}

export function FormSubmit({ text }: { text: string }) {
  return (
    <div className="flex justify-start">
      <input
        className="bg-plazzaa-primary rounded-md text-sm text-white font-semibold px-4 py-2 capitalize cursor-pointer"
        type="submit"
        value={text}
      />
    </div>
  );
}

function FormRedirectRegister() {
  return (
    <div className="text-gray-500 text-sm font-medium">
      Don't have an account?{" "}
      <Link href="/register" className="text-plazzaa-primary">
        Register here
      </Link>
    </div>
  );
}

function FormRedirectResetPassword() {
  return (
    <div className="text-gray-500 text-sm font-medium">
      Forgot your password?{" "}
      <Link href="/reset-token" className="text-plazzaa-primary">
        Reset here
      </Link>
    </div>
  );
}

function FormRedirectResetToken() {
  return (
    <div className="text-gray-500 text-sm font-medium">
      Not working?{" "}
      <Link href="/reset-token" className="text-plazzaa-primary">
        Resend Token
      </Link>
    </div>
  );
}

function FormRedirectLogin() {
  return (
    <div className="text-gray-500 text-sm font-medium px-6">
      Already have an account?{" "}
      <Link to="/login" className="text-plazzaa-primary">
        Login here
      </Link>
    </div>
  );
}

export function FormRetryLink({ text, href }: { text: string; href: string }) {
  return (
    <div className="p-6 flex flex-col flex-1">
      <StatusError text={text} />
      <a
        href={href}
        className="text-center w-full bg-plazzaa-primary rounded-md text-lg text-white font-semibold p-4 capitalize cursor-pointer"
      >
        try again
      </a>
    </div>
  );
}

export function FormRetry({
  text,
  handleClickRetry,
}: {
  text: string;
  handleClickRetry: () => void;
}) {
  return (
    <div className="p-6 flex flex-col flex-1">
      <StatusError text={text} />
      <button
        onClick={handleClickRetry}
        className="w-full bg-plazzaa-primary rounded-md text-lg text-white font-semibold p-4 capitalize cursor-pointer"
      >
        try again
      </button>
    </div>
  );
}
