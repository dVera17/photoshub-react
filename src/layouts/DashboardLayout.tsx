import { Outlet } from "react-router";
import Header from "../components/Header";

const DashboardLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <main className="flex-1 py-8 px-6">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;