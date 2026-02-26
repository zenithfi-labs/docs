import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { source } from '@/lib/source';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{
        title: (
          <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}>
            Zenith <span style={{ color: 'oklch(0.78 0.15 85)' }}>Docs</span>
          </span>
        ),
      }}
      sidebar={{
        banner: (
          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              background: 'oklch(0.13 0 0)',
              border: '1px solid oklch(0.18 0 0)',
              fontSize: '0.75rem',
              color: 'oklch(0.55 0 0)',
            }}
          >
            Built on Arbitrum Stylus · Powered by Rust
          </div>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
