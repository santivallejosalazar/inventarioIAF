import { useStore } from "../store/useStore"
import { differenceInMonths } from "date-fns"
import { DollarSign, TrendingDown, Package, Users } from "lucide-react"
import { formatCurrency } from "../lib/utils"

export default function DashboardView() {
    const { assets, employees } = useStore()

    // Calculate totals
    let totalBookValue = 0
    let totalMonthlyDepreciation = 0
    let totalPurchaseValue = 0

    assets.forEach((asset) => {
        const monthlyDep = (asset.purchaseValue - asset.residualValue) / asset.usefulLifeMonths
        const monthsElapsed = differenceInMonths(new Date(), new Date(asset.acquisitionDate))

        // Total Depreciation so far for this asset
        const totalDepAsset = Math.min(monthlyDep * monthsElapsed, asset.purchaseValue - asset.residualValue)
        const currentBookValue = Math.max(asset.purchaseValue - totalDepAsset, asset.residualValue)

        totalBookValue += currentBookValue
        totalPurchaseValue += asset.purchaseValue

        // If the asset is still depreciating (current value > residual), add to this month's depreciation stats
        if (currentBookValue > asset.residualValue) {
            totalMonthlyDepreciation += monthlyDep
        }
    })

    const stats = [
        {
            title: "Valor Total de Activos",
            value: formatCurrency(totalBookValue),
            description: "Valor actual en libros",
            icon: DollarSign,
            color: "bg-blue-500",
        },
        {
            title: "Depreciación Mensual",
            value: formatCurrency(totalMonthlyDepreciation),
            description: "Pérdida de valor este mes",
            icon: TrendingDown,
            color: "bg-red-500",
        },
        {
            title: "Total de Activos",
            value: assets.length.toString(),
            description: "Artículos registrados",
            icon: Package,
            color: "bg-emerald-500",
        },
        {
            title: "Empleados",
            value: employees.length.toString(),
            description: "Personal activo",
            icon: Users,
            color: "bg-violet-500",
        },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Panel Central</h2>
                <p className="text-gray-500 mt-2">Resumen de los activos y depreciación de tu empresa.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.title} className="rounded-xl border bg-white text-card-foreground shadow-sm">
                        <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                            <h3 className="tracking-tight text-sm font-medium text-gray-500">{stat.title}</h3>
                            <div className={`p-2 rounded-full ${stat.color} bg-opacity-10`}>
                                <stat.icon className={`h-4 w-4 ${stat.color.replace('bg-', 'text-')}`} />
                            </div>
                        </div>
                        <div className="p-6 pt-0">
                            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                            <p className="text-xs text-muted-foreground text-gray-500 pt-1">{stat.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border bg-white text-card-foreground shadow-sm">
                    <div className="p-6 flex flex-col space-y-1.5">
                        <h3 className="font-semibold leading-none tracking-tight">Activos Recientes</h3>
                        <p className="text-sm text-gray-500">Últimos artículos añadidos al inventario.</p>
                    </div>
                    <div className="p-6 pt-0">
                        <div className="space-y-4">
                            {assets.slice(-5).reverse().map((asset) => (
                                <div key={asset.id} className="flex items-center">
                                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                                        <Package className="h-4 w-4 text-slate-500" />
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">{asset.name}</p>
                                        <p className="text-sm text-gray-500">{asset.sku}</p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-gray-600">
                                        {formatCurrency(asset.purchaseValue)}
                                    </div>
                                </div>
                            ))}
                            {assets.length === 0 && <p className="text-sm text-gray-500">No hay activos registrados.</p>}
                        </div>
                    </div>
                </div>

                <div className="col-span-3 rounded-xl border bg-white text-card-foreground shadow-sm">
                    <div className="p-6 flex flex-col space-y-1.5">
                        <h3 className="font-semibold leading-none tracking-tight">Acciones Rápidas</h3>
                    </div>
                    <div className="p-6 pt-0 grid gap-2">
                        <button className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input hover:bg-slate-100 h-10 py-2 px-4">
                            Descargar Reporte (CSV)
                        </button>
                        <button className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input hover:bg-slate-100 h-10 py-2 px-4">
                            Exportar Base de Datos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
