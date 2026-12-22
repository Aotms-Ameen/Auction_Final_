import { createFileRoute } from "@tanstack/react-router";

import { auctionDetailQueryOptions } from "@/lib/queries/auctions";
import { PlayerRegistrationView } from "./register-player.$auctionId";

const PANTHERS_SEASON_2_AUCTION_ID = "6b18f96404d420fb5af1a899";

export const Route = createFileRoute("/panthers-b-league-player-registration")({
  loader: async ({ context }) => {
    try {
      const auction = await context.queryClient.ensureQueryData(
        auctionDetailQueryOptions(PANTHERS_SEASON_2_AUCTION_ID)
      );
      return { auction };
    } catch {
      return { auction: null };
    }
  },
  component: PanthersBLeagueRegistrationPage,
});

function PanthersBLeagueRegistrationPage() {
  const loaderData = Route.useLoaderData();
  return (
    <PlayerRegistrationView
      auctionId={PANTHERS_SEASON_2_AUCTION_ID}
      initialAuction={loaderData?.auction ?? undefined}
    />
  );
}
