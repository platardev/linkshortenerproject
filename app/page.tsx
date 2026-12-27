import { Suspense } from "react"
import { SignInButton, SignUpButton, Show } from "@clerk/nextjs"
import { BarChart3, Link2, ShieldCheck, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Instant short links",
    description:
      "Turn any long URL into a short, shareable link in seconds.",
  },
  {
    icon: BarChart3,
    title: "Track every click",
    description:
      "See how your links perform so you know what resonates with your audience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure and reliable",
    description:
      "Your links are tied to your account and stay available whenever they are needed.",
  },
]

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-16">
      <section className="flex flex-col items-center gap-6 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Link2 />
        </div>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Shorten links. Share them anywhere.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Create clean, memorable short links and manage them all in one
          place.
        </p>
        <Suspense>
          <Show when="signed-out">
            <div className="flex flex-col gap-3 sm:flex-row">
              <SignUpButton>
                <Button size="lg">Get started for free</Button>
              </SignUpButton>
              <SignInButton>
                <Button size="lg" variant="outline">
                  Sign in
                </Button>
              </SignInButton>
            </div>
          </Show>
        </Suspense>
      </section>

      <section
        aria-labelledby="features-heading"
        className="flex flex-col gap-6"
      >
        <h2
          id="features-heading"
          className="text-center text-2xl font-semibold tracking-tight"
        >
          Everything you need to manage your links
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 size-5 text-primary" />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
