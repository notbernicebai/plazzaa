// import * as Wouter from "wouter"
// import * as Lucide from "lucide-react"
//
// import * as RemoteData from "@/lib/remote-data"
//
// import { Page } from "@/components/page"
// import { useBusinesses } from "@/features/business/stores"
// import type { Business as BusinessT } from "@/types/business"
// import { ICONS } from "@/config"
// import { formatHours, getHours, isOpen } from "@/utils/business"
//
// export default function Search() {
//   const businesses = useBusinesses()
//
//   const [params] = Wouter.useSearchParams()
//
//   return (
//     <Page>
//       <main>
//         <header className="p-6 bg-[#f7f7f7]">
//           <h1 className="mb-4 font-fredoka font-medium text-neutral-900 text-2xl">
//             Search results
//           </h1>
//
//           <div className="gap-2 flex flex-col">
//             <div className="border border-neutral-700 bg-white py-3 px-4 rounded-s-full rounded-e-full flex items-center gap-2">
//               <span className="text-neutral-800 text-sm font-medium whitespace-nowrap truncate grow text-left">
//                 {params.get("query")}
//               </span>
//               <Lucide.Search className="text-neutral-800 size-5" />
//             </div>
//
//             <div className="gap-1 flex">
//               <div className="px-4 py-2 bg-transparent rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-start border border-neutral-400">
//                 <span className="whitespace-nowrap text-sm text-neutral-800 font-medium tracking-tight">
//                   1,398 Results
//                 </span>
//               </div>
//
//               <div className="grow" />
//
//               <div className="w-min px-4 py-2 bg-transparent rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-400">
//                 <Lucide.ArrowUpAZ className="size-3 stroke-neutral-800" />
//                 <span className="text-sm text-neutral-800 font-medium">
//                   Sort
//                 </span>
//               </div>
//
//               <div className="w-min px-4 py-2 bg-transparent rounded-s-full rounded-e-full flex flex-row gap-1 items-center justify-center border border-neutral-400">
//                 <Lucide.SlidersHorizontal className="size-3 stroke-neutral-800" />
//                 <span className="text-sm text-neutral-800 font-medium">
//                   Filter
//                 </span>
//               </div>
//             </div>
//           </div>
//         </header>
//
//         <div className="h-8" />
//
//         {RemoteData.fold(businesses, {
//           onInitial: () => <></>,
//           onFailure: () => {
//             return (
//               <div className="h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
//                 error
//               </div>
//             )
//           },
//           onPending: () => {
//             return (
//               <div className="animate-pulse h-svh flex items-center justify-center text-sm font-medium text-neutral-800">
//                 loading
//               </div>
//             )
//           },
//           onSuccess: (businesses) => {
//             return (
//               <ul className="grid grid-cols-1 gap-4 px-6">
//                 {businesses.map((business) => {
//                   return (
//                     <li key={business.id}>
//                       <Wouter.Link href={`/business/${business.id}`}>
//                         <BusinessCard1 business={business} />
//                       </Wouter.Link>
//                     </li>
//                   )
//                 })}
//               </ul>
//             )
//           },
//         })}
//       </main>
//     </Page>
//   )
// }
//
// function BusinessCard1({ business }: { business: BusinessT }) {
//   const Icon = ICONS[business.category] ?? ICONS["default"]
//
//   const { opens, closes } = getHours(business, "today")
//
//   const formatRating = new Intl.NumberFormat("en-NG", {
//     maximumFractionDigits: 1,
//     minimumFractionDigits: 1,
//   })
//
//   return (
//     <article className="snap-start max-w-100 rounded-lg border border-neutral-200 flex flex-col">
//       <div className="h-3" />
//
//       <div className="px-3">
//         <div className="relative h-56 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden">
//           <img
//             alt={business.name}
//             src={business.logo}
//             className="size-full object-center object-cover absolute top-0 left-0"
//           />
//         </div>
//       </div>
//       {/* <ScrollArea.Root className="pt-3 pl-3"> */}
//       {/*   <ScrollArea.Viewport className="w-full snap-x snap-mandatory overflow-hidden "> */}
//       {/*     <ScrollArea.Content className="flex flex-row gap-1 mr-3"> */}
//       {/*       {[0, 1, 2].map((item) => { */}
//       {/*         return ( */}
//       {/*           <div */}
//       {/*             key={item} */}
//       {/*             className="snap-start relative size-40 rounded-lg border border-neutral-100 bg-neutral-50 overflow-hidden" */}
//       {/*           > */}
//       {/*             <img */}
//       {/*               alt={`${business.name} image number ${item}`} */}
//       {/*               src={business.logo} */}
//       {/*               className="size-full object-center object-cover absolute top-0 left-0" */}
//       {/*             /> */}
//       {/*           </div> */}
//       {/*         ) */}
//       {/*       })} */}
//       {/*     </ScrollArea.Content> */}
//       {/*   </ScrollArea.Viewport> */}
//       {/* </ScrollArea.Root> */}
//
//       <div className="p-4 flex flex-col grow">
//         <header className="mb-2">
//           <div className="justify-between flex flex-row items-center gap-1 mb-2">
//             <div className="flex gap-0.5 items-center">
//               <Icon className="shrink-0 size-3.5 stroke-neutral-700" />
//               <p className="leading-none text-sm font-medium text-neutral-700">
//                 {business.category}
//               </p>
//             </div>
//
//             <div className="flex gap-0.5 items-center">
//               <Lucide.MapPinned className="shrink-0 size-3.5 stroke-neutral-700" />
//               <p className="leading-none text-sm font-medium text-neutral-700 whitespace-nowrap">
//                 {business.town}
//               </p>
//             </div>
//           </div>
//
//           <h3 className="text-base text-neutral-800 font-semibold mb-0 line-clamp-1 tracking-tight">
//             {business.name}
//           </h3>
//
//           {isOpen(business) && (
//             <div className="flex gap-1 items-center">
//               <span className="text-green-600 font-semibold">Open</span>
//               <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />
//               <span className="text-neutral-700 font-semibold">
//                 until {formatHours(closes)}
//               </span>
//             </div>
//           )}
//
//           {!isOpen(business) && (
//             <div className="flex gap-1 items-center">
//               <Lucide.Clock className="size-3.5 stroke-neutral-700" />
//               <span className="text-red-600 font-medium text-sm">Closed</span>
//               <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-700" />
//               <span className="text-neutral-700 font-normal text-sm">
//                 opens at {formatHours(opens)}
//               </span>
//             </div>
//           )}
//
//           <div className="mt-6 flex gap-1 justify-between items-center">
//             <div className="flex gap-1 items-center">
//               <p className="leading-none text-sm font-medium text-neutral-800">
//                 {formatRating.format(business.rating)}
//               </p>
//
//               <ul className="flex flex-row gap-0.5">
//                 <li>
//                   <Lucide.Star className="size-3.5 stroke-neutral-800 fill-neutral-800" />
//                 </li>
//                 <li>
//                   <Lucide.Star className="size-3.5 stroke-neutral-800 fill-neutral-800" />
//                 </li>
//                 <li>
//                   <Lucide.Star className="size-3.5 stroke-neutral-800 fill-neutral-800" />
//                 </li>
//                 <li>
//                   <Lucide.Star className="size-3.5 stroke-neutral-800 fill-white" />
//                 </li>
//                 <li>
//                   <Lucide.Star className="size-3.5 stroke-neutral-800 fill-white" />
//                 </li>
//               </ul>
//             </div>
//
//             <div className="flex gap-0.5 items-center">
//               <Lucide.Tag className="shrink-0 size-3.5 stroke-neutral-700" />
//               <p className="underline leading-none text-sm font-medium text-neutral-700">
//                 Offers
//               </p>
//             </div>
//           </div>
//         </header>
//
//         <p className="mb-2 line-clamp-4 text-sm font-normal text-neutral-600 leading-relaxed">
//           {business.description}
//         </p>
//
//         {/* <div className="h-6" /> */}
//         {/**/}
//         {/* <div className="w-full bg-neutral-50 py-3 rounded-s-full rounded-e-full flex flex-row items-center justify-center border border-neutral-400 mb-0"> */}
//         {/*   <span className="text-sm text-neutral-800 font-semibold"> */}
//         {/*     View business */}
//         {/*   </span> */}
//         {/* </div> */}
//       </div>
//     </article>
//   )
// }
