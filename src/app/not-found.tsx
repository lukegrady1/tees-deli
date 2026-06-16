import { ForkKnife, House } from "@phosphor-icons/react/dist/ssr";
import { Container, Button } from "@/components/ui";
import { BIZ } from "@/lib/business";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <ForkKnife weight="duotone" size={56} className="text-tomato" />
      <p className="mt-6 font-display text-7xl font-extrabold text-forest">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold">
        That plate&apos;s not on the menu
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re after has moved or never existed. Let&apos;s get you
        back to the good stuff.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" size="lg">
          <House weight="fill" /> Back home
        </Button>
        <Button href={BIZ.toastUrl} variant="secondary" size="lg">
          <ForkKnife weight="fill" /> Order online
        </Button>
      </div>
    </Container>
  );
}
