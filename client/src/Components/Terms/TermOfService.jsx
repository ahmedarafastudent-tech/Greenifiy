import React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";

function TermsOfService({ isOpen, setIsOpen }) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className="max-w-md"
        onInteractOutside={() => setIsOpen(false)}
      >
        <DialogClose onClick={() => setIsOpen(false)} />
        <DialogHeader>
          <DialogTitle>Terms of Service</DialogTitle>
          <DialogDescription className="space-y-2 text-sm text-muted-foreground">
            <p>
              Welcome to <strong>Greenify</strong> — your trusted online plant
              store.
            </p>

            <p>
              By using our website, you agree to use it responsibly and for
              personal purposes only.
            </p>
            <p>
              Orders are processed with care, and we do our best to deliver
              healthy plants. However, some variation in size or color may
              occur.
            </p>
            <p>
              Please contact us at <strong>support@greenify.com</strong> if you
              have any issues with your order.
            </p>
            <p>Thank you for growing green with us! </p>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default TermsOfService;
