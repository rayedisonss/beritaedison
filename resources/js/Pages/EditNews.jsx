import React, { useState } from "react";
import { Link, Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import { Inertia } from "@inertiajs/inertia";

export default function EditNews(props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = () => {
        const data = {
            id: props.myNews.id,
            title,
            description,
            category,
        };
        Inertia.post("/news/update", data);
    };

    // console.log("props", props);

    return (
        <>
            <div className=" min-h-screen bg-slate-500 ">
                <Head title={props.title} />
                <Navbar user={props.auth.user} />

                <div className="p-4 text-2xl text-white">
                    <h1>EDIT BERITA</h1>
                </div>
                <div className="card w-full bg-base-100 shadow-xl m-4">
                    <div className="card-body">
                        <input
                            type="text"
                            placeholder="Judul"
                            className="input text-white input-bordered w-full m-2"
                            defaultValue={props.myNews.title}
                            onChange={(title) => setTitle(title.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Deskripsi"
                            className="input text-white input-bordered w-full m-2"
                            defaultValue={props.myNews.description}
                            onChange={(description) =>
                                setDescription(description.target.value)
                            }
                        />
                        <input
                            type="text"
                            placeholder="Category"
                            className="input text-white input-bordered w-full m-2"
                            defaultValue={props.myNews.category}
                            onChange={(category) =>
                                setCategory(category.target.value)
                            }
                        />

                        <button
                            className="btn btn-primary m-2"
                            onClick={() => handleSubmit()}
                        >
                            UPDATE
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
