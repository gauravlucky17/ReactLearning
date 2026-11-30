import { useState, useEffect } from "react";



export function DataBindingObject() {

    // const [product] = useState({ id: 1, name: 'TV', price: 45000, vendors: ['Reliance', 'Bajaj'], rating: { rate: 4.2, count: 5000 }, reviews: { count: 50 } }
    //    );
    // return (
    //     <div className="container-fluid">
    //         <dl>
    //             <dt>Product Id</dt>
    //             <dd>
    //                 {product.id}
    //             </dd>
    //             <dt>
    //                 Name
    //             </dt>
    //             <dd>
    //                 {product.name}
    //             </dd>
    //             <dt> Vendor List</dt>
    //             <dd>
    //                 <ol>
    //                     {
    //                         product.vendors.map(vendor => <li key={vendor}>{vendor}</li>)
    //                     }
    //                 </ol>
    //             </dd>
    //             <dt>Rating</dt>
    //             <dd>
    //                 {product.rating.rate}<span className="bi bi-star-fill text-success"></span>
    //             </dd>
    //             <dt>User Reviews</dt>
    //             <dd>
    //                 {
    //                     product.reviews?.count
    //                 }
    //             </dd>
    //         </dl>
    //     </div>
    // )
    const [data] = useState([
        { id: 1, Name: 'TV', price: 450000, Rating: 3.2, img: 'tv.jpg' },
        { id: 2, Name: 'Mobile', price: 52000, Rating: 5, img: 'mobile.jpg' },
        { id: 3, Name: 'Earpods', price: 520, Rating: 3.5, img: 'earpods.jpg' },
        { id: 4, Name: 'Laptops', price: 122000, Rating: 4.2,img: 'laptop.jpg'  },
        { id: 5, Name: 'Chargers', price: 1100, Rating: 5,img: 'charger.jpg'  }
    ]);
    return (
        <div className="container-fluid">
            <table className="table table-hover caption-top">
                <caption>
                    Product details
                </caption>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Preview</th>
                        <th>Price</th>
                        <th>Rating</th>
                        <th>Actions</th>

                    </tr>

                </thead>
                <tbody>
                    {
                        data.map(product => <tr key={product.id}>
                            <td> {product.Name}</td>
                            <td>
                                <img src={product.img} width="50" height="50"></img>
                            </td>
                            <td> {product.price}</td>
                            <td> {product.Rating}<span className="bi bi-star-fill text-success"></span></td>
                            <td>
                                <button className="btn btn-warning bi bi-pen-fill"></button>
                                <button className="btn btn-danger mx-2 bi bi-trash-fill"></button>
                            </td>

                        </tr>

                        )
                    }
                </tbody>
            </table>
            <section className="mt-3 d-flex">
                {
                    data.map(product =>
                        <div key={product.id} style={{ width: '200px' }} className="card m-2">
                            <img className="card-img-top" height={'100px'} src={product.img} />
                            <div className="card-header">
                                {product.Name}
                            </div>
                            {/* <div className="card-body fw-bold">
                                {product.price.toLocaleString('en', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </div>
                            <div className="card-body">
                                {product.Rating}<span className="bi bi-star-fill text-success ms-1"></span>
                            </div> */}
                            <div className="card-body d-flex justify-content-between align-items-center">
  <span className="fw-bold">
    {product.price.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}
  </span>

  <span>
    {product.Rating}
    <span className="bi bi-star-fill text-success ms-1"></span>
  </span>
</div>
                            <div className="card-footer">
                                <button className="btn w-100 btn-warning bi bi-cart4">Add to cart</button>
                            </div>
                        </div>
                    )
                }
            </section>
        </div>
    )
}
