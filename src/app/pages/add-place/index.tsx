import * as Lucide from "lucide-react"
import * as Wouter from "wouter"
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
import { useAddedPlaces } from "@/stores/added-places"
import { analytics } from "@/api/analytics"

type AddedPlace = {
  id: string
  name: string
  category: string
  logo: string
  telephone: string
  street: string
  city: string
  town: string
  user_name: string
  user_email: string
  user_telephone: string
  user_representative: boolean
  timestamp: number
}

export default function AddPlace() {
  const businesses = useBusinesses()
  const [addedPlaces, appendAddedPlace] = useAddedPlaces()

  const [previewImage, setPreviewImage] = React.useState<null | string>(null)
  const imageInputRef = React.useRef<null | HTMLInputElement>(null)
  const formRef = React.useRef<null | HTMLFormElement>(null)

  const [status, setStatus] = React.useState<
    RemoteData.RemoteData<unknown, AddedPlace>
  >(RemoteData.initial)

  React.useEffect(() => {
    scrollTo({ behavior: "smooth", top: 0 })
  }, [status.tag])

  async function submit(payload: AddedPlace): Promise<void> {
    const eventName = "#UserAddedPlace"

    setStatus(RemoteData.pending)
    setPreviewImage(null)

    if (imageInputRef.current) {
      imageInputRef.current.value = ""
    }

    formRef?.current?.reset()

    try {
      analytics.track(eventName, payload, (_) => {
        console.log("[submit success]", _)
        setStatus(RemoteData.success(payload))
        appendAddedPlace(payload)
      })
    } catch (error) {
      console.error("[submit failure]", error)
      setStatus(RemoteData.failure(error))
    }
  }

  return (
    <Page>
      {RemoteData.fold3(businesses, {
        onFailure: () => {
          return (
            <button
              onClick={() => setStatus(RemoteData.initial)}
              className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800 underline"
            >
              retry
            </button>
          )
        },
        onNone: () => {
          return (
            <div className="animate-pulse h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          )
        },
        onSuccess: (businesses) => {
          return RemoteData.fold(status, {
            onFailure: () => {
              return (
                <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
                  error
                </div>
              )
            },
            onPending: () => {
              return (
                <div className="animate-pulse h-dvh flex items-center justify-center text-sm font-medium text-neutral-800">
                  loading
                </div>
              )
            },
            onSuccess: (business) => {
              return (
                <div className="flex flex-col">
                  <div className="p-6 bg-neutral-50">
                    <div className="h-10" />

                    <h3 className="font-black text-neutral-800 tracking-tight text-3xl text-center leading-tight mb-4">
                      You've put a new <br />
                      gem on our radar!
                    </h3>

                    <p className="text-neutral-700 text-base text-center mb-8">
                      Thank you for sharing your find. Our team is now reviewing
                      the details to ensure it's a perfect fit for the platform.
                      {/* By contributing, you’re helping the whole community discover */}
                      {/* the very best of your city. */}
                    </p>

                    <article className="bg-white border border-neutral-200 rounded-lg p-3 w-80 mx-auto shadow-md">
                      <div className="mb-2 bg-neutral-50 border border-neutral-200 h-56 rounded-md overflow-hidden relative">
                        <img
                          src={business.logo}
                          className="size-full absolute top-0 left-0 object-cover object-center"
                        />
                      </div>
                      <div className="flex flex-col py-2 justify-center">
                        <h3 className="mb-1 text-neutral-800 tracking-tight leading-tight font-semibold text-lg">
                          {business.name}
                        </h3>
                        <p className="mb-0 text-sm text-neutral-700">
                          {business.street} {business.town}, {business.city}
                        </p>
                      </div>

                      <div className="h-4" />

                      <Wouter.Link
                        href={`/write-review?b=${business.id}`}
                        className="bg-secondary py-2.5 border border-neutral-400 rounded-s-full rounded-e-full flex justify-center"
                      >
                        <span className="text-neutral-800 text-xs font-semibold">
                          Write a review
                        </span>
                      </Wouter.Link>
                    </article>
                  </div>

                  <div className="p-6 py-16">
                    <section className="">
                      <h3 className="tracking-tight text-neutral-800 text-xl font-bold mb-6">
                        Places you've added
                      </h3>

                      <ul className="grid grid-cols-1 gap-4">
                        {addedPlaces.map((business) => {
                          return (
                            <li key={business.id}>
                              <article className="border border-neutral-200 rounded-md h-32 grid grid-cols-[min-content_auto] gap-4 p-4">
                                <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative">
                                  <img
                                    src={business.logo}
                                    className="size-full absolute top-0 left-0 object-cover object-center"
                                  />
                                </div>
                                <div className="flex flex-col py-2 justify-center">
                                  <h3 className="mb-2 text-neutral-800 tracking-tight leading-tight font-medium">
                                    {business.name}
                                  </h3>
                                  <p className="mb-0 text-sm text-neutral-700">
                                    {business.street}
                                  </p>
                                  <p className="text-sm text-neutral-700">
                                    {business.town}, {business.city}
                                  </p>
                                </div>
                              </article>
                            </li>
                          )
                        })}
                      </ul>
                    </section>

                    <div className="h-24" />

                    <article className="relative bg-neutral-50 border border-neutral-200 h-132 rounded-md overflow-hidden">
                      <img
                        src="/images/categories/nightlife.jpg"
                        className="absolute top-0 left-0 object-cover object-center size-full"
                      />
                      <div className="absolute top-0 left-0 size-full bg-linear-to-b from-black/0 from-20% to-black/80" />

                      <div className="px-4 py-6 absolute bottom-0 w-full">
                        <h3 className="text-white font-bold tracking-tight leading-none text-4xl mb-2">
                          Found a <br />
                          hidden gem?
                        </h3>
                        <p className="text-white/90 mb-4">
                          Help others discover your favourite local gems by
                          adding them to Plazzaa.
                        </p>
                        <button
                          onClick={() => {
                            setPreviewImage(null)
                            setStatus(RemoteData.initial)
                          }}
                          className="text-sm whitespace-nowrap bg-white py-3 px-6 font-semibold text-neutral-800 w-min rounded-s-full rounded-e-full mx-auto"
                        >
                          Add a place
                        </button>
                      </div>
                    </article>
                  </div>
                </div>
              )
            },
            onInitial: () => {
              return (
                <Form
                  ref={formRef}
                  className="p-6 flex flex-col"
                  onFormSubmit={(formData) => {
                    const fallback = "/image/missing.jpg"

                    const addedPlace: AddedPlace = {
                      id: crypto.randomUUID(),
                      name: formData.name,
                      city: formData.city,
                      town: formData.town,
                      street: formData.street,
                      logo: previewImage ?? fallback,
                      category: formData.category,
                      telephone: formData.telephone,
                      user_name: formData.user_name,
                      user_email: formData.user_email,
                      user_telephone: formData.user_telephone,
                      user_representative: formData.user_representative,
                      timestamp: Date.now(),
                    }

                    submit(addedPlace)
                  }}
                >
                  <header>
                    <h1 className="mb-4 tracking-tight leading-tight font-black text-2xl text-neutral-900">
                      Add a place
                    </h1>

                    <article className="border-2 border-neutral-500 rounded-md grid grid-cols-[min-content_auto] gap-4 p-4">
                      <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-md overflow-hidden relative flex items-center justify-center">
                        {/* <img */}
                        {/*   src={previewImage ?? "/images/arboreal-bridge.jpg"} */}
                        {/*   className="size-full absolute top-0 left-0 object-cover object-center" */}
                        {/* /> */}
                        <Lucide.ImagePlus className="stroke-neutral-600 size-6" />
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
                        {[
                          "Food",
                          "Activities",
                          "Beauty",
                          "Nightlife",
                          "Stays",
                        ].map((category) => {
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
                        })}
                      </div>

                      <div className="h-2" />

                      <Field.Error className="text-xs text-red-700">
                        This field is required
                      </Field.Error>
                    </Fieldset.Root>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root
                    name="logo"
                    className="flex flex-col"
                    validationMode="onChange"
                    validate={(_value) => {
                      const file = imageInputRef?.current?.files?.[0]
                      if (file == undefined) {
                        return null
                      }

                      const SIZE_MAX = 3 * 1024 * 1024
                      if (SIZE_MAX < file.size) {
                        return "The selected image is too large"
                      }

                      return null
                    }}
                  >
                    <Field.Label>
                      <span className="text-base font-semibold text-neutral-800 tracking-tight">
                        Add a photo
                      </span>

                      <div className="h-4" />

                      <Input
                        name="logo"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        aria-hidden
                        ref={imageInputRef}
                        onChange={(event) => {
                          const file = event.target.files?.[0]
                          if (!file) {
                            setPreviewImage(null)
                            return
                          }

                          const reader = new FileReader()
                          reader.addEventListener("load", () => {
                            // Only update if the file is still in the input
                            if (
                              typeof reader.result === "string" &&
                              imageInputRef.current?.files?.[0] === file
                            ) {
                              setPreviewImage(reader.result)
                            }
                          })
                          reader.readAsDataURL(file)
                        }}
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
                                if (imageInputRef.current) {
                                  imageInputRef.current.value = ""
                                }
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
                        Are you an owner, employee, or official representative
                        of this place?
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
          })
        },
      })}
    </Page>
  )
}
