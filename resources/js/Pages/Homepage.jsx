import React from "react";
import { Link, Head } from "@inertiajs/react";

export default function Homepage(props) {
    return (
        <div className="flex justify-center items-center min-h-screen bg-slate-500 text-white text-2xl">
            <Head title={props.title} />
            <p>{props.description}</p>
        </div>
    );
}
