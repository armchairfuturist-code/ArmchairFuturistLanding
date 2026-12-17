import { Fragment } from "react";
import { OrganismHero } from "@/components/organism/OrganismHero";
import SubstackSection from "@/components/sections/SubstackSection";
import { getHomepageSections, SECTION_IDS } from "@/lib/homepage-sections";
import { fetchSubstackPosts } from "@/lib/substack-feed";
import { QuickAssessment, QuickContact, QuickFaq, QuickMethod, QuickProblems, QuickProof, QuickServices } from "./QuickReadSections";
import "./quick-read.css";

/** The registry owns reading order; the page renders all essentials as HTML. */
export async function HomepageComposition() {
  const posts = await fetchSubstackPosts(3);
  const sections: Partial<Record<(typeof SECTION_IDS)[keyof typeof SECTION_IDS], React.ReactNode>> = {
    [SECTION_IDS.hero]: <OrganismHero />,
    [SECTION_IDS.caseStudies]: <QuickProof />,
    [SECTION_IDS.services]: <QuickServices />,
    [SECTION_IDS.problemCards]: <QuickProblems />,
    [SECTION_IDS.lastMile]: <QuickMethod />,
    [SECTION_IDS.faq]: <QuickFaq />,
    [SECTION_IDS.assessment]: <QuickAssessment />,
    [SECTION_IDS.substack]: <SubstackSection initialPosts={posts} />,
    [SECTION_IDS.connect]: <QuickContact />,
  };
  return getHomepageSections().map(({ id }) => <Fragment key={id}>{sections[id]}</Fragment>);
}
