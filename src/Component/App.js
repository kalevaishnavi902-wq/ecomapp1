import {  useState } from "react";
import CardList from "./CardList"
import useApi from "./useApi";


function App(){

    // const [product,setProduct] = useState([]);

    const [url,setUrl] = useState('http://localhost:3000/products');
    const {product1:product,loading:load} = useApi(url);
    console.log(load);

    // const[cnt,setCnt] = useState(0);
    // const getData = ()=>{
    //     fetch('http://localhost:3000/products')
    //     .then(data=>data.json())
    //     .then(data1=>setProduct(data1));
    // } 

    // getData();

    // useEffect(()=>{
    //     fetch(url)
    //     .then(data=>data.json())
    //     .then(data1=>setProduct(data1));
    // },[url]);

    console.log(product);

    return(
        <>
        <h1>E-Commerce</h1>   
         <div className="button-container">
            <button onClick={()=>setUrl('http://localhost:3000/products')}>All</button>
            <button onClick={()=>setUrl('http://localhost:3000/products?category=mobile')}>Mobile</button>
         <button onClick={()=>setUrl('http://localhost:3000/products?category=tv')}>Tv</button>
            <button onClick={()=>setUrl('http://localhost:3000/products?category=watch')}>Watch</button>
            <button onClick={()=>setUrl('http://localhost:3000/products?category=washing_machine')}>Washing Machine</button>
         </div>
         {
            load && <div className="spinner-border"></div>
         }

        <CardList product1 = {product}/>
        {/* <button onClick={()=>setCnt(cnt+1)}>Counter</button> */}
        </>
    )
}

export default App;






