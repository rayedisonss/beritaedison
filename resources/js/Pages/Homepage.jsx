import React from "react";
import { Link, Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import { NewsLists } from "../Components/Homepage/NewsLists";

export default function Homepage(props) {
    console.log("props", props);

    return (
        <>
            <div className=" min-h-screen bg-slate-500 ">
                <Head title={props.title} />
                <Navbar />

                <div>
                    <NewsLists news={props.news} />
                </div>
            </div>
        </>
    );
}
