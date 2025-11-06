import zod from "zod/v3";
import { NavigationPageHome } from "../../components/NavigationPage";
import { BasePage } from "../../components/BasePage";
import { PageTitle } from "../../components/PageTitle";
import { TriangleAlert, X } from "lucide-react";
import { useLocation } from "wouter";
import { useContextUser, useProfile } from "../../stores/user";
import { StatusLoading } from "../../components/StatusLoading";
import { StatusError } from "../../components/StatusError";
import { UserProfile } from "../../types/user-profile";
import { useForm } from "react-hook-form";
import { Form } from "../../components/Form";

export function UserSettings() {
  const [, setLocation] = useLocation();

  return (
    <BasePage>
      <PageTitle title="settings">
        <button className="">
          <X
            className="text-gray-600 size-5"
            onClick={() => setLocation("/my-plazzaa")}
          />
        </button>
      </PageTitle>
      <section className="flex-1 flex flex-col">
        <SettingsForm />
      </section>

      <NavigationPageHome />
    </BasePage>
  );
}

type FormData = Pick<
  UserProfile,
  "name" | "email" | "username" | "telephone" | "gender"
>;

function SettingsForm() {
  const profile = useProfile();
  const { dispatch } = useContextUser();

  const {
    register,
    handleSubmit,
    getFieldState,
    formState: { errors },
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      name: profile.status === "success" ? profile.value.name : "",
      email: profile.status === "success" ? profile.value.email : "",
      username: profile.status === "success" ? profile.value.username : "",
      gender: profile.status === "success" ? profile.value.gender : "",
      telephone: profile.status === "success" ? profile.value.telephone : "",
    },
  });

  if (profile.status === "pending" || profile.status === "initial") {
    return <StatusLoading />;
  }

  if (profile.status === "failure") {
    return <StatusError text="unable to fetch user" />;
  }

  return (
    <Form
      handleSubmit={handleSubmit(async (formData) => {
        console.log("submitting");
        console.log(formData);

        dispatch({ type: "update-profile", profile: formData });
      })}
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="flex justify-between items-center">
          <span className="font-medium text-gray-500 capitalize">name</span>

          {getFieldState("name").invalid && (
            <TriangleAlert className="size-5 text-red-500" />
          )}
        </label>

        <input
          {...register("name", { validate: validateName })}
          id="name"
          type="name"
          placeholder="Enter your name"
          className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.name ? "border-red-300" : "border-gray-300"}
              focus:outline-none ${errors.name ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
        />

        {errors.name && (
          <div className="font-medium text-xs text-red-500">
            name {errors.name.message}!
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="flex justify-between items-center">
          <span className="font-medium text-gray-500 capitalize">email</span>

          {getFieldState("email").invalid && (
            <TriangleAlert className="size-5 text-red-500" />
          )}
        </label>

        <input
          {...register("email", { validate: validateEmail })}
          id="email"
          type="email"
          placeholder="Enter your email"
          className={`
              placeholder:font-medium placeholder:text-gray-300 
              w-full rounded-md px-2 py-2 font-semibold text-gray-600 
              border-2 ${errors.email ? "border-red-300" : "border-gray-300"}
              focus:outline-none ${errors.email ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
        />

        {errors.email && (
          <div className="font-medium text-xs text-red-500">
            email {errors.email.message}!
          </div>
        )}
      </div>

      {/* <div className="flex flex-col gap-2"> */}
      {/*   <label htmlFor="username" className="flex justify-between items-center"> */}
      {/*     <span className="font-medium text-gray-500 capitalize">username</span> */}
      {/**/}
      {/*     {getFieldState("username").invalid && ( */}
      {/*       <TriangleAlert className="size-5 text-red-500" /> */}
      {/*     )} */}
      {/*   </label> */}
      {/**/}
      {/*   <input */}
      {/*     {...register("username", { validate: validateUsername })} */}
      {/*     id="username" */}
      {/*     type="username" */}
      {/*     placeholder="Enter your username" */}
      {/*     className={` */}
      {/*         placeholder:font-medium placeholder:text-gray-300  */}
      {/*         w-full rounded-md px-2 py-2 font-semibold text-gray-600  */}
      {/*         border-2 ${errors.username ? "border-red-300" : "border-gray-300"} */}
      {/*         focus:outline-none ${errors.username ? "focus:border-red-500" : "focus:border-plazzaa-primary"} */}
      {/*       `} */}
      {/*   /> */}
      {/**/}
      {/*   {errors.username && ( */}
      {/*     <div className="font-medium text-xs text-red-500"> */}
      {/*       username {errors.username.message}! */}
      {/*     </div> */}
      {/*   )} */}
      {/* </div> */}

      <div className="flex flex-col gap-2">
        <label htmlFor="gender" className="flex justify-between items-center">
          <span className="font-medium text-gray-500 capitalize">gender</span>

          {getFieldState("telephone").invalid && (
            <TriangleAlert className="size-5 text-red-500" />
          )}
        </label>

        <select
          {...register("gender")}
          id="gender"
          className="text-gray-600 font-semibold bg-white border-2 border-gray-300 rounded-md px-2 py-2"
        >
          <option value="MALE">male</option>
          <option value="FEMALE">female</option>
          <option value="NOT_SPECIFIED">not specified</option>
        </select>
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
              border-2 ${errors.telephone ? "border-red-300" : "border-gray-300"}
              focus:outline-none ${errors.telephone ? "focus:border-red-500" : "focus:border-plazzaa-primary"}
            `}
        />

        {errors.telephone && (
          <div className="font-medium text-xs text-red-500">
            telephone {errors.telephone.message}!
          </div>
        )}
      </div>

      <div>
        <input
          value="save"
          type="submit"
          className="uppercase bg-plazzaa-primary px-4 py-2 text-white font-semibold text-xs rounded-md"
        />
      </div>
    </Form>
  );
}

type Validate = Record<string, (value: string) => string | true>;

function required(v: string): true | string {
  const message = "must not be empty";
  return v !== "" || message;
}

function email(v: string): string | true {
  const parsed = zod.string().email().safeParse(v);
  return parsed.success || "must be valid";
}

function telephone(v: string): string | true {
  const messageCountryCode = "country code must be +234 or +237";
  const messageCameroon = "Cameroon number must be 8 digits long";
  const messageNigeria = "Nigerian number must be 8 digits long";
  if (v.startsWith("+234")) return /^\+234\d{10}/.test(v) || messageNigeria;
  if (v.startsWith("+237")) return /^\+234\d{9}/.test(v) || messageCameroon;
  return messageCountryCode;
}

const validateName = { required };
// const validateUsername: Validate = { required };
const validateEmail: Validate = { required, email };
const validateTelephone: Validate = { required, telephone };
