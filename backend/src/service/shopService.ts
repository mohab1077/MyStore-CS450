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
interface Ishow{
    myuser:any
}
export const showshops = async ({myuser}:Ishow)=>{
const find = await shopModel.find({userId:myuser},{_id:1,ShopName:1,logo:1});
if(!find){
    return ({ status: 400, msg: "No shops found." });
}
return ({ status: 200, msg: find });
}
interface getcategory{
    id:any;
}

export const getcategory = async ({id}:getcategory)=>{
const find = await shopModel.findById(id);
if(!find){
     return ({ status: 400, msg: " shop found." });
}
 return ({ status: 200, msg: find.category });
}


interface ieditcategory{
    id:any;
    categorys:string[]

}

export const editcategory = async ({id,categorys}:ieditcategory)=>{
const find = await shopModel.findById(id);
if(!find){
     return ({ status: 400, msg: " shop found." });
}
 find.category = categorys;
 find.save();
  return ({ status: 200, msg: "Categories updated successfully." });
}