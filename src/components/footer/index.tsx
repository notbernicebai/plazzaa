import * as React from "react"
import * as Lucide from "lucide-react"
import * as Wouter from "wouter"

import * as Logo from "@/components/logo"
import * as Icon from "@/assets/icons"
import { ICONS } from "@/config"
import { useCity } from "@/hooks"

export function Footer() {
  const city = useCity()

  const list = [
    {
      title: "Quick Links",
      links: [
        { href: "/discover", label: "Discover", icon: Lucide.Compass },
        { href: "/search", label: "Search", icon: Lucide.Search },

        {
          href: "/discover/Lagos/tags/Plazzaa%20Picks",
          label: "Picks",
          icon: Lucide.Star,
        },
        { href: "/compare", label: "Compare", icon: Lucide.Scale },

        {
          href: "/offers-marketplace",
          label: "Special Offers",
          icon: Lucide.BadgePercent,
        },
      ],
    },
    {
      title: "Popular Categories",
      links: Object.entries(ICONS)
        .slice(0, 5) // quick hack
        .filter(([label]) => label !== "default")
        .map(([label, icon]) => {
          return { href: `/discover/${city}/categories/${label}`, label, icon }
        }),
    },
    {
      title: "Contact Us",
      links: [
        {
          href: "tel:+2348178917635",
          label: "+234 817 891 7635",
          icon: Lucide.Phone,
        },

        {
          href: "mailto:hello@plazzaa.com",
          label: "hello@plazza.com",
          icon: Lucide.Mail,
        },
      ],
    },
  ]

  return (
    <section className="bg-primary px-4 py-16">
      <header className="flex flex-col gap-2">
        <h3>
          <Logo.Root>
            <Logo.Icon bg="fill-white" letter="fill-primary" size="md" />
            <Logo.Text color="white" size="md" />
          </Logo.Root>
        </h3>
        <p className="font-light text-center text-white text-sm">
          Discover, compare, and explore the best places to eat, relax, and have
          fun in and around Lagos
        </p>
      </header>

      <div className="h-8" />

      <ul className="flex flex-row items-center justify-center gap-4">
        <li>
          <StyledIcon icon={Icon.Facebook} />
        </li>
        <li>
          <StyledIcon icon={Icon.Twitter} />
        </li>
        <li>
          <StyledIcon icon={Icon.Linkedin} />
        </li>
      </ul>

      <div className="h-12" />

      <div className="grid grid-cols-2 gap-x-4 gap-y-8">
        {list.map((item) => {
          return (
            <div key={item.title} className="flex flex-col gap-2">
              <NavigationTitle>{item.title}</NavigationTitle>
              <NavigationList>
                {item.links.map(({ href, label, icon }) => {
                  return (
                    <NavigationLink icon={icon} href={href} key={label}>
                      {label}
                    </NavigationLink>
                  )
                })}
              </NavigationList>
            </div>
          )
        })}
      </div>

      <div className="h-12" />

      <div className="h-px bg-white/25" />

      <div className="h-12" />

      <div className="flex flex-row justify-center items-center text-white text-sm font-semibold gap-2">
        <Lucide.Copyright className="size-4" /> {new Date().getFullYear()}{" "}
        Plazzaa. All Rights Reserved.
      </div>

      <div className="h-12" />

      <div className="flex font-light flex-row text-white items-center justify-between text-xs px-4">
        <span>Privacy Policy</span>
        <span>Terms Of Service</span>
        <span>Cookie Policy</span>
      </div>
    </section>
  )
}

function StyledIcon({
  icon: Icon,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}) {
  return (
    <div className="size-10 border border-white/50 rounded-full flex justify-center items-center">
      <Icon className="size-5 fill-white stroke-white stroke-0" />
    </div>
  )
}

function NavigationTitle({ children }: { children: string }) {
  return <span className="text-white font-semibold text-sm">{children}</span>
}

function NavigationList({ children }: React.PropsWithChildren<{}>) {
  return <ul className="flex flex-col gap-2 justify-center">{children}</ul>
}

function NavigationLink({
  children,
  href,
  icon: Icon,
}: {
  children: string
  href: string
  icon: Lucide.LucideIcon
}) {
  return (
    <Wouter.Link href={href}>
      <div className="flex flex-row gap-2 items-center justify-start">
        <Icon className="stroke-white/65 size-4" />
        <span className="text-white font-light text-sm">{children}</span>
      </div>
    </Wouter.Link>
  )
}
