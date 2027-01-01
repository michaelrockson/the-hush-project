export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { loadInfisicalSecrets } = await import("@/lib/infisical/infisical");
    await loadInfisicalSecrets();
  }
}
