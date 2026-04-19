export class TemplateEngine {
  private templates = new Map<string, string>();

  compile(name: string, template: string) {
    this.templates.set(name, template);
  }

  render(name: string, data: Record<string, any>): string {
    let tmpl = this.templates.get(name) || '';
    for (const [key, val] of Object.entries(data)) {
      tmpl = tmpl.replace(new RegExp(`{{\\s*${key}\\s*}}`, 'g'), String(val));
    }
    // Conditionals {{#if var}}...{{/if}}
    tmpl = tmpl.replace(/\{\{#if (\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, key, content) => {
      return data[key] ? content : '';
    });
    // Loops {{#each items}}...{{/each}}
    tmpl = tmpl.replace(/\{\{#each (\w+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, key, content) => {
      const items = data[key] || [];
      return items.map((item: any) => content.replace(/\{\{(\w+)\}\}/g, (_, k) => String(item[k]))).join('');
    });
    return tmpl;
  }
}
export default TemplateEngine;
