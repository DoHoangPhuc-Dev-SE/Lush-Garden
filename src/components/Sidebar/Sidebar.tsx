import React from "react";
import type { IconType } from "react-icons"
import {
    FiHome,
    FiFeather,
    FiRotateCcw,
    FiCalendar,
    FiSettings,
    FiCpu,
} from "react-icons/fi";
import "./Sidebar.scss"

export type SidebarTab = 
    | "Dashboard"
    | "Plants"
    | "History"
    | "Schedule"
    | "Settings"
    | "System";

interface SidebarProps {
    activeTab: SidebarTab;
    onSelectTab: (tab: SidebarTab) => void;
}
interface MenuItem {
    id: SidebarTab;
    icon : IconType;
    label : string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "Dashboard", icon: FiHome, label: "Dashboard" },
  { id: "Plants", icon: FiFeather, label: "Plants" },
  { id: "History", icon: FiRotateCcw, label: "History" },
  { id: "Schedule", icon: FiCalendar, label: "Schedule" },
  { id: "Settings", icon: FiSettings, label: "Settings" },
  { id: "System", icon: FiCpu, label: "System" },
];

export default function Sidebar ({ activeTab, onSelectTab} : SidebarProps) {
    return (
        <aside className="sidebar">
            <h3 className="sidebar-tittle">
                <FiHome/>
                <span>Lush Garden</span>
            </h3>
            <nav className="sidebar-nav">
                {MENU_ITEMS.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`sidebar-item ${isActive ? "sidebar-item--active" : ""}`}
                            onClick={() => onSelectTab(item.id)}
                        >
                            <IconComponent className="sidebar-item__icon" />
                            <span>{item.label}</span>
                        </button>
                    )
                })}
            </nav>
        </aside>
    )
}
