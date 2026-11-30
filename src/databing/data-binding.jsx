 import { useState, useEffect } from "react";



export function DataBinding() {
    // // const [uname,setUname]=useState("Gaurav");
    // // const [age,setAge]=useState(20);
    // //setUname("Gaurav1");  //Too many re-renders. React limits the number of renders to prevent an infinite loop.

    // // useEffect(()=>{
    // //     setUname("Gaurav1");
    // //     setAge(21);
    // // },[])

    const [Price] = useState(56000.90);

    const [Price1] = useState(56000.7576);

    const [Price2] = useState(7500000);
    const [Price3] = useState(75);
    const [humidity] = useState(0.456);

    const [views] = useState(5000000);
    const [theme] = useState("bg-dark text-white");

    const [stock] = useState(true);


    // What you write in JSX
const button1 = <button className="btn btn-primary">Click me</button>;



    //[] empty dependency array means this effect will only run once, after the initial render. It won't run on subsequent renders unless the component is unmounted and remounted.
    return (
        <div className="container-fluid">
            <h2>
                Data Binding
            </h2>
            <dl>
                <dd>
                    Price
                </dd>
                <dd>{Price.toFixed(3)}</dd>
            </dl>
            <dl>
                <dd>
                    Price1
                </dd>
                <dd>{Price1.toPrecision(6)}</dd>
            </dl>
            <dl>
                <dd>
                    Price2
                </dd>
                <dd>{Price2.toLocaleString('en-IN')}</dd>
                {/* region like in india  */}
                <dd>{Price2.toLocaleString()}</dd>

                <dd>{Price2.toLocaleString('en-in', { style: "decimal", minimumFractionDigits: 2, maximumFractionDigits: 3 })}</dd>

                <dd>{Price2.toLocaleString('en-in', { style: "currency", currency: "usd", minimumFractionDigits: 2, maximumFractionDigits: 3 })}</dd>
                <dd>{Price3.toLocaleString('en-in', { style: "unit", unit: "kilometer-per-hour" })}</dd>
                <dd>{humidity.toLocaleString('en-In', { style: 'percent' })}<span className='bi bi-thermometer'></span></dd>
                <dd><p className="bi bi-eye-fill">{views.toLocaleString('en-in', { notation: "compact" })}</p></dd>
            </dl>
            <dl>
                <dd>
                    <h2 className={`border border-2 p-3 text-center ${theme}`}>Style example</h2>
                    <p>{(stock === true) ? "Available" : "Out of Stock"}</p>
                </dd>
            </dl>
            <dl>
                <dd> {button1}</dd>
            </dl>
            {/* <p>Hello ! {uname} your age is {age}</p> */}
        </div>

    )
}





