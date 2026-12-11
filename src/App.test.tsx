import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import es from './content/es.json';
import en from './content/en.json';
import links from './content/links.json';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function shape(value: Json): Json {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]));
  }
  return typeof value;
}

/** Leaf strings of `from` that differ from the leaf at the same path in `other`. */
function differingLeaves(from: Json, other: Json, out: string[] = []): string[] {
  if (typeof from === 'string') {
    if (from !== other) out.push(from);
  } else if (Array.isArray(from)) {
    from.forEach((item, i) => differingLeaves(item, (other as Json[])[i], out));
  } else if (from !== null && typeof from === 'object') {
    for (const key of Object.keys(from)) {
      differingLeaves(from[key], (other as Record<string, Json>)[key], out);
    }
  }
  return out;
}

/** Every rendered text node and attribute value, trimmed. */
function renderedStrings(): Set<string> {
  const found = new Set<string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent?.trim();
    if (text) found.add(text);
  }
  for (const element of Array.from(document.body.querySelectorAll('*'))) {
    for (const attribute of Array.from(element.attributes)) found.add(attribute.value.trim());
  }
  return found;
}

function mockBrowser({ language, prefersDark }: { language: string; prefersDark: boolean }) {
  vi.spyOn(window.navigator, 'language', 'get').mockReturnValue(language);
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === '(prefers-color-scheme: dark)' ? prefersDark : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
  document.documentElement.removeAttribute('data-theme');
  mockBrowser({ language: 'es-MX', prefersDark: false });
});

describe('content files', () => {
  it('es.json and en.json have the same keys and list lengths', () => {
    expect(shape(en as Json)).toEqual(shape(es as Json));
  });
});

describe('language', () => {
  it('uses Spanish for a Spanish browser', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hero.title);
    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toBe(es.meta.title);
  });

  it.each(['en-US', 'fr-FR'])('uses English for a %s browser', (language) => {
    mockBrowser({ language, prefersDark: false });
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.title);
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
  });

  it('switches to English from the EN control and remembers it', async () => {
    const { unmount } = render(<App />);
    const group = screen.getByRole('group', { name: es.a11y.languageGroup });
    await userEvent.click(within(group).getByRole('button', { name: es.language.en.name }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.title);
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(within(group).getByRole('button', { name: en.language.en.name })).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem('lang')).toBe('en');

    unmount();
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(en.hero.title);
  });

  it('shows no Spanish-only text in English mode', () => {
    mockBrowser({ language: 'en-US', prefersDark: false });
    render(<App />);
    const rendered = renderedStrings();
    const leaked = differingLeaves(es as Json, en as Json).filter((text) => rendered.has(text));
    expect(leaked).toEqual([]);
  });

  it('shows no English-only text in Spanish mode', () => {
    render(<App />);
    const rendered = renderedStrings();
    const leaked = differingLeaves(en as Json, es as Json).filter((text) => rendered.has(text));
    expect(leaked).toEqual([]);
  });

  it('renders the hosting diagram text from the content file', () => {
    mockBrowser({ language: 'en-US', prefersDark: false });
    render(<App />);
    const diagram = screen.getByRole('img', { name: en.work.hosting.diagram.title });
    const { nodes, edges, zones } = en.work.hosting.diagram;
    for (const text of [
      ...Object.values(nodes).flatMap((node) => [node.label, node.sub]),
      ...Object.values(edges),
      ...Object.values(zones),
    ]) {
      expect(within(diagram).getAllByText(text).length).toBeGreaterThan(0);
    }
  });
});

describe('theme', () => {
  it('starts from the system preference and toggles to dark', async () => {
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('light');

    const toggle = screen.getByRole('button', { name: es.a11y.themeToDark });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(toggle).toHaveAccessibleName(es.a11y.themeToLight);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('starts dark when the system prefers dark', () => {
    mockBrowser({ language: 'es-MX', prefersDark: true });
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('a stored theme wins over the system preference', () => {
    localStorage.setItem('theme', 'light');
    mockBrowser({ language: 'es-MX', prefersDark: true });
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});

describe('links', () => {
  it('uses links.json for every LinkedIn, GitHub, and email link', () => {
    render(<App />);
    const expected = [
      [es.social.linkedin.label, links.linkedin],
      [es.social.github.label, links.github],
      [es.social.email.label, links.email],
    ] as const;
    for (const [label, href] of expected) {
      const anchors = screen.getAllByRole('link', { name: new RegExp(label) });
      expect(anchors.length).toBeGreaterThanOrEqual(2); // social card + footer
      for (const anchor of anchors) expect(anchor).toHaveAttribute('href', href);
    }
  });

  it.each([
    ['es', es],
    ['en', en],
  ] as const)('the %s CV link points to a file shipped in public/', (_lang, t) => {
    expect(t.hero.cvButton.href).toMatch(/^\/cv\/.+\.docx$/);
    expect(existsSync(resolve(process.cwd(), 'public', t.hero.cvButton.href.slice(1)))).toBe(true);
  });

  it('uses the CV link of the active language', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: es.hero.cvButton.label })).toHaveAttribute('href', es.hero.cvButton.href);
  });
});
