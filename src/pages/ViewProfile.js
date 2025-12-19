import { useContext } from "react";
import { ProfileContext } from "../context/Profilecontext";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "./Header";

export default function Profile() {
    const contextValue = useContext(ProfileContext);

    if (!contextValue) {
        return <div className="p-6 text-center text-gray-500">Profile context not available</div>;
    }

    const { profile } = contextValue;
    console.log('profile', profile, Boolean(profile))

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
                        <div className="h-28 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
                        <div className="px-6 sm:px-8 pb-8">
                            <div className="flex flex-col items-center -mt-16 mb-6">
                                {profile.avatar ? (
                                    <img
                                        src={profile.avatar}
                                        alt={profile.name}
                                        className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover"
                                    />
                                ) : (
                                    <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                                        <User className="w-16 h-16 text-white" />
                                    </div>
                                )}
                            </div>
                            {(profile?.name) ? <>
                                <div className="text-center mb-6">
                                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                                        {profile.name}
                                    </h1>
                                </div>
                                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-4"></div>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-2 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors duration-200">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-500 text-white">
                                                <Mail className="h-5 w-5" />
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-sm font-medium text-gray-600">Email</p>
                                            <p className="text-base text-gray-900 font-semibold break-all">
                                                {profile.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-indigo-50 transition-colors duration-200">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-indigo-500 text-white">
                                                <Phone className="h-5 w-5" />
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-sm font-medium text-gray-600">Phone</p>
                                            <p className="text-base text-gray-900 font-semibold">
                                                {profile.phone}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-purple-50 transition-colors duration-200">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-purple-500 text-white">
                                                <MapPin className="h-5 w-5" />
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-sm font-medium text-gray-600">Address</p>
                                            <p className="text-base text-gray-900 font-semibold">
                                                {profile.address}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 flex flex-col sm:flex-row gap-3 text-center">
                                    <Link to="/" state={{ profile }} className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg">
                                        Edit Profile
                                    </Link>
                                </div>
                            </> : <div className="flex flex-col justify-center">
                                <span className="flex justify-center">no Data</span>
                                <div className="mt-8 flex flex-col sm:flex-row text-center">
                                    <Link to="/" state={{ profile }} className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg">
                                        Add Profile
                                    </Link>
                                </div>
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}