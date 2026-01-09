interface ArticleContentProps {
  content: {
    type: 'paragraph' | 'heading' | 'list' | 'quote' | 'image';
    text?: string;
    level?: number;
    items?: string[];
    src?: string;
    alt?: string;
    caption?: string;
  }[];
}

export default function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
      <article className="prose prose-lg max-w-none">
        {content.map((block, index) => {
          switch (block.type) {
            case 'heading':
              const HeadingTag = `h${block.level}` as keyof JSX.IntrinsicElements;
              return (
                <HeadingTag 
                  key={index} 
                  className="font-bold text-foreground mt-8 mb-4"
                >
                  {block.text}
                </HeadingTag>
              );
            
            case 'paragraph':
              return (
                <p key={index} className="text-text-primary leading-relaxed mb-6">
                  {block.text}
                </p>
              );
            
            case 'list':
              return (
                <ul key={index} className="list-disc list-inside space-y-2 mb-6 text-text-primary">
                  {block.items?.map((item, i) => (
                    <li key={i} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              );
            
            case 'quote':
              return (
                <blockquote key={index} className="border-l-4 border-primary pl-6 py-4 my-8 bg-surface rounded-r-lg">
                  <p className="text-lg italic text-foreground">{block.text}</p>
                </blockquote>
              );
            
            case 'image':
              return (
                <figure key={index} className="my-8">
                  <div className="rounded-lg overflow-hidden bg-muted">
                    <img 
                      src={block.src} 
                      alt={block.alt || 'Article image'}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  {block.caption && (
                    <figcaption className="text-sm text-text-secondary text-center mt-3">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );
            
            default:
              return null;
          }
        })}
      </article>
    </div>
  );
}