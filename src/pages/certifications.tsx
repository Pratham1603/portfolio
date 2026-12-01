import React from "react";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/site.config";
import certificationsData from "@/data/certificationsData";
import CertificateCard from "@/components/Certifications/CertificateCard";

const sortedCertifications = [...certificationsData].sort((a, b) =>
  a.issuer.localeCompare(b.issuer, undefined, { sensitivity: "base" })
);

const CertificationsPage = () => {
  return (
    <>
      <SEO
        title="Certifications"
        description={`Licenses and technical certifications earned by ${siteConfig.name}.`}
        keywords="certifications, credentials, licenses, AI, machine learning, Python, Deep Learning, RAG, LangGraph"
        canonicalPath="/certifications"
      />
      <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
        {/* Page Header */}
        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Certifications
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 font-normal">
            Verified credentials, licenses, and technical certifications
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedCertifications.map((cert, index) => (
            <CertificateCard
              key={cert.title}
              item={cert}
              index={index}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CertificationsPage;
