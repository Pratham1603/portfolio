import React from "react";
import Head from "next/head";
import Link from "next/link";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/site.config";

const PAGE_URL = `${siteConfig.siteUrl}/ai-engineer-guide`;
const PAGE_TITLE = "AI Engineer Guide: How to Become One in India | Pratham Harer";
const PAGE_DESCRIPTION =
  "AI Engineer roadmap for India: skills, jobs, courses, interview questions and salary. Learn how to become an AI Engineer after 10th or 12th.";

const FAQ_ITEMS = [
  {
    id: "how-to-become-an-ai-engineer",
    question: "How to become an AI Engineer?",
    answer:
      "Start with Python and the maths behind machine learning: linear algebra, probability, and statistics. Then learn machine learning and deep learning, build projects on real data, and publish them on GitHub. Learn to deploy models behind an API or on a cloud platform, because employers want people who can ship working AI, not only train models. A degree in computer science, data science, or a related field helps, but a strong project portfolio matters just as much.",
  },
  {
    id: "ai-engineer-after-12th",
    question: "How to become an AI Engineer after 12th?",
    answer:
      "If you can, take Physics, Chemistry, and Maths in 12th, since most B.Tech programmes in computer science, AI, or data science ask for it. Then join a B.Tech, BSc, or BCA programme in a related field through JEE Main or your state entrance exam. Learn Python and machine learning alongside your degree, build projects, and apply for internships from your second or third year. The degree gives you the base, and your projects show you can apply it.",
  },
  {
    id: "ai-engineer-after-10th",
    question: "How to become an AI Engineer after 10th?",
    answer:
      "After 10th, choose the science stream with Maths for 11th and 12th, then follow the B.Tech route. Another option is a diploma in computer engineering or IT, which can lead to direct second-year B.Tech admission through lateral entry. Start learning Python now with free courses and build small projects, such as a chatbot or an image classifier. Starting early gives you years of practice before you apply for jobs.",
  },
  {
    id: "what-is-an-ai-engineer",
    question: "What is an AI Engineer?",
    answer:
      "An AI Engineer designs, builds, and deploys software that uses artificial intelligence. This includes chatbots, recommendation systems, image recognition, and applications built on large language models. They connect AI models to real products so those products work reliably for users. The role mixes programming, machine learning, and system design.",
  },
  {
    id: "how-to-become-an-ai-ml-engineer",
    question: "How to become an AI/ML Engineer?",
    answer:
      "The path to AI/ML Engineer is similar but more focused on machine learning. Learn Python, maths, and classical machine learning with scikit-learn, then deep learning with PyTorch or TensorFlow. Next, learn MLOps skills: data pipelines, model deployment, and monitoring. Finish with one or two end-to-end projects that take data all the way to a deployed model.",
  },
  {
    id: "what-does-an-ai-engineer-do",
    question: "What does an AI Engineer do?",
    answer:
      "An AI Engineer collects and cleans data, trains or fine-tunes models, and tests how well they perform. They build APIs and applications around those models and deploy them to production. They also monitor results, fix errors, and check for bias. Most of the week is spent coding, testing, and working with product and data teams.",
  },
  {
    id: "how-to-become-an-ai-engineer-in-india",
    question: "How to become an AI Engineer in India?",
    answer:
      "In India, the usual route is a B.Tech, BSc, or BCA in a computer-related field, followed by self-study in Python and machine learning. Internships and projects count heavily with employers in Bengaluru, Hyderabad, Pune, Mumbai, and Delhi NCR. Demand comes from IT services firms, product companies, startups, and global capability centres. Free courses such as those on NPTEL, plus open-source work, can fill gaps your college does not cover.",
  },
  {
    id: "what-is-an-ai-ml-engineer",
    question: "What is an AI/ML Engineer?",
    answer:
      "An AI/ML Engineer builds and ships machine learning models, from data preparation to deployment. The title overlaps with AI Engineer, and companies use both names differently. Roughly, machine learning engineers focus on training and serving models, while AI Engineers often build products on top of existing models. Check the job description, because the daily work matters more than the title.",
  },
  {
    id: "ai-engineer-salary-in-india",
    question: "What is the salary of an AI Engineer?",
    answer:
      "In India, 2026 salary reports based on Glassdoor data put the average AI Engineer pay at around ₹10–11 LPA, with typical pay between roughly ₹6 and ₹15 LPA. Freshers commonly start at ₹5–9 LPA, with IT services firms at the lower end and product companies and generative AI roles higher. Experienced AI Engineers at product companies can earn ₹30 LPA or more. Pay varies with city, employer, and skills such as generative AI, LLMs, and MLOps.",
  },
  {
    id: "work-of-an-ai-engineer",
    question: "What is the work of an AI Engineer?",
    answer:
      "The work of an AI Engineer follows a cycle: understand the problem, prepare the data, build and test a model, add it to a product, and monitor it after launch. Each stage needs a mix of coding and judgement, such as deciding whether AI is even the right tool. For a day-to-day view, see the answer on what an AI Engineer does above.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI Engineer Guide: How to Become an AI Engineer in India",
  author: {
    "@type": "Person",
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/`,
  },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: PAGE_URL,
  image: [
    `${siteConfig.siteUrl}/images/ai-engineer-roadmap.webp`,
    `${siteConfig.siteUrl}/images/ai-engineer-skills.webp`,
    `${siteConfig.siteUrl}/images/ai-engineer-salary-india.webp`,
  ],
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "AI Engineer",
  url: `${siteConfig.siteUrl}/`,
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin].filter(Boolean),
};

const videoObjectJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "How to Become an AI Engineer FAST (2026) | AI Engineering Roadmap",
  description:
    "In this video, I talk about how to become an AI engineer very fast and the exact five-level AI engineer roadmap you need to ensure you land that job!",
  thumbnailUrl: "https://i.ytimg.com/vi/aAItDrJ8-rE/maxresdefault.jpg",
  uploadDate: "2026-03-30T14:00:00-07:00",
  embedUrl: "https://www.youtube.com/embed/aAItDrJ8-rE",
  contentUrl: "https://www.youtube.com/watch?v=aAItDrJ8-rE",
};

const TOC_LINKS = [
  { href: "#ai-engineer-roadmap", label: "AI Engineer roadmap" },
  { href: "#skills", label: "Skills an AI Engineer needs" },
  { href: "#video", label: "Video: AI Engineer roadmap" },
  { href: "#faq", label: "Frequently asked questions" },
  { href: "#jobs", label: "AI Engineer jobs in India" },
  { href: "#courses", label: "AI Engineer courses and certifications" },
  { href: "#salary", label: "AI Engineer salary per month" },
  { href: "#kaise-bane", label: "AI Engineer kaise bane" },
];

export default function AiEngineerGuidePage() {
  return (
    <>
      <SEO
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        keywords="AI Engineer, AI Engineer guide, AI Engineer roadmap India, AI Engineer skills, AI Engineer salary India, AI Engineer after 12th, AI Engineer after 10th, AI Engineer kaise bane"
        includeDefaultKeywords={false}
        image="/images/ai-engineer-roadmap.webp"
        canonicalPath="/ai-engineer-guide"
        type="article"
      />
      <Head>
        <script
          key="guide-article-jsonld"
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          key="guide-faq-jsonld"
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
        />
        <script
          key="guide-person-jsonld"
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          key="guide-video-jsonld"
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoObjectJsonLd) }}
        />
      </Head>

      <main className="mx-auto w-full min-w-0 max-w-[calc(100vw-4rem)] min-[640px]:max-w-[calc(100vw-5rem)] min-[680px]:max-w-3xl space-y-6">
        <header className="border-b border-neutral-200 dark:border-neutral-800 pb-3 text-sm text-neutral-500 dark:text-neutral-400">
          <Link
            href="/"
            className="text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-xs transition-colors"
          >
            Pratham Harer
          </Link>{" "}
          / AI Engineer guide
        </header>

        <article className="prose w-full min-w-0 max-w-full">
          <h1 className="!mt-2 !border-b-0 !pb-0 text-2xl sm:text-4xl font-bold tracking-tight text-primary dark:text-white">
            AI Engineer Guide: How to Become an AI Engineer in India
          </h1>

          <p>
            An <strong>AI Engineer</strong> builds software that learns from data, and it is one of
            the most searched careers in India right now. I am Pratham Harer, and I wrote this AI
            Engineer guide for students and career changers. It covers the roadmap, skills, jobs,
            courses, and salary, with direct answers to the questions people ask most.
          </p>

          <nav
            aria-label="Contents"
            className="my-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 p-4 sm:p-5 text-sm"
          >
            <strong className="mb-2 block text-neutral-900 dark:text-white font-semibold">
              On this page
            </strong>
            <ul className="!mb-0 !ml-5 space-y-1">
              {TOC_LINKS.map((item) => (
                <li key={item.href} className="!mb-1">
                  <a
                    href={item.href}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-xs"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <h2 id="ai-engineer-roadmap" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            AI Engineer roadmap
          </h2>
          <p>
            The fastest way to become an AI Engineer is to follow a clear order and build something
            at every step. This AI Engineer roadmap works for students after 12th, college
            graduates, and working developers who want to switch careers.
          </p>
          <figure className="my-6">
            <img
              src="/images/ai-engineer-roadmap.webp"
              alt="AI Engineer roadmap from Python and maths to machine learning, deep learning, deployment and jobs"
              width={1200}
              height={500}
              loading="eager"
              decoding="async"
              className="w-full max-w-full h-auto"
            />
          </figure>
          <ol>
            <li>
              <strong>Learn Python.</strong> Cover variables, functions, classes, and libraries such
              as NumPy and Pandas.
            </li>
            <li>
              <strong>Learn the maths.</strong> Focus on linear algebra, probability, and statistics,
              enough to understand how models learn.
            </li>
            <li>
              <strong>Study machine learning.</strong> Train and evaluate models with scikit-learn
              on real datasets.
            </li>
            <li>
              <strong>Move to deep learning and generative AI.</strong> Use PyTorch, large language
              models, and retrieval-augmented generation (RAG).
            </li>
            <li>
              <strong>Learn to deploy.</strong> Wrap a model in an API, containerise it, and host it
              on a cloud platform.
            </li>
            <li>
              <strong>Build projects and apply.</strong> Put three to five projects on GitHub, then
              look for internships and entry-level roles.
            </li>
          </ol>

          <h2 id="skills" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            Skills an AI Engineer needs
          </h2>
          <p>
            Employers look for a mix of programming, machine learning, and engineering skills. You
            do not need every tool on day one, but you should be comfortable with the core of each
            group.
          </p>
          <figure className="my-6">
            <img
              src="/images/ai-engineer-skills.webp"
              alt="Skills an AI Engineer needs: programming, machine learning and engineering tools"
              width={1200}
              height={500}
              loading="lazy"
              decoding="async"
              className="w-full max-w-full h-auto"
            />
          </figure>
          <ul>
            <li>Python, SQL, and Git for everyday work</li>
            <li>Machine learning basics with scikit-learn</li>
            <li>Deep learning with PyTorch or TensorFlow</li>
            <li>Working with large language models, prompts, and RAG</li>
            <li>Building APIs with FastAPI or Flask</li>
            <li>Docker and at least one cloud platform</li>
            <li>
              Clear communication, because an AI Engineer explains results to non-technical teams
            </li>
          </ul>

          <h2 id="video" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            Video: AI Engineer roadmap
          </h2>
          <p>
            If you prefer to learn by watching, this video walks through the AI Engineer roadmap and
            the skills to build first.
          </p>
          <div className="relative z-0 isolate my-6 aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
            <iframe
              src="https://www.youtube.com/embed/aAItDrJ8-rE"
              title="How to Become an AI Engineer roadmap video"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <p className="!mt-2 text-sm">
            <a
              href="https://www.youtube.com/watch?v=aAItDrJ8-rE"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube
            </a>
          </p>

          <h2 id="faq" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            Frequently asked questions about becoming an AI Engineer
          </h2>
          {FAQ_ITEMS.map((item) => (
            <React.Fragment key={item.id}>
              <h3 id={item.id} className="scroll-mt-24 md:scroll-mt-10">
                {item.question}
              </h3>
              <p>{item.answer}</p>
            </React.Fragment>
          ))}

          <h2 id="jobs" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            AI Engineer jobs in India
          </h2>
          <p>
            Hiring for AI roles is spread across IT services companies, product companies,
            startups, and global capability centres. The titles differ, but the work is similar.
          </p>

          <h3>AI Engineer jobs for freshers</h3>
          <p>
            Fresher AI Engineer jobs are usually titled associate AI Engineer, junior machine
            learning engineer, or AI developer. Companies hire freshers who can show working
            projects, so a GitHub profile with deployed apps counts for more than a list of
            certificates.
          </p>

          <h3>AI Engineer internship</h3>
          <p>
            An AI Engineer internship is the quickest route to your first job. Apply from your
            second or third year, and look at startups, college research labs, and open-source
            projects. Even a short internship teaches you how real teams handle data, code reviews,
            and deployment.
          </p>

          <h3>AI Engineer resume</h3>
          <p>
            Keep your AI Engineer resume to one page and lead with projects. For each project,
            write what problem you solved, which tools you used, and one result you measured. Add:
          </p>
          <ul>
            <li>Links to GitHub and live demos</li>
            <li>Skills grouped by Python, machine learning, and deployment</li>
            <li>Internships, certifications, and competitions, such as Kaggle</li>
          </ul>

          <h3>AI Engineer interview questions</h3>
          <p>
            Expect a mix of coding, machine learning theory, and project discussion. Common AI
            Engineer interview questions include:
          </p>
          <ul>
            <li>
              What is the difference between overfitting and underfitting, and how do you reduce
              overfitting?
            </li>
            <li>How do you evaluate a classification model, and when is accuracy misleading?</li>
            <li>How does retrieval-augmented generation work?</li>
            <li>How would you deploy and monitor a model in production?</li>
          </ul>

          <h3>Gen AI Engineer and AI Software Engineer roles</h3>
          <p>
            A Gen AI Engineer builds applications on large language models, such as assistants,
            search tools, and document processing. An AI Software Engineer writes general software
            for products that include AI features. Both roles need strong coding skills.
          </p>

          <h2 id="courses" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            AI Engineer courses and certifications
          </h2>
          <p>
            You can learn most of what an AI Engineer needs for free or at low cost. When you
            choose an AI Engineer course, check that it includes projects and a deployment step,
            not only videos.
          </p>
          <ul>
            <li>
              <strong>University degrees:</strong> B.Tech, BSc, or BCA in computer science, AI, or
              data science, and an M.Tech or MSc later if you want to specialise.
            </li>
            <li>
              <strong>Free and low-cost courses:</strong> NPTEL, Coursera, and YouTube playlists for
              Python, machine learning, and generative AI.
            </li>
            <li>
              <strong>Certifications:</strong> Cloud certifications such as Microsoft’s Azure AI
              Engineer Associate show that you can build AI solutions on a major platform. Check
              Microsoft Learn for the current exam details.
            </li>
          </ul>

          <h2 id="salary" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            AI Engineer salary per month
          </h2>
          <p>
            Salary reports are given per year, so this table converts the approximate 2026 ranges
            into monthly gross pay, before tax. Your take-home pay will be lower. The AI Engineer
            and AI ML Engineer salary ranges are similar, and machine learning roles sometimes pay
            slightly more at the same experience level.
          </p>
          <figure className="my-6">
            <img
              src="/images/ai-engineer-salary-india.webp"
              alt="Bar chart of AI Engineer salary in India in 2026 for freshers, typical AI Engineers and mid-level AI Engineers"
              width={1200}
              height={500}
              loading="lazy"
              decoding="async"
              className="w-full max-w-full h-auto"
            />
          </figure>
          <div className="my-6 w-full max-w-full overflow-x-auto">
            <table className="!my-0 min-w-[420px]">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Per year (LPA)</th>
                  <th>Approx. per month</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fresher (0-2 years)</td>
                  <td>₹5-9 lakh</td>
                  <td>₹42,000-75,000</td>
                </tr>
                <tr>
                  <td>Typical AI Engineer</td>
                  <td>₹6-15 lakh</td>
                  <td>₹50,000-1,25,000</td>
                </tr>
                <tr>
                  <td>Mid-level (3-6 years)</td>
                  <td>₹12-30 lakh</td>
                  <td>₹1,00,000-2,50,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="kaise-bane" className="scroll-mt-24 md:scroll-mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            AI Engineer kaise bane
          </h2>
          <p lang="hi-Latn">
            AI Engineer kaise bane? Sabse pehle Python seekhein, phir maths aur machine learning ke
            basics samjhein. Uske baad deep learning aur generative AI par projects banayein, unhe
            GitHub par daalein, aur internship ke liye apply karein. 12th ke baad computer
            science, AI ya data science mein B.Tech ya BSc karna sabse common raasta hai.
          </p>

          <h2 className="border-t border-neutral-200 dark:border-neutral-800 pt-6">About the author</h2>
          <p>
            I am Pratham Harer, an AI Engineer. You can see my work and get in touch on my{" "}
            <Link href="/">portfolio</Link>.
          </p>
        </article>

        <footer className="border-t border-neutral-200 dark:border-neutral-800 pt-4 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          Last updated December 2026. Salary figures are approximate and change often, so check
          current job listings before you plan around them.{" "}
          <Link
            href="/"
            className="text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-xs transition-colors"
          >
            Back to my portfolio
          </Link>
          .
        </footer>
      </main>
    </>
  );
}
