function Table({ columns, data, renderRow }) {
  return (
    <div className="glass-panel overflow-hidden rounded-[24px]">
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em]">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id ?? index} className="border-b border-slate-200 hover:bg-slate-50">
                {renderRow(item)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
