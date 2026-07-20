import { cartModel } from "../modules/cart";
import { productModel } from "../modules/products";

interface Iadd {
    _id: any, myuser: any, storeId: any
}
export const addcart = async ({ _id, myuser, storeId }: Iadd) => {

    const findCart = await cartModel.findOne({ status: "pending", storeId, userId: myuser });
    if (!findCart) {
        const Cart = await cartModel.create({ status: "pending", storeId, userId: myuser })
        const findprod = await productModel.findById(_id)
        if (!findprod) {
            return ({ status: 200, msg: "This Product not found" })
        }
        Cart.items.push({ productId: _id, quantity: 1, name: findprod.name })
        await Cart.save()
        return ({ status: 200, msg: "Product added to Cart" })
    }
    if (findCart.items.some(item => item.productId.equals(_id))) {
        return ({ status: 400, msg: "Product added to Cart before" });
    }
    const findprod = await productModel.findById(_id)
    if (!findprod) {
        return ({ status: 400, msg: "This Product not found" })
    }
    if(findprod.stock < 1){
      return ({ status: 400, msg: "This Product has no stock " })
    }
    findCart.items.push({ productId: _id, quantity: 1, name: findprod.name })
    await findCart.save()
    return ({ status: 200, msg: "Product added to Cart" })
}

interface Iedit {
    _id: any, myuser: any, storeId: any, quatity: number
}

export const editcart = async ({ _id, myuser, storeId, quatity }: Iedit) => {
    const findCart = await cartModel.findOne({ status: "pending", storeId, userId: myuser });
    if (!findCart) {
        return ({ status: 400, msg: "cart not found" })
    }
    const findprod = await productModel.findById(_id)
    if (!findprod) {
        return ({ status: 200, msg: "This Product not found" })
    }
    if(findprod.stock < quatity){
      return ({ status: 400, msg: "This Product has no stock " })
    }
    const existingItem = findCart.items.find(
        (item) => item.productId.toString() === _id
    );

    if (existingItem) {
        existingItem.quantity = quatity;
    } else {
        findCart.items.push({
            productId: _id,
            quantity: 1,
            name: findprod.name
        });
    }

    await findCart.save();
    return ({ status: 200, msg: "Product has been updated in the cart." })

}


export const delcart = async ({ _id, myuser, storeId }: Iadd) => {
    const findCart = await cartModel.findOne({ status: "pending", storeId, userId: myuser });
    if (!findCart) {
        return ({ status: 400, msg: "cart not found" })
    }
    findCart.items = findCart.items.filter(
        (item) => item.productId.toString() !== _id
    );

    await findCart.save();
    return ({ status: 200, msg: "Product has been deleted " })
}
interface Ishowcart {
    myuser: any,
    storeId: any;
}

export const showcart = async ({ myuser, storeId }: Ishowcart) => {
  const findCart = await cartModel
    .findOne({
      status: "pending",
      storeId,
      userId: myuser,
    })
    .populate({
      path: "items.productId",
      select: "price",
    })
    .lean();

  if (!findCart) {
    return {
      status: 202,
      msg: "cart not found",
    };
  }

  const cart = {
    ...findCart,
    items: findCart.items.map((item: any) => ({
      productId: item.productId?._id,
      quantity: item.quantity,
      name: item.name,
      price: item.productId?.price ?? 0,
    })),
  };

  return {
    status: 200,
    msg: cart,
  };
};