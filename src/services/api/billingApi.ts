import { apiClient } from './client';
import { TransactionRecord, PaginationParams, ApiResponse } from '../../types';
import { INITIAL_TRANSACTIONS } from '../../data/mockData';

let mockTransactionsStore: TransactionRecord[] = [...INITIAL_TRANSACTIONS];

export const billingApi = {
  async getTransactions(params?: PaginationParams & { status?: string; paymentMethod?: string }): Promise<ApiResponse<TransactionRecord[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 150));
      let list = [...mockTransactionsStore];

      if (params?.search) {
        const q = params.search.toLowerCase();
        list = list.filter(t => t.txnId.toLowerCase().includes(q) || t.vehiclePlate.toLowerCase().includes(q));
      }
      if (params?.status && params.status !== 'ALL') {
        list = list.filter(t => t.paymentStatus === params.status);
      }
      if (params?.paymentMethod && params.paymentMethod !== 'ALL') {
        list = list.filter(t => t.paymentMethod === params.paymentMethod);
      }

      return {
        success: true,
        data: list,
        timestamp: new Date().toISOString(),
        meta: {
          total: list.length,
          page: params?.page || 1,
          pageSize: params?.pageSize || 10,
          totalPages: Math.ceil(list.length / (params?.pageSize || 10)) || 1
        }
      };
    }
    return apiClient.get<TransactionRecord[]>('/api/billing/transactions', params as any);
  },

  async getSummary(): Promise<ApiResponse<{ todayRevenue: number; pendingPayments: number; completedPayments: number; avgParkingFee: number }>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: {
          todayRevenue: 24850,
          pendingPayments: 450,
          completedPayments: 24400,
          avgParkingFee: 124.50
        },
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/billing/summary');
  },

  async updateTariff(config: { baseRate: number; surgeMultiplier: number; evRate: number }): Promise<ApiResponse<{ success: boolean }>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 200));
      return {
        success: true,
        data: { success: true },
        message: `Dynamic pricing parameters saved: Base ₹${config.baseRate}/hr, Surge ${config.surgeMultiplier}x.`,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.post('/api/billing/tariff', config);
  }
};
