/**
 * @page DashboardPage
 * @summary Main dashboard page
 * @domain dashboard
 * @type dashboard-page
 * @category analytics
 */

import { Card, CardHeader, CardContent } from '@/core/components/Card';

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">Total em Carteira</h3>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-600">R$ 0,00</p>
            <p className="text-sm text-gray-500">Valor concedido vs valor a receber</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">Taxa de Inadimplência</h3>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">0%</p>
            <p className="text-sm text-gray-500">Percentual e valores</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">Vendas Efetivadas</h3>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">0</p>
            <p className="text-sm text-gray-500">Quantidade e valores</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Bem-vindo ao Sistema</h3>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Este é o painel principal do sistema de gerenciamento de crédito. As funcionalidades
            serão implementadas nas próximas etapas.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
