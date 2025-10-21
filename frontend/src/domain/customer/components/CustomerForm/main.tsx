/**
 * @component CustomerForm
 * @summary Complete customer registration form with CEP lookup
 * @domain customer
 * @type domain-component
 * @category form
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/core/components/Button';
import { Input } from '@/core/components/Input';
import { Card } from '@/core/components/Card';
import { useCustomerForm } from '../../hooks/useCustomerForm';
import { useCepLookup } from '../../hooks/useCepLookup';
import { customerValidationSchema } from '../../utils/validation';
import { formatCPF, formatPhone, formatCEP } from '@/core/utils/format';
import type { CustomerFormProps } from './types';
import type { CreateCustomerDto } from '../../types';

export const CustomerForm = ({ customerId, onSuccess, onCancel }: CustomerFormProps) => {
  const { customer, isLoading, isSubmitting, submitForm } = useCustomerForm({
    customerId,
    onSuccess,
  });

  const { lookup: lookupCep, isLoading: isLoadingCep } = useCepLookup();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateCustomerDto>({
    resolver: zodResolver(customerValidationSchema),
    defaultValues: customer || undefined,
  });

  const handleCepLookup = async (field: 'residential' | 'work') => {
    const cep = watch(`${field}ZipCode` as any);
    if (!cep) return;

    try {
      const data = await lookupCep(cep);
      setValue(`${field}Street` as any, data.logradouro);
      setValue(`${field}Neighborhood` as any, data.bairro);
      setValue(`${field}City` as any, data.localidade);
      setValue(`${field}State` as any, data.uf);
    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
    }
  };

  const onSubmit = async (data: CreateCustomerDto) => {
    await submitForm(data);
  };

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">Carregando...</div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {customerId ? 'Editar Cliente' : 'Novo Cliente'}
          </h2>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Dados Pessoais</h3>

          <Input
            label="Nome Completo *"
            {...register('name')}
            error={errors.name?.message}
            fullWidth
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Telefone *"
              {...register('phone')}
              error={errors.phone?.message}
              placeholder="(00) 00000-0000"
              onChange={(e) => {
                const formatted = formatPhone(e.target.value);
                setValue('phone', formatted);
              }}
            />

            <Input
              label="CPF *"
              {...register('cpf')}
              error={errors.cpf?.message}
              placeholder="000.000.000-00"
              onChange={(e) => {
                const formatted = formatCPF(e.target.value);
                setValue('cpf', formatted);
              }}
              disabled={!!customerId}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Endereço Residencial</h3>

          <div className="flex gap-2">
            <Input
              label="CEP *"
              {...register('residentialZipCode')}
              error={errors.residentialZipCode?.message}
              placeholder="00000-000"
              onChange={(e) => {
                const formatted = formatCEP(e.target.value);
                setValue('residentialZipCode', formatted);
              }}
              className="flex-1"
            />
            <Button
              type="button"
              onClick={() => handleCepLookup('residential')}
              isLoading={isLoadingCep}
              className="mt-6"
            >
              Buscar
            </Button>
          </div>

          <Input
            label="Logradouro *"
            {...register('residentialStreet')}
            error={errors.residentialStreet?.message}
            fullWidth
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Número *"
              {...register('residentialNumber')}
              error={errors.residentialNumber?.message}
            />
            <Input
              label="Complemento"
              {...register('residentialComplement')}
              error={errors.residentialComplement?.message}
            />
            <Input
              label="Bairro *"
              {...register('residentialNeighborhood')}
              error={errors.residentialNeighborhood?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Cidade *"
              {...register('residentialCity')}
              error={errors.residentialCity?.message}
            />
            <Input
              label="Estado *"
              {...register('residentialState')}
              error={errors.residentialState?.message}
              placeholder="UF"
              maxLength={2}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Endereço de Trabalho</h3>

          <div className="flex gap-2">
            <Input
              label="CEP *"
              {...register('workZipCode')}
              error={errors.workZipCode?.message}
              placeholder="00000-000"
              onChange={(e) => {
                const formatted = formatCEP(e.target.value);
                setValue('workZipCode', formatted);
              }}
              className="flex-1"
            />
            <Button
              type="button"
              onClick={() => handleCepLookup('work')}
              isLoading={isLoadingCep}
              className="mt-6"
            >
              Buscar
            </Button>
          </div>

          <Input
            label="Logradouro *"
            {...register('workStreet')}
            error={errors.workStreet?.message}
            fullWidth
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Número *"
              {...register('workNumber')}
              error={errors.workNumber?.message}
            />
            <Input
              label="Complemento"
              {...register('workComplement')}
              error={errors.workComplement?.message}
            />
            <Input
              label="Bairro *"
              {...register('workNeighborhood')}
              error={errors.workNeighborhood?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Cidade *" {...register('workCity')} error={errors.workCity?.message} />
            <Input
              label="Estado *"
              {...register('workState')}
              error={errors.workState?.message}
              placeholder="UF"
              maxLength={2}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Informações Adicionais</h3>

          <Input
            label="URL do Comprovante de Renda *"
            {...register('incomeProofUrl')}
            error={errors.incomeProofUrl?.message}
            fullWidth
            placeholder="https://..."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Chave PIX *
              </label>
              <select
                {...register('pixKeyType', { valueAsNumber: true })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
              >
                <option value={1}>CPF</option>
                <option value={2}>Email</option>
                <option value={3}>Telefone</option>
                <option value={4}>Chave Aleatória</option>
              </select>
              {errors.pixKeyType && (
                <p className="mt-1 text-sm text-red-600">{errors.pixKeyType.message}</p>
              )}
            </div>

            <Input label="Chave PIX *" {...register('pixKey')} error={errors.pixKey?.message} />
          </div>

          <Input
            label="Indicado Por"
            {...register('referredBy')}
            error={errors.referredBy?.message}
            fullWidth
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
            <textarea
              {...register('observations')}
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              maxLength={500}
            />
            {errors.observations && (
              <p className="mt-1 text-sm text-red-600">{errors.observations.message}</p>
            )}
          </div>
        </div>

        <div className="flex gap-4 justify-end">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          )}
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {customerId ? 'Atualizar' : 'Cadastrar'}
          </Button>
        </div>
      </form>
    </Card>
  );
};
