#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CURATED_PATH = path.join(ROOT_DIR, 'src', 'data', 'curatedRepos.json');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'pinnedRepos.json');

const USERNAME = process.env.GITHUB_USERNAME || 'alipmirzaei';
const GH_PIN_TOKEN = process.env.GH_PIN_TOKEN || '';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';
const ALLOW_FALLBACK = process.argv.includes('--allow-fallback');

const TOPIC_DISPLAY_MAP = {
  ai: 'AI',
  ml: 'ML',
  dl: 'DL',
  llm: 'LLM',
  llms: 'LLMs',
  rag: 'RAG',
  ragas: 'RAGAS',
  dspy: 'DSPy',
  chromadb: 'ChromaDB',
  pytorch: 'PyTorch',
  tensorflow: 'TensorFlow',
  huggingface: 'HuggingFace',
  nlp: 'NLP',
  cv: 'CV',
  vit: 'ViT',
  cnn: 'CNN',
  lora: 'LoRA',
  peft: 'PEFT',
  lstm: 'LSTM',
  gru: 'GRU',
  mcts: 'MCTS',
  python: 'Python',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  react: 'React',
  fastapi: 'FastAPI',
  langchain: 'LangChain',
  langgraph: 'LangGraph',
  'sentence-transformers': 'Sentence-Transformers',
  'scikit-learn': 'Scikit-learn',
  numpy: 'NumPy',
  scipy: 'SciPy',
  pandas: 'Pandas',
};

function formatTopic(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (!key) return '';
  if (TOPIC_DISPLAY_MAP[key]) return TOPIC_DISPLAY_MAP[key];
  return key
    .split(/[-_\s]+/)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

function classifyRepo(name, description, topics, primaryLanguage) {
  const haystack = `${name} ${description} ${topics.join(' ')} ${primaryLanguage}`.toLowerCase();

  if (/\b(rag|ragas|dspy|chromadb|langchain|langgraph|agent|chatbot|support|copilot|retrieval)\b/.test(haystack)) {
    return { focus: 'RAG & Agentic AI', iconType: 'rag' };
  }
  if (/\b(lora|peft|llm|nlp|transformer|bert|gpt|huggingface|sentiment|classification)\b/.test(haystack)) {
    return { focus: 'NLP & LLMs', iconType: 'nlp' };
  }
  if (/\b(vision|vit|cnn|resnet|yolo|opencv|image|pathology|segmentation|detection)\b/.test(haystack)) {
    return { focus: 'Computer Vision', iconType: 'vision' };
  }
  if (/\b(time-series|timeseries|forecast|autoformer|lstm|gru|ecg|anomaly|signal|weather)\b/.test(haystack)) {
    return { focus: 'Time-Series', iconType: 'timeseries' };
  }
  if (/\b(mcts|pacman|game|minimax|search|planning|adversarial)\b/.test(haystack)) {
    return { focus: 'Game AI & Search', iconType: 'gameai' };
  }
  return { focus: 'Data Science & ML', iconType: 'code' };
}

function stripMarkdown(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(^|\s)_([^_]+)_(\s|$)/g, '$1$2$3')
    .replace(/[*`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractReadmeData(readmeText, fallbackDescription) {
  if (!readmeText || typeof readmeText !== 'string') {
    return {
      highlights: [fallbackDescription || 'Public repository synced automatically from GitHub.'],
      headings: [],
    };
  }

  // Strip YAML frontmatter and fenced code blocks so shell/python `#` comments aren't mistaken for headings
  const cleaned = readmeText
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '')
    .replace(/```[\s\S]*?```/g, '');
  const lines = cleaned.split(/\r?\n/);

  const headings = [];
  const topLevelBullets = [];
  const allBullets = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('![') || trimmed.startsWith('[![')) continue;

    const headingMatch = trimmed.match(/^#{1,2}\s+(.+)$/);
    if (headingMatch) {
      const h = stripMarkdown(headingMatch[1])
        .replace(/^[^a-zA-Z0-9]+/, '')
        .replace(/\s*---+\s*$/, '')
        .trim();
      if (
        h &&
        h.length >= 3 &&
        h.length <= 65 &&
        !/^(prerequisites|installation|setup|usage|environment|optional|required|license)/i.test(h)
      ) {
        headings.push(h);
      }
      continue;
    }

    const indent = rawLine.length - rawLine.trimStart().length;
    const bulletMatch = trimmed.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      const item = stripMarkdown(bulletMatch[1])
        .replace(/^[^a-zA-Z0-9]+/, '')
        .replace(/:$/, '')
        .trim();
      if (item.length >= 18 && item.length <= 220 && !/^http/i.test(item)) {
        if (indent <= 1) {
          topLevelBullets.push(item);
        }
        allBullets.push(item);
      }
    }
  }

  const chosenBullets = topLevelBullets.length >= 2 ? topLevelBullets : allBullets;

  // Include first informative non-colon paragraph if bullet count < 4
  const introParagraphs = cleaned
    .split(/\n\s*\n/)
    .map((p) => stripMarkdown(p))
    .filter(
      (p) =>
        p.length >= 55 &&
        p.length <= 260 &&
        !p.endsWith(':') &&
        !p.startsWith('#') &&
        !p.startsWith('```') &&
        !p.startsWith('|') &&
        !/^---+$/.test(p)
    );

  const highlights = [];
  for (const b of chosenBullets) {
    if (!highlights.includes(b)) {
      highlights.push(b);
    }
    if (highlights.length >= 4) break;
  }
  if (highlights.length < 3) {
    for (const p of introParagraphs) {
      if (!highlights.includes(p)) {
        highlights.push(p);
      }
      if (highlights.length >= 4) break;
    }
  }

  return {
    highlights:
      highlights.length > 0
        ? highlights
        : [fallbackDescription || 'Public repository synced automatically from GitHub.'],
    headings: headings.slice(0, 5),
  };
}

