import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow mb-6">404</p>
      <h1 className="h-display max-w-4xl text-[clamp(3.5rem,10vw,8rem)]">
        This frame <span className="text-tomato">dropped.</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-body">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/work/" className="btn btn-ghost">
          See the work
        </Link>
      </div>
    </div>
  );
}
