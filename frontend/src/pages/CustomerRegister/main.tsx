/**
 * @page CustomerRegisterPage
 * @summary Customer registration page
 * @domain customer
 * @type form-page
 * @category customer-management
 */

import { useNavigate } from 'react-router-dom';
import { CustomerForm } from '@/domain/customer/components/CustomerForm';

export const CustomerRegisterPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/dashboard/customers');
  };

  const handleCancel = () => {
    navigate('/dashboard/customers');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Cadastrar Cliente</h1>
      </div>
      <CustomerForm onSuccess={handleSuccess} onCancel={handleCancel} />
    </div>
  );
};

export default CustomerRegisterPage;
