import { useState } from "react"
import { useStore } from "../store/useStore"
import { Plus, Trash2, User, Search } from "lucide-react"
import { Modal } from "../components/Modal"

export default function PeopleView() {
    const { employees, assets, addEmployee, deleteEmployee, assignAsset } = useStore()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null)
    const [search, setSearch] = useState("")

    const handleAddEmployee = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        addEmployee({
            name: formData.get("name") as string,
            role: formData.get("role") as string,
            department: formData.get("department") as string,
        })
        setIsModalOpen(false)
    }

    const handleAssignAsset = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const assetId = formData.get("assetId") as string
        if (selectedEmployeeId && assetId) {
            assignAsset(assetId, selectedEmployeeId)
            setIsAssignModalOpen(false)
            setSelectedEmployeeId(null)
        }
    }

    const openAssignModal = (employeeId: string) => {
        setSelectedEmployeeId(employeeId)
        setIsAssignModalOpen(true)
    }

    const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.department.toLowerCase().includes(search.toLowerCase())
    )

    // Get assets available for assignment (not assigned to anyone)
    const availableAssets = assets.filter(a => !a.assignedTo)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Personas</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-slate-900 text-white hover:bg-slate-800 h-10 py-2 px-4 shadow-sm"
                >
                    <Plus className="mr-2 h-4 w-4" /> Añadir Empleado
                </button>
            </div>

            <div className="flex items-center space-x-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <input
                        placeholder="Buscar empleados..."
                        className="pl-9 h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredEmployees.map((employee) => {
                    const employeeAssets = assets.filter((a) => a.assignedTo === employee.id)

                    return (
                        <div key={employee.id} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                            <User className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg text-gray-900">{employee.name}</h3>
                                            <p className="text-sm text-gray-500">{employee.role}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => deleteEmployee(employee.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>

                                <div className="mb-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {employee.department}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-700">Activos Asignados ({employeeAssets.length})</span>
                                        <button
                                            onClick={() => openAssignModal(employee.id)}
                                            className="text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center"
                                        >
                                            <Plus className="h-3 w-3 mr-1" /> Asignar
                                        </button>
                                    </div>
                                    {employeeAssets.length > 0 ? (
                                        <ul className="space-y-2">
                                            {employeeAssets.map(asset => (
                                                <li key={asset.id} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded border border-gray-100">
                                                    <span className="truncate">{asset.name}</span>
                                                    <button
                                                        onClick={() => assignAsset(asset.id, undefined)}
                                                        className="text-gray-400 hover:text-red-500"
                                                        title="Desasignar"
                                                    >
                                                        <XIcon className="h-3 w-3" />
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-gray-400 italic">Sin activos asignados</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Añadir Nuevo Empleado">
                <form onSubmit={handleAddEmployee} className="space-y-4">
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-sm font-medium">Nombre Completo</label>
                        <input required name="name" id="name" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400" placeholder="Juan Pérez" />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="role" className="text-sm font-medium">Rol/Posición</label>
                        <input required name="role" id="role" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400" placeholder="Ingeniero de Software" />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="department" className="text-sm font-medium">Departamento</label>
                        <input required name="department" id="department" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400" placeholder="TI" />
                    </div>
                    <div className="flex justify-end pt-4 gap-2">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800">Añadir Empleado</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Asignar Activo">
                <form onSubmit={handleAssignAsset} className="space-y-4">
                    <div className="grid gap-2">
                        <label htmlFor="assetId" className="text-sm font-medium">Seleccionar Activo</label>
                        <select name="assetId" id="assetId" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400">
                            <option value="">Selecciona un activo...</option>
                            {availableAssets.map(asset => (
                                <option key={asset.id} value={asset.id}>{asset.name} ({asset.sku})</option>
                            ))}
                        </select>
                        {availableAssets.length === 0 && <p className="text-xs text-amber-600">No hay activos sin asignar disponibles.</p>}
                    </div>
                    <div className="flex justify-end pt-4 gap-2">
                        <button type="button" onClick={() => setIsAssignModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</button>
                        <button type="submit" disabled={availableAssets.length === 0} className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 disabled:opacity-50">Asignar</button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

function XIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M18 6 6 18" /><path d="m6 6 18 18" />
        </svg>
    )
}
