import { ArrowLeft, CirclePlus, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "./Footer";

const Educationandskills = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        educations: [
            {
                degree: "",
                institution: "",
                endDate: "",
            }
        ],
        skills: [
            {
                skill: "",
            }
        ],
    });

    const handleBack = () => {
        navigate(-1);
    }

    const { id } = useParams();

    const addEducation = () => {
        if (formData.educations.length >= 10) {
            alert("Maximum of 6 allowed.");
            return;
        }

        setFormData((prev) => ({
            ...prev,
            educations: [
                ...prev.educations,
                {
                    degree: "",
                    institution: "",
                    endDate: "",
                },
            ],
        }));
    };

    const removeEducation = (index) => {
        if (formData.educations.length <= 1) return;
        setFormData((prev) => ({
            ...prev,
            educations: prev.educations.filter((_, i) => i !== index),
        }));
    };

    const updateEducation = (index, field, value) => {
        setFormData((prev) => {
            const updatedEducation = [...prev.educations];
            updatedEducation[index] = {
                ...updatedEducation[index],
                [field]: value,
            };
            return {
                ...prev,
                educations: updatedEducation,
            };
        });
    };

    return (
        <div className="flex flex-col min-h-screen">
            <div className="mb-30">
                <header className="sticky top-0 z-10 bg-white/10 dark:bg-black/10 backdrop-blur-sm border-b border-gray-200 dark:border-white">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between h-16">
                            <button className="p-2 -ml-2 cursor-pointer transition-all duration-200 hover:-translate-x-2" onClick={handleBack}>
                                <span className="material-symbols-outlined text-black dark:text-white"><ArrowLeft /></span>
                            </button>
                            <h1 className="text-lg font-bold">Education & Skills</h1>
                            <div className="w-6"></div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto">
                    <div className="container mx-auto px-4 py-6">
                        <div className="space-y-6">
                            <section>
                                <h2 className="text-xl font-bold mb-4">Education</h2>
                                {formData.educations?.map((education, index) => (
                                    <div key={index} className="space-y-4 mb-6">
                                        {index !== 0 && (
                                            <div className="flex justify-end ">
                                                <button
                                                    type="button"
                                                    onClick={() => removeEducation(index)}
                                                    className="text-red-500 hover:text-red-700 text-sm cursor-pointer"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        )}
                                        <label className="block">
                                            <span className="text-sm font-medium text-black dark:text-white">Degree {index + 1}</span>
                                            <input type="text" value={education.degree} onChange={(e) => updateEducation(index, "degree", e.target.value)} className="form-input w-full rounded-lg rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" placeholder="e.g., SSCE, Bachelor of Science, M.Sc PhD" />
                                        </label>

                                        <label className="block">
                                            <span className="text-sm font-medium text-black dark:text-white">Institution</span>
                                            <input type="text" value={education.institution} onChange={(e) => updateEducation(index, "institution", e.target.value)} className="form-input w-full rounded-lg rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" placeholder="e.g., Federal Government College, UNILAG" />
                                        </label>

                                        <label className="block">
                                            <span className="text-sm font-medium text-black dark:text-white">Graduation Date</span>
                                            <input type="text" value={education.endDate} onChange={(e) => updateEducation(index, "endDate", e.target.value)} className="form-input w-full rounded-lg rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" placeholder="mm/yyyy" />
                                        </label>
                                    </div>))}
                                <div className="px-40 mt-4">
                                    <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-white/10 dark:bg-dark/10 hover:bg-linear-to-r hover:from-[#7f78a3] hover:to-[#14121e] hover:text-white py-3 text-sm font-bold dark:hover:bg-white/30 transition-colors cursor-pointer" onClick={addEducation}>
                                        <span className="material-symbols-outlined text-base"><CirclePlus /></span>
                                        <span>Add Education</span>
                                    </button>
                                </div>
                            </section>
                            <section>
                                <h2 className="text-xl font-bold mb-4">Skills</h2>
                                <div>
                                    <label className="block">
                                        <span className="text-sm font-medium text-black dark:text-white">List your skills and proficiencies</span>
                                        <textarea type="text" className="form-text-area w-full rounded-lg rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] resize-none focus:ring-[#007bff] dark:placeholder-black p-2 required" placeholder="e.g., JavaScript, React, Tailwind CSS" rows="5"></textarea>
                                    </label>
                                </div>
                            </section>
                        </div>
                    </div>
                    <div className="px-4">
                        <button
                            type="submit"
                            className={`w-full h-12 flex justify-center items-center bg-linear-to-r from-[#928dab] to-[#1f1c2c] text-white font-semibold rounded-lg hover:from-[#7f78a3] hover:to-[#14121e] transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer ${loading ? "opacity-75 cursor-not-allowed pointer-events-none" : ""
                                }`}
                        >
                            {loading ? (<svg className="mr-3 size-8 animate-spin" viewBox="0 0 24 24">
                                <LoaderCircle />
                            </svg>) : (<>
                                Save
                            </>)}
                        </button>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}

export default Educationandskills;

