/**
 * @page NotFoundPage
 * @summary 404 error page
 * @domain core
 * @type error-page
 * @category error-handling
 */

import { Link } from 'react-router-dom';
import { Button } from '@/core/components/Button';
import { Card } from '@/core/components/Card';

export const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card padding="large" shadow="large" className="w-full max-w-md text-center">
        <h1 className="mb-4 text-6xl font-bold text-gray-900">404</h1>
        <h2 className="mb-4 text-2xl font-semibold text-gray-700">Página não encontrada</h2>
        <p className="mb-8 text-gray-600">
          A página que você está procurando não existe ou foi movida.
        </p>
        <Link to="/">
          <Button variant="primary" size="large" fullWidth>
            Voltar para o início
          </Button>
        </Link>
      </Card>
    </div>
  );
};

export default NotFoundPage;
