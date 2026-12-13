import { setRequestLocale } from "next-intl/server";
import { AcademyPreview } from "@/components/marketing/academy-preview";
import { AiExperience } from "@/components/marketing/ai-experience";
import { Features } from "@/components/marketing/features";
import { FinalCta } from "@/components/marketing/final-cta";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { RoboticsLab } from "@/components/marketing/robotics-lab";

// Revalidate the course preview as admins publish new courses.
export const revalidate = 60;

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Features />
      <AiExperience />
      <AcademyPreview locale={locale} />
      <RoboticsLab />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
