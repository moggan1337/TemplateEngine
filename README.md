# TemplateEngine 📝

**Fast Template Engine** - Variables, conditionals, loops.

## Features

- **{{variable}}** - Variable substitution
- **{{#if}}** - Conditionals
- **{{#each}}** - Loops
- **🔧 Filters** - Transform output
- **📦 Layouts** - Template inheritance

## Installation

```bash
npm install templateengine
```

## Usage

```typescript
import { TemplateEngine } from 'templateengine';

const engine = new TemplateEngine();

// Compile template
engine.compile('hello', 'Hello {{name}}!');

// Render
const output = engine.render('hello', { name: 'World' });
console.log(output); // "Hello World!"
```

## Conditionals

```html
{{#if user}}
  Welcome, {{user.name}}!
{{/if}}
```

## Loops

```html
{{#each users}}
  <div>{{name}}</div>
{{/each}}
```

## Full Example

```typescript
const template = `
{{#if items}}
  <ul>
  {{#each items}}
    <li>{{name}} - {{price}}</li>
  {{/each}}
  </ul>
{{else}}
  No items found
{{/if}}
`;

engine.compile('list', template);
const html = engine.render('list', {
  items: [
    { name: 'Apple', price: 1.50 },
    { name: 'Banana', price: 0.75 }
  ]
});
```

## License

MIT
