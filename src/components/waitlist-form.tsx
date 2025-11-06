"use client";

import { useFormStatus } from "react-dom";
import { useEffect, useRef, useState, useActionState } from "react";
import { Clipboard, ClipboardCheck, Gift, Loader2, Mail, PartyPopper } from "lucide-react";
import { joinWaitlist } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Joining...
        </>
      ) : (
        "Join the Waitlist"
      )}
    </Button>
  );
}

export function WaitlistForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const [state, formAction] = useActionState(joinWaitlist, {
    message: "",
    success: false,
  });

  useEffect(() => {
    if (state.success) {
      setShowSuccess(true);
      if (typeof window !== "undefined") {
        const baseUrl = window.location.origin;
        setReferralLink(`${baseUrl}/?ref=${state.referralCode}`);
      }
      formRef.current?.reset();
    } else if (state.message) {
      // This is a hack to prevent the initial empty message from showing a toast.
      if (formRef.current?.elements["email" as any]?.value) {
        toast({
          title: "Oops!",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, toast]);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  if (showSuccess) {
    return (
        <Card className="w-full max-w-md animate-in fade-in-50 zoom-in-95 duration-500">
          <CardHeader className="items-center text-center p-6">
            <PartyPopper className="h-12 w-12 text-primary" />
            <CardTitle className="text-2xl mt-4">You're on the list!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center p-6 pt-0">
            <p className="text-muted-foreground">
              Thank you for joining. We'll be in touch soon!
            </p>
            <div className="rounded-lg border bg-card p-4">
                <div className="flex items-center justify-center gap-2 mb-2 font-semibold">
                  <Gift className="h-5 w-5 text-accent" />
                  <span>Refer friends, get early access!</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Share your unique link:</p>
              <div className="relative flex items-center">
                <Input
                  readOnly
                  value={referralLink}
                  className="pr-12 text-sm bg-background"
                  aria-label="Your unique referral link"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 h-8 w-8"
                  onClick={handleCopy}
                  aria-label="Copy referral link"
                >
                  {copied ? (
                    <ClipboardCheck className="h-4 w-4 text-green-500" />
                  ) : (
                    <Clipboard className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="w-full max-w-md space-y-4">
      <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="pl-10 h-14 text-base"
              aria-label="Email address"
          />
      </div>
      <SubmitButton />
    </form>
  );
}
