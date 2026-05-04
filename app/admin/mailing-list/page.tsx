import { fetchAllSubscribers } from "@/lib/mailingList";
import { requireAdmin } from "@/lib/admin-auth";
import { Header } from "@/components/site/Header";
import { CopyBccButton } from "./CopyBccButton";
import { LogoutButton } from "./LogoutButton";

export const metadata = {
  title: "Mailing list · Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const formatDate = (ms: number): string =>
  new Date(ms).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default async function AdminMailingListPage(): Promise<React.ReactElement> {
  await requireAdmin();
  const subscribers = await fetchAllSubscribers();
  const emails = subscribers.map((s) => s.email);
  const count = subscribers.length;

  return (
    <>
      <Header variant="solid" />
      <main className="min-h-screen bg-grey-50 px-4 pt-32 pb-16 sm:px-6 lg:px-16">
        <div className="mx-auto max-w-4xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.24em] text-grey-500">
              Admin
            </p>
            <h1 className="font-display mt-3 text-[48px] leading-[0.95] text-ink">
              Mailing list
            </h1>
            <p className="mt-3 font-sans text-[14px] text-grey-600">
              {count === 0
                ? "No subscribers yet."
                : `${count} subscriber${count === 1 ? "" : "s"} · most recent first.`}
            </p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CopyBccButton emails={emails} />
          <p className="font-sans text-[13px] text-grey-500">
            Pastes a comma-separated list straight into your email BCC field.
          </p>
        </div>

        <div className="mt-12 border border-grey-200 bg-paper">
          {count === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="font-sans text-[14px] text-grey-500">
                Nobody has signed up yet. The form on{" "}
                <code className="font-mono text-[13px]">/project</code> writes
                rows here as soon as people subscribe.
              </p>
            </div>
          ) : (
            <table className="w-full border-collapse font-sans text-[14px]">
              <thead>
                <tr className="border-b border-grey-200 text-left">
                  <th className="px-6 py-4 font-medium text-[12px] uppercase tracking-[0.18em] text-grey-500">
                    Email
                  </th>
                  <th className="px-6 py-4 font-medium text-[12px] uppercase tracking-[0.18em] text-grey-500">
                    Signed up
                  </th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((subscriber) => (
                  <tr
                    key={subscriber._id}
                    className="border-b border-grey-100 last:border-b-0"
                  >
                    <td className="px-6 py-4 text-ink">
                      <span className="font-mono text-[13px]">
                        {subscriber.email}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-grey-600">
                      {formatDate(subscriber.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          </div>
        </div>
      </main>
    </>
  );
}
