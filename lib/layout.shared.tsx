import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { basePath, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // The logo points at the docs root — "/" only meta-refreshes here.
      url: '/docs',
      // Raw <img> (not next/image) so the static export just copies the SVGs;
      // basePath must be prefixed manually — Next only auto-prefixes
      // next/link and next/image.
      title: (
        <>
          <img
            src={`${basePath}/assets/logo-light.svg`}
            alt="AskUI"
            className="h-5 w-auto dark:hidden"
          />
          <img
            src={`${basePath}/assets/logo-dark.svg`}
            alt="AskUI"
            className="hidden h-5 w-auto dark:block"
          />
          <span className="text-fd-muted-foreground">Docs</span>
        </>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    // Icon links show in the sidebar footer next to the GitHub icon.
    links: [
      {
        type: 'icon',
        label: 'AskUI on YouTube',
        text: 'YouTube',
        url: 'https://www.youtube.com/@askui4398',
        external: true,
        icon: (
          <svg role="img" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
          </svg>
        ),
      },
    ],
  };
}
