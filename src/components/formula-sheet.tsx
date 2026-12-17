import { SquareFunction } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CONSTANTS, FORMULA_GROUPS } from "@/data/formulae";
import { Tex } from "./tex";

export function FormulaSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <SquareFunction />
          <span className="hidden sm:inline">Formula sheet</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-xl">Data, formulae and relationships</SheetTitle>
          <SheetDescription>
            The AS parts of the OCR Physics A data sheet you get in the exam, with the same symbols.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-8 px-4 pb-8">
          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Data
            </h3>
            <dl className="divide-y divide-border text-sm">
              {CONSTANTS.map((c) => (
                <div key={c.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2">
                  <dt className="min-w-0">
                    {c.name} <Tex tex={c.symbol} />
                  </dt>
                  <dd className="shrink-0">
                    <Tex tex={c.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          {FORMULA_GROUPS.map((group) => (
            <section key={group.title}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {group.title}
              </h3>
              <div className="divide-y divide-border">
                {group.rows.map((row) => (
                  <div key={row.label} className="py-3">
                    <p className="text-xs text-muted-foreground">{row.label}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                      {row.tex.map((t) => (
                        <Tex key={t} tex={t} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
