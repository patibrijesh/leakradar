import type { ReactNode } from 'react';
import './DocPage.css';

const PAPER = { letter: ['8.5in', '11in'], a4: ['210mm', '297mm'], legal: ['8.5in', '14in'] } as const;

export interface DocPageProps {
  /** Paper the on-screen sheet previews and the printed pack uses (default letter). */
  size?: keyof typeof PAPER;
  /** Printable inset on every page (default 0.75in). */
  margin?: string;
  children: ReactNode;
}

/**
 * Paged-document shell for printable pages (recreates the design tool's <doc-page>, flowing mode).
 * On screen: one white sheet at paper width on a #f5f5f4 desk. In print: the sheet goes edge to
 * edge on the page box; the horizontal margin is the sheet's padding and the vertical margin is
 * carried by a repeating table header/footer, so every printed page keeps the same inset and
 * Chrome has no margin box to draw its date/URL furniture in.
 */
export function DocPage({ size = 'letter', margin = '0.75in', children }: DocPageProps) {
  const [w] = PAPER[size];
  // Page-level print rules live in a <style> that exists only while the document is mounted,
  // so they never leak into other screens' printing.
  const printCss =
    `@page { size: ${size === 'a4' ? 'A4' : size}; margin: 0; } ` +
    '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' +
    '.lr-doc h1,.lr-doc h2,.lr-doc h3,.lr-doc h4,.lr-doc h5,.lr-doc h6 { break-after: avoid; } ' +
    '.lr-doc figure,.lr-doc pre,.lr-doc blockquote,.lr-doc img,.lr-doc svg,.lr-doc tr { break-inside: avoid; } ' +
    '.lr-doc p,.lr-doc li { orphans: 3; widows: 3; } ' +
    '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' +
    '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; animation-iteration-count: 1 !important; animation-fill-mode: both !important; animation-play-state: running !important; transition-duration: 0s !important; } }';

  return (
    <div className="lr-doc" style={{ ['--doc-page-w' as string]: w, ['--doc-page-margin' as string]: margin }}>
      <style>{printCss}</style>
      <div className="lr-doc__sheet">
        <table className="lr-doc__frame" role="presentation">
          <thead>
            <tr>
              <th>
                <div className="lr-doc__hdr-space" />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{children}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>
                <div className="lr-doc__ftr-space" />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
