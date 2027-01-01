export async function register() {
  // Deployed environments get secrets from Infisical's Vercel sync; only local dev fetches them at startup.
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NODE_ENV === "development"
  ) {
    const { loadInfisicalSecrets } = await import("@/lib/infisical/infisical");
    await loadInfisicalSecrets();
  }
}
