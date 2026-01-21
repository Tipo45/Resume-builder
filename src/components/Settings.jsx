import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "./Footer";

const Settings = () => {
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
                                            <h1 className="text-lg font-bold">Account Settings</h1>
                                            <div className="w-8"></div>
                                        </div>
                                    </div>
                                </header>
                                <main className="container mx-auto px-4 py-6 space-y-6">
                                    
                                    
                                    
                                </main>
                            </div>
                            <Footer />
                        </div>
    )
}

export default Settings;