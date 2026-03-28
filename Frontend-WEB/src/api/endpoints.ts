export const ENDPOINTS = {
  user: {
    LOGIN: "/user/login",
    REGISTER: "/user/sighup",
    SENDCODE: "/user/sendCode",
    ConfirmCode: "/user/ConfirmCode",
    Forgetpass: "/user/pass",
    getInfo: "/user/info",
    editInfo: "/user/info"
  },
  ticket: {
    getTicket: "/ticket/",
    CreateTicket: "/ticket/",
    editStatus: "/ticket/admin"
  },
  shop: {
    Create: "/shop/CreateShop",
    findShop: "/shop/findShop",
    getShop: "/shop/",
    editShop: "/shop/edit",
    getmyshops: "/shop/myshops",
    getcategory: "/shop/category",
    domainReq: "/shop/domain",
    showreqDomain: "/shop/domain/req",
    acceptDomain: "/shop/accept",
    rejectDomain: "/shop/reject",
    showbalance: "/shop/balance",
    getAvailablePayments: "/shop/payments",
    showshops: "/shop/showshops",
    Search: "/shop/search",
    Allsearch: "/shop/Allsearch",
    shopstatus: "/shop/shopstatus",
    getbiils: "/shop/getbiils",
    bills: "/shop/bills"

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