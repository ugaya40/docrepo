import type { Root, Element } from 'hast';

// Attribute names in raw HTML (e.g. `<FileCite ref="...">` from ChatGPT exports)
// that collide with React-reserved props and crash rendering when passed through.
const RESERVED_PROPS = ['ref', 'key'] as const;

const strip = (node: Element): void => {
  for (const prop of RESERVED_PROPS) {
    delete node.properties[prop];
  }
  for (const child of node.children) {
    if (child.type === 'element') strip(child);
  }
};

export const rehypeStripReservedProps = () => (tree: Root): void => {
  for (const child of tree.children) {
    if (child.type === 'element') strip(child);
  }
};
