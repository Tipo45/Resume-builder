import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "./Footer";

const MyResumes = () => {
    const navigate = useNavigate();
    const { id } = useParams();

     const handleBack = () => {
        navigate(-1);
    }

    return (
        <div className="flex flex-col min-h-screen justify-between">
                    <div className="flex-grow mb-20">
                        <header className="sticky top-0 z-10 bg-white/10 dark:bg-black/10 backdrop-blur-sm border-b border-gray-200 dark:border-white">
                            <div className="container mx-auto px-4">
                                <div className="flex items-center justify-between h-16">
                                    <button className="p-2 -ml-2 cursor-pointer transition-all duration-200 hover:-translate-x-2" onClick={handleBack}>
                                        <span className="material-symbols-outlined text-black dark:text-white"><ArrowLeft /></span>
                                    </button>
                                    <h1 className="text-lg font-bold">Resume Preview</h1>
                                    <div className="w-8"></div>
                                </div>
                            </div>
                        </header>
                        <main className="@container p-4">
                            <div className="w-full bg-no-repeat aspect-[9/12] bg-cover rounded-xl shadow-lg"></div>
                            <div className="py-6">
                                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Select Format</h2>
                                <div className="flex gap-3 pt-3 overflow-x-auto pb-2">
                                    <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-black text-white pl-4 pr-4 text-sm font-semibold cursor-pointer">Format 1</button>
                                    <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-black/30 text-white pl-4 pr-4 text-sm font-semibold cursor-pointer">Format 2</button>
                                    <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-black/30 text-white pl-4 pr-4 text-sm font-semibold cursor-pointer">Format 3</button>
                                </div>
                            </div>
                            <div className="flex justify-between items-center gap-4 px-4 py-3 border-t border-b border-zinc-200 dark:border-zinc-800">
                                <button className="flex-1 min-w-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-black/50 text-white text-base font-bold"><span className="truncate">Edit</span></button>
                                <button className="flex-1 min-w-[48px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-black text-white text-base font-bold"><span className="truncate">Download</span></button>
                            </div>
                        </main>
                    </div>
                    <Footer />
                </div>
    )
}

export default MyResumes;