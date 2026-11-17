import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type MoreSelectedWorkProps = {
  items: { title: string; href: string }[];
};

export function MoreSelectedWork({ items }: MoreSelectedWorkProps) {
  return (
    <section className="atmel-band" aria-label="More selected work">
      <h2 className="text-2xl font-bold">More selected work</h2>
      <div className="mt-6 flex flex-wrap gap-4">
        {items.map((item) => (
          <Button
            key={item.href}
            variant="outline"
            asChild
            className="h-auto max-w-full whitespace-normal py-3 text-left"
          >
            <a href={item.href}>
              <span className="min-w-0">{item.title}</span>
              <ArrowUpRight aria-hidden className="shrink-0" />
            </a>
          </Button>
        ))}
      </div>
    </section>
  );
}
