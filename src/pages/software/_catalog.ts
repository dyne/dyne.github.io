import local from '~/content/software.json';
import { loadGitHubRepositories } from '~/lib/remote-content.mjs';
import { normalizeSoftwareCatalog } from '~/lib/software-catalog.mjs';

export const categories = [
	{ id: 'privacy', title: 'Privacy', description: 'Keep files, messages and personal data under your control.' },
	{ id: 'multimedia', title: 'Multimedia', description: 'Mix video, stream radio and make art with code.' },
	{ id: 'development', title: 'Development', description: 'Build software with libraries, languages and developer tools.' },
	{ id: 'security', title: 'Security', description: 'Encrypt files, manage privileges and protect credentials.' },
	{ id: 'network', title: 'Network', description: 'Connect peers, manage DNS and see what happens on your network.' },
];

export const facets = [
	{ key: 'category', label: 'Category', options: categories.map(({ id, title }) => [id, title]) },
	{ key: 'interface', label: 'Interface', options: [['cli', 'CLI'], ['tui', 'TUI'], ['gui', 'GUI']] },
	{ key: 'platform', label: 'Platform', options: [['linux', 'Linux'], ['windows', 'Windows'], ['macos', 'macOS / OS X'], ['android', 'Android']] },
	{ key: 'feature', label: 'Feature', options: [['crypto', 'Cryptography'], ['distro', 'Operating system']] },
];

const modules = import.meta.glob<{ frontmatter: Record<string, unknown> }>('./*.md', { eager: true });
const pages = Object.entries(modules).map(([path, page]) => {
	const id = path.slice(2, -3);
	return { id, url: `/software/${id}/`, frontmatter: page.frontmatter };
});

export const catalog = normalizeSoftwareCatalog({ local, pages, remote: await loadGitHubRepositories() });
