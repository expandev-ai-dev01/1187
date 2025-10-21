/**
 * @page WelcomePage
 * @summary Welcome landing page
 * @domain core
 * @type landing-page
 * @category public
 */

import { Link } from 'react-router-dom';
import { Button } from '@/core/components/Button';
import { Card } from '@/core/components/Card';

export const WelcomePage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card padding="large" shadow="large" className="w-full max-w-md">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Sistema de Gerenciamento de Crédito
          </h1>
          <p className="mb-8 text-gray-600">
            Gerencie sua carteira de crédito, clientes e vendas de forma eficiente.
          </p>
          <Link to="/login">
            <Button variant="primary" size="large" fullWidth>
              Acessar Sistema
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default WelcomePage;