function formatMonthYear(isoDate) {
  if (!isoDate) return 'Recent';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

async function fetchViaGraphQL(token) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              nameWithOwner
              description
              url
              stargazerCount
              forkCount
              updatedAt
              primaryLanguage { name }
              repositoryTopics(first: 8) {
                nodes { topic { name } }
              }
              object(expression: "HEAD:README.md") {
                ... on Blob { text }
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'alipmirzaei-portfolio-sync',
    },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL HTTP ${res.status}`);
  }

  const json = await res.json();
  if (json.errors && json.errors.length > 0) {
    throw new Error(`GraphQL error: ${json.errors.map((e) => e.message).join('; ')}`);
  }

  const nodes = json?.data?.user?.pinnedItems?.nodes;
  if (!Array.isArray(nodes) || nodes.length === 0) {
    throw new Error('GraphQL returned no pinnedItems nodes');
  }

  return nodes.map((repo) => ({
    name: repo.name,
    ownerWithName: repo.nameWithOwner || `${USERNAME}/${repo.name}`,
    url: repo.url,
    description: repo.description || '',
    stars: repo.stargazerCount ?? 0,
    forks: repo.forkCount ?? 0,
    updatedAt: repo.updatedAt || '',
    language: repo.primaryLanguage?.name || '',
    topics: (repo.repositoryTopics?.nodes || []).map((t) => t?.topic?.name).filter(Boolean),
    readme: repo.object?.text || '',
  }));
}

async function fetchViaProfileAndRest() {
  const profileRes = await fetch(`https://github.com/${USERNAME}`, {
    headers: {
      'User-Agent': 'alipmirzaei-portfolio-sync',
      Accept: 'text/html',
    },
  });

  if (!profileRes.ok) {
    throw new Error(`Profile page HTTP ${profileRes.status}`);
  }

  const html = await profileRes.text();
  const pinnedSlugs = [];
  const regex = /class="pinned-item-list-item-content[\s\S]*?<a[^>]*href="\/([^/"?#]+\/[^/"?#]+)"/g;
  for (const match of html.matchAll(regex)) {
    const slug = match[1];
    if (slug && !pinnedSlugs.includes(slug)) {
      pinnedSlugs.push(slug);
    }
    if (pinnedSlugs.length >= 6) break;
  }

  if (pinnedSlugs.length === 0) {
    throw new Error('Could not parse pinned repositories from GitHub profile HTML');
  }

  const restHeaders = {
    'User-Agent': 'alipmirzaei-portfolio-sync',
    Accept: 'application/vnd.github+json',
  };
  const restToken = GH_PIN_TOKEN || GITHUB_TOKEN;
  if (restToken) {
    restHeaders.Authorization = `Bearer ${restToken}`;
  }

  const repos = await Promise.all(
    pinnedSlugs.map(async (slug) => {
      const repoRes = await fetch(`https://api.github.com/repos/${slug}`, { headers: restHeaders });
      if (!repoRes.ok) {
        throw new Error(`REST repo ${slug} HTTP ${repoRes.status}`);
      }
      const meta = await repoRes.json();

      let readme = '';
      try {
        const readmeRes = await fetch(`https://raw.githubusercontent.com/${slug}/HEAD/README.md`, {
          headers: { 'User-Agent': 'alipmirzaei-portfolio-sync' },
        });
        if (readmeRes.ok) {
          readme = await readmeRes.text();
        }
      } catch {
        // README optional
      }

      return {
        name: meta.name,
        ownerWithName: meta.full_name || slug,
        url: meta.html_url || `https://github.com/${slug}`,
        description: meta.description || '',
        stars: meta.stargazers_count ?? 0,
        forks: meta.forks_count ?? 0,
        updatedAt: meta.updated_at || '',
        language: meta.language || '',
        topics: Array.isArray(meta.topics) ? meta.topics : [],
        readme,
      };
    })
  );

  return repos;
}

function mergeRepoRecord(liveRepo, index, curatedMap) {
  const key = liveRepo.name.toLowerCase();
  const curated = curatedMap[key];
  const code = `REPO_${String(index + 1).padStart(2, '0')}`;
  const id = `repo-${String(index + 1).padStart(2, '0')}`;

  if (curated) {
    return {
      id,
      code,
      name: liveRepo.name,
      repoUrl: liveRepo.url,
      focus: curated.focus,
      description: liveRepo.description || curated.description,
      stack: curated.stack,
      iconType: curated.iconType,
      stars: liveRepo.stars,
      forks: liveRepo.forks,
      language: liveRepo.language || undefined,
      updatedAt: liveRepo.updatedAt || undefined,
      isAutoSynced: false,
      metrics: curated.metrics,
      telemetryLogs: curated.telemetryLogs,
      keyHighlights: curated.keyHighlights,
    };
  }

  // Newly pinned repository not yet in curatedRepos.json: enrich strictly from verified GitHub data
  const { focus, iconType } = classifyRepo(
    liveRepo.name,
    liveRepo.description,
    liveRepo.topics,
    liveRepo.language
  );

  const formattedTopics = liveRepo.topics.map(formatTopic).filter(Boolean);
  const stack = [];
  if (liveRepo.language) {
    stack.push(liveRepo.language);
  }
  for (const t of formattedTopics) {
    if (!stack.some((existing) => existing.toLowerCase() === t.toLowerCase())) {
      stack.push(t);
    }
    if (stack.length >= 5) break;
  }

  const { highlights, headings } = extractReadmeData(liveRepo.readme, liveRepo.description);

  const telemetryLogs = [
    `[GITHUB] Synced pinned repository: ${liveRepo.ownerWithName}`,
    `[STACK] Primary: ${liveRepo.language || 'Unknown'} | Topics: ${stack.join(', ') || 'None'}`,
    `[STATS] Stars: ${liveRepo.stars} | Forks: ${liveRepo.forks} | Updated: ${formatMonthYear(liveRepo.updatedAt)}`,
    ...(headings.length > 0
      ? [`[README] Documented sections: ${headings.join(' / ')}`]
      : ['[README] Repository overview extracted from HEAD:README.md']),
  ];

  const metrics = [
    { label: 'LANGUAGE', value: liveRepo.language || 'Multi' },
    { label: 'STARS', value: String(liveRepo.stars) },
    { label: 'FORKS', value: String(liveRepo.forks) },
    { label: 'UPDATED', value: formatMonthYear(liveRepo.updatedAt) },
  ];

  return {
    id,
    code,
    name: liveRepo.name,
    repoUrl: liveRepo.url,
    focus,
    description: liveRepo.description || `${liveRepo.name} — pinned repository on GitHub.`,
    stack: stack.length > 0 ? stack : ['GitHub'],
    iconType,
    stars: liveRepo.stars,
    forks: liveRepo.forks,
    language: liveRepo.language || undefined,
    updatedAt: liveRepo.updatedAt || undefined,
    isAutoSynced: true,
    metrics,
    telemetryLogs,
    keyHighlights: highlights,
  };
}

async function main() {
  const curatedRaw = await fs.readFile(CURATED_PATH, 'utf8');
  const curatedMap = JSON.parse(curatedRaw);

  let liveRepos;
  let source = 'profile-html+rest';

  if (GH_PIN_TOKEN) {
    try {
      liveRepos = await fetchViaGraphQL(GH_PIN_TOKEN);
      source = 'graphql';
    } catch (err) {
      console.warn(`[sync-pinned-repos] GraphQL sync failed (${err.message}), falling back to public profile + REST...`);
    }
  }

  if (!liveRepos) {
    liveRepos = await fetchViaProfileAndRest();
  }

  const merged = liveRepos.map((repo, idx) => mergeRepoRecord(repo, idx, curatedMap));
  const payload = {
    username: USERNAME,
    syncedAt: new Date().toISOString(),
    source,
    repositories: merged,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `[sync-pinned-repos] Synced ${merged.length} pinned repos for @${USERNAME} via ${source}: ${merged.map((r) => r.name).join(', ')}`
  );
}

main().catch(async (err) => {
  if (ALLOW_FALLBACK) {
    try {
      const existing = JSON.parse(await fs.readFile(OUTPUT_PATH, 'utf8'));
      if (Array.isArray(existing?.repositories) && existing.repositories.length > 0) {
        console.warn(
          `[sync-pinned-repos] Sync skipped (${err.message}); keeping existing ${existing.repositories.length} cached repositories.`
        );
        process.exit(0);
      }
    } catch {
      // fall through
    }
  }
  console.error(`[sync-pinned-repos] Failed: ${err.message}`);
  process.exit(1);
});
