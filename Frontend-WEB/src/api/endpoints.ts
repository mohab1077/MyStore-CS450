export const ENDPOINTS = {
  user: {
    LOGIN: "/user/login",
    REGISTER: "/user/sighup",
    SEND_CODE: "/user/sendCode",
    CONFIRM_CODE: "/user/ConfirmCode",
    CHANGE_PASSWORD: "/user/pass",
    GET_INFO: "/user/info",
    EDIT_INFO: "/user/info",
    CHANGE_PASSWORD2: "/user/changepass",
  },
  ticket: {
    GET_TICKETS: "/ticket/",
    CREATE_TICKET: "/ticket/",
    UPDATE_STATUS: "/ticket/admin",
  },
  shop: {
    CREATE: "/shop/CreateShop",
    FIND: "/shop/findShop",
    GET_ONE: "/shop/",
    EDIT: "/shop/edit",

    GET_MY_SHOPS: "/shop/myshops",

    GET_CATEGORY: "/shop/category",
    EDIT_CATEGORY: "/shop/category",

    DOMAIN_REQUEST: "/shop/domain",
    GET_DOMAIN_REQUESTS: "/shop/domain/req",
    ACCEPT_DOMAIN: "/shop/accept",
    REJECT_DOMAIN: "/shop/reject",

    GET_BALANCE: "/shop/balance",
    UPDATE_PAYMENTS: "/shop/payments",

    GET_ALL_SHOPS: "/shop/showshops",

    SEARCH: "/shop/search",
    SEARCH_ALL: "/shop/Allsearch",

    UPDATE_STATUS: "/shop/shopstatus",

    GET_BILLS: "/shop/getbiils",
    UPDATE_BILLS: "/shop/bills",
    THEME: "/shop/theme",
    BILLNOTPAID: "/shop/billmang",
    WEBSITE: "/shop/website"
  },
  product: {
    CREATE: "/product/create",
    EDIT: "/product/edit",
    DELETE: "/product/prod",

    GET_PROD: "/product/prod",
    GET_CATEGORY: "/product/prodCategory",

    SEARCH: "/product/search",
    SEARCH_ALL: "/product/Allsearch",

    TRADER_PROD: "/product/TraderProd",
    TRADER_CATEGORY: "/product/prodCategory/trader",
    TRADER_SEARCH: "/product/search/trader",
    TRADER_SEARCH_ALL: "/product/Allsearch/trader",
  },
  order: {
    GET_ORDERS: "/order/orders",
    EDIT_ORDER: "/order/orders",

    TRADER_DAY_SELLS: "/order/sells",
    TRADER_HISTORY: "/order/sellsHistory",
    TRADER_SELLS_MONTHLY: "/order/sellsmonthly",

    NEW_ORDER: "/order/neworder",
    CANCEL_ORDER: "/order/cancel",
    CONFIRM_ORDER: "/order/confirm",

    CUSTOMER_ORDERS: "/order/myorder",

    ADMIN_DAY_SELLS: "/order/sells/admin",
    ADMIN_HISTORY: "/order/sellsHistory/admin",
    ADMIN_SELLS_MONTHLY: "/order/sellsmonthly/admin",
   
  },
  // src/api/endpoints.ts

  invoice: {
    GET_INVOICES: "/invoice/invoice",
    ADMIN_GET_INVOICES: "/invoice",
    SEARCH_LIMIT: "/invoice/limitsearch",
    SEARCH_TOTAL: "/invoice/allsearch",
  },
  dollar: {
    EDIT: "/dollar/",
    GET: "/dollar/",
  },
  customer: {
    GET_CUSTOMERS: "/customer/customers",
    GET_CUSTOMER_ORDERS: "/customer/csmOrders",
    MY_ORDERS: "/customer/myorders",

    REGISTER: "/customer/sighup",
    LOGIN: "/customer/login",

    GET_INFO: "/customer/info",
    EDIT_INFO: "/customer/info",

    SEND_CODE: "/customer/sendCode",
    CONFIRM_CODE: "/customer/ConfirmCode",
    CHANGE_PASS: "/customer/pass",
  },
  copon: {
    CREATE: "/copon/create",
    DELETE: "/copon/",
    SHOW: "/copon/show",
    VALID: "/copon/valid",
  },
  contact: {
    GET: "/contact/",
    EDIT: "/contact/",
  },
  cart: {
    ADD: "/cart/addcart",
    EDIT: "/cart/editcart",
    DELETE: "/cart/cart",
    GET: "/cart/cart",
  },
  bank: {
    CREATE: "/bank/create",
    GET: "/bank/get",
    GET_ADMIN: "/bank/get/admin",
    SHOW_REQUESTS: "/bank/",
    ACCEPT: "/bank/accept",
    REJECT: "/bank/reject",
  } ,

payment: {
  GET_REFUND: "/order/refund",
  COMPLETE_REFUND: "/order/refund",
}
};