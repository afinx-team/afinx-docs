import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

const DASHBOARD_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL || 'http://localhost:3005';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="font-semibold tracking-tight">
          Afin<span className="text-fd-primary">x</span>{' '}
          <span className="text-fd-muted-foreground font-normal">Docs</span>
        </span>
      ),
      url: '/',
    },
    // Afinx is closed-source — no "edit on GitHub". Link out to the product instead.
    links: [
      { text: 'Dashboard', url: `${DASHBOARD_URL}/login`, external: true },
      {
        text: 'Playground',
        url: `${DASHBOARD_URL}/dashboard/playground`,
        external: true,
      },
    ],
  };
}
