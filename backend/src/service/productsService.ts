import { productModel } from "../modules/products";
import { shopModel } from "../modules/shops"
interface IAttribute {
    name: string;     // مثلا: Color
    value: string;    // مثلا: Red
}
interface Iprod {
    id: any,
    myuser: any,
    name: string, price: number, description: string, imgs: string[], attributes: IAttribute[], stock: number, category: string,
    _id?: string

}
export const createprod = async ({ id, myuser, name, price, description, imgs, attributes, stock, category }: Iprod) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (!find.category.includes(category)) {
        return ({ status: 400, msg: "this category not found" });
    }
    await productModel.create({ name, price, description, imgs, attributes, stock, category, storeId: id })
    return ({ status: 200, msg: "Product created successfully" });

}





export const editprod = async ({ id, myuser, name, price, description, imgs, attributes, stock, category, _id }: Iprod) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (!find.category.includes(category)) {
        return ({ status: 400, msg: "this category not found" });
    }
    const findprod = await productModel.findById(_id)
    if (!findprod) {
        return ({ status: 400, msg: "product not found" });
    }
    findprod.name = name;
    findprod.price = price;
    findprod.description = description;
    findprod.imgs = imgs;
    findprod.attributes = attributes;
    findprod.stock = stock;
    findprod.category = category;
    findprod.save();


    return ({ status: 200, msg: "Product updated successfully" });

}

interface Idel {
    id: any, myuser: any, _id: any;
}
export const delprod = async ({ id, myuser, _id }: Idel) => {
    const find = await shopModel.findById(id);
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }

    const findprod = await productModel.findByIdAndDelete(_id)
    if (!findprod) {
        return ({ status: 400, msg: "product not found" });
    }

    return ({ status: 200, msg: "product has been Deleted" })
}


interface Igerprod {
    websiteId: string;
}
export const getprod = async ({ websiteId }: Igerprod) => {
    const find = await shopModel.findOne({ websiteId }, { _id: 1 });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    const findprods = await productModel.find({ storeId: find._id, status: 'active' });
    return ({ status: 200, msg: findprods })
}

interface IgetProdTrader {
    storeID: any, myuser: any;
}

export const getprodTrader = async ({ storeID, myuser }: IgetProdTrader) => {
    const find = await shopModel.findById(storeID);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findprod = await productModel.find({ storeId: storeID });
    return ({ status: 200, msg: findprod })

}

