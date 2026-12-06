// 仮データ（デザイン確認用）。後で GitHub API から取得する想定。
export interface Repository {
  name: string;
  description: string;
  url: string;
  language?: string;
  stars: number;
  updatedAt: string; // ISO 8601
}

export const GITHUB_USER = 'taiyaki715';
export const MAX_REPOSITORIES = 6;

export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  Go: '#00add8',
  Rust: '#dea584',
  Astro: '#ff5a03',
};

export const repositories: Repository[] = [
  {
    name: 'portfolio',
    description: 'Astro で作成した個人ポートフォリオサイト。',
    url: `https://github.com/${GITHUB_USER}/portfolio`,
    language: 'Astro',
    stars: 3,
    updatedAt: '2026-12-05',
  },
  {
    name: 'sample-cli',
    description: '日々の作業を自動化するための小さなコマンドラインツール。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'Go',
    stars: 12,
    updatedAt: '2026-11-20',
  },
  {
    name: 'web-app-template',
    description: 'TypeScript + React のWebアプリ用テンプレート。Lint・テスト設定込み。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'TypeScript',
    stars: 8,
    updatedAt: '2026-10-02',
  },
  {
    name: 'data-notebooks',
    description: 'データ分析の検証用ノートブック集。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'Python',
    stars: 1,
    updatedAt: '2026-09-14',
  },
  {
    name: 'rust-playground',
    description: 'Rust の学習用リポジトリ。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'Rust',
    stars: 0,
    updatedAt: '2026-08-01',
  },
  {
    name: 'dotfiles',
    description: '開発環境の設定ファイル。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'JavaScript',
    stars: 2,
    updatedAt: '2026-07-11',
  },
  {
    name: 'hidden-by-limit',
    description: 'MAX_REPOSITORIES を超えるため表示されないリポジトリ。',
    url: `https://github.com/${GITHUB_USER}`,
    language: 'TypeScript',
    stars: 0,
    updatedAt: '2026-06-01',
  },
];
