import { CircleQuestionMark, FileText } from "lucide-react";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Popover, PopoverTrigger } from "../components/ui/popover";
import { PopoverContent } from "@radix-ui/react-popover";

const Home = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/signin");
    }
    return (
        <div className="relative">
            <header className="flex items-center justify-between p-4">
                <h1 className="text-lg font-bold text-slate-900 dark:text-white flex-1 text-center pl-10">Resume Builder</h1>
                <Popover>
                    <PopoverTrigger asChild>
                        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300">
                    <CircleQuestionMark />
                </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white">
                        <p className="text-sm">Welcome to Resume Builder! We're here to help you create a professional resume that stands out from the crowd. Whether you're a recent graduate or a seasoned professional, our builder has got you covered.</p>
                    </PopoverContent>
                </Popover>
            </header>
            ,<main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="mb-8">
                    <FileText className="h-16 w-16" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white capitalize">Craft a resume that gets you noticed</h2>
                <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-400">Create a professional resume in minutes with our easy-to-use builder. Choose from a variety of templates and customize to showcase your skills and experience</p>
                <div className="flex justify-center mt-10 mb-10">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-8 bg-linear-to-r from-[#928dab] to-[#1f1c2c] text-white text-base font-bold shadow-lg shadow-primary/30 hover:bg-green-600 transition-all duration-300 hover:-translate-y-1" onClick={handleClick}>
                        Create Resume
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Home;