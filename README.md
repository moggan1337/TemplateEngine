# TemplateEngine

Fast, lightweight template engine.

## Features
- {{variable}} substitution
- {{#if}} conditionals
- {{#each}} loops
- Filters
- Layouts

## Usage
```typescript
const engine = new TemplateEngine();
engine.compile('hello', 'Hello {{name}}!');
console.log(engine.render('hello', { name: 'World' }));
```
