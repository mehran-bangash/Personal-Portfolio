import { githubStats, siteConfig } from "@/config/site";
import { getGitHubStats } from "@/utils/github";
import { GithubSectionClient, GitHubStatCard } from "./GithubSectionClient";

export async function GithubSection() {
  let githubStatsData: GitHubStatCard[] = githubStats.map((stat) => ({
    ...stat,
    value: 0,
  }));

  try {
    const stats = await getGitHubStats();

    githubStatsData = githubStats.map((stat) => {
      switch (stat.label) {
        case "Stars Earned":
          return { ...stat, value: stats.stars };
        case "Repositories":
          return { ...stat, value: stats.repos };
        case "Total Forks":
          return { ...stat, value: stats.forks };
        case "Followers":
          return { ...stat, value: stats.followers };
        case "Following":
          return { ...stat, value: stats.following };
        case "Days Active":
          return { ...stat, value: stats.daysActive };
        default:
          return stat;
      }
    });
  } catch (error) {
    console.error("GitHub stats fetch failed:", error);
  }

  return <GithubSectionClient stats={githubStatsData} githubUrl={siteConfig.github} />;
}
