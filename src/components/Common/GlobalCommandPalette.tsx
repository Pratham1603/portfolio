"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  Command as CommandIcon,
  Copy,
  FileText,
  FolderKanban,
  Home,
  LayoutPanelTop,
  Link2,
  Mail,
  Moon,
  PanelBottom,
  Search,
  Sparkles,
  Sun,
  User,
} from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { siteConfig } from "@/config/site.config";
import certificationsData from "@/data/certificationsData";
import servicesData from "@/data/servicesData";
import searchIndex from "@/data/searchIndex.json";
import { cn } from "@/lib/utils";

type PalettePlacement = "center" | "bottom-right";

type SearchIndexItem = {
  slug: string;
  path: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  featured: boolean;
  date: string;
};

const typedSearchIndex = searchIndex as {
  projects: SearchIndexItem[];
  blogs: SearchIndexItem[];
};

const PLACEMENT_STORAGE_KEY = "portfolio-command-palette-placement";

const NAV_ICONS: Record<string, React.ReactNode> = {
  "/": <Home className="h-4 w-4 opacity-80" />,
  "/about": <User className="h-4 w-4 opacity-80" />,
  "/projects": <FolderKanban className="h-4 w-4 opacity-80" />,
  "/certifications": <Award className="h-4 w-4 opacity-80" />,
  "/blogs": <BookOpen className="h-4 w-4 opacity-80" />,
  "/services": <Briefcase className="h-4 w-4 opacity-80" />,
  "/contact": <Mail className="h-4 w-4 opacity-80" />,
  "/experience": <Clock className="h-4 w-4 opacity-80" />,
};

