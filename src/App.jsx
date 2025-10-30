import { Route, Routes } from "react-router-dom";

// Layouts
import GuestLayout from "./components/layouts/GuestLayout";
import AuthLayout from "./components/layouts/auth/AuthLayout";
import AppLayout from "./components/layouts/dashboard/AppLayout";

// Guest Pages
import LandingPage from "./pages/LandingPage";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Dashboard
import Dashboard from "./pages/Dashboard";

// Masters
import CategoryList from "./pages/products/category/CategoryList";
import BrandList from "./pages/products/Brand";
import UnitList from "./pages/products/UnitList";
import ProductVariants from "./pages/products/ProductVariants";
import ProductList from "./pages/products/ProductList"; // ✅ Add main products list
import WarehouseList from "./pages/warehouse/WarehouseList";
import SupplierList from "./pages/supplier/SupplierList";
import CustomerList from "./pages/customers/CustomerList";

// Transactions
import PurchaseList from "./pages/purchases/PurchaseList";
import SalesList from "./pages/sales/SalesList";
import ExpenseList from "./pages/expenses/ExpenseList";
import IncomeList from "./pages/incomes/IncomeList";

// Accounting
import InvoiceList from "./pages/invoices/InvoiceList";
import LedgerList from "./pages/accounting/LedgerList";
import JournalEntryList from "./pages/accounting/JournalEntryList";

// Reports & Settings
import Reports from "./pages/reports/Reports";
import Settings from "./pages/settings/Settings";
import ProtectedRoutes from "./routes/protectedRoutes";
import GuestRoutes from "./routes/guestRoutes";

function App() {
  return (
    <Routes>
      {/* Public / Guest Routes */}
      <Route element={<GuestLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
      <Route element={<GuestRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
      </Route>

      {/* Protected App Routes */}
      <Route element={<ProtectedRoutes />}>
        <Route element={<AppLayout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Masters */}
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/brands" element={<BrandList />} />
          <Route path="/units" element={<UnitList />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product-variants" element={<ProductVariants />} />
          <Route path="/warehouses" element={<WarehouseList />} />
          <Route path="/suppliers" element={<SupplierList />} />
          <Route path="/customers" element={<CustomerList />} />

          {/* Transactions */}
          <Route path="/purchases" element={<PurchaseList />} />
          <Route path="/sales" element={<SalesList />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/incomes" element={<IncomeList />} />

          {/* Accounting */}
          <Route path="/invoices" element={<InvoiceList />} />
          <Route path="/ledger" element={<LedgerList />} />
          <Route path="/journal-entries" element={<JournalEntryList />} />

          {/* Reports & Settings */}
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
