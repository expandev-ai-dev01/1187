/**
 * @page CustomerEditPage
 * @summary Customer edit page
 * @domain customer
 * @type form-page
 * @category customer-management
 */

import { useNavigate, useParams } from 'react-router-dom';
import { CustomerForm } from '@/domain/customer/components/CustomerForm';

export const CustomerEditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const handleSuccess = () => {
    navigate('/dashboard/customers');
  };

  const handleCancel = () => {
    navigate('/dashboard/customers');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Editar Cliente</h1>
      </div>
      <CustomerForm
        customerId={id ? parseInt(id) : undefined}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default CustomerEditPage;
