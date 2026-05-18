import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

function AdminLayout({ searchValue, onSearchChange, title = 'Gestion Utilisateur' }) {
  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto flex min-h-screen max-w-[1800px]">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col">
          <Navbar title={title} searchValue={searchValue} onSearchChange={onSearchChange} />

          <main className="flex-1 px-4 py-6 sm:px-6 xl:px-8">
            <Outlet context={{ searchValue, onSearchChange }} />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
