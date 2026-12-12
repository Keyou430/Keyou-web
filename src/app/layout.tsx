import type { Metadata } from 'next';
import Link from 'next/link';
import MouseGlow from '@/components/MouseGlow';
import Navbar from '@/components/Navbar';
import './globals.css';

const SITE_DESCRIPTION =
  '电子信息工程在读，兼具嵌入式硬件背景，专注于全栈 Web、跨端桌面/移动应用与 AI 自动化工程实践。';

export const metadata: Metadata = {
  metadataBase: new URL('https://web.keyou.ccwu.cc'),
  title: {
    default: 'Keyou Web — 陈源富的技术作品集',
    template: '%s | Keyou Web',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Keyou',
    '陈源富',
    '全栈开发',
    '跨端开发',
    'AI 自动化',
    'RAG',
    'Vibe Coding',
    '嵌入式开发',
    'STM32',
    '个人作品集',
  ],
  authors: [{ name: 'Keyou (陈源富)', url: 'https://github.com/Keyou430' }],
  creator: '陈源富 (Keyou)',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://web.keyou.ccwu.cc',
    siteName: 'Keyou Web',
    title: 'Keyou Web — 陈源富的技术作品集',
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Keyou Web Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Keyou Web — 陈源富的技术作品集',
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@Keyou430',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:p-3">跳至正文</a>
        <MouseGlow />
        <Navbar />
        <main id="main" className="relative-z mx-auto max-w-5xl px-6 pb-12">
          {children}
        </main>
        <footer className="relative-z border-t border-white/[0.06] py-14 font-sans text-xs text-dim">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-sm">
                <p className="text-[14px] font-medium text-foreground">Keyou Web</p>
                <p className="mt-2 leading-relaxed text-dim">
                  嵌入式硬件背景，探索全栈 Web、跨端桌面/移动客户端与 AI 自动化工程落地。
                </p>
                <p className="mt-3 font-mono text-xs text-dim">
                  最近更新：2026-12
                </p>
              </div>

              <div className="flex flex-wrap gap-x-12 gap-y-6">
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.14em] text-dim">
                    站内导航
                  </p>
                  <ul className="space-y-2 text-[13px]">
                    <li>
                      <Link href="/#projects" className="text-muted no-underline hover:text-foreground transition-colors">
                        作品
                      </Link>
                    </li>
                    <li>
                      <Link href="/#stack" className="text-muted no-underline hover:text-foreground transition-colors">
                        核心能力
                      </Link>
                    </li>
                    <li>
                      <Link href="/#experience" className="text-muted no-underline hover:text-foreground transition-colors">
                        个人经历
                      </Link>
                    </li>
                    <li>
                      <Link href="/#contact" className="text-muted no-underline hover:text-foreground transition-colors">
                        联系我
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.14em] text-dim">
                    联系方式
                  </p>
                  <ul className="space-y-2 text-[13px]">
                    <li>
                      <a
                        href="mailto:2160151721@qq.com"
                        className="text-muted no-underline hover:text-foreground transition-colors"
                      >
                        2160151721@qq.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/Keyou430"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted no-underline hover:text-foreground transition-colors"
                      >
                        GitHub @Keyou430
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.04] pt-6 sm:flex-row">
              <span className="tracking-wide text-dim">
                &copy; {new Date().getFullYear()} Keyou Web · 陈源富
              </span>
              <div className="h-[2px] w-24 rainbow-divider" aria-hidden="true" />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
