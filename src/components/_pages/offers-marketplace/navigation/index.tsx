import { Chip } from "@/components/chip"
import { useOffersTab, useSearchTerm } from "@/hooks/offers"
import { ScrollArea } from "@base-ui-components/react/scroll-area"
import * as Wouter from "wouter"

export function Navigation() {
  const tab = useOffersTab()
  const searchTerm = useSearchTerm()

  if (tab === null) {
    return <></>
  }

  return (
    <ScrollArea.Root>
      <ScrollArea.Viewport className="snap-x snap-mandatory flex gap-2">
        <ScrollArea.Content className="contents">
          <ul className="contents">
            <li className="snap-start">
              <Wouter.Link
                replace={true}
                href={`/offers-marketplace/all?search=${searchTerm}`}
              >
                <NavigationItem active={tab === "all"} text="All Offers" />
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link
                replace={true}
                href={`/offers-marketplace/today?search=${searchTerm}`}
              >
                <NavigationItem
                  active={tab === "today"}
                  text="Available Today"
                />
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link
                replace={true}
                href={`/offers-marketplace/weekend?search=${searchTerm}`}
              >
                <NavigationItem
                  active={tab === "weekend"}
                  text="Weekend Offers"
                />
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link
                replace={true}
                href={`/offers-marketplace/expiring-soon?search=${searchTerm}`}
              >
                <NavigationItem
                  active={tab === "expiring-soon"}
                  text="Expiring Soon"
                />
              </Wouter.Link>
            </li>
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
    </ScrollArea.Root>
  )
}

function NavigationItem({ active, text }: { active: boolean; text: string }) {
  return (
    <Chip
      size="sm"
      color={active ? "clear" : "neutral"}
      fill={active ? "dark" : "light"}
    >
      {text}
    </Chip>
  )
}
