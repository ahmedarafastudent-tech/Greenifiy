import React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function PrivacyPolicy({ isOpen, setIsOpen }) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className="max-w-md"
        onInteractOutside={() => setIsOpen(false)}
      >
        <DialogClose onClick={() => setIsOpen(false)} />
        <DialogHeader>
          <DialogTitle>Privacy Policy</DialogTitle>
          <DialogDescription className="space-y-2 text-sm text-muted-foreground">
            <p>
              At <strong>Greenify</strong>, your privacy is very important to
              us. We are committed to protecting your personal information and
              ensuring that your experience with us is safe and secure.
            </p>

            <p>
              We only collect information that is necessary to process your
              orders, improve our services, and provide you with a better
              shopping experience.
            </p>

            <p>
              Your information will <strong>never be sold or shared</strong>{" "}
              with third parties except as required to complete your order (such
              as delivery services).
            </p>

            <p>
              We may use cookies to enhance your browsing experience, analyze
              site traffic, and personalize content.
            </p>

            <p>
              If you have any questions about how we handle your data, please
              contact us at <strong>privacy@greenify.com</strong>.
            </p>

            <p>Thank you for trusting Greenify 🌿</p>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default PrivacyPolicy;
