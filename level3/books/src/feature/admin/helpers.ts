import config from "../../config.ts";

export const checkAdminAuthorization = (credential: string) => {
  const decodedCreds = Buffer.from(credential, "base64").toString("utf8");

  return decodedCreds === `${config.adminUser}:${config.adminPassword}`;
};
