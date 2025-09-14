export function getHint({ language='javascript', code='', error='' }: { language?: string; code?: string; error?: string }) {
  const err = (error || '').toLowerCase();

  if (language.includes('js') || language.includes('javascript')) {
    if (err.includes('unexpected token') || err.includes('syntaxerror')) return 'Check for missing or extra brackets/braces, or a stray comma/semicolon.';
    if (err.includes('is not defined')) return 'A variable/function is used before being declared. Check spelling and scope.';
    if (err.includes('undefined') && err.includes('cannot')) return 'You may be calling a property on undefined — ensure the object exists.';
    if (code.includes('==') && !code.includes('===')) return 'Consider using strict equality (===) to avoid type coercion issues.';
  }

  if (language.includes('py') || language.includes('python')) {
    if (err.includes('indentationerror')||err.includes('expected an indented block')) return 'Check indentation (use consistent spaces; avoid mixing tabs and spaces).';
    if (err.includes('syntaxerror')) return 'SyntaxError: check for missing colons, parentheses or incorrect indentation.';
    if (err.includes('nameerror')||err.includes('is not defined')) return 'NameError: a variable/function is not defined; check its spelling and location.';
  }

  if (language.includes('c') && !language.includes('cpp')) {
    if (err.includes('error: expected') || err.includes('undeclared')) return 'C compile error: check for missing semicolons, prototypes, or undeclared variables.';
  }
  if (language.includes('cpp') || language.includes('c++')) {
    if (err.includes('error:') || err.includes('undefined reference')) return 'C++ error: ensure all symbols are declared and linked; check include headers.';
  }

  if (err.includes('timeout')) return 'Your program may be stuck in an infinite loop or taking too long — check loops and recursion.';
  if (err.includes('memory') || err.includes('segmentation')) return 'Memory error: check array indices and pointer usage (if applicable).';

  return 'Try to read the error message carefully and check nearby lines — small typos often cause big errors. Use the hint button again to get another suggestion.';
}
