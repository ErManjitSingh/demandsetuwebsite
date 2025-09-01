import { useState, useRef } from 'react';
import parse, { domToReact } from 'html-react-parser';

const Article = ({ title, mainContent }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const readMoreRef = useRef(null);

  if (!mainContent) return null;

  // Helper to remove the first heading tag (h1 or h2) from HTML
  const stripFirstHeading = html => {
    // Remove first <h1>...</h1> or <h2>...</h2>
    return html.replace(/<h[1-2][^>]*>[\s\S]*?<\/h[1-2]>/i, '');
  };

  // Helper to get preview (first two paragraphs)
  const getPreview = html => {
    const stripped = stripFirstHeading(html);
    const matches = stripped.match(/<p>[\s\S]*?<\/p>/gi);
    if (matches && matches.length >= 2) {
      return matches[0] + matches[1];
    } else if (matches && matches.length === 1) {
      return matches[0];
    }
    return stripped.slice(0, 300) + (stripped.length > 300 ? '...' : '');
  };

  // Custom parser options to style tags
  const parserOptions = {
    replace: domNode => {
      if (domNode.type === 'tag') {
        if (domNode.name === 'h1') {
          return (
            <h1 className="mb-6 text-3xl font-bold text-orange-500 md:text-4xl">
              {domToReact(domNode.children, parserOptions)}
            </h1>
          );
        }
        if (domNode.name === 'h2') {
          return (
            <h2 className="mb-6 text-3xl font-bold text-orange-500 md:text-4xl">
              {domToReact(domNode.children, parserOptions)}
            </h2>
          );
        }
        if (domNode.name === 'h3') {
          return (
            <h3 className="mb-2 mt-6 text-xl font-bold text-orange-500">
              {domToReact(domNode.children, parserOptions)}
            </h3>
          );
        }
        if (domNode.name === 'p') {
          return (
            <p className="mb-2 mt-2 leading-relaxed">
              {domToReact(domNode.children, parserOptions)}
            </p>
          );
        }
        if (domNode.name === 'span') {
          return (
            <span className="font-semibold text-orange-500">
              {domToReact(domNode.children, parserOptions)}
            </span>
          );
        }
        if (domNode.name === 'strong') {
          return (
            <strong className="text-orange-500">
              {domToReact(domNode.children, parserOptions)}
            </strong>
          );
        }
      }
    },
  };

  const handleShowLess = () => {
    setIsExpanded(false);
    setTimeout(() => {
      const elementPosition = readMoreRef.current?.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 200;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <div className="mx-auto my-20 max-w-7xl px-4">
      <div className="flex flex-col gap-8">
        <h1 className="text-3xl font-bold text-orange-500 md:text-4xl">Best {title}</h1>
        {!isExpanded && (
          <>
            <div>{parse(getPreview(mainContent), parserOptions)}</div>
            <button
              ref={readMoreRef}
              onClick={() => setIsExpanded(true)}
              className="mt-4 self-start rounded-md bg-orange-500 px-6 py-2 text-white transition-colors hover:bg-orange-600"
            >
              Read More
            </button>
          </>
        )}
        {isExpanded && (
          <>
            <div>{parse(stripFirstHeading(mainContent), parserOptions)}</div>
            <button
              onClick={handleShowLess}
              className="mt-4 self-start rounded-md bg-orange-500 px-6 py-2 text-white transition-colors hover:bg-orange-600"
            >
              Show Less
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Article;
