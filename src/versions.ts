// Only use public metadata in the public build. Never ship access tokens.
const semver = /^\d+\.\d+\.\d+$/;
async function reportVersion() {
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/nkfire/rescue_reports/main/ext_emconf.php",
      { signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw Error(String(response.status));
    const version = (await response.text()).match(
      /^\s*['"]version['"]\s*=>\s*['"]([\d.]+)['"]/m,
    )?.[1];
    if (!version || !semver.test(version)) throw Error("Invalid metadata");
    console.info("Rescue Reports main:", version);
    return version;
  } catch {
    console.warn(
      "Cannot verify Rescue Reports version. Using labelled snapshot.",
    );
    return null;
  }
}
export const rescue = await reportVersion();
const configured = process.env.HEATING_VERSION?.trim();
export const heating =
  configured && semver.test(configured) ? configured : null;
