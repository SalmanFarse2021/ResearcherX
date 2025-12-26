import { redirect } from 'next/navigation';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Auth check is handled by AuthContext but we can add server/client redirect here if needed.
    // For now, relies on client-side check in children or global layout.
    return (
        <div className="min-h-screen">
            {/* Navbar is in root layout */}
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
