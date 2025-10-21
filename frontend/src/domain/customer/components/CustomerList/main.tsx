/**
 * @component CustomerList
 * @summary Customer list with search and filters
 * @domain customer
 * @type domain-component
 * @category display
 */

import { useState } from 'react';
import { Card } from '@/core/components/Card';
import { Button } from '@/core/components/Button';
import { Input } from '@/core/components/Input';
import { useCustomerList } from '../../hooks/useCustomerList';
import { formatCPF, formatPhone, formatDate } from '@/core/utils/format';
import { CUSTOMER_STATUS } from '../../types';
import type { CustomerListProps } from './types';
import type { CustomerListParams } from '../../types';

export const CustomerList = ({ onEdit, onView }: CustomerListProps) => {
  const [filters, setFilters] = useState<CustomerListParams>({});
  const [searchText, setSearchText] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [deleteReason, setDeleteReason] = useState('');

  const { customers, isLoading, refetch, deleteCustomer, isDeleting } = useCustomerList({
    filters,
  });

  const handleSearch = () => {
    setFilters({ ...filters, searchText });
  };

  const handleStatusFilter = (status?: number) => {
    setFilters({ ...filters, status });
  };

  const handleDelete = async () => {
    if (!selectedCustomerId || !deleteReason.trim()) return;

    try {
      await deleteCustomer(selectedCustomerId, deleteReason);
      setShowDeleteModal(false);
      setSelectedCustomerId(null);
      setDeleteReason('');
    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
    }
  };

  const getStatusLabel = (status: number) => {
    switch (status) {
      case CUSTOMER_STATUS.ACTIVE:
        return 'Ativo';
      case CUSTOMER_STATUS.INACTIVE:
        return 'Inativo';
      case CUSTOMER_STATUS.BLOCKED:
        return 'Bloqueado';
      default:
        return 'Desconhecido';
    }
  };

  const getStatusColor = (status: number) => {
    switch (status) {
      case CUSTOMER_STATUS.ACTIVE:
        return 'text-green-600 bg-green-50';
      case CUSTOMER_STATUS.INACTIVE:
        return 'text-gray-600 bg-gray-50';
      case CUSTOMER_STATUS.BLOCKED:
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">Carregando clientes...</div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="Buscar por nome, CPF ou telefone"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleSearch}>Buscar</Button>
          </div>

          <div className="flex gap-2">
            <Button
              variant={!filters.status ? 'primary' : 'outline'}
              size="small"
              onClick={() => handleStatusFilter(undefined)}
            >
              Todos
            </Button>
            <Button
              variant={filters.status === CUSTOMER_STATUS.ACTIVE ? 'primary' : 'outline'}
              size="small"
              onClick={() => handleStatusFilter(CUSTOMER_STATUS.ACTIVE)}
            >
              Ativos
            </Button>
            <Button
              variant={filters.status === CUSTOMER_STATUS.INACTIVE ? 'primary' : 'outline'}
              size="small"
              onClick={() => handleStatusFilter(CUSTOMER_STATUS.INACTIVE)}
            >
              Inativos
            </Button>
            <Button
              variant={filters.status === CUSTOMER_STATUS.BLOCKED ? 'primary' : 'outline'}
              size="small"
              onClick={() => handleStatusFilter(CUSTOMER_STATUS.BLOCKED)}
            >
              Bloqueados
            </Button>
          </div>
        </div>
      </Card>

      {customers.length === 0 ? (
        <Card>
          <div className="text-center py-12 text-gray-500">Nenhum cliente encontrado</div>
        </Card>
      ) : (
        <div className="space-y-4">
          {customers.map((customer) => (
            <Card key={customer.idCustomer}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        customer.status
                      )}`}
                    >
                      {getStatusLabel(customer.status)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">CPF:</span> {formatCPF(customer.cpf)}
                    </div>
                    <div>
                      <span className="font-medium">Telefone:</span> {formatPhone(customer.phone)}
                    </div>
                    <div>
                      <span className="font-medium">Cadastro:</span>{' '}
                      {formatDate(customer.createdAt)}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {onView && (
                    <Button variant="outline" size="small" onClick={() => onView(customer)}>
                      Ver
                    </Button>
                  )}
                  {onEdit && (
                    <Button variant="outline" size="small" onClick={() => onEdit(customer)}>
                      Editar
                    </Button>
                  )}
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => {
                      setSelectedCustomerId(customer.idCustomer);
                      setShowDeleteModal(true);
                    }}
                  >
                    Excluir
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirmar Exclusão</h3>
            <p className="text-gray-600 mb-4">Informe o motivo da exclusão do cliente:</p>
            <textarea
              value={deleteReason}
              onChange={(e) => setDeleteReason(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 mb-4"
              placeholder="Motivo da exclusão..."
              minLength={10}
            />
            <div className="flex gap-4 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedCustomerId(null);
                  setDeleteReason('');
                }}
              >
                Cancelar
              </Button>
              <Button
                variant="danger"
                onClick={handleDelete}
                isLoading={isDeleting}
                disabled={deleteReason.trim().length < 10}
              >
                Confirmar Exclusão
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
