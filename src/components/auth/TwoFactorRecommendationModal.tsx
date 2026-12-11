import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useT } from "@/hooks/useT";
import { getAdminTwoFactorStatus } from "@/services/graphql/adminProfile/twoFactor";
import {
  TWO_FACTOR_SETTINGS_PATH,
  markTwoFactorPromptSeen,
  twoFactorPromptSeen,
} from "@/lib/twoFactorPrompt";

/**
 * Once per sign-in session, offers two-step verification to an admin who has none.
 * Mounted inside the signed-in route guard only, so it never appears on /login or
 * /set-password. A failed status query shows nothing. Radix supplies the focus trap, the
 * labelling and Esc, which counts as "Remind me later".
 */
export function TwoFactorRecommendationModal() {
  const t = useT();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(twoFactorPromptSeen);
  const onProfile = pathname === "/admin-profile";

  const { data } = useQuery({
    queryKey: ["adminTwoFactorStatusPrompt"],
    queryFn: getAdminTwoFactorStatus,
    enabled: !dismissed,
    retry: false,
    staleTime: Infinity,
  });

  const open = !dismissed && !onProfile && data?.method === "NONE";

  const close = () => {
    markTwoFactorPromptSeen();
    setDismissed(true);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-primary" />
            {t.twoFactorPromptTitle}
          </DialogTitle>
          <DialogDescription>{t.twoFactorPromptBody}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={close}>
            {t.twoFactorPromptLater}
          </Button>
          <Button
            onClick={() => {
              close();
              navigate(TWO_FACTOR_SETTINGS_PATH);
            }}
          >
            {t.twoFactorPromptTurnOn}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
