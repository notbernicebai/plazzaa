import zod from "zod/v3";
import { Link } from "wouter";
import { useState } from "react";

import { login, register as registerUser } from "../../api";

import { useForm } from "react-hook-form";
import { BasePage } from "../../components/BasePage";
import { Form, FormHero, FormRetryLink } from "../../components/Form";
import { NavigationPageLogin } from "../../components/NavigationPage";
import { Eye, EyeOff, LoaderCircle, TriangleAlert } from "lucide-react";
import { useBaseUrl } from "../../stores/env";
import { FormFieldChooseCountryCode, FormFieldErrors } from "./register/form";
import { parsePhoneNumber } from "awesome-phonenumber";

import { type Option } from "fp-ts/Option";
import * as option from "fp-ts/Option";
import { constant, constUndefined, pipe } from "fp-ts/function";
import { useContextAuth } from "../../stores/auth";

type FormData = {
  name: string;
  email: string;
  username: string;
  password: string;
  telephone: string;
  telephoneV2: string;
};

type SubmissionError =
  | { tag: "ErrorEmailTaken"; email: string }
  | { tag: "ErrorLogin" }
  | { tag: "ErrorUnknown" };

export function RegisterV2() {
  const baseUrl = useBaseUrl();
  const { dispatch } = useContextAuth();

  const [isLoginSuccessful, setIsLoginSuccessful] = useState<Option<boolean>>(
    option.none,
  );
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submissionError, setSubmissionError] = useState<
    Option<SubmissionError>
  >(option.none);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    getFieldState,
    formState: { errors },
    setError,
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      username: "",
      password: "",
      telephone: "",
      telephoneV2: "",
    },
  });

  console.log(JSON.stringify(isLoginSuccessful));

  // useEffect(() => {
  //   if (option.isSome(isLoginSuccessful) && isLoginSuccessful) {
  //     console.log("redirecting");
  //     setLocation("/discover");
  //     return;
  //   }
  //   console.log("not redirecting");
  // }, [option.isSome(isLoginSuccessful) && isLoginSuccessful]);

  if (option.isSome(isLoginSuccessful) && !isLoginSuccessful) {
    return (
      <BasePage>
        <FormHero title="register" subtitle="Create an account with us" />
        <FormRetryLink
          text="Your registration successful, however we couldn't log you in. Please try agian later"
          href="/login"
        />
        <NavigationPageLogin />
      </BasePage>
    );
  }

  return (
    <BasePage>
      <FormHero title="register" subtitle="Create an account with us" />
      <Form
        handleSubmit={handleSubmit((formData) => {
          setIsSubmitting(true);
          const regionCode = "NG";
          const p = parsePhoneNumber(formData.telephone, { regionCode });
          if (!p.valid) throw "impossible";
          const formatted = p.number.international;

          registerUser(baseUrl, {
            name: formData.name.trim(),
            email: formData.email.trim(),
            username: formData.email.trim(),
            password: formData.password,
            telephone: formatted,
          })
            .then(() => {
              login(baseUrl, {
                usernameOrEmail: formData.email.trim(),
                password: formData.password,
              })
                .then((jwtData) => {
                  setIsSubmitting(false);
                  setIsLoginSuccessful(option.some(true));
                  dispatch({ type: "login-manual", jwtData });
                  location.replace("/discover");
                })
                .catch(() => {
                  setIsLoginSuccessful(option.some(false));
                  setSubmissionError(option.some({ tag: "ErrorLogin" }));
                });
            })
            .catch((error) => {
              setIsSubmitting(false);
              if (error === "conflict") {
                const tag = "ErrorEmailTaken";
                const email = formData.email.trim();
                setSubmissionError(option.some({ tag, email }));
                setError(
                  "email",
                  { type: "custom", message: "Email already taken" },
                  { shouldFocus: true },
                );
                return;
              }
            });
        })}
      >
        {pipe(
          submissionError,
          option.filter(({ tag }) => tag === "ErrorUnknown"),
          option.foldW(
            constUndefined,
            constant(
              <div className="text-left flex justify-center items-center gap-2 py-1 px-2 bg-red-50 rounded-md">
                <span className="text-red-500 font-semibold">
                  Something went wrong, please try again!
                </span>
              </div>,
            ),
          ),
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="flex justify-between items-center">
            <span className="font-medium text-gray-500 capitalize">email</span>

            {getFieldState("email").invalid && (
              <TriangleAlert className="size-5 text-red-500" />
            )}
          </label>

          <input
            {...register("email", {
              validate: validateEmail,
            })}
            id="email"
            type="email"
            placeholder="Enter your email"
            className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.email ? "border-red-300" : "border-gray-200"}
              focus:outline-none ${errors.email ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
          />

          {errors.email?.message && (
            <FormFieldErrors errors={[errors.email.message]} />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="flex justify-between items-center">
            <span className="font-medium text-gray-500 capitalize">name</span>

            {getFieldState("name").invalid && (
              <TriangleAlert className="size-5 text-red-500" />
            )}
          </label>

          <input
            {...register("name", {
              validate: validateName,
            })}
            id="name"
            type="name"
            placeholder="Enter your name"
            className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.name ? "border-red-300" : "border-gray-200"}
              focus:outline-none ${errors.name ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
          />

          {errors.name?.message && (
            <FormFieldErrors errors={[errors.name.message]} />
          )}
        </div>

        {/* <div className="flex flex-col gap-2"> */}
        {/*   <label */}
        {/*     htmlFor="username" */}
        {/*     className="flex justify-between items-center" */}
        {/*   > */}
        {/*     <span className="font-medium text-gray-500 capitalize"> */}
        {/*       username */}
        {/*     </span> */}
        {/**/}
        {/*     {getFieldState("username").invalid && ( */}
        {/*       <TriangleAlert className="size-5 text-red-500" /> */}
        {/*     )} */}
        {/*   </label> */}
        {/**/}
        {/*   <input */}
        {/*     {...register("username", { */}
        {/*       validate: validateUsername, */}
        {/*     })} */}
        {/*     id="username" */}
        {/*     type="username" */}
        {/*     placeholder="Enter your username" */}
        {/*     className={` */}
        {/*       placeholder:font-medium placeholder:text-gray-300  */}
        {/*       w-full rounded-md px-2 py-2 font-semibold text-gray-600  */}
        {/*       border-2 ${errors.username ? "border-red-300" : "border-gray-200"} */}
        {/*       focus:outline-none ${errors.username ? "focus:border-red-500" : "focus:border-plazzaa-primary"} */}
        {/*     `} */}
        {/*   /> */}
        {/**/}
        {/*   {errors.username?.message && ( */}
        {/*     <FormFieldErrors errors={[errors.username.message]} /> */}
        {/*   )} */}
        {/* </div> */}

        <div className="flex flex-col gap-2">
          <label
            htmlFor="password"
            className="flex justify-between items-center"
          >
            <span className="font-medium text-gray-500 capitalize">
              password
            </span>

            {getFieldState("password").invalid && (
              <TriangleAlert className="size-5 text-red-500" />
            )}
          </label>

          <div className="relative">
            <button
              onClick={(event) => {
                event.preventDefault();
                setPasswordVisible(!passwordVisible);
              }}
              className="h-full flex justify-center items-center absolute p-2 font-semibold border-2 border-white/0 right-0"
            >
              {passwordVisible ? (
                <Eye className="size-5 text-gray-400" />
              ) : (
                <EyeOff className="size-5 text-gray-400" />
              )}
            </button>
            <input
              {...register("password", {
                validate: validatePassword,
              })}
              id="password"
              type={passwordVisible ? "text" : "password"}
              placeholder="Enter your password"
              className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.password ? "border-red-300" : "border-gray-200"}
              focus:outline-none ${errors.password ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
            />
          </div>
          {errors.password?.message && (
            <FormFieldErrors errors={[errors.password.message]} />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="telephone"
            className="flex justify-between items-center"
          >
            <span className="font-medium text-gray-500 capitalize">
              telephone
            </span>

            {getFieldState("telephone").invalid && (
              <TriangleAlert className="size-5 text-red-500" />
            )}
          </label>

          <div className="flex flex-row gap-2 justify-between">
            <FormFieldChooseCountryCode />

            <input
              {...register("telephone", {
                validate: validateTelephone,
              })}
              id="telephone"
              type="telephone"
              placeholder="Enter your telephone"
              className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.telephone ? "border-red-300" : "border-gray-200"}
              focus:outline-none ${errors.telephone ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
            />
          </div>

          {errors.telephone?.message && (
            <FormFieldErrors errors={[errors.telephone.message]} />
          )}
        </div>

        <div className="flex justify-end">
          {/*   className="bg-plazzaa-primary rounded-md text-sm text-white font-semibold px-4 py-2 capitalize cursor-pointer" */}
          {/*   type="submit" */}
          {/*   value="register" */}
          {/* /> */}
          <button
            className="
                  flex items-center justify-center w-24 
                  bg-plazzaa-primary rounded-md text-sm text-white 
                  font-semibold px-4 py-2 capitalize cursor-pointer
                  "
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <LoaderCircle className="animate-spin size-5" />
            ) : (
              "register"
            )}
          </button>
        </div>
      </Form>

      <div className="p-6 text-gray-500 text-sm font-medium">
        Already have an account?{" "}
        <Link href="/login" className="text-plazzaa-primary">
          Login here
        </Link>
      </div>

      <NavigationPageLogin />
    </BasePage>
  );
}

type Validate = Record<string, (value: string) => string | true>;

function required(v: string): true | string {
  const message = "must not be empty";
  return v !== "" || message;
}

function digit(v: string): true | string {
  const message = "must contain at least one digit";
  return /[0-9]/.test(v) || message;
}

function symbol(v: string): string | true {
  const message = "must contain at least one symbol";
  return /[^a-zA-Z0-9\s]/.test(v) || message;
}

function uppercase(v: string): string | true {
  const message = "must contain at least one uppercase letter";
  return /[A-Z]/.test(v) || message;
}

function lowercase(v: string): string | true {
  const message = "must contain at least one lowercase letter";
  return /[a-z]/.test(v) || message;
}

function length2(n: number) {
  return function (v: string) {
    const message = `must be ${n} characters or longer`;
    return n <= v.length || message;
  };
}

function length(v: string): string | true {
  const message = "must be 10 characters or longer";
  return 10 <= v.length || message;
}

function email(v: string): string | true {
  const parsed = zod.string().email().safeParse(v);
  return parsed.success || "must be a valid email";
}

// function telephone(v: string): string | true {
//   const messageCountryCode = "country code must be +234 or +237";
//   const messageCameroon = "Cameroon number must be 9 digits long";
//   const messageNigeria = "Nigerian number must be 10 digits long";
//   if (v.startsWith("+234")) return /^\+234\d{10}/.test(v) || messageNigeria;
//   if (v.startsWith("+237")) return /^\+237\d{9}/.test(v) || messageCameroon;
//   return messageCountryCode;
// }
//
function telephone2(v: string): string | true {
  const regionCode = "NG";
  const parsed = parsePhoneNumber(v, { regionCode });
  return parsed.valid || "Must be a valid Nigerian number";
}

function excludeWhitespace(v: string): string | true {
  const regex = /^\S+$/g;
  const message = "password cannot contain any whitespace";
  return regex.test(v) || message;
}

const validateName = { required, length: length2(2) };
// const validateUsername: Validate = { required };
const validateEmail: Validate = { required, email };
const validateTelephone: Validate = { required, telephone2 };
const validatePassword: Validate = {
  required,
  digit,
  symbol,
  uppercase,
  lowercase,
  length,
  excludeWhitespace,
};
