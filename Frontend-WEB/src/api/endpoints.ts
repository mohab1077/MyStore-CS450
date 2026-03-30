export const ENDPOINTS = {
  user: {
    LOGIN: "/user/login",
    REGISTER: "/user/sighup",
    SEND_CODE: "/user/sendCode",
    CONFIRM_CODE: "/user/ConfirmCode",
    CHANGE_PASSWORD: "/user/pass",
    GET_INFO: "/user/info",
    EDIT_INFO: "/user/info",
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
    edit: "/dollar/",
    get: "/dollar/"
  },
  customer: {
    getCustomers: "/customer/customers",
    getCustomerOrders: "/customer/csmOrders",
    myOrders: "/customer/myorders",
    REGISTER: "/customer/sighup",
    LOGIN: "/customer/login",
    getInfo: "/customer/info",
    editInfo: "/customer/info",
    SENDCODE: "/customer/sendCode",
    ConfirmCode: "/customer/ConfirmCode",
    changePass: "/customer/pass"
  },
  copon: {
    create: "/copon/create",
    delete: "/copon/",
    show: "/copon/show",
    valid: "/copon/valid"
  },
  contact: {
    get: "/contact/",
    edit: "/contact/"
  },
  cart: {
    add: "/cart/addcart",
    edit: "/cart/editcart",
    delete: "/cart/cart",
    get: "/cart/cart"
  },
  bank: {
    create: "/bank/create",
    get: "/bank/get",
    getAdmin: "/bank/get/admin",
    showRequests: "/bank/",
    accept: "/bank/accept",
    reject: "/bank/reject"
  }


};