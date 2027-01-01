"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { authLinks } from "@/features/auth/auth.links";
import { authClient } from "@/lib/auth/authClient";

export function GoogleAuthButton({ className }: { className?: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleGoogleAuthClick() {
    setIsLoading(true);
    setErrorMessage(null);

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: authLinks.home,
      newUserCallbackURL: authLinks.home,
      errorCallbackURL: authLinks.signIn,
    });

    if (error) {
      setErrorMessage("Google sign-in failed. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <Button
        type="button"
        variant="outline"
        disabled={isLoading}
        onClick={handleGoogleAuthClick}
        className="h-11 w-full gap-3 text-[15px] lg:h-10 lg:rounded-md lg:text-sm"
      >
        <FcGoogle aria-hidden className="size-4.5" />
        Continue with Google
      </Button>
      {errorMessage && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
