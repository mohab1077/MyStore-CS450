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
    _id?: string,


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



interface Iprod2 {
    id: any,
    myuser: any,
    name: string, price: number, description: string, imgs: string[], attributes: IAttribute[], stock: number, category: string,
    _id?: string,
    statuss: "active" | "hidden";

}

export const editprod = async ({ id, myuser, name, price, description, imgs, attributes, stock, category, _id, statuss }: Iprod2) => {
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
    findprod.status = statuss;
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


interface Igerprodcat {
    websiteId: string;
    category:string;
}
export const getprodcategory = async ({ websiteId,category }: Igerprodcat) => {
    const find = await shopModel.findOne({ websiteId }, { _id: 1 });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    const findprods = await productModel.find({ storeId: find._id, status: 'active',category });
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

interface IgetSearch {
    q: string;
}
export const getsearch = async ({ q }: IgetSearch) => {
    const results = await productModel.find({
        name: { $regex: `^${q}`, $options: "i" }
    }).limit(5);
    return ({ status: 200, msg: results })

}


export const getAllsearch = async ({ q }: IgetSearch) => {
    const results = await productModel.find({
        name: { $regex: `^${q}`, $options: "i" }
    });
    return ({ status: 200, msg: results })

}