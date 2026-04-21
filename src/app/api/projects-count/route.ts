import { getGitHubStats } from "@/utils/github";
 
export async function GET() {
  try {
    const stats = await getGitHubStats();
    return Response.json({ count: stats.repos });
  } catch {
    return Response.json({ count: 18 }); // fallback if GitHub API fails
  }
}
 