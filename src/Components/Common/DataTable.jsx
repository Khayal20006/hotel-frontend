import React, { useState, useMemo } from "react";

const DataTable = ({ columns, data, onEdit, onDelete }) => {
  const [sortConfig, setSortConfig] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aKey = a[sortConfig.key];
      const bKey = b[sortConfig.key];
      if (aKey < bKey) return sortConfig.direction === "asc" ? -1 : 1;
      if (aKey > bKey) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const filteredData = sortedData.filter((item) =>
    columns.some((col) => {
      const value = item[col.accessor];
      return value
        ?.toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    })
  );

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig?.key === key && sortConfig.direction === "asc")
      direction = "desc";
    setSortConfig({ key, direction });
  };

  return (
    <div className="p-4 bg-[rgba(0,0,0,0.85)] rounded-xl shadow-[0_0_20px_cyan] border border-cyan-500 max-w-full overflow-x-auto">
      <input
        type="text"
        placeholder="Axtar..."
        className="mb-4 p-3 w-full rounded-lg bg-black bg-opacity-60 border border-cyan-500 text-cyan-300 placeholder-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-xl"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <table className="w-full text-left border-collapse">
        <thead className="bg-gradient-to-r from-purple-700 via-cyan-600 to-purple-700 text-cyan-200 text-2xl font-bold uppercase select-none">
          <tr>
            {columns.map(({ header, accessor }) => (
              <th
                key={accessor}
                onClick={() => requestSort(accessor)}
                className="cursor-pointer border-b-4 border-cyan-400 px-6 py-4 tracking-wider hover:text-white transition-colors"
              >
                {header}
                {sortConfig?.key === accessor && (
                  <span>{sortConfig.direction === "asc" ? " ▲" : " ▼"}</span>
                )}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="border-b-4 border-cyan-400 px-6 py-4 select-none">
                Əməliyyatlar
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {filteredData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="p-10 text-center text-cyan-400">
                Tapılmadı
              </td>
            </tr>
          ) : (
            filteredData.map((row) => (
              <tr
                key={row.id}
                className="border-b border-cyan-600 hover:bg-[rgba(0,255,255,0.1)] transition-colors cursor-default"
              >
                {columns.map(({ accessor }) => (
                  <td key={accessor} className="px-6 py-4">
                    {(() => {
                      const value = row[accessor];
                      if (typeof value === "boolean")
                        return value ? (
                          <span className="text-green-400">✅</span>
                        ) : (
                          <span className="text-red-400">❌</span>
                        );
                      if (accessor === "price") return `${value} AZN`;
                      return value;
                    })()}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="px-6 py-4 flex gap-3 justify-start">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        className="bg-yellow-500 px-4 py-2 rounded shadow hover:brightness-110 transition"
                      >
                        Yenilə
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row.id)}
                        className="bg-red-600 px-4 py-2 rounded shadow hover:brightness-110 transition"
                      >
                        Sil
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
