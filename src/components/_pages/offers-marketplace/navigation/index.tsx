import { Chip } from "@/components/chip"
import { ScrollArea } from "@base-ui-components/react/scroll-area"
import * as Wouter from "wouter"

export function Navigation() {
  return (
    <ScrollArea.Root>
      <ScrollArea.Viewport className="snap-x snap-mandatory flex gap-2">
        <ScrollArea.Content className="contents">
          <ul className="contents">
            <li className="snap-start">
              <Wouter.Link href="#">
                <Chip size="sm" color="clear" fill="dark">
                  All Offers
                </Chip>
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link href="#">
                <Chip size="sm" color="neutral" fill="light">
                  Offers available today
                </Chip>
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link href="#">
                <Chip size="sm" color="neutral" fill="light">
                  Weekend Offers
                </Chip>
              </Wouter.Link>
            </li>
            <li className="snap-start">
              <Wouter.Link href="#">
                <Chip size="sm" color="neutral" fill="light">
                  Expiring Soon
                </Chip>
              </Wouter.Link>
            </li>
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
    </ScrollArea.Root>
  )
}
