// ビルド時に GitHub REST API から公開リポジトリを取得する。
// サイトは静的ビルドなので、内容はビルドした時点のもの。

export const GITHUB_USER = 'taiyaki715';
export const MAX_REPOSITORIES = 6;

export interface Repository {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  pushedAt: string; // ISO 8601
}

// API レスポンスのうち使うフィールドだけ
interface ApiRepository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  Go: '#00add8',
  Rust: '#dea584',
  Astro: '#ff5a03',
  HTML: '#e34c26',
  CSS: '#663399',
  SCSS: '#c6538c',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Shell: '#89e051',
  Java: '#b07219',
  Kotlin: '#a97bff',
  Swift: '#f05138',
  Dart: '#00b4ab',
  Ruby: '#701516',
  PHP: '#4f5d95',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  'Jupyter Notebook': '#da5b0b',
  Dockerfile: '#384d54',
};

/**
 * 公開リポジトリを最終 push の新しい順で返す。
 * フォーク・アーカイブ済み・プロフィール README 用リポジトリ（ユーザー名と同名）は除外。
 * 取得に失敗した場合はビルドを止めずに空配列を返す（セクションは空表示になる）。
 */
export async function fetchRepositories(user: string = GITHUB_USER): Promise<Repository[]> {
  const url = `https://api.github.com/users/${user}/repos?type=owner&sort=pushed&per_page=100`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-build',
  };
  // 任意：レート制限（未認証 60回/時）を避けたい場合に設定
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }
    const data = (await res.json()) as ApiRepository[];
    return data
      .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== user.toLowerCase())
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      }));
  } catch (err) {
    console.warn(`[github] リポジトリの取得に失敗しました: ${(err as Error).message}`);
    return [];
  }
}
