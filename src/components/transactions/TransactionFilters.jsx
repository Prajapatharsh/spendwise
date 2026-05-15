function TransactionFilters({ query, onQuery, category, onCategory, categories }) {
  return (
    <div className="modern-card compact-card">
      <div className="filter-row">
        <div className="form-group no-margin wide-2">
          <label>Search Keyword</label>
          <input
            className="form-control"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search by description..."
          />
        </div>

        <div className="form-group no-margin wide-1">
          <label>Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => onCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default TransactionFilters;
