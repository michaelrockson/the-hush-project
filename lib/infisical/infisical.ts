import { InfisicalSDK, ListSecretsResponse } from "@infisical/sdk";

const client = new InfisicalSDK({
  siteUrl: process.env.INFISICAL_SITE_URL!,
});

function getRequiredEnvVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Environment variable ${name} must be set.`);
  }

  return value;
}

function resolveInfisicalEnvironment(): string {
  if (process.env.ENVIRONMENT) {
    return process.env.ENVIRONMENT;
  }

  if (process.env.VERCEL_ENV === "production") {
    return "prod";
  }

  if (process.env.VERCEL_ENV === "preview") {
    return "staging";
  }

  return "dev";
}

async function authenticateInfisicalClient(): Promise<void> {
  const clientId = getRequiredEnvVariable("INFISICAL_CLIENT_ID");
  const clientSecret = getRequiredEnvVariable("INFISICAL_CLIENT_SECRET");

  try {
    await client.auth().universalAuth.login({ clientId, clientSecret });
  } catch (error) {
    throw new Error("Error authenticating with Infisical.", { cause: error });
  }
}

async function fetchInfisicalSecrets(): Promise<ListSecretsResponse> {
  const projectId = getRequiredEnvVariable("INFISICAL_PROJECT_ID");
  const environment = resolveInfisicalEnvironment();

  try {
    return await client.secrets().listSecrets({
      projectId,
      environment,
      secretPath: "/",
      attachToProcessEnv: true,
    });
  } catch (error) {
    throw new Error("Error fetching secrets from Infisical.", { cause: error });
  }
}

async function loadInfisicalSecrets(): Promise<void> {
  await authenticateInfisicalClient();
  await fetchInfisicalSecrets();
}

export { loadInfisicalSecrets };
