const requireEnv = (
  name: string,
  value: string | undefined,
  hint: string,
): string => {
  if (!value || value.length === 0) {
    throw new Error(
      `[sanity/env] Missing required environment variable "${name}". ${hint}`,
    );
  }
  return value;
};

export const projectId = requireEnv(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Get the project ID from your Sanity project dashboard at https://sanity.io/manage and add it to .env.local",
);

export const dataset = requireEnv(
  "NEXT_PUBLIC_SANITY_DATASET",
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Set NEXT_PUBLIC_SANITY_DATASET in .env.local (typically "production")',
);

export const apiVersion = requireEnv(
  "NEXT_PUBLIC_SANITY_API_VERSION",
  process.env.NEXT_PUBLIC_SANITY_API_VERSION,
  'Set NEXT_PUBLIC_SANITY_API_VERSION in .env.local to a date string like "2025-01-01"',
);
