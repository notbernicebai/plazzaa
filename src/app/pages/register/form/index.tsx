import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FormFieldWrapper({ children }: { children: React.ReactNode }) {
  return <div className="relative flex flex-col gap-2">{children}</div>;
}

export function FormFieldChooseCountryCode() {
  return (
    <div className="border-2 border-stone-200 aspect-[1.5] cursor-pointer bg-stone-100 rounded-md p-2 pr-2 gap-1 flex justify-between items-center">
      <div className="grow rounded-full p-0.5 flex justify-center items-center h-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          id="flag-icons-ng"
          viewBox="0 0 640 480"
          className="size-6"
        >
          <g fillRule="evenodd" strokeWidth="1pt">
            <path fill="#fff" d="M0 0h640v480H0z" />
            <path fill="#008753" d="M426.6 0H640v480H426.6zM0 0h213.3v480H0z" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function FormFieldInput({
  name,
  inputType,
  value,
  handleChange,
  invalid,
}: {
  name: string;
  inputType: string;
  invalid: boolean;
  value: string;
  handleChange: (v: string) => void;
}) {
  return (
    <input
      id={name}
      type={inputType}
      name={name}
      value={value}
      placeholder={`Enter your ${name.toLowerCase()}`}
      onChange={(event) => handleChange(event.target.value)}
      className={`
        grow border-2 
        w-full rounded-md px-2 py-2 font-medium text-stone-500 
        placeholder:font-medium placeholder:text-stone-300 
        focus:outline-none
        ${invalid ? "border-red-300  focus:border-red-400" : "border-stone-200  focus:border-stone-200"}
      `}
    />
  );
}

export function FormFieldInput2({
  name,
  onChange,
  onBlur,
  ref,
  inputType,
  invalid,
}: {
  name: string;
  onChange: any;
  onBlur: any;
  ref: any;
  inputType: string;
  invalid: boolean;
}) {
  return (
    <input
      id={name}
      type={inputType}
      name={name}
      placeholder={`Enter your ${name.toLowerCase()}`}
      onChange={onChange}
      onBlur={onBlur}
      ref={ref}
      className={`
        grow border-2 
        w-full rounded-md px-2 py-2 font-medium text-stone-500 
        placeholder:font-medium placeholder:text-stone-300 
        focus:outline-none
        ${invalid ? "border-red-300  focus:border-red-400" : "border-stone-200  focus:border-stone-200"}
      `}
    />
  );
}

export function FormFieldLabel({ name }: { name: string }) {
  return (
    <label htmlFor={name} className="flex justify-between items-center">
      <span className="font-medium text-stone-500 capitalize">{name}</span>
    </label>
  );
}

export function FormFieldErrors({ errors }: { errors: string[] }) {
  const [expanded, setExpanded] = useState(false);

  if (errors.length === 0) {
    return;
  }

  const [first, ...rest] = errors;

  return (
    <button
      type="button"
      onClick={() => setExpanded(!expanded)}
      className="text-left flex justify-between items-start gap-1 py-1 px-2 bg-red-50 rounded-xs"
    >
      <div className="grow flex flex-col gap-1">
        <span key={first} className="text-xs text-red-500 font-semibold">
          {first}*
        </span>
        {expanded &&
          rest.map((error) => {
            return (
              <span key={error} className="text-xs text-red-500 font-semibold">
                {error}*
              </span>
            );
          })}
      </div>
      {rest.length !== 0 && (
        <div className="text-red-500 text-xs font-semibold flex">
          <span className="">({rest.length + 1})</span>
          {expanded ? (
            <ChevronUp className="size-5" />
          ) : (
            <ChevronDown className="size-5" />
          )}
        </div>
      )}
    </button>
  );
}
