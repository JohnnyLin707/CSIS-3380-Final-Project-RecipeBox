export default function TagFilter({ tags, active, onChange }) {
  return (
    <div className="tag-filter" aria-label="Filter recipes by tag">
      <button
        type="button"
        className={active === 'All' ? 'tag-button active' : 'tag-button'}
        onClick={() => onChange('All')}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          type="button"
          key={tag}
          className={active === tag ? 'tag-button active' : 'tag-button'}
          onClick={() => onChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
