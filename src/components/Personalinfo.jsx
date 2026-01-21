import { ArrowLeft, CirclePlus, LoaderCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "./Footer";
import { useState } from "react";

const Personalinfo = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState();
    const [formData, setFormData] = useState({
        workExperiences: [
            {
                jobTitle: "",
                companyName: "",
                startDate: "",
                endDate: "",
                description: "",
            }
        ]
    });

    const { id } = useParams();

    const handleBack = () => {
        navigate(-1);
    }

    const addWorkExperience = () => {
        if (formData.workExperiences.length >= 10) {
            alert("Maximum of 10 work experiences allowed.");
            return;
        }

        setFormData((prev) => ({
            ...prev,
            workExperiences: [
                ...prev.workExperiences,
                {
                    jobTitle: "",
                    companyName: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                },
            ],
        }));
    };

    const removeWorkExperience = (index) => {
        if (formData.workExperiences.length <= 1) return;
        setFormData((prev) => ({
            ...prev,
            workExperiences: prev.workExperiences.filter((_, i) => i !== index),
        }));
    };

    const updateWorkExperience = (index, field, value) => {
        setFormData((prev) => {
            const updatedWorkExperiences = [...prev.workExperiences];
            updatedWorkExperiences[index] = {
                ...updatedWorkExperiences[index],
                [field]: value,
            };
            return {
                ...prev,
                workExperiences: updatedWorkExperiences,
            };
        });
    };

    return (
        <div className="flex flex-col min-h-screen justify-between">
            <div className="flex-grow mb-20">
                <header className="sticky top-0 z-10 bg-white/10 dark:bg-black/10 backdrop-blur-sm border-b border-gray-200 dark:border-white">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between h-16">
                            <button className="p-2 -ml-2 cursor-pointer transition-all duration-200 hover:-translate-x-2" onClick={handleBack}>
                                <span className="material-symbols-outlined text-black dark:text-white"><ArrowLeft /></span>
                            </button>
                            <h1 className="text-lg font-bold">Personal Information</h1>
                            <div className="w-8"></div>
                        </div>
                    </div>
                </header>
                <main className="container mx-auto px-4 py-6 space-y-6">
                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-sm font-medium text-black dark:text-white">Full Name</span>
                            <input type="text" placeholder="Enter your full name" className="mt-1 block w-full rounded-lg border border-[#928dab] dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium text-black dark:text-white">Email</span>
                            <input type="email" placeholder="Enter your email" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium text-black dark:text-white">Phone Number</span>
                            <input type="tel" placeholder="Enter your phone number" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium text-black dark:text-white">LinkedIn Profile</span>
                            <input type="url" placeholder="Enter your LinkedIn profile URL" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium text-black dark:text-white">Professional Summary</span>
                            <textarea type="text" placeholder="Write a brief summary of your professional background" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] h-32 resize-none dark:placeholder-black p-2 required"></textarea>
                        </label>
                    </div>
                    <div className="border-t border-white dark:border-black pt-6 space-y-6">
                        <h2 className="text-xl font-bold">Work Experience</h2>
                        {formData.workExperiences?.map((workExperience, index) => (
                            <div key={index} className="space-y-4">
                                {index !== 0 && (
                                    <div className="flex justify-end ">
                                        <button
                                        type="button"
                                        onClick={() => removeWorkExperience(index)}
                                        className="text-red-500 hover:text-red-700 text-sm cursor-pointer"
                                    >
                                        Remove
                                    </button>
                                    </div>
                                )}
                                <label className="block">
                                    <span className="text-sm font-medium text-black dark:text-white">Job Title</span>
                                    <input type="text" value={workExperience.jobTitle}
                                    onChange={(e) => updateWorkExperience(index, "jobTitle", e.target.value)} placeholder="Enter your job title" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                                </label>
                                <label className="block">
                                    <span className="text-sm font-medium text-black dark:text-white">Company</span>
                                    <input type="text" value={workExperience.companyName}
                                    onChange={(e) => updateWorkExperience(index, "companyName", e.target.value)} placeholder="Enter the company name" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <label className="block">
                                        <span className="text-sm font-medium text-black dark:text-white">Start Date</span>
                                        <input type="text" value={workExperience.startDate} onChange={(e) => updateWorkExperience(index, "startDate", e.target.value)} placeholder="mm/yyyy" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                                    </label>
                                    <label className="block">
                                        <span className="text-sm font-medium text-black dark:text-white">End Date</span>
                                        <input type="text" value={workExperience.endDate} onChange={(e) => updateWorkExperience(index, "endDate", e.target.value)} placeholder="mm/yyyy" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] dark:placeholder-black p-2 required" />
                                    </label>
                                </div>
                                <label className="block">
                                    <span className="text-sm font-medium text-black dark:text-white">Job Description</span>
                                    <textarea type="text" value={workExperience.description} onChange={(e) => updateWorkExperience(index, "description", e.target.value)} placeholder="Describe your responsibilities and achievements" className="mt-1 block w-full rounded-lg border border-[#928dab] bg-white dark:bg-black focus:border-[#007bff] focus:ring-[#007bff] h-32 resize-none dark:placeholder-black p-2 required"></textarea>
                                </label>
                            </div>
                        ))}
                        <div className="px-40">
                            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-white/10 dark:bg-dark/10 hover:bg-linear-to-r hover:from-[#7f78a3] hover:to-[#14121e] hover:text-white py-3 text-sm font-bold dark:hover:bg-white/30 transition-colors cursor-pointer" onClick={addWorkExperience}>
                                <span className="material-symbols-outlined text-base"><CirclePlus /></span>
                                <span>Add Work Experience</span>
                            </button>
                        </div>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className={`w-full h-12 flex justify-center items-center bg-linear-to-r from-[#928dab] to-[#1f1c2c] text-white font-semibold rounded-lg hover:from-[#7f78a3] hover:to-[#14121e] transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer ${loading ? "opacity-75 cursor-not-allowed pointer-events-none" : ""
                                }`}
                        >
                            {loading ? (<svg className="mr-3 size-8 animate-spin" viewBox="0 0 24 24">
                                <LoaderCircle />
                            </svg>) : (<>
                                Save & Continue
                            </>)}
                        </button>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    )
}

export default Personalinfo;