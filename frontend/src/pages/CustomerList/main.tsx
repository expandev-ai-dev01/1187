/**
 * @page CustomerListPage
 * @summary Customer list and management page
 * @domain customer
 * @type list-page
 * @category customer-management
 */

import { useNavigate } from 'react-router-dom';
import { Button } from '@/core/components/Button';
import { CustomerList } from '@/domain/customer/components/CustomerList';
import type { Customer } from '@/domain/customer/types';

export const CustomerListPage = () => {
  const navigate = useNavigate();

  const handleEdit = (customer: Customer) => {
    navigate(`/dashboard/customers/${customer.idCustomer}/edit`);
  };

  const handleView = (customer: Customer) => {
    navigate(`/dashboard/customers/${customer.idCustomer}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
        <Button onClick={() => navigate('/dashboard/customers/new')}>Novo Cliente</Button>
      </div>
      <CustomerList onEdit={handleEdit} onView={handleView} />
    </div>
  );
};

export default CustomerListPage;
