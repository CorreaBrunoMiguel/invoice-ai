import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

/* Rotas publicas */
import LandingPage from './pages/LandingPage/LandingPage';
import SignUp from './pages/Auth/SignUp';
import Login from './pages/Auth/Login';
/* Rotas protegidas */
import ProtectedRoute from './components/auth/ProtectedRoute';
import Dashboard from './pages/Dashboard/Dashboard';
import AllInvoice from './pages/invoices/AllInvoices';
import CreateInvoice from './pages/invoices/CreateInvoices';
import InvoiceDetail from './pages/invoices/InvoiceDetail';
import ProfilePage from './pages/Profile/ProfilePage';

const App = () => {
  return (
    <div className="">
      <Router>
        <Routes>
          {/* Rotas Publicas */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          {/* Rotas Protegidas */}
          <Route path="/" element={<ProtectedRoute />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="invoice" element={<AllInvoice />} />
            <Route path="invoice/new" element={<CreateInvoice />} />
            <Route path="invoice/:id" element={<InvoiceDetail />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Catch todas Rotas */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{
          className: '',
          style: {
            fontSize: '13px',
          },
        }}
      ></Toaster>
    </div>
  );
};

export default App;
