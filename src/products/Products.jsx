import { useEffect, useState } from "react"
import { Loading } from "../CustomSpinner";

export const Products = () =>{
    const [Product,setProduct] = useState([])
    
    useEffect(()=>{
        fetch('https://dummyjson.com/recipes')
        .then(res => res.json())
        .then((response)=>{
            console.log(response.recipes)
            setProduct(response.recipes)

        });
    },[])

    return (
        <>
        {Product.length>0?
        Product.map(e=><img style = {{width:"300px",height:"300px",margin:"10px"}}src = {e.image}/>):<Loading />
        }
        </>
    )
}