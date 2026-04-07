'use server'

import { CartItem } from "@/types";
import { prisma } from "../db/lib";
import { success } from "zod";
import { error } from "console";

export async function AddITemToCard(item:CartItem){
         return{
            success:true,
            Message:'item added to cart'
         }
}
export async function remove(prodactId:string) {
   // const 
   const prodect =prisma.product.findFirst({where:{id:prodactId}});
   if(!prodect) throw new error('prodect not found');
   if(!existItem) throw new error('prodect not found');
   // if cart not 
   const existItem=(cart.item as cart[]).find(y=>prodactId.prodectIteme);
   if (existItem?.qty ===1) {
   cart.item=(cart.)
   }
   else{
      (cart.item as cartItme[]).find(t=>t.prodactId===prodactId)!.qty=
      existItem?.qty -1;
   }
    await prisma.cart.update({
      where:{id:cart.id},
      data:{
         itme:cart.items,
         ...calcPrise(cart.items)

      }
    })



   catch(err){
      return{
         success:false,
         Message:''
      }
   }
}