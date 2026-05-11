import * as Lucide from "lucide-react"
import * as React from "react"

import { Form } from "@base-ui/react/form"
import { Field } from "@base-ui/react/field"
import { Input } from "@base-ui/react/input"
import { RadioGroup } from "@base-ui/react/radio-group"
import { Radio } from "@base-ui/react/radio"
import { Fieldset } from "@base-ui/react/fieldset"
import { Autocomplete } from "@base-ui/react/autocomplete"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"

import { useBusinesses } from "@/features/business/stores"
import { ICONS } from "@/config"

import * as BusinessUtils from "@/utils/business"
import { Checkbox } from "@base-ui/react/checkbox"

export default function AddPlace() {
  const businesses = useBusinesses()

  const [previewImage, setPreviewImage] = React.useState<null | string>(null)
  const imageInputRef = React.useRef<null | HTMLInputElement>(null)

  return (
    <Page>
      {RemoteData.fold(businesses, {
        onInitial: () => <></>,
        onFailure: () => {
          return (
            <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              error
            </div>
          )
        },
        onPending: () => {
          return (
            <div className="animate-pulse h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          )
        },
        onSuccess: (businesses) => {
          return (
            <Form
              className="p-6 flex flex-col"
              onFormSubmit={(formData) => {
                console.log(formData)
              }}
            >
              <header>
                <h1 className="mb-4 tracking-tight leading-tight font-black text-2xl text-neutral-900">
                  Add a place
                </h1>

                <article className="border-2 border-neutral-500 rounded-md grid grid-cols-[min-content_auto] gap-4 p-4">
                  <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative">
                    <img
                      src={previewImage ?? "/images/arboreal-bridge.jpg"}
                      className="size-full absolute top-0 left-0 object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-col py-2 justify-center">
                    <p className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
                      1. Business details
                    </p>
                    <p className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
                      2. Contact and address
                    </p>
                    <p className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
                      3. Personal information
                    </p>
                  </div>
                </article>
              </header>

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Business details
              </h2>

              <div className="h-8" />

              <Field.Root name="name" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Business name
                </Field.Label>

                <div className="h-4" />

                <Input
                  required
                  type="text"
                  name="name"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                />

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  Name - This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="category" className="flex flex-col">
                <Fieldset.Root render={<RadioGroup required />}>
                  <Fieldset.Legend className="text-base font-semibold text-neutral-800 tracking-tight">
                    What category does it fall in?
                  </Fieldset.Legend>

                  <div className="h-4" />

                  <div className="flex flex-row flex-wrap gap-2">
                    {["Food", "Activities", "Beauty", "Nightlife", "Stays"].map(
                      (category) => {
                        const Icon = ICONS[category] ?? ICONS["default"]
                        return (
                          <Field.Item key={category}>
                            <Field.Label>
                              <Radio.Root
                                value={category}
                                className="bg-neutral-50 px-3 py-2 rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border outline outline-transparent border-neutral-500 data-checked:outline-neutral-800 data-checked:border-neutral-800 data-checked:bg-neutral-100"
                              >
                                <Icon className="size-4 stroke-neutral-800" />
                                <span className="text-sm text-neutral-800 font-normal">
                                  {category}
                                </span>
                              </Radio.Root>
                            </Field.Label>
                          </Field.Item>
                        )
                      },
                    )}
                  </div>

                  <div className="h-2" />

                  <Field.Error className="text-xs text-red-700">
                    This field is required
                  </Field.Error>
                </Fieldset.Root>
              </Field.Root>

              <div className="h-10" />

              <Field.Root
                name="image"
                className="flex flex-col"
                validationMode="onChange"
                validate={(_value) => {
                  const file = imageInputRef?.current?.files?.[0]
                  if (file == undefined) {
                    setPreviewImage(null)
                    return null
                  }

                  const SIZE_MAX = 3 * 1024 * 1024
                  if (SIZE_MAX < file.size) {
                    setPreviewImage(null)
                    return "The selected image is too large"
                  }

                  const reader = new FileReader()

                  reader.addEventListener("load", () => {
                    if (typeof reader.result === "string") {
                      setPreviewImage(reader.result)
                      return undefined
                    }
                  })

                  reader.readAsDataURL(file)

                  return null
                }}
              >
                <Field.Label>
                  <span className="text-base font-semibold text-neutral-800 tracking-tight">
                    Add a photo
                  </span>

                  <div className="h-4" />

                  <Input
                    name="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    aria-hidden
                    ref={imageInputRef}
                  />

                  {previewImage && (
                    <div className="border-2 border-neutral-400 h-50 bg-neutral-50 rounded-md relative overflow-hidden">
                      <img
                        src={previewImage}
                        className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 h-9/10 object-center object-contain rounded-md"
                      />
                      <div className="flex flex-row justify-end gap-1 absolute bottom-0 right-0 p-2">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.preventDefault()
                            event.stopPropagation()
                            setPreviewImage(null)
                          }}
                          className="flex items-center justify-center size-8 bg-white border border-neutral-700 rounded-full"
                        >
                          <Lucide.Trash className="size-4 stroke-neutral-800 stroke-3" />
                        </button>
                        <div className="flex items-center justify-center size-8 bg-white border border-neutral-700 rounded-full">
                          <Lucide.Edit className="size-4 stroke-neutral-800 stroke-3" />
                        </div>
                      </div>
                    </div>
                  )}

                  {!previewImage && (
                    <div
                      className="
                      p-3 h-50 rounded-md
                      bg-neutral-50 border-2 border-neutral-400 
                      flex flex-col gap-1 items-center justify-center
                    "
                    >
                      <Lucide.ImagePlus className="size-6 stroke-neutral-800" />
                      <p className="text-neutral-800 font-medium text-sm">
                        Upload photo
                      </p>
                    </div>
                  )}
                </Field.Label>

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  The selected image is too large
                </Field.Error>
              </Field.Root>

              <div className="h-4" />

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Contact and address
              </h2>

              <div className="h-10" />

              <Field.Root name="street" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Street
                </Field.Label>

                <div className="h-4" />

                <Input
                  required
                  type="text"
                  name="street"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                />

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  Street - This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-8" />

              <div className="grid grid-cols-2 gap-2">
                <Field.Root name="city" className="flex flex-col">
                  <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                    City
                  </Field.Label>

                  <div className="h-4" />

                  <Autocomplete.Root
                    name="city"
                    required
                    items={BusinessUtils.getCities(businesses)}
                    openOnInputClick={true}
                    mode="both"
                  >
                    <Autocomplete.Input
                      type="text"
                      className="
                        p-3 rounded-md text-sm
                        text-neutral-800 placeholder:text-neutral-600
                        bg-neutral-50 outline-none border-2 border-neutral-400
                        data-invalid:border-red-700 data-focused:border-neutral-800
                      "
                    />
                    <Autocomplete.Portal>
                      <Autocomplete.Positioner align="start" sideOffset={4}>
                        <Autocomplete.Popup className="data-empty:hidden w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-1 py-2">
                          <Autocomplete.List>
                            {(item: string) => {
                              return (
                                <Autocomplete.Item
                                  key={item}
                                  className="text-sm text-neutral-600 px-2 py-2 data-highlighted:bg-neutral-200  data-highlighted:text-neutral-800  rounded-md"
                                  value={item}
                                >
                                  {item}
                                </Autocomplete.Item>
                              )
                            }}
                          </Autocomplete.List>
                        </Autocomplete.Popup>
                      </Autocomplete.Positioner>
                    </Autocomplete.Portal>
                  </Autocomplete.Root>

                  <div className="h-2" />

                  <Field.Error className="text-xs text-red-700">
                    City - This field is required
                  </Field.Error>
                </Field.Root>

                <Field.Root name="town" className="flex flex-col">
                  <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                    Town
                  </Field.Label>

                  <div className="h-4" />

                  <Autocomplete.Root
                    name="town"
                    required
                    items={BusinessUtils.getTowns(businesses)}
                    openOnInputClick={true}
                    mode="both"
                  >
                    <Autocomplete.Input
                      type="text"
                      className="
                        p-3 rounded-md text-sm
                        text-neutral-800 placeholder:text-neutral-600
                        bg-neutral-50 outline-none border-2 border-neutral-400
                        data-invalid:border-red-700 data-focused:border-neutral-800
                      "
                    />
                    <Autocomplete.Portal>
                      <Autocomplete.Positioner align="start" sideOffset={4}>
                        <Autocomplete.Popup className="data-empty:hidden w-(--anchor-width) max-h-[calc(var(--available-height)-24px)] bg-white border border-neutral-400 rounded-md shadow-md px-1 py-1 overflow-hidden">
                          <Autocomplete.List>
                            {(item: string) => {
                              return (
                                <Autocomplete.Item
                                  key={item}
                                  className="text-sm text-neutral-600 px-2 py-2 data-highlighted:bg-neutral-200  data-highlighted:text-neutral-800  rounded-md"
                                  value={item}
                                >
                                  {item}
                                </Autocomplete.Item>
                              )
                            }}
                          </Autocomplete.List>
                        </Autocomplete.Popup>
                      </Autocomplete.Positioner>
                    </Autocomplete.Portal>
                  </Autocomplete.Root>

                  <div className="h-2" />

                  <Field.Error className="text-xs text-red-700">
                    Town - This field is required
                  </Field.Error>
                </Field.Root>
              </div>

              <div className="h-8" />

              <Field.Root name="telephone" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Phone number
                </Field.Label>

                <div className="h-4" />

                <Input
                  type="tel"
                  name="telephone"
                  className="
                      p-3 rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400 focus:border-neutral-800
                    "
                />
              </Field.Root>

              <div className="h-12" />
              <div className="h-px bg-neutral-200" />
              <div className="h-10" />

              <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
                Personal Information
              </h2>

              <div className="h-10" />

              <Field.Root name="user_name" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Name
                </Field.Label>

                <div className="h-4" />

                <Input
                  required
                  type="text"
                  name="user_name"
                  autoComplete="name"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                />

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  Name - This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="user_telephone" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Phone number
                </Field.Label>

                <div className="h-4" />

                <Input
                  required
                  type="tel"
                  name="user_telephone"
                  autoComplete="tel"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                />

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  Phone number - This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="user_email" className="flex flex-col">
                <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                  Email address
                </Field.Label>

                <div className="h-4" />

                <Input
                  required
                  type="email"
                  name="user_email"
                  autoComplete="email"
                  className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                />

                <div className="h-2" />

                <Field.Error className="text-xs text-red-700">
                  Email address - This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="representative">
                <Field.Label className="">
                  <span className="font-semibold text-neutral-800 text-base leading-tight">
                    Are you an owner, employee, or official representative of
                    this place?
                  </span>

                  <div className="h-4" />

                  <div className="flex items-center gap-2">
                    <Checkbox.Root className="border-2 border-neutral-500 rounded-xs bg-neutral-50 size-5 flex items-center justify-center data-checked:bg-neutral-800 data-checked:border-neutral-800">
                      <Checkbox.Indicator
                        className="stroke-white"
                        render={<Lucide.Check />}
                      />
                    </Checkbox.Root>
                    <p className="text-sm text-neutral-700">
                      Yes! I am a representative.
                    </p>
                  </div>
                </Field.Label>
              </Field.Root>

              <div className="h-16" />

              <button
                type="submit"
                className="text-sm whitespace-nowrap bg-neutral-900 py-4 px-6 font-medium text-white rounded-s-full rounded-e-full"
              >
                Submit
              </button>

              <div className="h-16" />
            </Form>
          )
        },
      })}
    </Page>
  )
}
