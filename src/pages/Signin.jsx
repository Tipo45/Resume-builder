import { Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signin = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const togglePasswordVisibility = () => setShowPassword(!showPassword);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setLoginError("");

        navigate("/:id/my-resumes");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#928dab] via-gray-700 to-[#1f1c2c] p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Header Section */}
                <div className="bg-linear-to-r from-[#928dab] to-[#1f1c2c] p-6 text-center">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        <Link to="/">Resume Builder</Link>
                    </h1>
                    <h2 className="text-2xl font-semibold text-white">Welcome Back</h2>
                    <p className="text-gray-200 mt-1">
                        Sign in to your account to continue
                    </p>
                </div>

                {/* Form Section */}
                <div className="p-6">
                    {/* Error Message */}
                    {loginError && (
                        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                            <div className="flex items-center">
                                <svg
                                    className="h-5 w-5 mr-2"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <p className="font-medium">{loginError}</p>
                            </div>
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 h-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-10 h-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-end">
                            <Link
                                to="/forgot-password"
                                className="text-sm font-medium text-black hover:text-gray-500"
                            >
                                Forgot password?
                            </Link>
                        </div>


                        <button
                            type="submit"
                            className={`w-full h-12 flex justify-center items-center bg-linear-to-r from-[#928dab] to-[#1f1c2c] text-white font-semibold rounded-lg hover:from-[#7f78a3] hover:to-[#14121e] transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer ${loading ? "opacity-75 cursor-not-allowed pointer-events-none" : ""
                                }`}
                        >
                            {loading ? (<svg className="mr-3 size-8 animate-spin" viewBox="0 0 24 24">
                                <LoaderCircle />
                            </svg>) : (<>
                                Sign In
                            </>)}
                        </button>




                        <div className="text-center text-sm text-gray-600">
                            Don't have an account?{" "}
                            <Link
                                to="/signup"
                                className="font-medium text-[#1f1c2c] hover:text-[#928dab]"
                            >
                                Sign up
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signin;