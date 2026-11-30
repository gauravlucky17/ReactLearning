import { useEffect, useState } from "react";

export function Interns() {

    const [intern, setIntern] = useState(null);

    function LoadData() {
        // let http = new XMLHttpRequest();

        // http.open(
        //     "GET",
        //     "http://localhost:5213/api/Interns/51557",
        //     true
        // );

        // http.send();

        // http.onreadystatechange = function () {
        //     if (http.readyState === 4 && http.status === 200) {
        //         setIntern(JSON.parse(http.responseText));
        //     }
        // };
         fetch("http://localhost:5213/api/Interns/51557")
        .then(response => response.json())
        .then(data => {
            setIntern(data);
            console.log(data);
        });
    }

    useEffect(() => {
        LoadData();
    }, []);

    if (!intern) {
        return <h3>Loading...</h3>;
    }

    return (
        <div className="mt-5 p-3 row">

            <div className="col-7">

                <div className="fs-5 fw-bold">
                    {intern.firstName} {intern.lastName}
                </div>

                <div className="mt-2">
                    <strong>Email:</strong> {intern.email}
                </div>

                <div className="mt-2">
                    <strong>Mobile:</strong> {intern.mobile}
                </div>

                <div className="mt-2">
                    <strong>Status:</strong>{" "}
                    {intern.status === 1 ? "Active" : "Inactive"}
                </div>

                <div className="mt-2">
                    <strong>Email Verified:</strong>{" "}
                    {intern.isEmailVerified ? "Yes" : "No"}
                </div>

                <div className="mt-2">
                    <strong>Created On:</strong>{" "}
                    {new Date(intern.createdOn).toLocaleDateString("en-IN")}
                </div>

            </div>

            <hr />
        </div>
    );
}
