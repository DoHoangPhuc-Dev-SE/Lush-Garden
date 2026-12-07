import { useState } from "react";
import Sidebar, { type SidebarTab } from "../../components/Sidebar/Sidebar";
import './Dashboard.scss';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState<SidebarTab>("Dashboard");

  return (
    <div className="dashboard">
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />
      <div className="dashboard-right">
        <header className="header">
          <h2 className="header__title">{activeTab}</h2>
          <p className="header__user">Admin</p>
        </header>

        <main className="main-content">
          <p>Đang xem mục: <strong>{activeTab}</strong></p>
        </main>
      </div>
    </div>
  );
}
