import type { Metadata } from "next";
import { AuthBrandPanel } from "@/features/auth/components/AuthBrandPanel";
import { AuthMobileHeader } from "@/features/auth/components/AuthMobileHeader";
import { DataUsageList } from "@/features/auth/components/DataUsageList";
import { GoogleSignInButton } from "@/features/auth/components/GoogleSignInButton";
import { SignUpFooter } from "@/features/auth/components/SignUpFooter";
import { SignUpIntro } from "@/features/auth/components/SignUpIntro";
import { SignUpLayout } from "@/layouts/signup/SignUpLayout";

export const metadata: Metadata = {
  title: "Create your account · Hush",
  description:
    "Sign up for Hush with Google. Free, no ads, no Shorts, nothing plays next.",
};

export default function SignUpPage() {
  return (
    <SignUpLayout
      mobileHeader={<AuthMobileHeader />}
      brandPanel={<AuthBrandPanel />}
    >
      <SignUpIntro />
      <GoogleSignInButton className="mt-6" />
      <DataUsageList className="mt-7" />
      <SignUpFooter className="mt-auto pt-12 lg:mt-8 lg:pt-0" />
    </SignUpLayout>
  );
}
