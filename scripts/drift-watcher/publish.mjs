export const LABEL = 'drift-watcher';

// client is null only in a dry run without a token.
export async function publish(client, issue, { dryRun, log }) {
  const open = client ? await client.listOpenIssues() : [];
  const existing = open[0];
  if (existing) {
    const seen = [existing, ...(await client.listComments(existing.number))];
    if (seen.some((item) => item.body?.includes(`<!-- drift:${issue.fingerprint} -->`))) {
      log(`Same drift already reported in #${existing.number}. Nothing to do.`);
      return;
    }
  }
  if (dryRun) {
    const action = existing ? `comment on #${existing.number}` : 'create an issue';
    log(`DRY RUN: WOULD ${action}\nTitle: ${issue.title}\n\n${issue.body}`);
    return;
  }
  if (existing) {
    await client.createComment(existing.number, `## ${issue.title}\n\n${issue.body}`);
    return;
  }
  await client.ensureLabel();
  await client.createIssue(issue);
}

export function githubClient({ token, repo, fetchImpl = fetch }) {
  const call = async (method, path, body, allow = []) => {
    const response = await fetchImpl(`https://api.github.com/repos/${repo}${path}`, {
      method,
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'user-agent': 'drift-watcher',
      },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });
    if (allow.includes(response.status)) return null;
    if (!response.ok) throw new Error(`GitHub API ${method} ${path}: HTTP ${response.status}`);
    return response.json();
  };
  return {
    listOpenIssues: async () =>
      (await call('GET', `/issues?state=open&labels=${LABEL}&per_page=100`)).filter((i) => !i.pull_request),
    listComments: async (number) => {
      const all = [];
      for (let page = 1; ; page++) {
        const batch = await call('GET', `/issues/${number}/comments?per_page=100&page=${page}`);
        all.push(...batch);
        if (batch.length < 100) return all;
      }
    },
    ensureLabel: async () => {
      if (await call('GET', `/labels/${LABEL}`, undefined, [404])) return;
      await call('POST', '/labels', {
        name: LABEL,
        color: 'd93f0b',
        description: 'A watched source or the FX gap changed',
      });
    },
    createIssue: ({ title, body }) => call('POST', '/issues', { title, body, labels: [LABEL] }),
    createComment: (number, body) => call('POST', `/issues/${number}/comments`, { body }),
  };
}
