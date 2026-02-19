import { NavLink, Route, Routes } from "react-router-dom"
import { LayoutDashboard, Package, Users, PieChart, Settings } from "lucide-react"

import DashboardView from "./views/DashboardView"
import InventoryView from "./views/InventoryView"
import PeopleView from "./views/PeopleView"
import { cn } from "./lib/utils"

function Sidebar() {
    const navItems = [
        { to: "/", icon: LayoutDashboard, label: "Panel" },
        { to: "/inventory", icon: Package, label: "Inventario" },
        { to: "/people", icon: Users, label: "Personas" },
        // { to: "/reports", icon: PieChart, label: "Reportes" },
    ]

    return (
        <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen border-r border-slate-800">
            <div className="p-6">
                <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <PieChart className="w-5 h-5 text-white" />
                    </div>
                    ActivosPro
                </h1>
            </div>
            <nav className="flex-1 px-4 py-2 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-600 text-white shadow-md"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors w-full">
                    <Settings className="w-5 h-5" />
                    Configuración
                </button>
            </div>
        </aside>
    )
}

function App() {
    return (
        <div className="flex bg-slate-50 min-h-screen font-sans">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                <div className="p-8 max-w-7xl mx-auto space-y-8">
                    <Routes>
                        <Route path="/" element={<DashboardView />} />
                        <Route path="/inventory" element={<InventoryView />} />
                        <Route path="/people" element={<PeopleView />} />
                    </Routes>
                </div>
            </main>
        </div>
    )
}

export default App
