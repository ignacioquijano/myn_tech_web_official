import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import RequireAuth from './RequireAuth'
import Login from './Login'
import AdminLayout from './AdminLayout'
import ProductsAdmin from './ProductsAdmin'
import StockAdmin from './StockAdmin'
import CombosAdmin from './CombosAdmin'
import OrdersAdmin from './OrdersAdmin'

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<ProductsAdmin />} />
          <Route path="stock" element={<StockAdmin />} />
          <Route path="combos" element={<CombosAdmin />} />
          <Route path="pedidos" element={<OrdersAdmin />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
