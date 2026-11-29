const KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else',
  'enum', 'extern', 'float', 'for', 'goto', 'if', 'int', 'long', 'register', 'return',
  'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union',
  'unsigned', 'void', 'volatile', 'while',
])

export function highlightC(code: string): string {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(#[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?[fFlL]?\b)|([A-Za-z_]\w*)/g

  return escaped.replace(re, function (match, comment, str, pre, num, ident) {
    if (comment) return '<span class="text-slate-500 italic">' + match + '</span>'
    if (str) return '<span class="text-emerald-400">' + match + '</span>'
    if (pre) return '<span class="text-fuchsia-400">' + match + '</span>'
    if (num) return '<span class="text-amber-300">' + match + '</span>'
    if (ident && KEYWORDS.has(ident)) return '<span class="text-sky-400 font-medium">' + match + '</span>'
    return match
  })
}
