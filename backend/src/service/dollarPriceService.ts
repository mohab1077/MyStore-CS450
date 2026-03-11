import { dollarPriceModel } from "../modules/dollarPrice";

interface IeditPrice{
    price:number
}
export const editPrice = async ({price}:IeditPrice) =>{
const lastuptade = new Date();
const doc = await dollarPriceModel.findOneAndUpdate(
    {},           // bring first one      
    { price , lastuptade },          
    { upsert: true, new: true }  // if not there make new table
  );
 return ({ status: 200, msg: "price has been updated" });

}


export const getPrice = async () =>{
const find = await dollarPriceModel.findOne({});
 return ({ status: 200, msg:find?.price });
}