import { useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import SEO from "@/components/SEO";

export default function FaqRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/ai-engineer-guide");
  }, [router]);

  return (
    <>
      <SEO
        title="AI Engineer Guide: How to Become One in India | Pratham Harer"
        description="Redirecting to the AI Engineer Guide."
        canonicalPath="/ai-engineer-guide"
        noindex={true}
        nofollow={false}
      />
      <Head>
        <meta httpEquiv="refresh" content="0; url=/ai-engineer-guide" />
      </Head>
      <main className="mx-auto max-w-2xl py-16 text-center text-sm text-neutral-600 dark:text-neutral-400">
        <p>
          This guide has moved to{" "}
          <Link href="/ai-engineer-guide" className="underline text-neutral-900 dark:text-white">
            /ai-engineer-guide
          </Link>
          .
        </p>
      </main>
    </>
  );
}
