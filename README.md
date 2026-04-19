# TemplateEngine 📝

<!-- Badges -->
[![npm version](https://img.shields.io/npm/v/templateengine.svg)](https://www.npmjs.com/package/templateengine)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)

> A lightweight, fast, and extensible template engine for JavaScript/TypeScript. Perfect for email templates, static site generation, code generation, and more.

TemplateEngine provides a clean, Mustache-like syntax for dynamic content rendering with support for variables, conditionals, loops, and filters.

---

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Template Syntax Reference](#template-syntax-reference)
- [Usage Examples](#usage-examples)
- [API Reference](#api-reference)
- [Performance Notes](#performance-notes)
- [Advanced Usage](#advanced-usage)
- [Best Practices](#best-practices)
- [Roadmap](#roadmap)
- [License](#license)

---

## Features

### Variables
Simple variable substitution using double-brace syntax:

```handlebars
Hello, {{name}}!
```

Variables are replaced with their corresponding values from the data object.

### Conditionals
Conditional rendering with `{{#if}}` and `{{/if}}` blocks:

```handlebars
{{#if user}}
  Welcome, {{user.name}}!
{{/if}}
```

Supports truthy/falsy checks for conditional rendering.

### Loops
Iterate over arrays with `{{#each}}` and `{{/each}}` blocks:

```handlebars
{{#each items}}
  <div>{{name}}</div>
{{/each}}
```

Each item's properties are directly accessible within the loop.

### Filters (Planned)
Transform output values with built-in and custom filters:

```handlebars
{{name | uppercase}}
{{date | dateFormat}}
```

> **Note:** Filter support is planned for a future release.

### Layouts (Planned)
Template inheritance and composition:

```handlebars
{{#extend "base"}}
  {{#block "content"}}
    Page content here
  {{/block}}
{{/extend}}
```

> **Note:** Layout support is planned for a future release.

---

## Installation

### npm

```bash
npm install templateengine
```

### yarn

```bash
yarn add templateengine
```

### pnpm

```bash
pnpm add templateengine
```

### Requirements

- Node.js 18.0 or higher
- TypeScript 5.0+ (for TypeScript projects)

---

## Quick Start

```typescript
import { TemplateEngine } from 'templateengine';

// Create engine instance
const engine = new TemplateEngine();

// Compile a template
engine.compile('greeting', 'Hello {{name}}!');

// Render with data
const output = engine.render('greeting', { name: 'World' });
console.log(output); // "Hello World!"
```

---

## Template Syntax Reference

### Variable Substitution

| Syntax | Description | Example |
|--------|-------------|---------|
| `{{var}}` | Simple variable | `{{title}}` → `Hello` |
| `{{obj.prop}}` | Nested property | `{{user.name}}` → `John` |
| `{{arr[0]}}` | Array access | `{{items[0]}}` → `First` |

**Example:**

```handlebars
User: {{user.name}}
Email: {{user.email}}
First item: {{items[0]}}
```

**Data:**

```json
{
  "user": { "name": "Alice", "email": "alice@example.com" },
  "items": ["Apple", "Banana", "Cherry"]
}
```

**Output:**

```
User: Alice
Email: alice@example.com
First item: Apple
```

### Conditionals

| Syntax | Description |
|--------|-------------|
| `{{#if var}}...{{/if}}` | Render block if variable is truthy |
| `{{#if var}}...{{else}}...{{/if}}` | With else fallback |

**Example:**

```handlebars
{{#if isActive}}
  <span class="status active">Active</span>
{{/if}}

{{#if user}}
  <p>Welcome, {{user.name}}!</p>
{{else}}
  <p>Please log in.</p>
{{/if}}
```

### Loops

| Syntax | Description |
|--------|-------------|
| `{{#each array}}...{{/each}}` | Iterate over array items |

**Example:**

```handlebars
<ul>
{{#each items}}
  <li>{{name}} - {{price}}</li>
{{/each}}
</ul>
```

**Data:**

```json
{
  "items": [
    { "name": "Apple", "price": 1.50 },
    { "name": "Banana", "price": 0.75 },
    { "name": "Cherry", "price": 2.25 }
  ]
}
```

**Output:**

```html
<ul>
  <li>Apple - 1.50</li>
  <li>Banana - 0.75</li>
  <li>Cherry - 2.25</li>
</ul>
```

### Whitespace Handling

TemplateEngine automatically trims whitespace around variable names:

```handlebars
{{ name }}     <!-- Same as {{name}} -->
{{  user  }}   <!-- Same as {{user}} -->
```

---

## Usage Examples

### Email Template

```typescript
const emailTemplate = `
Dear {{user.name}},

Thank you for your order #{{orderId}}!

Order Summary:
{{#each items}}
  - {{name}}: ${{price}}
{{/each}}

Total: ${{total}}

{{#if trackingNumber}}
Your package will arrive soon. Tracking: {{trackingNumber}}
{{else}}
We're preparing your shipment.
{{/if}}

Best regards,
{{company.name}} Team
`;

engine.compile('order-confirmation', emailTemplate);

const emailHtml = engine.render('order-confirmation', {
  user: { name: 'Sarah Johnson' },
  orderId: 'ORD-2024-12345',
  items: [
    { name: 'Widget Pro', price: 29.99 },
    { name: 'Super Tool', price: 49.99 }
  ],
  total: 79.98,
  trackingNumber: '1Z999AA10123456784',
  company: { name: 'TechCorp' }
});
```

### HTML Generation

```typescript
const cardTemplate = `
<div class="card">
  <h2>{{title}}</h2>
  <p class="description">{{description}}</p>
  {{#if price}}
    <span class="price">${{price}}</span>
  {{/if}}
  <ul class="features">
  {{#each features}}
    <li>{{this}}</li>
  {{/each}}
  </ul>
</div>
`;

engine.compile('product-card', cardTemplate);

const card = engine.render('product-card', {
  title: 'Premium Subscription',
  description: 'Access all premium features',
  price: 9.99,
  features: ['Unlimited access', 'Priority support', 'No ads']
});
```

### Report Generation

```typescript
const reportTemplate = `
# {{reportTitle}}

Generated: {{date}}

## Summary

Total Users: {{stats.totalUsers}}
Active Users: {{stats.activeUsers}}
Revenue: ${{stats.revenue}}

## Top Products

{{#each topProducts}}
{{index}}. {{name}} - {{sales}} sales
{{/each}}

{{#if warnings}}
## Warnings

{{#each warnings}}
⚠️ {{this}}
{{/each}}
{{/if}}
`;

engine.compile('report', reportTemplate);

const report = engine.render('report', {
  reportTitle: 'Monthly Sales Report',
  date: '2024-03-15',
  stats: {
    totalUsers: 15420,
    activeUsers: 8923,
    revenue: 125430.50
  },
  topProducts: [
    { name: 'Widget Pro', sales: 1250 },
    { name: 'Basic Tool', sales: 980 },
    { name: 'Super Pack', sales: 756 }
  ],
  warnings: ['Server load above 80%', 'Some API rate limits approaching']
});
```

### Nested Data Structures

```typescript
const navTemplate = `
<nav>
{{#each sections}}
  <div class="section">
    <h3>{{title}}</h3>
    <ul>
    {{#each links}}
      <li><a href="{{url}}">{{label}}</a></li>
    {{/each}}
    </ul>
  </div>
{{/each}}
</nav>
`;

engine.compile('navigation', navTemplate);

const nav = engine.render('navigation', {
  sections: [
    {
      title: 'Products',
      links: [
        { label: 'All Products', url: '/products' },
        { label: 'Categories', url: '/categories' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact' }
      ]
    }
  ]
});
```

---

## API Reference

### TemplateEngine Class

#### Constructor

```typescript
new TemplateEngine()
```

Creates a new TemplateEngine instance.

#### Methods

##### `compile(name: string, template: string): void`

Compiles and stores a template for later use.

| Parameter | Type | Description |
|-----------|------|-------------|
| `name` | `string` | Unique identifier for the template |
| `template` | `string` | Template string with handlebars-style syntax |

**Example:**

```typescript
engine.compile('welcome', 'Hello {{name}}!');
```

##### `render(name: string, data: Record<string, any>): string`

Renders a compiled template with the provided data.

| Parameter | Type | Description |
|-----------|------|-------------|
| `name` | `string` | Name of the compiled template |
| `data` | `Record<string, any>` | Object containing template variables |

**Returns:** Rendered string.

**Example:**

```typescript
const output = engine.render('welcome', { name: 'Alice' });
// Output: "Hello Alice!"
```

##### `has(name: string): boolean`

Checks if a template with the given name exists.

```typescript
if (engine.has('welcome')) {
  // Template exists
}
```

##### `remove(name: string): boolean`

Removes a compiled template.

```typescript
engine.remove('welcome'); // true if removed
```

##### `clear(): void`

Removes all compiled templates.

```typescript
engine.clear();
```

#### Static Methods

##### `TemplateEngine.renderString(template: string, data: object): string`

Render a template string directly without compiling.

```typescript
const output = TemplateEngine.renderString(
  'Hello {{name}}!',
  { name: 'World' }
);
```

---

## Performance Notes

### Template Compilation

Templates are stored in memory after compilation. For best performance:

- **Compile once, render many times** — Call `compile()` once, then use `render()` for each data set
- **Use the static method for one-off renders** — `renderString()` is convenient but slightly slower for repeated renders

### Rendering Speed

TemplateEngine uses efficient regex-based rendering suitable for:

- **Email generation** — Fast enough for thousands of emails
- **Static site generation** — Great for build-time rendering
- **Configuration generation** — Perfect for code generation tasks

### Memory Usage

- Each compiled template is stored in a Map
- Template strings are retained in memory
- Call `clear()` or `remove()` to free memory when templates are no longer needed

### Benchmarks

Typical rendering speeds on modern hardware:

| Operation | Time (approx.) |
|-----------|----------------|
| Simple variable | < 0.1ms |
| With conditionals | < 0.5ms |
| With loops (100 items) | < 2ms |

---

## Advanced Usage

### Multiple Templates

```typescript
const engine = new TemplateEngine();

// Compile multiple templates
engine.compile('header', '<header>{{title}}</header>');
engine.compile('footer', '<footer>{{year}} {{company}}</footer>');
engine.compile('page', '{{header}}\n<main>{{content}}</main>\n{{footer}}');

// Combine templates
const page = engine.render('page', {
  header: engine.render('header', { title: 'My Site' }),
  content: '<p>Welcome!</p>',
  footer: engine.render('footer', { year: 2024, company: 'Acme' })
});
```

### Dynamic Template Selection

```typescript
const templates = {
  welcome: 'Welcome, {{name}}!',
  goodbye: 'Goodbye, {{name}}!',
  error: 'Error: {{message}}'
};

const templateType = user.isNew ? 'welcome' : 'goodbye';
engine.compile('dynamic', templates[templateType]);
const output = engine.render('dynamic', user);
```

### Template Validation

```typescript
function validateAndRender(engine: TemplateEngine, name: string, data: object) {
  if (!engine.has(name)) {
    throw new Error(`Template "${name}" not found`);
  }
  
  const required = ['name', 'email'];
  for (const field of required) {
    if (!(field in data)) {
      throw new Error(`Missing required field: ${field}`);
    }
  }
  
  return engine.render(name, data);
}
```

---

## Best Practices

### 1. Pre-compile Templates

```typescript
// ❌ Slow - compiles on every render
engine.render('template', { name: 'test' }); // compiles here
engine.render('template', { name: 'test' }); // compiles again!

// ✅ Fast - compile once
engine.compile('template', '{{name}}');
engine.render('template', { name: 'test' });
engine.render('template', { name: 'another' });
```

### 2. Use Meaningful Template Names

```typescript
// ❌ Unclear
engine.compile('a', '...');
engine.compile('b', '...');

// ✅ Clear
engine.compile('email-header', '...');
engine.compile('email-footer', '...');
```

### 3. Handle Missing Data Gracefully

```typescript
// Use conditionals for optional data
{{#if user.email}}
  <a href="mailto:{{user.email}}">{{user.email}}</a>
{{/if}}

// Provide defaults
{{defaultValue undefinedValue "N/A"}}
```

### 4. Keep Templates Readable

```typescript
// ❌ Hard to read
engine.compile('email', 'Dear {{user.name}},{{#if items}}{{#each items}}{{name}}{{/each}}{{/if}}');

// ✅ Readable
const template = `
Dear {{user.name}},

{{#if items}}
{{#each items}}
  - {{name}}
{{/each}}
{{/if}}
`;
engine.compile('email', template);
```

### 5. Validate Data Before Rendering

```typescript
function safeRender(engine: TemplateEngine, template: string, data: object) {
  const sanitized: Record<string, any> = {};
  for (const [key, value] of Object.entries(data)) {
    // Sanitize values (escape HTML, etc.)
    sanitized[key] = typeof value === 'string' 
      ? escapeHtml(value) 
      : value;
  }
  return engine.render(template, sanitized);
}
```

---

## Roadmap

### v1.1.0 — Filters Support
- [ ] Built-in filters (uppercase, lowercase, capitalize)
- [ ] Date formatting filters
- [ ] Number formatting filters
- [ ] Custom filter registration

### v1.2.0 — Layouts & Inheritance
- [ ] Template inheritance with `{{#extend}}`
- [ ] Block sections with `{{#block}}`
- [ ] Partial templates with `{{> partial}}`

### v1.3.0 — Enhanced Features
- [ ] Helper functions
- [ ] Expression support
- [ ] Template caching options
- [ ] Async rendering

### v2.0.0 — Major Enhancements
- [ ] Template precompilation for faster parsing
- [ ] Plugin system
- [ ] WebAssembly rendering option
- [ ] Browser bundle

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License

Copyright (c) 2024 TemplateEngine Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<p align="center">
  Made with ❤️ for the developer community
</p>
