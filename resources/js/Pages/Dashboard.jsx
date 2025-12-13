import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Inertia } from "@inertiajs/inertia";

import { Link, Head } from "@inertiajs/react";
import React, { useState, useEffect } from "react";
// import route from "vendor/tightenco/ziggy/src/js";

export default function Dashboard(props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [isNotif, setIsNotif] = useState(false);

    const handleSubmit = () => {
        const data = {
            title,
            description,
            category,
        };
        Inertia.post("/news", data);
        setIsNotif(true);
    };

    useEffect(() => {
        if (!props.myNews) {
            Inertia.get("/news");
        }
        console.log("props", props);
    }, []);

    return (
        <AuthenticatedLayout
            auth={props.auth}
            errors={props.errors}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            {isNotif && props.flash.message}
                            <input
                                type="text"
                                placeholder="Judul"
                                className="input text-white input-bordered w-full m-2"
                                // value={title}
                                onChange={(title) =>
                                    setTitle(title.target.value)
                                }
                            />
                            <input
                                type="text"
                                placeholder="Deskripsi"
                                className="input text-white input-bordered w-full m-2"
                                onChange={(description) =>
                                    setDescription(description.target.value)
                                }
                            />
                            <input
                                type="text"
                                placeholder="Category"
                                className="input text-white input-bordered w-full m-2"
                                onChange={(category) =>
                                    setCategory(category.target.value)
                                }
                            />

                            <button
                                className="btn btn-primary m-2"
                                onClick={() => handleSubmit()}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                    <div>
                        <div className="p-4">
                            {props.myNews && props.myNews.length > 0 ? (
                                props.myNews.map((news, i) => {
                                    return (
                                        <div
                                            key={i}
                                            className="card w-full bg-base-100 shadow-xl m-4"
                                        >
                                            <div className="card-body">
                                                <h2 className="card-title">
                                                    {news.title}
                                                    <div className="badge badge-secondary">
                                                        NEW
                                                    </div>
                                                </h2>
                                                <p>{news.description}</p>
                                                <div className="card-actions justify-end">
                                                    <div className="badge badge-inline">
                                                        {news.category}
                                                    </div>
                                                    <div className="badge badge-outline">
                                                        <Link
                                                            href={route(
                                                                "edit.news"
                                                            )}
                                                            method="get"
                                                            data={{
                                                                id: news.id,
                                                            }}
                                                            as="button"
                                                        >
                                                            Edit
                                                        </Link>
                                                    </div>
                                                    <div className="badge badge-outline">
                                                        <Link
                                                            href={route(
                                                                "delete.news"
                                                            )}
                                                            method="post"
                                                            data={{
                                                                id: news.id,
                                                            }}
                                                            as="button"
                                                        >
                                                            Delete
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p>"No News Available"</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
