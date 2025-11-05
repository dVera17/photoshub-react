import { Link } from "react-router";
import Header from "../components/Header";

const Home = () => {
    return (
        <>
            <Header />

            <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6 pt-20">
                <div className="max-w-5xl w-full flex flex-col items-center text-center">
                    <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-20">
                        Beautiful Images,
                        <br />
                        <span className="text-indigo-600">Endless Possibilities</span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Access over 10,000+ high-quality photos from talented creators around the world
                    </p>

                    <Link to="/login">
                        <button className="px-10 py-4 bg-indigo-800 text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-lg">
                            Get Started
                        </button>
                    </Link>
                </div>
            </main>
        </>
    );
};

export default Home;
