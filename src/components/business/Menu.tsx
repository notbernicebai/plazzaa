import { Header } from "./Header";
import { Service } from "../../types";
import { formatAmount } from "../../lib/string-helpers";

export function Menu({ services }: { services: readonly Service[] }) {
  if (services.length === 0) return;

  return (
    <section>
      <Header title="recommended menu" />
      <div className="h-6" />
      <ServicesList services={services} />
    </section>
  );
}

function ServicesList({ services }: { services: readonly Service[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {services.map((service) => {
        return <MenuItem key={service.id} service={service} />;
      })}
    </ul>
  );
}

function MenuItem({ service }: { service: Service }) {
  return (
    <li>
      <div className="bg-gray-100 rounded-xl flex flex-col gap-3 py-4 px-8">
        <div className="capitalize font-medium">{service.name}</div>
        {service.description && (
          <div className="text-gray-600 text-sm first-letter:capitalize">
            {service.description}
          </div>
        )}
        <div className="text-sm">
          {service.priceSpecification.priceCurrency}
          {formatAmount(service.priceSpecification.price)}
        </div>
      </div>
    </li>
  );
}
