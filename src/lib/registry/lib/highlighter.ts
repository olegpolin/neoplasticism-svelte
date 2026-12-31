import {
  createHighlighterCore,
  getTokenStyleObject,
  stringifyTokenStyle,
  type GrammarState,
  type HighlighterCore,
  type ThemedToken,
  type ThemeRegistration,
} from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

// Add the languages you need. Each one loads the first time it is used.
const languages = {
  bash: () => import('shiki/langs/shellscript.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  sql: () => import('shiki/langs/sql.mjs'),
  svelte: () => import('shiki/langs/svelte.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
};

const aliases: Record<string, keyof typeof languages> = {
  js: 'javascript',
  md: 'markdown',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  shellscript: 'bash',
  ts: 'typescript',
  yml: 'yaml',
  zsh: 'bash',
};

const ink = 'inherit';
const muted = 'var(--muted-foreground)';
const blue = 'var(--primary-ink)';
const red = 'var(--destructive-ink)';

// The colors are CSS variables, so one theme covers light and dark.
const theme: ThemeRegistration = {
  name: 'neoplasticism',
  fg: ink,
  bg: 'var(--card)',
  settings: [
    {
      scope: ['comment', 'punctuation', 'meta.brace', 'meta.diff'],
      settings: { foreground: muted },
    },
    {
      scope: [
        'string',
        'punctuation.definition.string',
        'constant',
        'keyword.other.unit',
        'markup.inline.raw',
        'markup.inserted',
        'markup.underline.link',
      ],
      settings: { foreground: blue },
    },
    {
      scope: ['markup.deleted', 'invalid'],
      settings: { foreground: red },
    },
    {
      scope: ['meta.template.expression', 'support.type.property-name'],
      settings: { foreground: ink },
    },
    {
      scope: ['keyword.control', 'storage', 'markup.bold', 'markup.heading'],
      settings: { fontStyle: 'bold' },
    },
    {
      scope: 'storage.type.function.arrow',
      settings: { fontStyle: '' },
    },
  ],
  colors: {
    'terminal.ansiBlack': ink,
    'terminal.ansiRed': red,
    'terminal.ansiGreen': blue,
    'terminal.ansiYellow': ink,
    'terminal.ansiBlue': blue,
    'terminal.ansiMagenta': blue,
    'terminal.ansiCyan': blue,
    'terminal.ansiWhite': ink,
    'terminal.ansiBrightBlack': muted,
    'terminal.ansiBrightRed': red,
    'terminal.ansiBrightGreen': blue,
    'terminal.ansiBrightYellow': ink,
    'terminal.ansiBrightBlue': blue,
    'terminal.ansiBrightMagenta': blue,
    'terminal.ansiBrightCyan': blue,
    'terminal.ansiBrightWhite': ink,
  },
};

let highlighter: Promise<HighlighterCore> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });

  return highlighter;
}

function getLanguage(language: string) {
  const name = language.toLowerCase();

  if (name === 'ansi') {
    return name;
  }

  if (name in languages) {
    return name as keyof typeof languages;
  }

  return aliases[name] ?? null;
}

// One highlighted token. Render it as a `<span>` with this style.
export type HighlightedToken = {
  content: string;
  style?: string;
};

// A line of plain text, or the highlighted tokens of a line.
export type HighlightedLine = string | HighlightedToken[];

function toHighlightedLine(tokens: ThemedToken[]): HighlightedToken[] {
  return tokens.map((token) => ({
    content: token.content,
    style: stringifyTokenStyle(getTokenStyleObject(token)),
  }));
}

export type Highlighter = NonNullable<Awaited<ReturnType<typeof loadHighlighter>>>;

// Loads a language and returns a highlighter for it, or null for a language
// that is not listed.
export async function loadHighlighter(language: string) {
  const lang = getLanguage(language);

  if (!lang) {
    return null;
  }

  const shiki = await getHighlighter();

  if (lang !== 'ansi' && !shiki.getLoadedLanguages().includes(lang)) {
    await shiki.loadLanguage(languages[lang]);
  }

  return {
    // Returns the tokens of each line, and the grammar state after the last
    // line. Pass that state back to continue where the code left off.
    highlight(code: string, state?: GrammarState) {
      const tokenize = (text: string) =>
        shiki.codeToTokens(text, { lang, theme: 'neoplasticism', grammarState: state }).tokens;

      // ANSI has no grammar state, so each line is tokenized on its own and
      // gets the same colors whether it arrives in one piece or streams.
      const tokens =
        lang === 'ansi' ? code.split('\n').flatMap((line) => tokenize(line)) : tokenize(code);

      return {
        lines: tokens.map((line) => toHighlightedLine(line)),
        state: shiki.getLastGrammarState(tokens),
      };
    },
  };
}

// Returns the tokens of each line, or null for a language that is not listed.
export async function highlightCode(code: string, language: string) {
  const highlighter = await loadHighlighter(language);

  return highlighter ? highlighter.highlight(code).lines : null;
}
