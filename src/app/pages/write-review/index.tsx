import * as React from "react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import * as RemoteData from "@/lib/remote-data"
import { Page } from "@/components/page"

import { useBusinesses } from "@/features/business/stores"
import { useAddedPlaces, type AddedPlace } from "@/stores/added-places"
import type { BusinessT as BusinessT } from "@/types/business"
import { ICONS } from "@/config"
import { Field } from "@base-ui/react/field"
import { Input } from "@base-ui/react/input"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { Select } from "@base-ui/react/select"
import { Temporal } from "temporal-polyfill"
import { Form } from "@base-ui/react/form"
import { NumberField } from "@base-ui/react/number-field"
import mixpanel from "mixpanel-browser"
import { useReviews, type Review } from "@/stores/reviews"
import { Dialog } from "@base-ui/react/dialog"
import { searchDialogHandle } from "@/components/_pages/write-review/search-dialog"

export default function WriteReview() {
  const dates = [
    Temporal.PlainYearMonth.from({ month: 5, year: 2026 }),
    Temporal.PlainYearMonth.from({ month: 4, year: 2026 }),
    Temporal.PlainYearMonth.from({ month: 3, year: 2026 }),
    Temporal.PlainYearMonth.from({ month: 2, year: 2026 }),
    Temporal.PlainYearMonth.from({ month: 1, year: 2026 }),
    Temporal.PlainYearMonth.from({ month: 12, year: 2025 }),
  ].map((item) => ({
    value: item,
    label: item.toLocaleString("en-US", {
      calendar: item.calendarId,
      year: "numeric",
      month: "long",
    }),
  }))

  const groupSizes = [
    { min: 1, max: 4, label: "Small", value: "small(1-4)" },
    { min: 4, max: 8, label: "Medium", value: "mediuma(4-8)" },
    { min: 8, max: Infinity, label: "Large", value: "large(8+)" },
  ]

  const [rating, setRating] = React.useState<number>(3)

  const [, addReview] = useReviews()
  const formRef = React.useRef<null | HTMLFormElement>(null)
  const [status, setStatus] = React.useState<
    RemoteData.RemoteData<unknown, Review>
  >(RemoteData.initial)

  async function submit(payload: Review): Promise<void> {
    const eventName = "#UserAddedReview"

    setStatus(RemoteData.pending)
    setPreviewImage(null)

    if (imageInputRef.current) {
      imageInputRef.current.value = ""
    }

    formRef?.current?.reset()

    try {
      mixpanel.track(eventName, payload, (_) => {
        console.log("[submit success]", _)
        setStatus(RemoteData.success(payload))
        addReview(payload)
      })
    } catch (error) {
      console.error("[submit failure]", error)
      setStatus(RemoteData.failure(error))
    }
  }

  const [, setLocation] = Wouter.useLocation()
  const businesses = useBusinesses()
  const [addedPlaces] = useAddedPlaces()
  const [params] = Wouter.useSearchParams()

  const [previewImage, setPreviewImage] = React.useState<null | string>(null)
  const imageInputRef = React.useRef<null | HTMLInputElement>(null)

  React.useEffect(() => {
    scrollTo({ behavior: "smooth", top: 0 })
  }, [params.toString()])

  const data = RemoteData.map(businesses, (businesses) => {
    const id = params.get("b")

    const target =
      id === null
        ? undefined
        : (businesses.find((b) => b.id === id) ??
          addedPlaces.find((b) => b.id === id))

    const recents = businesses.slice(0, 3)
    const added = addedPlaces
    const all = [...businesses, ...added]

    return { target, recents, added, all }
  })

  return (
    <Page>
      {RemoteData.fold3(data, {
        onFailure: () => {
          return (
            <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
              error
            </div>
          )
        },
        onNone: () => {
          return (
            <div className="animate-pulse h-dvh flex items-center justify-center text-sm font-medium text-neutral-800">
              loading
            </div>
          )
        },
        onSuccess: ({ target, recents, added, all }) => {
          if (target === undefined) {
            return (
              <SelectWhatToReview
                recents={recents}
                added={added}
                allBusinesses={all}
              />
            )
          }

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
            onSuccess: () => {
              return (
                <div className="flex flex-col p-6 bg-neutral-50">
                  <div className="h-10" />

                  <h3 className="font-black text-neutral-800 tracking-tight text-3xl text-center leading-tight mb-4">
                    Thank you for <br />
                    your review!
                  </h3>

                  <p className="text-neutral-700 text-base text-center mb-8">
                    Your insights help the community discover the best spots
                    across the city. We've received your review for{" "}
                    <strong>{target.name}</strong>.
                  </p>

                  <div className="flex justify-center">
                    <button
                      onClick={() => {
                        setStatus(RemoteData.initial)
                        setLocation("/write-review")
                      }}
                      className="text-sm bg-neutral-900 py-3 px-6 font-medium text-white rounded-s-full rounded-e-full w-min whitespace-nowrap"
                    >
                      Write another review
                    </button>
                  </div>

                  <div className="h-20" />

                  <BusinessPreviewCard business={target} />
                </div>
              )
            },
            onInitial: () => {
              return (
                <Form
                  ref={formRef}
                  className="p-6 flex flex-col"
                  onFormSubmit={(formData) => {
                    const review: Review = {
                      id: crypto.randomUUID(),
                      businessId: target.id,
                      timestamp: Date.now(),
                      occasion: formData.occasion,
                      date: formData.date.toString(),
                      group: formData.group,
                      photo: previewImage,
                      rating: rating,
                      title: formData.title,
                      likes: formData.likes,
                      improvements: formData.improvements,
                      review: formData.review,
                      user_name: formData.user_name,
                      user_age: formData.user_age,
                      user_gender: formData.user_gender.value,
                      user_telephone: formData.user_telephone,
                      user_email: formData.user_email,
                    }

                    submit(review)
                  }}
                >
                  <header className="mb-6">
                    <h1 className="tracking-tight leading-tight font-black text-2xl text-neutral-900">
                      Write a review
                    </h1>
                  </header>

                  <BusinessPreviewCard business={target} />

                  <div className="h-12" />
                  <div className="h-px bg-neutral-200" />
                  <div className="h-10" />

                  <Field.Root name="occasion" className="flex flex-col">
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      What was the occasion?
                    </Field.Label>

                    <div className="h-4" />
                    <Autocomplete.Root
                      name="city"
                      required
                      items={[
                        "Birthday",
                        "Solo outing",
                        "Date night",
                        "Group hangout",
                        "Family time out",
                      ]}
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
                      Occasion - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root
                    name="date"
                    className="flex flex-col"
                    render={<Select.Root required items={dates} name="date" />}
                  >
                    <Field.Label>
                      <Select.Label>
                        <p className="text-base font-semibold text-neutral-800 tracking-tight">
                          When did you go?
                        </p>
                      </Select.Label>
                    </Field.Label>

                    <div className="h-4" />

                    <Select.Trigger
                      className="
                flex gap-1 items-center
                        px-4 py-2 rounded-s-full rounded-e-full text-sm
                        bg-neutral-50 outline-none border-2 border-neutral-400
                        w-min data-invalid:border-red-700 data-popup-open:border-neutral-800
                "
                    >
                      <Select.Value
                        className="
                        inline-flex 
                        whitespace-nowrap

                        text-neutral-800 placeholder:text-neutral-600
                    "
                      >
                        {(value) => {
                          if (value == null) return "Pick a date"
                          return value?.toLocaleString("en-US", {
                            calendar: value.calendarId,
                            year: "numeric",
                            month: "long",
                          })
                        }}
                      </Select.Value>
                      <Select.Icon
                        render={
                          <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
                        }
                      />
                    </Select.Trigger>

                    <Select.Portal>
                      <Select.Positioner align="start" sideOffset={8}>
                        <Select.Popup className="data-empty:hidden min-w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-1 py-2">
                          <Select.List>
                            {dates.map(({ label, value }) => {
                              return (
                                <Select.Item
                                  key={label}
                                  className="whitespace-nowrap text-sm text-neutral-600 px-2 py-2 data-highlighted:bg-neutral-200  data-highlighted:text-neutral-800  rounded-md"
                                  value={value}
                                >
                                  {label}
                                </Select.Item>
                              )
                            })}
                          </Select.List>
                        </Select.Popup>
                      </Select.Positioner>
                    </Select.Portal>

                    <div className="h-2" />

                    <Field.Error className="text-xs text-red-700">
                      Date - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root
                    name="group"
                    className="flex flex-col"
                    render={
                      <Select.Root required items={groupSizes} name="group" />
                    }
                  >
                    <Field.Label>
                      <Select.Label>
                        <p className="text-base font-semibold text-neutral-800 tracking-tight">
                          How big was the group?
                        </p>
                      </Select.Label>
                    </Field.Label>

                    <div className="h-4" />

                    <Select.Trigger
                      className="
                    flex gap-1 items-center
                    px-4 py-3 rounded-lg text-sm
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    w-full data-invalid:border-red-700 data-popup-open:border-neutral-800
                  "
                    >
                      <Select.Value
                        className="
                        inline-flex 
                        whitespace-nowrap
                        grow
                        text-neutral-800 placeholder:text-neutral-600
                    "
                      >
                        {(value) => {
                          if (value == null) return "Pick a size"
                          return value.label
                        }}
                      </Select.Value>
                      <Select.Icon
                        render={
                          <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
                        }
                      />
                    </Select.Trigger>

                    <Select.Portal>
                      <Select.Positioner align="start" sideOffset={8}>
                        <Select.Popup className="data-empty:hidden min-w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-2 py-2">
                          <Select.List>
                            {groupSizes.map((value) => {
                              return (
                                <Select.Item
                                  key={value.value}
                                  className="flex flex-row items-center justify-between gap-1 px-4 py-3 data-highlighted:bg-neutral-200  data-highlighted:text-neutral-800  rounded-sm"
                                  value={value}
                                >
                                  <div className="text-sm font-neutral-800">
                                    {value.label}
                                  </div>
                                  <div className="text-sm font-neutral-800">
                                    {value.min} &mdash;{" "}
                                    {value.max === Infinity ? "+" : value.max}
                                  </div>
                                </Select.Item>
                              )
                            })}
                          </Select.List>
                        </Select.Popup>
                      </Select.Positioner>
                    </Select.Portal>

                    <div className="h-2" />

                    <Field.Error className="text-xs text-red-700">
                      Date - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root
                    name="photo"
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
                        name="photo"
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

                  <div className="h-12" />
                  <div className="h-px bg-neutral-200" />
                  <div className="h-10" />

                  <Field.Root
                    render={
                      <NumberField.Root
                        name="rating"
                        min={1}
                        max={5}
                        value={rating}
                      />
                    }
                    name="rating"
                    className="flex flex-col"
                  >
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      Rate your experience
                    </Field.Label>
                    <div className="h-4" />

                    <NumberField.Input
                      name="rating"
                      render={() => {
                        return (
                          <div className="flex flex-row gap-0.5">
                            <button type="button" onClick={() => setRating(1)}>
                              <Lucide.Star
                                className={`size-8 stroke-neutral-800 ${0 < rating && "fill-secondary"}`}
                              />
                            </button>
                            <button type="button" onClick={() => setRating(2)}>
                              <Lucide.Star
                                className={`size-8 stroke-neutral-800 ${1 < rating && "fill-secondary"}`}
                              />
                            </button>
                            <button type="button" onClick={() => setRating(3)}>
                              <Lucide.Star
                                className={`size-8 stroke-neutral-800 ${2 < rating && "fill-secondary"}`}
                              />
                            </button>
                            <button type="button" onClick={() => setRating(4)}>
                              <Lucide.Star
                                className={`size-8 stroke-neutral-800 ${3 < rating && "fill-secondary"}`}
                              />
                            </button>
                            <button type="button" onClick={() => setRating(5)}>
                              <Lucide.Star
                                className={`size-8 stroke-neutral-800 ${4 < rating && "fill-secondary"}`}
                              />
                            </button>
                          </div>
                        )
                      }}
                    />
                    <div className="h-2" />
                    <Field.Error className="text-xs text-red-700">
                      Rating - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root name="likes" className="flex flex-col">
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      What did you like?
                    </Field.Label>

                    <div className="h-4" />
                    <Autocomplete.Root
                      name="likes"
                      required
                      items={[
                        "Food / Drinks",
                        "Ambience / Atmosphere",
                        "Customer service / Staff",
                        "Cleanliness / Hygiene",
                        "Location / Accessibility",
                        "Pricing / Value for money",
                        "Entertainment / Activities",
                      ]}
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
                      What did you like? - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root name="improvements" className="flex flex-col">
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      What would you improve?
                    </Field.Label>

                    <div className="h-4" />
                    <Autocomplete.Root
                      name="improvements"
                      required
                      items={[
                        "Food / Drinks quality",
                        "Service / Staff attitude",
                        "Cleanliness / Hygiene issues",
                        "Price / Value concerns",
                        "Wait time / Noise levels",
                        "Facilities / Equipment problems",
                      ]}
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
                      What would you improve? - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root name="title" className="flex flex-col">
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      Title your review
                    </Field.Label>
                    <div className="h-4" />

                    <Field.Control
                      name="title"
                      required
                      className="
                    p-3 rounded-md text-sm
                    text-neutral-800 placeholder:text-neutral-600
                    bg-neutral-50 outline-none border-2 border-neutral-400
                    data-invalid:border-red-700 data-focused:border-neutral-800
                  "
                    />

                    <div className="h-2" />

                    <Field.Error className="text-xs text-red-700">
                      A title is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <Field.Root name="review" className="flex flex-col">
                    <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                      Write your review
                    </Field.Label>
                    <div className="h-4" />

                    <Field.Control
                      name="review"
                      required
                      render={<textarea />}
                      className="
                      p-3 h-48 
                      rounded-md text-sm
                      text-neutral-800 placeholder:text-neutral-600
                      bg-neutral-50 outline-none border-2 border-neutral-400
                      data-invalid:border-red-700 data-focused:border-neutral-800
                    "
                    />

                    <div className="h-2" />

                    <Field.Error className="text-xs text-red-700">
                      A review is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-12" />
                  <div className="h-px bg-neutral-200" />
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
                      className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
                    />
                    <div className="h-2" />
                    <Field.Error className="text-xs text-red-700">
                      Name - This field is required
                    </Field.Error>
                  </Field.Root>

                  <div className="h-10" />

                  <div className="grid grid-cols-2 gap-2">
                    <Field.Root
                      render={<NumberField.Root required min={18} />}
                      name="user_age"
                      className="flex flex-col"
                    >
                      <Field.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                        Age
                      </Field.Label>
                      <div className="h-4" />
                      <NumberField.Input
                        name="user_age"
                        className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
                      />
                      <div className="h-2" />
                      <Field.Error className="text-xs text-red-700">
                        Age - Must be at least 18
                      </Field.Error>
                    </Field.Root>

                    <Field.Root
                      name="user_gender"
                      className="flex flex-col"
                      render={
                        <Select.Root
                          required
                          items={[
                            { label: "Male", value: "male" },
                            { label: "Female", value: "female" },
                          ]}
                          name="user_gender"
                        />
                      }
                    >
                      <div>
                        <Field.Label>
                          <Select.Label className="text-base font-semibold text-neutral-800 tracking-tight">
                            Gender
                          </Select.Label>
                        </Field.Label>

                        <div className="h-4" />

                        <Select.Trigger className="flex gap-1 items-center px-4 py-3 rounded-lg text-sm bg-neutral-50 outline-none border-2 border-neutral-400 w-full data-invalid:border-red-700 data-popup-open:border-neutral-800">
                          <Select.Value className="inline-flex whitespace-nowrap grow text-neutral-800 placeholder:text-neutral-600">
                            {(value) => value?.label ?? ""}
                          </Select.Value>
                          <Select.Icon
                            render={
                              <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
                            }
                          />
                        </Select.Trigger>

                        <Select.Portal>
                          <Select.Positioner align="start" sideOffset={8}>
                            <Select.Popup className="min-w-(--anchor-width) bg-white border border-neutral-400 rounded-md shadow-md px-2 py-2">
                              <Select.List>
                                {[
                                  { label: "Male", value: "male" },
                                  { label: "Female", value: "female" },
                                ].map((item) => (
                                  <Select.Item
                                    key={item.value}
                                    className="px-4 py-3 data-highlighted:bg-neutral-200 data-highlighted:text-neutral-800 rounded-sm text-sm"
                                    value={item}
                                  >
                                    {item.label}
                                  </Select.Item>
                                ))}
                              </Select.List>
                            </Select.Popup>
                          </Select.Positioner>
                        </Select.Portal>

                        <div className="h-2" />

                        <Field.Error className="text-xs text-red-700">
                          Gender - This field is required
                        </Field.Error>
                      </div>
                    </Field.Root>
                  </div>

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
                      className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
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
                      className="p-3 rounded-md text-sm text-neutral-800 placeholder:text-neutral-600 bg-neutral-50 outline-none border-2 border-neutral-400 data-invalid:border-red-700 data-focused:border-neutral-800"
                    />
                    <div className="h-2" />
                    <Field.Error className="text-xs text-red-700">
                      Email address - This field is required
                    </Field.Error>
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

function BusinessPreviewCard({
  business,
}: {
  business: Record<"name" | "logo" | "town" | "city" | "street", string>
}) {
  return (
    <article className="bg-white border-2 border-neutral-500 rounded-md min-h-32 grid grid-cols-[min-content_auto] gap-4 p-4">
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
        <p className="mb-0 text-sm text-neutral-700 line-clamp-1">
          {business.street}
        </p>
        <p className="text-sm text-neutral-700">
          {business.town}, {business.city}
        </p>
      </div>
    </article>
  )
}

function SelectWhatToReview({
  recents,
  added,
  allBusinesses,
}: {
  recents: readonly BusinessT[]
  added: readonly AddedPlace[]
  allBusinesses: readonly (BusinessT | AddedPlace)[]
}) {
  const [reviews] = useReviews()

  return (
    <section className="">
      <div className="bg-neutral-100">
        <div className="h-16" />

        <header className="">
          <h3 className="font-black text-neutral-900 tracking-tight text-2xl text-center leading-tight mb-4">
            Write a review, make <br /> someone's trip
          </h3>

          <div className="h-4" />

          <p className="px-6 text-neutral-700 text-base text-center">
            Your insights help the community discover the best spots across the
            city. Share your experience and stand a chance to win.
          </p>
        </header>

        <div className="h-8" />

        <Dialog.Trigger handle={searchDialogHandle} className="contents">
          <div className="bg-white border border-neutral-400 rounded-s-full rounded-e-full py-3 px-4 mx-6 flex flex-row gap-2">
            <Lucide.Search className="size-5 stroke-neutral-800" />
            <span className="text-sm text-neutral-800">
              What would you like to review?
            </span>
          </div>
        </Dialog.Trigger>

        <div className="px-6">
          <>
            <div className="h-12" />
            <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
              Added places
            </h3>
            {added.length === 0 ? (
              <Wouter.Link href={`/add-place`}>
                <article className="shadow-md bg-white border border-neutral-400 rounded-md h-32 flex flex-col justify-center items-center gap-1 p-4">
                  <Lucide.Plus className="text-neutral-800 size-5" />
                  <p className="text-sm text-neutral-800 font-medium">
                    Add a place
                  </p>
                </article>
              </Wouter.Link>
            ) : (
              <ul className="grid grid-cols-1 gap-4">
                {added.slice(0, 2).map((business) => {
                  return (
                    <li key={business.id}>
                      <Wouter.Link href={`/write-review?b=${business.id}`}>
                        <article className="shadow-md bg-white border border-neutral-400 rounded-md h-32 grid grid-cols-[min-content_auto] gap-4 p-4">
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
                            <p className="mb-0 text-sm text-neutral-700 line-clamp-1">
                              {business.street}
                            </p>
                            <p className="text-sm text-neutral-700">
                              {business.town}, {business.city}
                            </p>
                          </div>
                        </article>
                      </Wouter.Link>
                    </li>
                  )
                })}
              </ul>
            )}
            <div className="h-4" />
          </>
        </div>

        <div className="h-8" />
      </div>

      <div className="h-16" />

      <div className="p-6 mx-6 border border-neutral-200 rounded-md">
        {recents.length !== 0 && (
          <>
            <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
              Review your recents
            </h3>
            <ul className="grid grid-cols-1 gap-6">
              {recents.map((business) => {
                return (
                  <li key={business.id}>
                    <Wouter.Link href={`/write-review?b=${business.id}`}>
                      <article className="h-20 grid grid-cols-[min-content_auto] gap-4">
                        <div className="aspect-square bg-neutral-50 border border-neutral-200 h-full rounded-sm overflow-hidden relative">
                          <img
                            src={business.logo}
                            className="size-full absolute top-0 left-0 object-cover object-center"
                          />
                        </div>
                        <div className="flex flex-col py-2 justify-center">
                          <h3 className="mb-1 text-neutral-800 tracking-tight leading-tight font-medium">
                            {business.name}
                          </h3>
                          <p className="mb-0 text-xs text-neutral-700 line-clamp-1">
                            {business.street}
                          </p>
                          <p className="text-xs text-neutral-700">
                            {business.town}, {business.city}
                          </p>
                        </div>
                      </article>
                    </Wouter.Link>
                  </li>
                )
              })}
            </ul>
            <div className="h-4" />
          </>
        )}
      </div>

      <div className="h-16" />

      <div className="px-6">
        <h3 className="tracking-tight text-neutral-800 text-lg font-bold mb-6">
          Your reviews
        </h3>

        {reviews.length === 0 ? (
          <p className="text-neutral-600 text-sm">
            You haven't written any reviews yet.
          </p>
        ) : (
          <ul className="flex flex-col">
            {reviews.map((review) => {
              const business = allBusinesses.find(
                (b) => b.id === review.businessId,
              )
              if (!business) return null

              const date = Temporal.PlainYearMonth.from(
                review.date.replaceAll('"', ""),
              )

              return (
                <li key={review.id}>
                  <div className="flex flex-col">
                    <BusinessCard business={business as BusinessT} />

                    <div className="h-4" />

                    <ul className="flex flex-row gap-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <li key={i}>
                          <Lucide.Star
                            className={`size-4 stroke-neutral-800 ${
                              i < review.rating
                                ? "fill-secondary"
                                : "fill-white"
                            }`}
                          />
                        </li>
                      ))}
                    </ul>

                    <div className="h-4" />

                    <h3 className="text-neutral-800 tracking-tight leading-tight font-semibold">
                      {review.title}
                    </h3>

                    <div className="h-2" />

                    <p className="text-neutral-700 text-sm">
                      {date.toLocaleString("en-US", {
                        calendar: date.calendarId,
                        year: "numeric",
                        month: "long",
                      })}
                    </p>

                    <div className="h-2" />

                    <p className="text-neutral-700 text-sm">{review.review}</p>

                    <div className="h-12" />
                    <div className="h-px bg-neutral-200" />
                    <div className="h-12" />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

function BusinessCard({ business }: { business: BusinessT }) {
  const CategoryIcon = ICONS[business.category] ?? ICONS["default"]

  return (
    <div className="grid grid-cols-[76px_auto] gap-4">
      <div className="bg-neutral-50 rounded-full relative overflow-hidden aspect-square border border-neutral-800">
        <img
          src={business.logo}
          alt={business.name}
          className="object-cover object-center top-0 left-0 size-full"
        />
      </div>

      <div className="py-2 flex flex-col justify-center gap-1.5">
        <div className="flex gap-0.5 items-center">
          <CategoryIcon className="shrink-0 size-3 stroke-neutral-700" />
          <p className="leading-none text-xs font-medium text-neutral-700">
            {business.category}
          </p>
        </div>
        <p className="text-lg text-neutral-800 font-semibold line-clamp-2 leading-tight tracking-tight">
          {business.name}
        </p>

        <div className="flex gap-0.5 items-center">
          <Lucide.MapPinned className="shrink-0 size-3 stroke-neutral-700" />
          <p className="leading-none text-xs font-medium text-neutral-700 whitespace-nowrap">
            {business.town}, {business.city}
          </p>
        </div>
      </div>
    </div>
  )
}
