import HomeView from "@/features/home/HomeView";
import { seoMetadata } from "@/shared/seo";
import { SpeedInsights } from "@vercel/speed-insights/next";
export const metadata = seoMetadata("/");

export default function Page() {
  return (
    <>
      <HomeView />
      <SpeedInsights />
    </>
  );
}
