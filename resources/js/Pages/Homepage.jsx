import React from "react";
import { Link, Head } from "@inertiajs/react";

export default function Homepage(props) {
    console.log(props);

    return (
        <div className="flex flex-col justify-center min-h-screen bg-slate-500 text-white text-2xl">
            <Head title={props.title} />
            <p>{props.description}</p>

            {props.news ? (
                props.news.map((data, i) => {
                    return (
                        <div
                            key={i}
                            className="p-4 m-2 bg-white text-black shadow-md rounded-md"
                        >
                            <p className="text-2xl">{data.title}</p>
                            <p className="text-sm">{data.description}</p>
                            <i className="text-sm">{data.category}</i>
                            <i className="text-sm">{data.author}</i>
                        </div>
                    );
                })
            ) : (
                <p>No news available</p>
            )}
        </div>
    );
}
