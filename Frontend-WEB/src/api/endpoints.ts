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
    Create: "/product/create",
    edit: "/product/edit",
    deleteProd: "/product/prod",
    getProd: "/product/prod",
    getcategory: "/product/prodCategory",
    search: "/product/search",
    Allsearch: "/product/Allsearch",
    TraderProd: "/product/TraderProd",
    getProdCategory: "/product/prodCategory/trader",
    traderSearch: "/product/search/trader",
    traderAllsearch: "/product/Allsearch/trader"
  },
  order: {
    getorders: "/order/orders",
    edit: "/order/orders",
    traderDaySells: "/order/sells",
    traderHistory: "/order/sellsHistory",
    traderSellsMonthly: "/order/sellsmonthly",
    newOrder: "/order/neworder",
    cancelOrder: "/order/cancel",
    confirmOrder: "/order/confirm",
    csmOrders: "/order/myorder",
    admindaysells: "/order/sells/admin",
    adminHistory: "/order/sellsHistory/admin",
    adminSellsMonthly: "/order/sellsmonthly/admin"
  },
  invoice: {
    getInvoices: "/invoice/invoice",
    adminGetInvoices: "/invoice",
    searchLimitInvoices: "/invoice/limitsearch",
    searchTotalInvoices: "/invoice/allsearch"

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