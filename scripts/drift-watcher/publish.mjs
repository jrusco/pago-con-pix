export const LABEL = 'drift-watcher';
export const HEALTH_LABEL = 'watcher-health';
const LABELS = {
  [LABEL]: { color: 'd93f0b', description: 'A watched source or the FX gap changed' },
  [HEALTH_LABEL]: { color: 'fbca04', description: 'The watcher cannot read a source' },
};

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

// health is null when no source is unhealthy.
export async function publishHealth(client, health, { dryRun, log }) {
  const existing = client ? (await client.listOpenIssues(HEALTH_LABEL))[0] : undefined;
  if (!health && !existing) return;
  // Only the latest report counts, so a set that returns to an earlier one is reported again.
  let last;
  if (existing) {
    const seen = [existing, ...(await client.listComments(existing.number))];
    last = seen.flatMap((item) => [...(item.body ?? '').matchAll(/<!-- health:(\w+) -->/g)]).at(-1)?.[1];
  }
  // An issue without any marker has nothing to recover from.
  if (!health && !last) return;
  const report = health ?? {
    title: 'Watcher health: recovered',
    body: 'No source is over the failure limit now.\n\n<!-- health:recovered -->',
    fingerprint: 'recovered',
  };
  if (last === report.fingerprint) {
    log(`Watcher health unchanged in #${existing.number}. Nothing to do.`);
    return;
  }
  if (dryRun) {
    const action = existing ? `comment on #${existing.number}` : 'create an issue';
    log(`DRY RUN: WOULD ${action}\nTitle: ${report.title}\n\n${report.body}`);
    return;
  }
  if (existing) {
    await client.createComment(existing.number, `## ${report.title}\n\n${report.body}`);
    return;
  }
  await client.ensureLabel(HEALTH_LABEL);
  await client.createIssue(report, HEALTH_LABEL);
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
    listOpenIssues: async (label = LABEL) =>
      (await call('GET', `/issues?state=open&labels=${label}&per_page=100`)).filter((i) => !i.pull_request),
    listComments: async (number) => {
      const all = [];
      for (let page = 1; ; page++) {
        const batch = await call('GET', `/issues/${number}/comments?per_page=100&page=${page}`);
        all.push(...batch);
        if (batch.length < 100) return all;
      }
    },
    ensureLabel: async (label = LABEL) => {
      if (await call('GET', `/labels/${label}`, undefined, [404])) return;
      await call('POST', '/labels', { name: label, ...LABELS[label] });
    },
    createIssue: ({ title, body }, label = LABEL) => call('POST', '/issues', { title, body, labels: [label] }),
    createComment: (number, body) => call('POST', `/issues/${number}/comments`, { body }),
  };
}
