import companies from "../utils/company.js";
 function Sidebar({ onSelect, selectedCompany }) {
  return (
    <aside className="w-56 bg-gray-800 text-white overflow-y-auto">
      {companies.map((company) => (
        <div
          key={company.id}
          className={`p-3 border-b border-gray-700 cursor-pointer ${
            selectedCompany === company.id ? "bg-gray-600 font-semibold" : "hover:bg-gray-700"
          }`}
          onClick={() => onSelect(company)} // Pass full company
        >
          {company.name}
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;