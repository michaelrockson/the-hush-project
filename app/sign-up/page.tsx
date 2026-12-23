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
  title: "Create your account · Hush",
  description:
    "Sign up for Hush with Google. Free, no ads, no Shorts, nothing plays next.",
};

export default function SignUpPage() {
  return (
    <AuthLayout
      mobileHeader={<AuthMobileHeader />}
      brandPanel={<AuthBrandPanel />}
    >
      <AuthIntro
        title="Create your account"
        description="Free, no ads. Sign in with Google to search and make notes."
      />
      <GoogleSignInButton className="mt-6" />
      <DataUsageList
        accountItemText="Your name and email, to create your account."
        className="mt-7"
      />
      <AuthFooter
        prompt="Already have an account?"
        linkLabel="Sign in"
        href={authLinks.signIn}
        className="mt-auto pt-12 lg:mt-8 lg:pt-0"
      />
    </AuthLayout>
  );
}
