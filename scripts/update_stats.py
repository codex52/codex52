#!/usr/bin/env python3
"""
Auto-update README.md with live GitHub stats and a random quote.

Fetches real data from the GitHub API (repos, stars, followers, following,
account age, top languages) and writes it as text badges into the README
between the STATS_START/STATS_END and QUOTE_START/QUOTE_END markers.

Requires the GH_TOKEN (or ACCESS_TOKEN) environment variable for
authenticated, higher-rate-limit API access.
"""

import os
import re
import json
import urllib.request
import urllib.error
import random
import datetime
import sys

USERNAME = "codex52"
TOKEN = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN") or os.environ.get("ACCESS_TOKEN")

API = "https://api.github.com"

QUOTES = [
    ("The best way to predict the future is to invent it.", "Alan Kay"),
    ("AI is the new electricity.", "Andrew Ng"),
    ("Talk is cheap. Show me the code.", "Linus Torvalds"),
    ("Programs must be written for people to read, and only incidentally for machines to execute.", "Harold Abelson"),
    ("The question of whether machines can think is about as relevant as the question of whether submarines can swim.", "Edsger Dijkstra"),
    ("Any sufficiently advanced technology is indistinguishable from magic.", "Arthur C. Clarke"),
    ("Software is a great combination between artistry and engineering.", "Bill Gates"),
    ("The function of good software is to make the complex appear simple.", "Grady Booch"),
    ("Code is like humor. When you have to explain it, it's bad.", "Cory House"),
    ("First, solve the problem. Then, write the code.", "John Johnson"),
    ("Simplicity is the soul of efficiency.", "Austin Freeman"),
    ("The most important property of a program is whether it accomplishes the intention of its user.", "Alan Perlis"),
    ("Machine intelligence is the last invention that humanity will ever need to make.", "Nick Bostrom"),
    ("The advance of technology is based on making it fit in so that you don't really even notice it.", "Bill Gates"),
    ("The best programmers are not marginally better than merely good ones. They are an order-of-magnitude better.", "Randall E. Stross"),
    ("Walking on water and developing software from a specification are easy if both are frozen.", "Edward V. Berard"),
    ("Before software can be reusable it first has to be usable.", "Ralph Johnson"),
    ("It always seems impossible until it's done.", "Nelson Mandela"),
    ("The only way to learn a new programming language is by writing programs in it.", "Dennis Ritchie"),
    ("Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.", "Antoine de Saint-Exupery"),
]

LANG_COLORS = {
    "Python": "3776AB",
    "JavaScript": "F7DF1E",
    "TypeScript": "3178C6",
    "HTML": "E34F26",
    "CSS": "1572B6",
    "Shell": "89E051",
    "Dockerfile": "384D54",
    "Makefile": "427819",
    "Jupyter Notebook": "DA5B0B",
    "Rust": "DEA584",
    "Go": "00ADD8",
    "Java": "ED8B00",
    "C": "A8B9CC",
    "C++": "00599C",
    "Vue": "4FC08D",
    "Dart": "0175C2",
}


