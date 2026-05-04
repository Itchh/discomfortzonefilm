import { fetchCampaignTotals } from "@/lib/donations";
import { PROJECT } from "@/lib/project";
import { DonateChip } from "./DonateChip";

export const DonateChipLoader = async (): Promise<React.ReactElement> => {
  const totals = await fetchCampaignTotals().catch((error: unknown) => {
    console.warn(
      `[DonateChipLoader] fetchCampaignTotals failed, falling back to PROJECT.snapshot. Reason: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return null;
  });

  const raisedGbp = totals?.raisedGbp ?? PROJECT.snapshot.raisedGbp;

  return <DonateChip raisedGbp={raisedGbp} goalGbp={PROJECT.goalGbp} />;
};
