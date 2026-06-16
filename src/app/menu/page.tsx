import type { Metadata } from "next";
import { ForkKnife, Phone } from "@phosphor-icons/react/dist/ssr";
import { BIZ } from "@/lib/business";
import { Container, Section, Button } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { MenuExplorer } from "@/components/menu-explorer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "TEE's Deli breakfast & lunch menu — sandwiches, subs, boxed lunches and more, made to order in West Boylston, MA. Real text menu, order ahead on Toast.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Breakfast & lunch"
        title="The deli menu"
        intro="Made-to-order breakfast and lunch, served roughly 6:30am–2pm. Order ahead on Toast or call — and yes, you can order our Breakfast Pizza here too."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={BIZ.toastUrl} size="lg">
            <ForkKnife weight="fill" /> Order on Toast
          </Button>
          <Button href={BIZ.phoneHref} variant="onForest" size="lg">
            <Phone weight="fill" /> Call to order
          </Button>
        </div>
      </PageHeader>

      <Section>
        <Container className="max-w-5xl">
          <MenuExplorer />
          <p className="mt-10 rounded-2xl bg-yellow/15 p-4 text-sm font-medium text-ink ring-1 ring-yellow/40">
            Prices vary and are confirmed in-store or on Toast — call{" "}
            <a
              href={BIZ.phoneHref}
              className="font-semibold text-forest underline underline-offset-4"
            >
              {BIZ.phone}
            </a>{" "}
            for current pricing and daily specials.
          </p>
        </Container>
      </Section>
    </>
  );
}
