import Link from "next/link";
import Image from "next/image";
import Switcher from "@/app/components/switcher";

export const metadata = {
    title: "Page Not Found",
    robots: { index: false, follow: false },
};

export default function NotFoundPage() {
    return (
        <>
            <section className="relative bg-primary/5">
                <div className="container-fluid relative">
                    <div className="grid grid-cols-1">
                        <div className="flex flex-col min-h-screen justify-center md:px-10 py-10 px-4">
                            <div className="text-center">
                                <Link href="/">
                                    <Image src="/images/logo-rubt-dark.png" width={160} height={36} className="mx-auto h-9 w-auto" alt="Rukmana Bali Tour" />
                                </Link>
                            </div>
                            <div className="title-heading text-center my-auto">
                                <Image src="/images/maintenance.svg" width={384} height={280} className="mx-auto w-80 md:w-96 h-auto" alt="Page not found" />
                                <h1 className="my-6 md:text-4xl text-3xl font-bold">Page Not Found</h1>
                                <p className="text-slate-500 max-w-md mx-auto">
                                    The page you are looking for might have been moved or no longer exists. Explore our Bali tours and adventure packages instead.
                                </p>
                                <div className="mt-6 flex flex-wrap justify-center gap-3">
                                    <Link href="/" className="py-2.5 px-6 inline-block font-semibold tracking-wide bg-[#397A3D] hover:bg-[#0B472D] text-white rounded-md transition">
                                        Back to Home
                                    </Link>
                                    <Link href="/packages" className="py-2.5 px-6 inline-block font-semibold tracking-wide border border-[#397A3D] text-[#397A3D] hover:bg-[#397A3D] hover:text-white rounded-md transition">
                                        Browse All Packages
                                    </Link>
                                </div>
                            </div>
                            <div className="text-center">
                                <p className="mb-0 text-slate-400 text-sm">© {new Date().getFullYear()} Rukmana Bali Tour (PT. Rejeki Utama Kencana)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Switcher />
        </>
    );
}
