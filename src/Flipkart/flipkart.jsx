import { useEffect, useState } from "react"


import axios from "axios";


// export function FlipKart() {
//     const [product, setproduct] = useState({ title: null, Image: null, Price: 0, rating: { rate: 0, rating: 0, reviews: 0 }, features: [] });
// //not declare string as empty string

// //XMLHttpRequest for single data
//   function LoadData() {
//             let http = new XMLHttpRequest();
//             http.open("GET", "product.json", true);
//             http.send();
//             http.onreadystatechange = function () {
//                 if (http.readyState === 4) {
//                     setproduct(JSON.parse(http.responseText));
//                     console.log(JSON.parse(http.responseText));
//                 }
//             }
//         }
//         useEffect(() => {
//             LoadData();
//         })

// //for single data
//     return (
//         <div className="mt-5 p-3 row">
//             <div className="col-3">
//                 <img src={product.Image} width="100%" />

//             </div>
//             <div className="col-7">
//                 <div className="fs-5 fw-bold">
//                     {product.title}
//                 </div>
//                 <div className="mt-2">
//                     <span className="badge bg-success text-white roundec">
//                         {product.rating.rate}
//                         <span className="bi bi-star-fill ms-2"></span>
//                     </span>
//                     <span className="fw-bold text-secondary ms-2">
//                         {product.rating.rating.toLocaleString('en-in')}
//                         ratings &  {product.rating.reviews.toLocaleString('en-in')}
//                         reviews
//                     </span>

//                 </div>
//                 <div className="mt-2">
//                     <ul className="list-unstyled mt-3">
//                         {
//                             product.features.map(features=> <li className="my-3 bi bi-dot" key={features}>{features}</li>)
//                         }
//                     </ul>
//                 </div>

//             </div>
//             <div className="col-2">
// <div className="fs-1 fw-bold">{product.Price.toLocaleString('en-in',{style:'currency', currency:'INR',maximumFractionDigits:0, minimumFractionDigits:0})}</div>

//             </div>
//         </div>
//     )

//   // fetchApi

//     // function LoadData() {
//     //     fetch("product.json")
//     //         .then(response => response.json())
//     //         .then(product => { setproduct(product); })

//     // }

//     // useEffect(() => {
//     //     LoadData();
//     // }, [])
//     // return (
//     //     <div className="mt-5 p-3 row">
//     //         <div className="col-3">
//     //             <img src={product.Image} width="100%" />

//     //         </div>
//     //         <div className="col-7">
//     //             <div className="fs-5 fw-bold">
//     //                 {product.title}
//     //             </div>
//     //             <div className="mt-2">
//     //                 <span className="badge bg-success text-white roundec">
//     //                     {product.rating.rate}
//     //                     <span className="bi bi-star-fill ms-2"></span>
//     //                 </span>
//     //                 <span className="fw-bold text-secondary ms-2">
//     //                     {product.rating.rating.toLocaleString('en-in')}
//     //                     {" "}  ratings  & {product.rating.reviews.toLocaleString('en-in')}
//     //                     {" "} reviews
//     //                 </span>

//     //             </div>
//     //             <div className="mt-2">
//     //                 <ul className="list-unstyled mt-3">
//     //                     {
//     //                         product.features.map(features => <li className="my-3 bi bi-dot" key={features}>{features}</li>)
//     //                     }
//     //                 </ul>
//     //             </div>

//     //         </div>
//     //         <div className="col-2">
//     //             <div className="fs-1 fw-bold">{product.Price.toLocaleString('en-in', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, minimumFractionDigits: 0 })}</div>

//     //         </div>
//     //     </div>
//     // )

//     //axios
//     //   function LoadData() {
//     //         axios.get("product.json")
//     //         .then(response => {
//     //             setproduct(response.data);
//     //         })

//     //     }

//     //     useEffect(() => {
//     //         LoadData();
//     //     }, [])
//     //     return (
//     //         <div className="mt-5 p-3 row">
//     //             <div className="col-3">
//     //                 <img src={product.Image} width="100%" />

//     //             </div>
//     //             <div className="col-7">
//     //                 <div className="fs-5 fw-bold">
//     //                     {product.title}
//     //                 </div>
//     //                 <div className="mt-2">
//     //                     <span className="badge bg-success text-white roundec">
//     //                         {product.rating.rate}
//     //                         <span className="bi bi-star-fill ms-2"></span>
//     //                     </span>
//     //                     <span className="fw-bold text-secondary ms-2">
//     //                         {product.rating.rating.toLocaleString('en-in')}
//     //                         {" "}  ratings  & {product.rating.reviews.toLocaleString('en-in')}
//     //                         {" "} reviews
//     //                     </span>

//     //                 </div>
//     //                 <div className="mt-2">
//     //                     <ul className="list-unstyled mt-3">
//     //                         {
//     //                             product.features.map(features => <li className="my-3 bi bi-dot" key={features}>{features}</li>)
//     //                         }
//     //                     </ul>
//     //                 </div>

//     //             </div>
//     //             <div className="col-2">
//     //                 <div className="fs-1 fw-bold">{product.Price.toLocaleString('en-in', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, minimumFractionDigits: 0 })}</div>

//     //             </div>
//     //         </div>
//     //     )
// }

export function FlipKart() {

    const [products, setProducts] = useState([]);

 

    // function LoadData() {
    //     let http = new XMLHttpRequest();
    //     http.open("GET", "product.json", true);
    //     http.send();
    //     http.onreadystatechange = function () {
    //         if (http.readyState === 4) {
    //             // setproduct(JSON.parse(http.responseText));
    //             setProducts(JSON.parse(http.responseText));
    //             console.log(JSON.parse(http.responseText));
    //         }
    //     }
    // }



    // //fetch api
    // function LoadData() {
    //     fetch("product.json")
    //         .then(response => response.json())
    //         .then(product => { setProducts(product); })

    // }

    function LoadData() {
            axios.get("product.json")
            .then(response => {
                setProducts(response.data);
            })

        }

    useEffect(() => {
        LoadData();
    }, []);

    return (
        <>
            {
                products.map((product) => (
                    <div className="mt-5 p-3 row" key={product.title}>

                        <div className="col-3">
                            <img src={product.Image} width="100%" alt={product.title} />
                        </div>

                        <div className="col-7">

                            <div className="fs-5 fw-bold">
                                {product.title}
                            </div>

                            <div className="mt-2">
                                <span className="badge bg-success text-white rounded">
                                    {product.rating.rate}
                                    <span className="bi bi-star-fill ms-2"></span>
                                </span>

                                <span className="fw-bold text-secondary ms-2">
                                    {product.rating.rating.toLocaleString("en-IN")}
                                    {" "}ratings &{" "}
                                    {product.rating.reviews.toLocaleString("en-IN")}
                                    {" "}reviews
                                </span>
                            </div>

                            <div className="mt-2">
                                <ul className="list-unstyled mt-3">
                                    {
                                        product.features.map((feature) => (
                                            <li className="my-3 bi bi-dot" key={feature} >
                                                {feature}
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>

                        </div>

                        <div className="col-2">
                            <div className="fs-1 fw-bold">
                                {product.Price.toLocaleString("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </div>
                        </div>
                        <hr></hr>
                    </div>
                ))
            }
        </>
    );


  


}
