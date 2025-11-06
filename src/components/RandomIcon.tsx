import { Bird, Squirrel, Rabbit, Origami, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

type ToThree = 0 | 1 | 2 | 3;

export function RandomIcon() {
  const [selected, setSelected] = useState<ToThree | null>(null);

  useEffect(() => {
    const random = Math.floor(Math.random() * 4);
    if (3 < random) throw "error in random computation";
    setSelected(random as ToThree);
  }, []);

  if (selected === 0) {
    return <Bird className="size-16 text-plazzaa-primary" />;
  }

  if (selected === 1) {
    return <Squirrel className="size-16 text-plazzaa-primary" />;
  }

  if (selected === 2) {
    return <Rabbit className="size-16 text-plazzaa-primary" />;
  }

  if (selected === 3) {
    return <Origami className="size-16 text-plazzaa-primary" />;
  }

  return <LoaderCircle className="text-plazzaa-primary" />;
}
