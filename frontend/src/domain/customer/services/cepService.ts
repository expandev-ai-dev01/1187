/**
 * @service cepService
 * @summary CEP lookup service using ViaCEP API
 * @domain customer
 * @type external-service
 */

import axios from 'axios';
import type { AddressData } from '../types';

const VIACEP_BASE_URL = 'https://viacep.com.br/ws';

export const cepService = {
  /**
   * @endpoint GET https://viacep.com.br/ws/{cep}/json
   * @summary Fetches address data by CEP
   */
  async lookup(cep: string): Promise<AddressData> {
    const cleanCep = cep.replace(/\D/g, '');

    if (cleanCep.length !== 8) {
      throw new Error('CEP inválido');
    }

    try {
      const response = await axios.get(`${VIACEP_BASE_URL}/${cleanCep}/json/`, {
        timeout: 5000,
      });

      if (response.data.erro) {
        throw new Error('CEP não encontrado');
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('Timeout ao consultar CEP');
        }
        throw new Error('Erro ao consultar CEP');
      }
      throw error;
    }
  },
};
