"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

export const ToastDemoButtons = (): React.ReactElement => (
  <div className="flex flex-wrap gap-3">
    <Button
      variant="primary"
      size="md"
      onClick={() =>
        toast.success("You're on the list", {
          description: "We'll keep you posted on the film.",
        })
      }
    >
      Trigger success
    </Button>
    <Button
      variant="secondary"
      size="md"
      onClick={() =>
        toast.error("Subscription failed", {
          description: 'That doesn\'t look like a valid email address. Got "not-an-email".',
        })
      }
    >
      Trigger error
    </Button>
  </div>
);
