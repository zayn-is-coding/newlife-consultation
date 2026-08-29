"use client";

import { useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { removeSearchParam } from "@/lib/search-params";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import IntakeFormContent from "./IntakeFormContent";

export default function ClientIntakeForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isOpen = searchParams.get("intake") === "true";

  const handleClose = useCallback(() => {
    removeSearchParam("intake");
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="px-6 pt-6 pb-0">
          <DialogTitle className="font-display text-xl font-bold text-foreground">Client Intake Form</DialogTitle>
          <DialogDescription className="font-body text-sm text-gray-500">
            Fill out the form below and we&apos;ll get back to you within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <div className="px-6 pb-6">
          <IntakeFormContent onClose={handleClose} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
