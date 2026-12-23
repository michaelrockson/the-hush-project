import type { Metadata } from "next";
import {
  AuthBrandPanel,
  AuthFooter,
  AuthIntro,
  AuthMobileHeader,
  DataUsageList,
  GoogleSignInButton,
  authLinks,
} from "@/features/auth";
import { AuthLayout } from "@/layouts/auth/AuthLayout";

export const metadata: Metadata = {
  title: "Sign in · Hush",
  description:
    "Sign in to Hush with Google. Free, no ads, no Shorts, nothing plays next.",
};

export default function SignInPage() {
  return (
    <AuthLayout
      mobileHeader={<AuthMobileHeader />}
      brandPanel={<AuthBrandPanel />}
    >
      <AuthIntro
        title="Sign in to your account"
        description="Welcome back. Continue with Google to pick up where you left off."
      />
      <GoogleSignInButton className="mt-6" />
      <DataUsageList
        accountItemText="Your name and email, to sign you in."
        className="mt-7"
      />
      <AuthFooter
        prompt="Don't have an account?"
        linkLabel="Sign up"
        href={authLinks.signUp}
        className="mt-auto pt-12 lg:mt-8 lg:pt-0"
      />
    </AuthLayout>
  );
}
