def predict_health_score(metrics: dict) -> dict:
    """
    Calculates a repository health score (0-100) based on fetched metrics.
    Uses a weighted statistical model to evaluate maintainability and activity.
    """
    
    # 1. Activity Score (0-30 points)
    # Based on recent commits (max 100 for API single page limit)
    recent_commits = min(metrics.get("recent_commits", 0), 100)
    activity_score = (recent_commits / 100) * 30
    
    # 2. Popularity & Engagement Score (0-30 points)
    # Based on stars and forks (using a logarithmic-style bounding for realistic caps)
    stars = metrics.get("stars", 0)
    forks = metrics.get("forks", 0)
    
    # Cap stars at 10000 and forks at 2000 for scoring purposes
    norm_stars = min(stars / 10000, 1.0) * 20
    norm_forks = min(forks / 2000, 1.0) * 10
    engagement_score = norm_stars + norm_forks
    
    # 3. Issue Management (0-20 points)
    # Fewer open issues relative to size/stars is better, but some open issues mean active use.
    open_issues = metrics.get("open_issues", 0)
    if stars > 0:
        issue_ratio = open_issues / stars
        # Ideal ratio is around 0.01 to 0.05. 
        if issue_ratio < 0.1:
            issue_score = 20
        elif issue_ratio < 0.3:
            issue_score = 10
        else:
            issue_score = 5
    else:
        issue_score = 10 if open_issues < 10 else 0
        
    # 4. Documentation & Best Practices (0-20 points)
    doc_score = 10 if metrics.get("has_wiki", False) else 0
    if metrics.get("description"):
        doc_score += 10
        
    total_score = round(activity_score + engagement_score + issue_score + doc_score)
    
    # Generate insights
    insights = []
    if activity_score > 25:
        insights.append("Highly active repository with recent commits.")
    elif activity_score < 10:
        insights.append("Low recent commit activity. May be unmaintained.")
        
    if issue_score == 20:
        insights.append("Excellent issue management relative to popularity.")
    elif issue_score <= 5:
        insights.append("High number of open issues compared to repository size.")
        
    if doc_score == 20:
        insights.append("Good documentation practices observed.")
    
    return {
        "health_score": min(total_score, 100),
        "breakdown": {
            "activity": round(activity_score, 1),
            "engagement": round(engagement_score, 1),
            "issue_management": round(issue_score, 1),
            "documentation": round(doc_score, 1)
        },
        "insights": insights
    }
