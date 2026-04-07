'use client'
import { CartItem } from '@/types'
import React from 'react'
import { Button } from '../ui/button'
import { AddITemToCard } from '@/lib/action/cart-action'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { Plus } from 'lucide-react'

export default async function addtocart({item}:{item:CartItem}) {
  const cart=await getmycart();
  const existIttme=(cart?.item as cartItem[])
    const Router= useRouter();
    const handleCart=async()=>{
       const response= await AddITemToCard(item);
       if (!response.success) {
        toast.error("somethimg bad happend");
        return;
       }
       toast('item addded',{description:`${item.name} added to cart`,
         action:{
            label:'go to cart',
            onClick:()=>Router.push('/cart'),
         }
       });

       }
  

       if (existIttme) {
        
       }
       else{
        <div>
          <Button>
            <Plus/>
          </Button>
        </div>
       }
      }