export default function GlobalCommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [copiedAction, setCopiedAction] = useState<"email" | "url" | null>(null);
  const [placement, setPlacement] = useState<PalettePlacement>("center");

  useEffect(() => {
    setMounted(true);
    setIsMac(/Mac|iPhone|iPod|iPad/i.test(navigator.platform || navigator.userAgent));

    try {
      const savedPlacement = window.localStorage.getItem(PLACEMENT_STORAGE_KEY);
      if (savedPlacement === "center" || savedPlacement === "bottom-right") {
        setPlacement(savedPlacement);
      }
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (
        (event.metaKey || event.ctrlKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === "l"
      ) {
        event.preventDefault();
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [resolvedTheme, setTheme]);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setSearch("");
      setCopiedAction(null);
    }
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      handleOpenChange(false);
      router.push(path);
    },
    [handleOpenChange, router]
  );

  const openExternal = useCallback(
    (url: string) => {
      handleOpenChange(false);
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [handleOpenChange]
  );

  const copyText = useCallback(async (text: string, type: "email" | "url") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAction(type);
      setTimeout(() => setCopiedAction(null), 1600);
    } catch {
      // Fallback: ignore if clipboard is blocked
    }
  }, []);

  const togglePlacement = useCallback(() => {
    setPlacement((prev) => {
      const next: PalettePlacement = prev === "center" ? "bottom-right" : "center";
      try {
        window.localStorage.setItem(PLACEMENT_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const navItems = useMemo(() => {
    const items: Array<{ name: string; path: string; description: string }> = [
      ...siteConfig.nav,
    ];
    if (!items.some((item) => item.path === "/experience")) {
      items.splice(2, 0, {
        name: "Experience",
        path: "/experience",
        description: "Work timeline and career journey.",
      });
    }
    return items;
  }, []);

  const socialItems = useMemo(() => {
    return [
      { label: "GitHub", url: siteConfig.social.github },
      { label: "LinkedIn", url: siteConfig.social.linkedin },
      { label: "X / Twitter", url: siteConfig.social.twitter },
      { label: "Medium", url: siteConfig.social.medium },
      { label: "Instagram", url: siteConfig.social.instagram },
    ].filter((item) => Boolean(item.url));
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const shortcutHint = mounted && isMac ? "⌘K" : "Ctrl K";

  const glassSurfaceClass = cn(
    "backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300",
    "bg-white/75 text-neutral-900 border border-black/[0.09]",
    "shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25),inset_0_1px_0_0_rgba(255,255,255,0.9)]",
    "dark:bg-zinc-900/70 dark:text-zinc-100 dark:border-white/[0.15]",
    "dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.14)]"
  );

  return (
    <>
      {/* Persistent bottom-right rectangular frosted-glass dock */}
      <div
        className={cn(
          "fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center rounded-xl overflow-hidden",
          "backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5",
          "bg-white/75 hover:bg-white/90 text-neutral-800 border border-black/[0.1]",
          "shadow-[0_8px_30px_rgba(15,23,42,0.12),inset_0_1px_0_0_rgba(255,255,255,0.9)]",
          "dark:bg-zinc-900/65 dark:hover:bg-zinc-900/80 dark:text-zinc-100 dark:border-white/[0.15]",
          "dark:shadow-[0_12px_36px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.12)]"
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open global command palette"
          className="flex items-center gap-2.5 px-3.5 py-2 text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 text-neutral-600 dark:text-neutral-300 shrink-0" />
          <span className="hidden sm:inline text-neutral-700 dark:text-neutral-200">
            Command Palette
          </span>
          <span className="sm:hidden text-neutral-700 dark:text-neutral-200">Search</span>
          <kbd className="inline-flex items-center gap-0.5 rounded-md border border-black/10 dark:border-white/15 bg-black/[0.04] dark:bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] font-medium text-neutral-600 dark:text-neutral-300">
            {shortcutHint}
          </kbd>
        </button>

        <span
          aria-hidden="true"
          className="h-5 w-px bg-black/[0.08] dark:bg-white/[0.12]"
        />

        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="flex items-center justify-center px-2.5 py-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          {isDark ? (
            <Sun className="h-3.5 w-3.5 text-amber-400" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Global Command Palette Modal */}
      <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/20 dark:bg-black/55 backdrop-blur-[3px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className={cn(
              "fixed z-50 w-[calc(100vw-1.5rem)] max-w-[580px] rounded-2xl overflow-hidden outline-none",
              "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200",
              placement === "center"
                ? "inset-0 m-auto h-fit"
                : "right-4 bottom-16 sm:right-5 sm:bottom-20",
              glassSurfaceClass
            )}
          >
            <DialogPrimitive.Title className="sr-only">
              Global Command Palette
            </DialogPrimitive.Title>

            <Command
              loop
              className="bg-transparent text-inherit [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-neutral-500 dark:[&_[cmdk-group-heading]]:text-neutral-400 [&_[cmdk-group]]:px-2 [&_[cmdk-group]]:py-1 [&_[cmdk-input-wrapper]]:border-b [&_[cmdk-input-wrapper]]:border-black/[0.08] dark:[&_[cmdk-input-wrapper]]:border-white/[0.1] [&_[cmdk-input-wrapper]]:px-3.5 [&_[cmdk-input]]:h-12 [&_[cmdk-input]]:text-sm [&_[cmdk-input]]:placeholder:text-neutral-500 dark:[&_[cmdk-input]]:placeholder:text-neutral-400"
            >
              <CommandInput
                value={search}
                onValueChange={setSearch}
                placeholder="Type a command or search pages, projects, certs..."
              />

              <CommandList className="max-h-[360px] p-1">
                <CommandEmpty className="py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
                  No matching pages, projects, or commands found.
                </CommandEmpty>

                <CommandGroup heading="Appearance & Quick Actions">
                  <CommandItem
                    value="Switch to Light Mode Theme"
                    onSelect={() => setTheme("light")}
                    className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                  >
                    <Sun className="h-4 w-4 text-amber-500" />
                    <span>Light Mode</span>
                    <CommandShortcut>
                      {!isDark ? (
                        <span className="rounded-full bg-black/[0.07] dark:bg-white/[0.12] px-2 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-200">
                          Active
                        </span>
                      ) : (
                        "Theme"
                      )}
                    </CommandShortcut>
                  </CommandItem>

                  <CommandItem
                    value="Switch to Dark Mode Theme"
                    onSelect={() => setTheme("dark")}
                    className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                  >
                    <Moon className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                    <span>Dark Mode</span>
                    <CommandShortcut>
                      {isDark ? (
                        <span className="rounded-full bg-black/[0.07] dark:bg-white/[0.12] px-2 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-200">
                          Active
                        </span>
                      ) : (
                        "Theme"
                      )}
                    </CommandShortcut>
                  </CommandItem>

                  <CommandItem
                    value="Dock Palette Position Center Bottom Right"
                    onSelect={togglePlacement}
                    className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                  >
                    {placement === "center" ? (
                      <PanelBottom className="h-4 w-4 opacity-80" />
                    ) : (
                      <LayoutPanelTop className="h-4 w-4 opacity-80" />
                    )}
                    <span>
                      {placement === "center"
                        ? "Dock Palette to Bottom-Right"
                        : "Move Palette to Center"}
                    </span>
                    <CommandShortcut className="text-[11px]">
                      {placement === "center" ? "Centered" : "Bottom-Right"}
                    </CommandShortcut>
                  </CommandItem>

                  {siteConfig.email && (
                    <CommandItem
                      value={`Copy Email Address ${siteConfig.email}`}
                      onSelect={() => copyText(siteConfig.email, "email")}
                      className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                    >
                      {copiedAction === "email" ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4 opacity-80" />
                      )}
                      <span>
                        {copiedAction === "email" ? "Email Copied!" : "Copy Email Address"}
                      </span>
                      <CommandShortcut className="hidden sm:inline">
                        {siteConfig.email}
                      </CommandShortcut>
                    </CommandItem>
                  )}

                  <CommandItem
                    value="Copy Current Page URL Link"
                    onSelect={() =>
                      copyText(
                        typeof window !== "undefined"
                          ? window.location.href
                          : siteConfig.siteUrl,
                        "url"
                      )
                    }
                    className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                  >
                    {copiedAction === "url" ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Link2 className="h-4 w-4 opacity-80" />
                    )}
                    <span>
                      {copiedAction === "url" ? "Link Copied!" : "Copy Current URL"}
                    </span>
                  </CommandItem>

                  {siteConfig.resume && (
                    <CommandItem
                      value="View Resume PDF CV"
                      onSelect={() => openExternal(siteConfig.resume)}
                      className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                    >
                      <FileText className="h-4 w-4 opacity-80" />
                      <span>View Resume</span>
                      <CommandShortcut>PDF</CommandShortcut>
                    </CommandItem>
                  )}
                </CommandGroup>

                <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />

                <CommandGroup heading="Navigation">
                  {navItems.map((item) => (
                    <CommandItem
                      key={item.path}
                      value={`Page ${item.name} ${item.description}`}
                      onSelect={() => navigateTo(item.path)}
                      className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                    >
                      {NAV_ICONS[item.path] || <CommandIcon className="h-4 w-4 opacity-80" />}
                      <span>{item.name}</span>
                      <CommandShortcut className="hidden sm:inline">
                        {item.path}
                      </CommandShortcut>
                    </CommandItem>
                  ))}
                </CommandGroup>

                {typedSearchIndex.projects.length > 0 && (
                  <>
                    <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />
                    <CommandGroup heading="Projects">
                      {typedSearchIndex.projects.map((project) => (
                        <CommandItem
                          key={project.slug}
                          value={`Project ${project.title} ${project.category} ${project.tags.join(" ")} ${project.description}`}
                          onSelect={() => navigateTo(project.path)}
                          className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                        >
                          <FolderKanban className="h-4 w-4 opacity-80" />
                          <span className="truncate">{project.title}</span>
                          {project.category && (
                            <CommandShortcut className="hidden sm:inline truncate max-w-[160px]">
                              {project.category}
                            </CommandShortcut>
                          )}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </>
                )}

                {typedSearchIndex.blogs.length > 0 && (
                  <>
                    <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />
                    <CommandGroup heading="Blogs">
                      {typedSearchIndex.blogs.map((blog) => (
                        <CommandItem
                          key={blog.slug}
                          value={`Blog ${blog.title} ${blog.category} ${blog.tags.join(" ")} ${blog.description}`}
                          onSelect={() => navigateTo(blog.path)}
                          className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                        >
                          <BookOpen className="h-4 w-4 opacity-80" />
                          <span className="truncate">{blog.title}</span>
                          {blog.category && (
                            <CommandShortcut className="hidden sm:inline truncate max-w-[160px]">
                              {blog.category}
                            </CommandShortcut>
                          )}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </>
                )}

                {servicesData.length > 0 && (
                  <>
                    <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />
                    <CommandGroup heading="Services">
                      {servicesData.map((service) => (
                        <CommandItem
                          key={service.id}
                          value={`Service ${service.title} ${service.tag} ${service.description}`}
                          onSelect={() => navigateTo("/services")}
                          className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                        >
                          <Sparkles className="h-4 w-4 opacity-80" />
                          <span className="truncate">{service.title}</span>
                          <CommandShortcut className="hidden sm:inline">
                            {service.tag}
                          </CommandShortcut>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </>
                )}

                {certificationsData.length > 0 && (
                  <>
                    <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />
                    <CommandGroup heading="Certifications">
                      {certificationsData.map((cert, index) => (
                        <CommandItem
                          key={`${cert.title}-${index}`}
                          value={`Certificate ${cert.title} ${cert.issuer} ${cert.category || ""} ${(cert.skills || []).join(" ")}`}
                          onSelect={() =>
                            cert.credentialUrl
                              ? openExternal(cert.credentialUrl)
                              : navigateTo("/certifications")
                          }
                          className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                        >
                          <Award className="h-4 w-4 opacity-80" />
                          <span className="truncate">{cert.title}</span>
                          <CommandShortcut className="hidden sm:inline">
                            {cert.issuer}
                          </CommandShortcut>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </>
                )}

                {socialItems.length > 0 && (
                  <>
                    <CommandSeparator className="my-1 bg-black/[0.07] dark:bg-white/[0.1]" />
                    <CommandGroup heading="Connect">
                      {socialItems.map((social) => (
                        <CommandItem
                          key={social.label}
                          value={`Connect Social ${social.label}`}
                          onSelect={() => openExternal(social.url)}
                          className="rounded-lg px-2.5 py-2 data-[selected=true]:bg-black/[0.06] dark:data-[selected=true]:bg-white/[0.09] data-[selected=true]:text-inherit"
                        >
                          <ArrowUpRight className="h-4 w-4 opacity-80" />
                          <span>{social.label}</span>
                          <CommandShortcut>External</CommandShortcut>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </>
                )}
              </CommandList>

              {/* Frosted footer keyboard hint bar */}
              <div className="flex items-center justify-between border-t border-black/[0.08] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.02] px-3.5 py-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                <div className="flex items-center gap-3">
                  <span>
                    <kbd className="rounded border border-black/10 dark:border-white/15 px-1 py-0.5 font-mono text-[10px]">
                      ↑↓
                    </kbd>{" "}
                    Navigate
                  </span>
                  <span>
                    <kbd className="rounded border border-black/10 dark:border-white/15 px-1 py-0.5 font-mono text-[10px]">
                      ↵
                    </kbd>{" "}
                    Select
                  </span>
                  <span>
                    <kbd className="rounded border border-black/10 dark:border-white/15 px-1 py-0.5 font-mono text-[10px]">
                      Esc
                    </kbd>{" "}
                    Close
                  </span>
                </div>
                <span className="hidden sm:inline font-medium">
                  Adaptive Glass · {isDark ? "Dark" : "Light"}
                </span>
              </div>
            </Command>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
