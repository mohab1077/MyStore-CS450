// src/features/admin/api/getShopBills.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export type GetShopBillsParams = {
  page?: number;
};

export async function getShopBills(params: GetShopBillsParams) {
  const { data } = await api.get(ENDPOINTS.shop.BILLNOTPAID, {
    params,
  });

  return data;
}