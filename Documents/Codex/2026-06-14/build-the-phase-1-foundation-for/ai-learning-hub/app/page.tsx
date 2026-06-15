import { LinkButton } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-4 text-4xl font-bold">AI Learning Hub</h1>

      <p className="mb-8 max-w-xl text-gray-600 dark:text-muted-foreground">
        Learn smarter with AI-powered tutoring, personalized learning paths, and real-time
        assistance.
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">
        <LinkButton href="/sign-up">Get Started</LinkButton>
        <LinkButton href="/pricing" variant="outline">
          View Pricing
        </LinkButton>
      </div>
    </div>
  );
}
