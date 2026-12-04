import Image from "next/image";
import Link from "next/link";
import FeatureCard from "@/components/marketing/feature-card";
import SectionHeader from "@/components/marketing/section-header";
import { features, screenshots, steps } from "@/constants/marketing";
import { ROUTES } from "@/constants/routes";

export default function Home() {
  return (
    <main className="flex-1 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <section className="py-20 text-center sm:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Prepare with confidence
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Your next interview starts here.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
            Upload your resume, add a job description, and
            practice personalized interview questions with AI.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={ROUTES.register}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Get started free
            </Link>

            <Link
              href={ROUTES.login}
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
            >
              I already have an account
            </Link>
          </div>

          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
            <Image
              src="/screenshots/results.png"
              alt="Interview results page showing an overall score of 82 out of 100"
              width={1280}
              height={800}
              priority
            />
          </div>
        </section>

        <section className="py-16">
          <SectionHeader
            title="Why InterviewPrep"
            description="Practice that feels like the real thing, with feedback you can act on."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        <section className="py-16">
          <SectionHeader title="How it works" />

          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <FeatureCard
                  step={index + 1}
                  title={step.title}
                  description={step.description}
                />
              </li>
            ))}
          </ol>
        </section>

        <section className="py-16">
          <SectionHeader
            title="See it in action"
            description="Screenshots from a sample interview."
          />

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {screenshots.map((shot) => (
              <figure key={shot.src}>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                  <Image
                    src={shot.src}
                    alt={`${shot.title}: ${shot.caption}`}
                    width={1280}
                    height={800}
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="font-semibold">{shot.title}</p>
                  <p className="text-sm text-slate-600">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="my-16 rounded-2xl bg-blue-600 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to practice?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-blue-100">
            Create a free account and run your first mock interview in minutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={ROUTES.register}
              className="rounded-lg bg-white px-6 py-3 font-medium text-blue-700 transition hover:bg-blue-50"
            >
              Sign up
            </Link>
            <Link
              href={ROUTES.login}
              className="rounded-lg border border-blue-300 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Log in
            </Link>
          </div>
        </section>

        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
          InterviewPrep · AI mock interviews tailored to your resume
        </footer>
      </div>
    </main>
  );
}
