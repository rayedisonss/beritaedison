import React from "react";
import { Link, Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import NewsLists from "../Components/Homepage/NewsLists";
import Paginator from "../Components/Homepage/Paginator";

export default function Homepage(props) {
    console.log("props", props);

    return (
        <>
            <div className=" min-h-screen bg-slate-500 ">
                <Head title={props.title} />
                <Navbar user={props.auth.user} />

                <div className="flex flex-wrap gap-4 p-4 justify-center">
                    <NewsLists news={props.news.data} />
                </div>
                <div className="flex justify-center items-center">
                    <Paginator meta={props.news.meta} />
                </div>
            </div>
        </>
    );
}
