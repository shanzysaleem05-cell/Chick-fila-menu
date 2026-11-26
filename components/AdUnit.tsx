import React from "react";

export type AdPlacementType =
  | "mobile"
  | "square"
  | "leaderboard"
  | "big-leaderboard";

interface AdUnitProps {
  type: AdPlacementType;
  className?: string;
}

export default function AdUnit({ type, className = "" }: AdUnitProps) {
  if (type === "mobile") {
    return (
      <aside aria-label="Advertisement" className={`ad-unit ad-unit--mobile flex justify-center my-4 overflow-hidden w-full ${className}`}>
        <div
          data-placement-id="revbid-mobile"
          id="revbid-mobile-3891"
          style={{ minWidth: "300px", minHeight: "100px", textAlign: "center" }}
        />
      </aside>
    );
  }

  if (type === "square") {
    return (
      <aside aria-label="Advertisement" className={`ad-unit ad-unit--square flex justify-center my-6 overflow-hidden w-full ${className}`}>
        <div
          data-placement-id="revbid-square"
          id="revbid-square-16820"
          style={{ minWidth: "300px", minHeight: "250px", textAlign: "center" }}
        />
      </aside>
    );
  }

  if (type === "leaderboard") {
    return (
      <aside aria-label="Advertisement" className={`ad-unit ad-unit--leaderboard flex justify-center my-6 overflow-hidden w-full ${className}`}>
        <div
          data-placement-id="revbid-leaderboard"
          id="revbid-leaderboard-12905"
          style={{ minWidth: "468px", minHeight: "60px", textAlign: "center" }}
        />
      </aside>
    );
  }

  if (type === "big-leaderboard") {
    return (
      <aside aria-label="Advertisement" className={`ad-unit ad-unit--big-leaderboard flex justify-center my-6 overflow-hidden w-full ${className}`}>
        <div
          data-placement-id="revbid-big-leaderboard"
          id="revbid-big-leaderboard-6485"
          style={{ minWidth: "468px", minHeight: "60px", textAlign: "center" }}
        />
      </aside>
    );
  }

  return null;
}
