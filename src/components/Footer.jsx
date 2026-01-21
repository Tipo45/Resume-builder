import { File, House, UserCog } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="fixed bottom-0 w-full">
            <div className="w-full border-t backdrop-blur-sm border-slate-200/80 bg-slate-100/80 dark:border-slate-800/50 dark:bg-background-dark">
                <nav className="flex justify-around p-2">
                    <Link to="/" className="flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-primary hover:bg-linear-to-r hover:from-[#928dab] hover:to-[#1f1c2c] hover:text-white transition-all duration-300 hover-translate-y-2">
                        <House />
                        <span>Home</span></Link>
                    <Link to="/:id/my-resumes" className="flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-primary hover:bg-linear-to-r hover:from-[#928dab] hover:to-[#1f1c2c] hover:text-white transition-all duration-300 hover-translate-y-2">
                        <File />
                        <span>My Resumes</span></Link>
                    <Link to="/:id/settings" className="flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-primary hover:bg-linear-to-r hover:from-[#928dab] hover:to-[#1f1c2c] hover:text-white transition-all duration-300 hover-translate-y-2">
                        <UserCog />
                        <span>Settings</span></Link>
                </nav>
            </div>
            {/* <div className="text-center mt-2">
                <p className="text-sm mb-4 md:mb-0">Copyright © {new Date().getFullYear()} Tipotek. All rights reserved.</p>
            </div> */}
        </footer>
    )
}

export default Footer;