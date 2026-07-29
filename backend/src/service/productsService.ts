import { cache, clearProductCache } from "../Auth/cacheConfig";
import { LIMIT } from "../constants/pagination";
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

    const findName = await productModel.findOne({ name: name, storeId: id })
    let warning = "";
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    if (!find.category.includes(category)) {
        return ({ status: 400, msg: "this category not found" });
    }

    if (findName) {
        warning = "Warning: A product with this name already exists. Make sure you're not creating a duplicate product."
    }
    clearProductCache(find.websiteId);
    const productCount = await productModel.countDocuments({
        storeId: id,
    });

    if (productCount >= 1500) {
        return {
            status: 400,
            msg: "You have reached the maximum limit of 1500 products.",
        };
    }

    await productModel.create({ name, price, description, imgs, attributes, stock, category, storeId: id })
    return ({ status: 200, msg: "Product created successfully " + warning });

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
    const findNames = await productModel.find({ name, storeId: id });
    let warning = "";
    if (!find) {
        return ({ status: 400, msg: "shop not found" });
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    if (!find.category.includes(category)) {
        return ({ status: 400, msg: "this category not found" });
    }
    const findprod = await productModel.findById(_id)
    if (!findprod) {
        return ({ status: 400, msg: "product not found" });
    }

    if (findNames.length > 1) {
        warning = "Warning: A product with this name already exists. Make sure you're not creating a duplicate product."
    }
    clearProductCache(find.websiteId);
    findprod.name = name;
    findprod.price = price;
    findprod.description = description;
    findprod.imgs = imgs;
    findprod.attributes = attributes;
    findprod.stock = stock;
    findprod.category = category;
    findprod.status = statuss;
    findprod.save();


    return ({ status: 200, msg: "Product updated successfully" + warning });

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
    if (find.Status == 'banned') {
        return ({ status: 400, msg: " your shop has been banned please contact the support for more information." });
    }
    clearProductCache(find.websiteId);
    const findprod = await productModel.findByIdAndDelete(_id)
    if (!findprod) {
        return ({ status: 400, msg: "product not found" });
    }

    return ({ status: 200, msg: "product has been Deleted" })
}


interface Igerprod {
    websiteId: string;
    page: number
}
export const getprod = async ({ websiteId, page }: Igerprod) => {

    const cacheKey = `public-products:${websiteId}:page:${page}`;

    const cachedData = cache.get(cacheKey);

    if (cachedData) {
        return {
            status: 200,
            msg: cachedData,
        };
    }

    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findOne({ websiteId, Status: "active" }, { _id: 1 });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    if (find.Status == 'banned') {
        return ({ status: 400, msg: "sorry something wrong here" });
    }
    const findprods = await productModel.find({ storeId: find._id, status: 'active' }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);;
    const total = await productModel.countDocuments({ storeId: find._id, status: 'active' });

    const result = {
        data: findprods,
        page,
        totalPages: Math.ceil(total / LIMIT),
        total,
    };
    cache.set(cacheKey, result);

    return ({
        status: 200, msg: result
    })
}


interface Igerprodcat {
    websiteId: string;
    category: string;
    page: number
}
export const getprodcategory = async ({ websiteId, category, page }: Igerprodcat) => {

    const cacheKey = `category-products:${websiteId}:${category}:page:${page}`;

    const cachedData = cache.get(cacheKey);

    if (cachedData) {
        return {
            status: 200,
            msg: cachedData,
        };
    }
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findOne({ websiteId }, { _id: 1 });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    const findprods = await productModel.find({ storeId: find._id, status: 'active', category }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await productModel.countDocuments({ storeId: find._id, status: 'active', category });

    const result = {
        data: findprods,
        page,
        totalPages: Math.ceil(total / LIMIT),
        total,
    };
    cache.set(cacheKey, result);
    return ({
        status: 200, msg: result
    })
}


interface IgetProdTrader {
    storeID: any, myuser: any, page: number
}

export const getprodTrader = async ({ storeID, myuser, page }: IgetProdTrader) => {
    const skip = (page - 1) * LIMIT;
    const find = await shopModel.findById(storeID);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const findprod = await productModel.find({ storeId: storeID }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);;
    const total = await productModel.countDocuments({ storeId: storeID });
    return ({
        status: 200, msg: {
            data: findprod,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })

}

interface IgetSearch {
    q: string;
    websiteId: string;
}
export const getsearch = async ({ q, websiteId }: IgetSearch) => {
    const find = await shopModel.findOne({ websiteId });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    const results = await productModel.find({
        storeId: find._id,
        status:"active",
        name: { $regex: `^${q}`, $options: "i" }
    }).limit(5);
    return ({ status: 200, msg: results })

}

interface IgetSearcha {
    q: string;
    page: number;
    websiteId: string;
}

export const getAllsearch = async ({ q, page, websiteId }: IgetSearcha) => {
    const find = await shopModel.findOne({ websiteId });
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }
    const skip = (page - 1) * LIMIT;
    const results = await productModel.find({
        storeId: find._id,
        status:"active",
        name: { $regex: `^${q}`, $options: "i" }
    }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await productModel.countDocuments({ storeId: find._id, status:"active", name: { $regex: `^${q}`, $options: "i" } });
    return ({
        status: 200, msg: {
            data: results,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })

}


/// traders 




interface Igerprodcattrader {
    category: string;
    page: number;
    storeID: any;
    myuser: any;
}
export const getprodcategorytrader = async ({ category, page, myuser, storeID }: Igerprodcattrader) => {
    const find = await shopModel.findById(storeID);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const skip = (page - 1) * LIMIT;

    const findprods = await productModel.find({ storeId: find._id, category }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await productModel.countDocuments({ storeId: find._id, category });
    return ({
        status: 200, msg: {
            data: findprods,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })
}




interface IgetSearchtrader {
    q: string;
    storeID: any;
    myuser: any;
}
export const getsearchtrader = async ({ q, myuser, storeID }: IgetSearchtrader) => {

    const find = await shopModel.findById(storeID);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const results = await productModel.find({
        storeId: find._id,
        name: { $regex: `^${q}`, $options: "i" }
    }).limit(5);
    return ({ status: 200, msg: results })

}

interface IgetSearchatrader {
    q: string;
    page: number;
    storeID: any;
    myuser: any;

}

export const getAllsearchtrader = async ({ q, page, storeID, myuser }: IgetSearchatrader) => {
    const find = await shopModel.findById(storeID);
    if (!find) {
        return ({ status: 400, msg: "shop not found" })
    }

    if (myuser != find.userId.toString()) {
        return ({ status: 400, msg: "this id for another shop please go to someone else on hacking" });
    }
    const skip = (page - 1) * LIMIT;
    const results = await productModel.find({
        storeId: find._id,
        name: { $regex: `^${q}`, $options: "i" }
    }).sort({ createdAt: -1 })
        .skip(skip)
        .limit(LIMIT);
    const total = await productModel.countDocuments({ storeId: find._id, name: { $regex: `^${q}`, $options: "i" } });
    return ({
        status: 200, msg: {
            data: results,
            page,
            totalPages: Math.ceil(total / LIMIT),
            total,
        }
    })

}

