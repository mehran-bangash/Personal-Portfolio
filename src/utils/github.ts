export interface GitHubStats {
  stars: number;
  repos: number;
  forks: number;
  followers: number;
  following: number;
  daysActive: number;
}

const GITHUB_API_URL = "https://api.github.com";

export async function getGitHubStats(): Promise<GitHubStats> {
  const username = process.env.GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;

  if (!username) {
    throw new Error("Missing GITHUB_USERNAME environment variable");
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const profileResponse = await fetch(`${GITHUB_API_URL}/users/${encodeURIComponent(username)}`, {
  headers,
  next: { revalidate: 300 }, // ← change from 3600 to 300
});

  const profileJson = await profileResponse.json();

  if (!profileResponse.ok) {
    throw new Error(
      `GitHub profile fetch failed (${profileResponse.status}): ${JSON.stringify(profileJson)}`
    );
  }

  const profileData = profileJson;
  const followers = profileData.followers ?? 0;
  const following = profileData.following ?? 0;
  const repos = profileData.public_repos ?? 0;
  const createdAt = profileData.created_at ? new Date(profileData.created_at) : new Date();

  let stars = 0;
  let forks = 0;
  let page = 1;

  while (true) {
    const reposResponse = await fetch(
      `${GITHUB_API_URL}/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}`,
      {
        headers,
        next: { revalidate: 300 },
      }
    );

    const reposJson = await reposResponse.json();

    if (!reposResponse.ok) {
      throw new Error(`GitHub repos fetch failed (${reposResponse.status}): ${JSON.stringify(reposJson)}`);
    }

    const reposPage = reposJson as Array<{
      stargazers_count?: number;
      forks_count?: number;
    }>;

    if (!Array.isArray(reposPage) || reposPage.length === 0) {
      break;
    }

    for (const repo of reposPage) {
      stars += repo.stargazers_count ?? 0;
      forks += repo.forks_count ?? 0;
    }

    if (reposPage.length < 100) {
      break;
    }

    page += 1;
  }

  const now = new Date();
  const daysActive = Math.max(
    0,
    Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24))
  );

  return {
    stars,
    repos,
    forks,
    followers,
    following,
    daysActive,
  };
}
