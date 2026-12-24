"use client";

import Link from "next/link";
import { ArrowRight, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { motion } from "motion/react";
import QuizProgress from "@/components/assessment/QuizProgress";
import QuizQuestion from "@/components/assessment/QuizQuestion";
import EmailCapture from "@/components/assessment/EmailCapture";
import { useAssessmentFlow } from "@/lib/hooks/useAssessmentFlow";
import { archetypes } from "@/lib/assessment/archetypes";

/**
 * Thin adapter over the Assessment Flow module.
 * Presentation only, phase/answers/scoring live in useAssessmentFlow.
 */
export default function AssessmentPage() {
  const flow = useAssessmentFlow();

  if (flow.phase === "landing") {
    return (
      <section className="min-h-[100dvh] flex items-center justify-center bg-cloud py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
          <BlurFade inView delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-hp-lg bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-6">
              <Brain className="w-3 h-3" />
              <span>Free Assessment</span>
            </div>
          </BlurFade>

          <BlurFade inView delay={0.2}>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-5">
              How Ready Are You for AI?
            </h1>
          </BlurFade>

          <BlurFade inView delay={0.3}>
            <p className="text-lg text-foreground/70 font-sans leading-relaxed mb-4 max-w-xl mx-auto">
              Ten questions, about 3 minutes. You&apos;ll get a diagnosis of
              where you stand, plus what I&apos;d do next if I were you.
            </p>
          </BlurFade>

          <BlurFade inView delay={0.35}>
            <p className="text-base text-charcoal font-sans mb-8 max-w-lg mx-auto">
              There are no trick questions, and the scoring isn&apos;t rigged to
              sell you something. It reads your clarity and readiness, weighs
              what waiting is costing you, and recommends a next step that fits.
            </p>
          </BlurFade>

          <BlurFade inView delay={0.4}>
            <Button
              size="lg"
              className="font-bold text-base px-8 min-h-[48px]"
              onClick={flow.start}
            >
              See My AI Readiness
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </BlurFade>

          <BlurFade inView delay={0.5}>
            <p className="mt-4 text-xs text-muted-foreground font-mono">
              Free. No account. Results show on screen; an email is optional.
            </p>
          </BlurFade>

          <BlurFade inView delay={0.65}>
            <div className="mt-12 max-w-xl mx-auto text-left text-sm text-charcoal leading-relaxed space-y-3">
              <p>
                It scores clarity first: can you say, in plain words, what AI
                should change in your work? Then readiness, which is about the
                people and data around you and whether they can carry that
                change. Urgency comes last, and it&apos;s simply what another
                month of delay costs.
              </p>
              <p>
                Most people are overconfident on one of those and blind on
                another. That mismatch is usually why a tool purchase stalls six
                weeks after the invoice arrives. So the questions keep the axes
                separate instead of blending them into one flattering number.
              </p>
              <p>
                At the end you get one of four profiles. It names your weak
                axis in plain words and sizes the next step to it. You can read
                all four profiles before you start, if you&apos;d rather know
                where you might land.
              </p>
            </div>
          </BlurFade>

          <BlurFade inView delay={0.7}>
            <div className="mt-12">
              <p className="text-sm text-muted-foreground mb-3">
                Prefer to read the four profiles first?
              </p>
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
                {archetypes.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/assessment/result/${a.slug}`}
                      className="inline-flex min-h-[44px] items-center text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>
    );
  }

  if (flow.phase === "quiz" && flow.currentQuestionData) {
    return (
      <section className="min-h-[100dvh] flex flex-col items-center justify-center bg-cloud py-20">
        <div className="container mx-auto px-4 md:px-6 w-full">
          <QuizProgress
            current={flow.currentQuestion + 1}
            total={flow.totalQuestions}
          />
          <QuizQuestion
            question={flow.currentQuestionData}
            onAnswer={flow.answer}
            questionIndex={flow.currentQuestion}
            onBack={flow.back}
            isFirstQuestion={flow.currentQuestion === 0}
          />
        </div>
      </section>
    );
  }

  if (flow.phase === "email") {
    return (
      <section className="min-h-[100dvh] flex items-center justify-center bg-cloud py-20">
        <div className="container mx-auto px-4 md:px-6">
          <EmailCapture
            onComplete={flow.finishAndRedirect}
            onSkip={flow.finishAndRedirect}
            answerIndices={flow.answerIndices}
          />
        </div>
      </section>
    );
  }

  // redirecting
  return (
    <section className="min-h-[100dvh] flex items-center justify-center bg-cloud">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <p className="text-muted-foreground font-sans">
          Loading your results...
        </p>
      </motion.div>
    </section>
  );
}
