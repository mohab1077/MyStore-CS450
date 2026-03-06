import { shopModel } from "../modules/shops"

interface Icreate {
    myuser: any, websiteId: string, ShopName: string, shopNumber: string
}
export const CreateShop = async ({ myuser, websiteId, ShopName, shopNumber }: Icreate) => {
    const find = await shopModel.findOne({ websiteId })
    if (find) {
        return ({ status: 400, msg: "this shop id already taken" });
    }
    await shopModel.create({ websiteId, ShopName, shopNumber, userId: myuser });
    return ({ status: 200, msg: "shop has been created" });

}

interface Ifind {
    websiteId: string;
}
export const findShop = async ({ websiteId }: Ifind) => {
    const find = await shopModel.findOne({ websiteId })
    if (find) {
        return ({ status: 400, msg: "this shop id already taken" });
    }

    return ({ status: 200, msg: "" });

}

interface Ieditshop {
    ShopName: string;
    logo: string;
    description: string;
    shopNumber: string;
    defaultCurrency: string;
    id: string

}
export const editShop = async ({ ShopName, logo, description, shopNumber, defaultCurrency, id }: Ieditshop) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "this id not found on db" });
    }
    find.ShopName = ShopName;
    find.logo = logo;
    find.description = description;
    find.shopNumber = shopNumber;
    find.defaultCurrency = defaultCurrency;
    await find.save();
    return ({ status: 400, msg: "Information updated successfully." });
}
interface Ishow {
    myuser: any
}
export const showshops = async ({ myuser }: Ishow) => {
    const find = await shopModel.find({ userId: myuser }, { _id: 1, ShopName: 1, logo: 1 });
    if (!find) {
        return ({ status: 400, msg: "No shops found." });
    }
    return ({ status: 200, msg: find });
}
interface getcategory {
    id: any;
    myuser?:any
}

export const getcategory = async ({ id ,myuser }: getcategory) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }

     if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    return ({ status: 200, msg: find.category });
}


interface ieditcategory {
    id: any;
    categorys: string[]
    myuser?:any

}

export const editcategory = async ({ id, categorys ,myuser }: ieditcategory) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
     if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    find.category = categorys;
    find.save();
    return ({ status: 200, msg: "Categories updated successfully." });
}
interface Idomain {
    id: any;
    domain: string;
    myuser:any
}
export const domainreq = async ({ id, domain , myuser }: Idomain) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: " shop not found." });
    }
     if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.domain != "") {
        return ({ status: 401, msg: "you already requested for a domain before for more information please contact us" });
    }
    find.domain = domain;
    find.domainStatus = "pending"
    find.save()
    return ({ status: 200, msg: "domain request has been sent" });
}

export const domains = async () => {
    const find =  await shopModel.find({ domainStatus: "pending" },{
        websiteId:1 ,ShopName:1,domain:1,_id:1
    });
    return ({ status: 200, msg: find });

}
interface Idomainn{
    id:any;
}
export const acceptDomain = async ({id}:Idomainn)=>{
const find = await shopModel.findById(id);
if(!find){
     return ({ status: 400, msg: " shop not found." });
}
if(find.domainStatus != "pending"){
    return ({ status: 401, msg: "something wrong happend" });
}
find.domainStatus = 'connected'
find.save();
return ({ status: 201, msg: "accepted the domain successfully." });

}


export const rejectDomain = async ({id}:Idomainn)=>{
const find = await shopModel.findById(id);
if(!find){
     return ({ status: 400, msg: " shop not found." });
}
if(find.domainStatus != "pending"){
    return ({ status: 401, msg: "something wrong happend" });
}
find.domainStatus = 'rejected'
find.save();
return ({ status: 201, msg: "rejected the domain successfully." });

}