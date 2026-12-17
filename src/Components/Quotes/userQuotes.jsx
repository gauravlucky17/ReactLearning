import axios from "axios";
import { useEffect, useState } from "react";

export function QuotesUser() {
    const [quotes, setQuotes] = useState([]);
    function loadQuotes() {
        axios.get(`https://dummyjson.com/quotes`)
            .then(response => {
                setQuotes(response.data.quotes);
            })
    }
    useEffect(() => {
        loadQuotes();
    }, [])

    return (
        <div className="container-fluid">
            <header className="p-2 justify-content-between border border-1 bg-light d-flex align-items-center ">

                <span className="bi bi-chat-right-quote"> Dummy Quotes <span className="bi bi-chat-left-quote"></span></span>
                <div>
                    <div className="input-group">
                        <input type="text" className="form-control" placeholder="Eg: Quotes" />
                        <button className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
            </header>
            <section className="mt-3 row">
                {/* <main className=" d-flex flex-wrap overflow-auto" style={{ height: "500px" }}>
                    {
                        quotes.map(
                            quotes =>
                                <div className="card m-2 shadow" style={{ width: "300px" }} key={quotes.id}>
                                    <div className="card-header fw-bold">
                                   {quotes.quote}
                                    </div>
                                    <div className="card-footer d-flex justify-content-between">
                                        {quotes.author}
                                    </div>
                                </div>
                        )
                    }
                </main> */}
                <main className="d-flex flex-wrap justify-content-center overflow-auto"  style={{ height: "500px" }}>
                    {
                        quotes.map(quote =>
                            <div className="card m-3 shadow-lg border-0" style={{
                                    width: "320px",
                                    minHeight: "220px",
                                    borderRadius: "15px",
                                    background: "linear-gradient(135deg, #fff8e1, #ffffff)"
                                }} key={quote.id}>
                                <div className="card-body d-flex flex-column justify-content-between">

                                    <div>
                                        <h1 className="text-warning">
                                            <i className="bi bi-quote"></i>
                                        </h1>

                                        <p className="fs-5 text-secondary" style={{ display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }} >
                                            {quote.quote}
                                        </p>
                                    </div>

                                    <div className="mt-3 text-end">
                                        <hr />

                                        <h6 className="fw-bold text-dark mb-0">
                                            {quote.author}
                                        </h6>

                                        <small className="text-muted">
                                            Quote #{quote.id}
                                        </small>
                                    </div>

                                </div>
                            </div>
                        )
                    }
                </main>
                <div className="card-footer">
                    <button className="btn btn-warning w-100">All rights reserved</button>
                </div>
            </section>
        </div>
    )
}
