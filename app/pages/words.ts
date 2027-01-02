type Tree = { [key: string]: string | Tree };

/** What an app's page says, by key: {{name}} takes a value, and count picks between a key's _one and _other. */
export function words(tree: Tree) {
  const at = (key: string) => key.split(".").reduce<string | Tree | undefined>((o, k) => (typeof o === "object" ? o[k] : undefined), tree);
  return (key: string, values: Record<string, string | number> = {}) => {
    const text = at(key) ?? at(`${key}_${values.count === 1 ? "one" : "other"}`);
    if (typeof text !== "string") throw new Error(`no words for ${key}`);
    return text.replace(/\{\{(\w+)\}\}/g, (_, name) => String(values[name]));
  };
}
