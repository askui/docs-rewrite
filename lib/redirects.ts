import { source } from '@/lib/source';

// Pages of the newest docs version that moved to another URL. The old URL keeps
// working as a redirect stub (`app/docs/[[...slug]]/page.tsx`), because links to
// it live outside these docs: other repositories, the web, bookmarks.
//
// A stub is written only while the old URL has no page of its own and the new
// one has. The site shell deploys from main, but the newest version's content
// from the newest release tag (AGENTS.md, "How the build works"), so a move
// merged on main takes effect only with the release that ships it. Until then
// the old page is still there, and no stub replaces it.
//
// Add an entry when a page moves; never remove one. Paths are slugs below
// /docs, without the leading slash.
const moved: Record<string, string> = {
  // docs#134: the CLI pages moved into their own section, CLI & MCP.
  'running-tests/install-cli': 'cli/install',
  'running-tests/cli-configuration': 'cli/configure',
  'running-tests/cli': 'cli/reference',
  'running-tests/as-a-developer': 'cli/as-a-developer',
};

const slugsOf = (path: string) => path.split('/');

/** The URL an old page moved to, or undefined when it did not move or still exists. */
export function redirectOf(slugs: readonly string[] | undefined): string | undefined {
  if (!slugs?.length) return undefined;
  const to = moved[slugs.join('/')];
  if (!to || source.getPage([...slugs])) return undefined;
  return source.getPage(slugsOf(to))?.url;
}

/** The route params of every redirect stub this build writes. */
export function redirectParams(): { slug: string[] }[] {
  return Object.keys(moved)
    .map(slugsOf)
    .filter((slugs) => redirectOf(slugs) !== undefined)
    .map((slug) => ({ slug }));
}
