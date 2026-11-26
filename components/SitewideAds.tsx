import AdUnit from "@/components/AdUnit";

export default function SitewideAds({ position }: { position: "header" | "footer" }) {
  if (position === "header") {
    return (
      <div className="sitewide-banner sitewide-banner--header flex justify-center">
        <AdUnit type="big-leaderboard" />
      </div>
    );
  }

  if (position === "footer") {
    return (
      <div className="sitewide-banner sitewide-banner--footer flex justify-center">
        <AdUnit type="leaderboard" />
      </div>
    );
  }

  return null;
}
