import { useState } from "react"
import { useStore } from "../store/useStore"
import { format, differenceInMonths } from "date-fns"
import { Plus, Trash2, Search, Filter } from "lucide-react"
import { Modal } from "../components/Modal"
import { formatCurrency } from "../lib/utils"

export default function InventoryView() {
    const { assets, addAsset, deleteAsset } = useStore()
    const [isaddModalOpen, setIsAddModalOpen] = useState(false)
    const [search, setSearch] = useState("")

    const handleAddAsset = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        addAsset({
            name: formData.get("name") as string,
            sku: formData.get("sku") as string,
            acquisitionDate: formData.get("acquisitionDate") as string,
            purchaseValue: Number(formData.get("purchaseValue")),
            usefulLifeMonths: Number(formData.get("usefulLifeMonths")),
            residualValue: Number(formData.get("residualValue")),
        })
        setIsAddModalOpen(false)
    }

    const filteredAssets = assets.filter((asset) =>
        asset.name.toLowerCase().includes(search.toLowerCase()) ||
        asset.sku.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Inventario</h2>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-slate-900 text-white shadow"
                >
                    <Plus className="mr-2 h-4 w-4" /> Añadir Activo
                </button>
            </div>

            <div className="flex items-center space-x-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <input
                        placeholder="Buscar activos..."
                        className="pl-9 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 border-gray-300">
                    <Filter className="mr-2 h-4 w-4" /> Filtrar
                </button>
            </div>

            <div className="rounded-md border border-gray-200 bg-white shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-medium">
                        <tr>
                            <th className="px-4 py-3">Nombre del Activo</th>
                            <th className="px-4 py-3">SKU</th>
                            <th className="px-4 py-3">Adquisición</th>
                            <th className="px-4 py-3 text-right">Valor de Compra</th>
                            <th className="px-4 py-3 text-right">Valor en Libros</th>
                            <th className="px-4 py-3 text-right">Depreciación</th>
                            <th className="px-4 py-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredAssets.map((asset) => {
                            const monthsElapsed = differenceInMonths(new Date(), new Date(asset.acquisitionDate))
                            const monthlyDep = (asset.purchaseValue - asset.residualValue) / asset.usefulLifeMonths
                            const totalDep = Math.min(monthlyDep * monthsElapsed, asset.purchaseValue - asset.residualValue)
                            const currentBookValue = Math.max(asset.purchaseValue - totalDep, asset.residualValue)

                            return (
                                <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 font-medium text-gray-900">{asset.name}</td>
                                    <td className="px-4 py-3 text-gray-500">{asset.sku}</td>
                                    <td className="px-4 py-3 text-gray-500">{format(new Date(asset.acquisitionDate), 'dd/MM/yyyy')}</td>
                                    <td className="px-4 py-3 text-right font-mono">{formatCurrency(asset.purchaseValue)}</td>
                                    <td className="px-4 py-3 text-right font-mono text-blue-600 font-medium">{formatCurrency(currentBookValue)}</td>
                                    <td className="px-4 py-3 text-right font-mono text-gray-500">{formatCurrency(totalDep)}</td>
                                    <td className="px-4 py-3 text-right">
                                        <button onClick={() => deleteAsset(asset.id)} className="text-red-500 hover:text-red-700 p-1 rounded-md hover:bg-red-50">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                        {filteredAssets.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                                    No se encontraron activos. Añade uno para empezar.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isaddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Añadir Nuevo Activo">
                <form onSubmit={handleAddAsset} className="space-y-4">
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-sm font-medium">Nombre</label>
                        <input required name="name" id="name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" placeholder="MacBook Pro M3" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <label htmlFor="sku" className="text-sm font-medium">SKU</label>
                            <input required name="sku" id="sku" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" placeholder="MBP-001" />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="acquisitionDate" className="text-sm font-medium">Fecha</label>
                            <input required type="date" name="acquisitionDate" id="acquisitionDate" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <label htmlFor="purchaseValue" className="text-sm font-medium">Valor (COP)</label>
                            <input required type="number" name="purchaseValue" id="purchaseValue" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" placeholder="2000" />
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="residualValue" className="text-sm font-medium">Residual (COP)</label>
                            <input required type="number" name="residualValue" id="residualValue" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" placeholder="200" />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="usefulLifeMonths" className="text-sm font-medium">Vida Útil (Meses)</label>
                        <input required type="number" name="usefulLifeMonths" id="usefulLifeMonths" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300" placeholder="36" />
                    </div>
                    <div className="flex justify-end pt-4">
                        <button type="button" onClick={() => setIsAddModalOpen(false)} className="mr-2 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 hover:bg-gray-100 text-gray-500">Cancelar</button>
                        <button type="submit" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800">Guardar Activo</button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
