import Sidebar from "../components/Sidebar";
import { useState } from "react";
import StockChart from "../components/StockChart";

function Home() {
  const [selectedCompany, setSelectedCompany] = useState(null); // store full company

  const handleCompanySelect = (company) => {
    setSelectedCompany(company); // store whole object, not just id
    console.log("Selected:", company.ticker);
  };

  return (
    <div className="flex">
      <Sidebar onSelect={handleCompanySelect} selectedCompany={selectedCompany?.id} />
      {/* Pass ticker string to StockChart */}
      <StockChart ticker={selectedCompany ? selectedCompany.ticker : null} />
    </div>
  );
}

export default Home;