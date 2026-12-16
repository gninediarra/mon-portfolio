/* Renders the small subset of Markdown used in the texts: **bold** and "- " lists.
   It builds React elements, never HTML strings, so content cannot inject markup. */
const inline = text => text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function RichText({ text }) {
  return (
    <div className="rich">
      {text.trim().split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="rich-gap" />;
        const item = line.match(/^\s*[-•]\s+(.*)/);
        return <p key={i} className={item ? "rich-li" : undefined}>{inline(item ? item[1] : line)}</p>;
      })}
    </div>
  );
}
