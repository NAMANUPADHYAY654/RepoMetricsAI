import requests
import re
from typing import Dict, Any

def extract_owner_repo(url: str) -> tuple:
    """Extract owner and repo name from a GitHub URL."""
    pattern = r"github\.com/([^/]+)/([^/]+)"
    match = re.search(pattern, url)
    if match:
        repo = match.group(2)
        if repo.endswith('.git'):
            repo = repo[:-4]
        return match.group(1), repo
    return None, None

def fetch_repo_metrics(url: str, token: str = None) -> Dict[str, Any]:
    """
    Fetches raw repository metrics from the GitHub API.
    For demonstration purposes in the daily project, we fetch:
    - Stars, Forks, Open Issues
    - Basic commit activity (heuristic based on recent commits)
    """
    owner, repo = extract_owner_repo(url)
    if not owner or not repo:
        raise ValueError("Invalid GitHub repository URL")

    headers = {"Accept": "application/vnd.github.v3+json"}
    if token:
        headers["Authorization"] = f"token {token}"

    base_url = f"https://api.github.com/repos/{owner}/{repo}"
    
    # Fetch repository details
    repo_resp = requests.get(base_url, headers=headers)
    if repo_resp.status_code != 200:
        raise ValueError(f"Failed to fetch repository data: {repo_resp.json().get('message', 'Unknown error')}")
    
    repo_data = repo_resp.json()
    
    # Fetch recent commits (per_page=100)
    commits_url = f"{base_url}/commits?per_page=100"
    commits_resp = requests.get(commits_url, headers=headers)
    commit_count = len(commits_resp.json()) if commits_resp.status_code == 200 else 0
    
    # Mock some data for the daily project to avoid rate limits on complex queries
    # In a full project, we would calculate issue resolution time from closed issues.
    metrics = {
        "stars": repo_data.get("stargazers_count", 0),
        "forks": repo_data.get("forks_count", 0),
        "open_issues": repo_data.get("open_issues_count", 0),
        "size_kb": repo_data.get("size", 0),
        "has_wiki": repo_data.get("has_wiki", False),
        "recent_commits": commit_count,
        "name": repo_data.get("full_name", ""),
        "description": repo_data.get("description", "")
    }
    
    return metrics
