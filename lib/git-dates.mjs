import { execFileSync } from "child_process";

function runGit(rootDir, args) {
  return execFileSync("git", args, { cwd: rootDir, encoding: "utf8" }).trim();
}

/**
 * Committer date (ISO 8601) of the latest commit touching any of `paths`,
 * or null if none of them has been committed yet.
 * Fails on shallow clones: there every path would report the tip commit's
 * date, and search engines stop trusting a lastmod that always changes.
 */
export function lastCommitDate(rootDir, paths) {
  if (runGit(rootDir, ["rev-parse", "--is-shallow-repository"]) === "true") {
    throw new Error(
      "Shallow git clone: sitemap lastmod needs full history (use fetch-depth: 0)",
    );
  }
  const date = runGit(rootDir, ["log", "-1", "--format=%cI", "--", ...paths]);
  return date || null;
}
