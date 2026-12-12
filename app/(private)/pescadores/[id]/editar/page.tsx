import { Suspense } from 'react'
import EditarPescador from './EditarPescador'

export default function Page() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-slate-500">Carregando...</p>}>
      <EditarPescador />
    </Suspense>
  )
}