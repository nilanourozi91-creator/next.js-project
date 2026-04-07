import { headers } from "next/headers";


export function middalweare(request:any){
    if (!request.cookies.get('sessionCart')) {
        const sessionCart=crypto.randomUUID();
        console.log(sessionCart);
    }
    else{
        return true;
    }
}