def api_get(path):
    url = f"{API}{path}"
    headers = {"Accept": "application/vnd.github+json"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        print(f"HTTP {e.code} for {url}", file=sys.stderr)
        return None
    except Exception as e:
        print(f"Error fetching {url}: {e}", file=sys.stderr)
        return None


def fetch_stats():
    user = api_get(f"/users/{USERNAME}")
    if not user:
        return None

    repos = []
    page = 1
    while True:
        batch = api_get(f"/users/{USERNAME}/repos?per_page=100&page={page}&sort=updated")
        if not batch:
            break
        repos.extend(batch)
        if len(batch) < 100:
            break
        page += 1

    stars = sum(r.get("stargazers_count", 0) for r in repos)
    forks = sum(r.get("forks_count", 0) for r in repos)

    lang_count = {}
    for r in repos:
        lang = r.get("language")
        if lang:
            lang_count[lang] = lang_count.get(lang, 0) + 1

    total = sum(lang_count.values()) or 1
    top_langs = sorted(lang_count.items(), key=lambda x: x[1], reverse=True)[:5]

    created = user.get("created_at", "")
    try:
        created_dt = datetime.datetime.fromisoformat(created.replace("Z", "+00:00"))
        now = datetime.datetime.now(datetime.timezone.utc)
        age_days = (now - created_dt).days
        years = age_days // 365
        months = (age_days % 365) // 30
        account_age = f"{years}y {months}m" if years > 0 else f"{months}m"
    except Exception:
        account_age = "—"

    return {
        "repos": user.get("public_repos", 0),
        "stars": stars,
        "forks": forks,
        "followers": user.get("followers", 0),
        "following": user.get("following", 0),
        "account_age": account_age,
        "top_langs": top_langs,
        "total_lang_repos": total,
        "updated_at": now.strftime("%Y-%m-%d %H:%M UTC"),
    }


def build_stats_block(stats):
    """Build the full stats section with real numbers as text badges + dynamic images."""
    if not stats:
        return None

    # Text badges with real numbers
    badge = (
        lambda label, val, color: f'<img src="https://img.shields.io/badge/{label}-{val}-{color}?style=for-the-badge&labelColor=000" alt="{label}" />'
    )

    text_badges = "\n".join([
        badge("Repos", stats["repos"], "00D4FF"),
        badge("Stars", stats["stars"], "00FF41"),
        badge("Followers", stats["followers"], "7C3AED"),
        badge("Following", stats["following"], "FF6B35"),
        badge("Forks", stats["forks"], "00D4FF"),
        badge("Age", stats["account_age"], "00FF41"),
    ])

    # Dynamic stat images (always current)
    stats_img = (
        f"https://github-readme-stats.vercel.app/api?username={USERNAME}"
        "&show_icons=true&theme=dark&hide_border=true&bg_color=000000"
        "&title_color=00D4FF&icon_color=00FF41&text_color=CCCCCC&ring_color=00D4FF"
    )
    streak_img = (
        f"https://github-readme-streak-stats.herokuapp.com/?user={USERNAME}"
        "&theme=dark&hide_border=true&background=000000&ring=00D4FF"
        "&fire=00FF41&currStreakLabel=00D4FF&sideLabels=CCCCCC&dates=555555"
    )
    langs_img = (
        f"https://github-readme-stats.vercel.app/api/top-langs/?username={USERNAME}"
        "&layout=compact&theme=dark&hide_border=true&bg_color=000000"
        "&title_color=00D4FF&text_color=CCCCCC"
    )
    graph_img = (
        f"https://github-readme-activity-graph.vercel.app/graph?username={USERNAME}"
        "&theme=react-dark&hide_border=true&bg_color=000000"
        "&color=00D4FF&line=00D4FF&point=00FF41"
    )

    lines = [
        f"<!-- Last updated: {stats['updated_at']} -->",
        "",
        text_badges,
        "",
        f'<img src="{stats_img}" height="170" alt="Stats" />',
        f'<img src="{streak_img}" height="170" alt="Streak" />',
        f'<br/>',
        f'<img src="{langs_img}" height="170" alt="Top Languages" />',
        f'<img src="{graph_img}" width="100%" alt="Activity Graph" />',
    ]
    return "\n".join(lines)


def build_quote_block():
    text, author = random.choice(QUOTES)
    return f'> _"{text}"_\n> — **{author}**'


def replace_between(content, start_marker, end_marker, new_block):
    pattern = re.compile(
        rf"(<!--\s*{re.escape(start_marker)}\s*-->)(.*?)(<!--\s*{re.escape(end_marker)}\s*-->)",
        re.DOTALL,
    )
    replacement = rf"\1\n{new_block}\n\3"
    return pattern.sub(replacement, content)


def main():
    readme_path = os.path.join(os.path.dirname(__file__), "..", "README.md")
    readme_path = os.path.normpath(readme_path)

    with open(readme_path, "r", encoding="utf-8") as f:
        content = f.read()

    stats = fetch_stats()
    if stats:
        print(f"  Repos:     {stats['repos']}")
        print(f"  Stars:     {stats['stars']}")
        print(f"  Followers: {stats['followers']}")
        print(f"  Following: {stats['following']}")
        print(f"  Forks:     {stats['forks']}")
        print(f"  Age:       {stats['account_age']}")
        stats_block = build_stats_block(stats)
        if stats_block:
            content = replace_between(content, "STATS_START", "STATS_END", stats_block)
    else:
        print("WARNING: Could not fetch stats — keeping existing README content.", file=sys.stderr)

    quote_block = build_quote_block()
    content = replace_between(content, "QUOTE_START", "QUOTE_END", quote_block)

    with open(readme_path, "w", encoding="utf-8") as f:
        f.write(content)

    print("README updated successfully.")


if __name__ == "__main__":
    main()
