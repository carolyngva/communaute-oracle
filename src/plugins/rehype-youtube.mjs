import { visit } from 'unist-util-visit';

export default function rehypeYoutube() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'a' && node.properties?.href) {
        const href = node.properties.href;
        const match = href.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
        if (match && parent) {
          const videoId = match[1];
          parent.children[index] = {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['youtube-embed'],
              style: 'position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin:2rem 0;border-radius:0.75rem'
            },
            children: [{
              type: 'element',
              tagName: 'iframe',
              properties: {
                src: `https://www.youtube.com/embed/${videoId}`,
                title: 'Video YouTube',
                frameborder: '0',
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                allowFullscreen: true,
                style: 'position:absolute;top:0;left:0;width:100%;height:100%'
              },
              children: []
            }]
          };
        }
      }
    });
  };
}
