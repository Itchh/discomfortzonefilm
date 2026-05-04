/**
 * Reward tiers for the Discomfort Zone campaign.
 *
 * Unlock model:
 *   - All non-limited tiers at or below the donation amount unlock cumulatively.
 *   - Sold-out limited tiers are excluded from unlocks.
 *   - Tiers sharing a `groupId` are mutually exclusive: the donor picks one.
 *     The £60 pair (5 prints / Online Q&A) is the only such group today.
 */

export type RewardTier = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly inclusions: readonly string[];
  readonly amountGbp: number;
  /** Mutually-exclusive group key. Tiers sharing this require donor selection. */
  readonly groupId?: string;
  readonly limited?: {
    readonly totalSlots: number;
    readonly slotsRemaining: number;
  };
};

export const REWARD_TIERS: readonly RewardTier[] = [
  {
    id: "shoutout",
    title: "Shout out on Instagram and Facebook",
    description:
      "We will do a big shout out with you credited as a patron of our film on our socials.",
    inclusions: [
      "Named as a patron on our Instagram & Facebook",
      "Dedicated post crediting your support",
      "Access to exclusive supporter updates",
      "Our sincere thanks",
    ],
    amountGbp: 5,
  },
  {
    id: "directors-commentary",
    title: "Director's commentary over the film",
    description:
      "You will receive a commentary over the film from the director, talking through thought processes, reactions, and behind-the-scenes information about the documentary.",
    inclusions: [
      "Full commentary track over the finished film",
      "Director's insight into every key filming decision",
      "Behind-the-scenes stories and production notes",
      "Digital delivery on release",
    ],
    amountGbp: 40,
  },
  {
    id: "early-access",
    title: "Early access to the film",
    description:
      "You will be sent a digital copy of the film before anyone else.",
    inclusions: [
      "Private digital screener before public release",
      "Delivered directly to your inbox",
      "Watch before the rest of the world",
      "Includes all previous tier rewards",
    ],
    amountGbp: 45,
  },
  {
    id: "tshirt",
    title: "T-shirt from Unfazed Fitness",
    description:
      "Once the project is completed you will receive an exclusive Discomfort Zone × Unfazed t-shirt.",
    inclusions: [
      "Exclusive Discomfort Zone × Unfazed Fitness tee",
      "Limited production run",
      "Shipped on project completion",
      "Includes all previous tier rewards",
    ],
    amountGbp: 50,
  },
  {
    id: "prints",
    title: "5 prints of stills from the film",
    description:
      "We will grab some of the key stills from the film, get them printed and sent to you.",
    inclusions: [
      "Five curated stills from key moments in the film",
      "Printed and ready to frame",
      "Signed by the director",
      "Includes all previous tier rewards",
    ],
    amountGbp: 60,
    groupId: "tier-60",
  },
  {
    id: "qna",
    title: "Online Q&A with our director",
    description:
      "Jump on a call with our director to discuss the film in more detail.",
    inclusions: [
      "Private video call with director James Bowers",
      "Discuss the film, process, and themes in depth",
      "Scheduled at a time that suits you",
      "Includes all previous tier rewards",
    ],
    amountGbp: 60,
    groupId: "tier-60",
  },
  {
    id: "exec-producer",
    title: "Executive Producer credit",
    description:
      "You will be credited as an Executive Producer of the film.",
    inclusions: [
      "Credited as Executive Producer in the film",
      "Name in every public screening and distribution",
      "Invitation to the premiere screening",
      "Direct line to the director throughout production",
    ],
    amountGbp: 2500,
    limited: { totalSlots: 8, slotsRemaining: 8 },
  },
  {
    id: "sponsor",
    title: '"Brought to you by..." sponsor credit',
    description:
      "If you fully fund our project, we will proudly credit you or your company as the sponsor of this feature documentary.",
    inclusions: [
      '"Brought to you by" credit in the finished film',
      "Your name or company brand in all promotional materials",
      "Dedicated segment in the end credits",
      "Fully funds the documentary",
    ],
    amountGbp: 20000,
    limited: { totalSlots: 1, slotsRemaining: 1 },
  },
] as const;

export const findRewardById = (id: string): RewardTier | null =>
  REWARD_TIERS.find((tier) => tier.id === id) ?? null;

export const isSoldOut = (tier: RewardTier): boolean =>
  tier.limited !== undefined && tier.limited.slotsRemaining <= 0;

/**
 * Compute every reward tier the donor unlocks for a given donation amount.
 *
 * @param amountGbp the donation amount in pounds
 * @param selectedRewardId the tier the donor explicitly chose, if any.
 *        Required when the amount qualifies for an exclusive group; without
 *        it, exclusive-group tiers are omitted from unlocks.
 */
export const unlockedTiersFor = (
  amountGbp: number,
  selectedRewardId: string | null,
): readonly RewardTier[] => {
  const selected = selectedRewardId
    ? findRewardById(selectedRewardId)
    : null;
  return REWARD_TIERS.filter((tier) => {
    if (amountGbp < tier.amountGbp) return false;
    if (isSoldOut(tier)) return false;
    if (tier.groupId !== undefined) {
      if (selected === null) return false;
      if (selected.groupId !== tier.groupId) return false;
      if (selected.id !== tier.id) return false;
    }
    return true;
  });
};

/**
 * Validate a (amount, rewardId) combination. Returns null when valid, or a
 * descriptive `{ code, message }` error otherwise.
 */
export type RewardValidationError = {
  readonly code:
    | "checkout/amount-not-finite"
    | "checkout/amount-below-minimum"
    | "checkout/amount-above-maximum"
    | "checkout/reward-not-found"
    | "checkout/reward-sold-out"
    | "checkout/amount-below-reward";
  readonly message: string;
};

export const MIN_DONATION_GBP = 1;
export const MAX_DONATION_GBP = 999_999;

export const validateDonation = (
  amountGbp: number,
  rewardId: string | null,
): RewardValidationError | null => {
  if (!Number.isFinite(amountGbp)) {
    return {
      code: "checkout/amount-not-finite",
      message: `Donation amount must be a finite number. Received: ${String(amountGbp)}.`,
    };
  }
  if (amountGbp < MIN_DONATION_GBP) {
    return {
      code: "checkout/amount-below-minimum",
      message: `Donation amount £${amountGbp} is below the £${MIN_DONATION_GBP} minimum.`,
    };
  }
  if (amountGbp > MAX_DONATION_GBP) {
    return {
      code: "checkout/amount-above-maximum",
      message: `Donation amount £${amountGbp} exceeds the £${MAX_DONATION_GBP} maximum supported by Stripe.`,
    };
  }
  if (rewardId === null) return null;
  const tier = findRewardById(rewardId);
  if (tier === null) {
    return {
      code: "checkout/reward-not-found",
      message: `Reward tier "${rewardId}" does not exist. Operation: validateDonation.`,
    };
  }
  if (isSoldOut(tier)) {
    return {
      code: "checkout/reward-sold-out",
      message: `Reward tier "${tier.title}" (id: ${tier.id}) is sold out.`,
    };
  }
  if (amountGbp < tier.amountGbp) {
    return {
      code: "checkout/amount-below-reward",
      message: `Donation amount £${amountGbp} is below the £${tier.amountGbp} required for the "${tier.title}" tier.`,
    };
  }
  return null;
};
