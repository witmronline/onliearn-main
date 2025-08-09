// import fs from "node:fs";
// import path from "node:path";
// import globSync from "node:fs";
// import { createHash } from "node:crypto";
// import { opendir } from "node:fs/promises";
// import { fileURLToPath } from "node:url";

// async function getResolves(
//   only = ["public", "src"],
//   direntPath = "./",
//   excludes = ["node_modules", ".astro", ".netlify", "prompts"],
// ) {
//   const resolves = {};
//   const resolved = [];

//   try {
//     const dir = await opendir(direntPath);
//     for await (const dirent of dir) {
//       if (dirent.isFile() || resolved.includes(dirent.name)) continue;
//       if (only) {
//         if (!only.includes(dirent.name)) continue;
//       } else {
//         if (excludes.includes(dirent.name)) continue;
//       }

//       const url = fileURLToPath(
//         new URL(path.join(direntPath, dirent.name), import.meta.url),
//       );
//       resolves[`@${dirent.name}`] = url;

//       console.log(dirent.name, url, resolves);

//       resolves = { ...resolves, ...(await getResolves(url)) };

//       resolved.push(dirent.name);

//       return resolves;
//     }
//   } catch (err) {
//     console.error(err);
//   } finally {
//     console.log(resolves);
//   }
// }

// await getResolves();

// import { cn } from "./src/utils/cn.ts";
// import { ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

export const presetMap = {
  rounded: {
    "rounded-sub": [
      "rounded",
      "rounded-none",
      "rounded-sm",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "rounded-box",
      "rounded-btn",
    ].join(),
  },
  "post-section": [
    "max-w-screen-2xl mx-auto",
    // Padding: More space on mobile, tighter on desktop
    "px-4 sm:px-6 md:px-4 lg:px-6 xl:px-8",
    // Vertical spacing
    "py-6 md:py-8 lg:py-12",
  ].join(" "),

  // 🎯 Centered containers
  container: "container max-w-screen-xl mx-auto",
  "container-x": "max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8 xl:px-12",
  "container-xy-base": [
    "max-w-screen-xl mx-auto",
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-8 md:py-12 lg:py-16",
  ].join(" "),
  "container-xy-loose": [
    "max-w-screen-xl mx-auto",
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-10 md:py-14 lg:py-20 xl:py-24",
  ].join(" "),
  "container-xy-tight": [
    "max-w-screen-xl mx-auto",
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-3 md:py-4 lg:py-6 xl:py-8",
  ].join(" "),

  // 🧱 Wide containers (good for blog sections, landing pages)
  "section-xy-base": [
    "max-w-screen-2xl mx-auto",
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-6 md:py-8 lg:py-12 xl:py-16",
  ].join(" "),
  "section-xy-tight": [
    "max-w-screen-2xl mx-auto",
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-3 md:py-4 lg:py-6 xl:py-8",
  ].join(" "),
  "section-xy-narrow": [
    "max-w-screen-2xl mx-auto",
    "px-2 md:px-4 lg:px-6 xl:px-8",
    "py-3 md:py-4 lg:py-6 xl:py-8",
  ].join(" "),
  "section-xy-super-narrow": [
    "max-w-screen-2xl mx-auto",
    "px-1 md:px-2 lg:px-3 xl:px-4",
    "py-3 md:py-4 lg:py-6 xl:py-8",
  ].join(" "),
  "section-xy-ultra-narrow": [
    "max-w-screen-2xl mx-auto",
    "px-0 md:px-1 lg:px-2 xl:px-3",
    "py-3 md:py-4 lg:py-6 xl:py-8",
  ].join(" "),

  // 📦 Full-width spacing without width limits
  "full-x": "px-4 md:px-6 lg:px-8 xl:px-12",
  "full-y": "py-6 md:py-8 lg:py-12 xl:py-16",
  "full-xy": [
    "px-4 md:px-6 lg:px-8 xl:px-12",
    "py-6 md:py-8 lg:py-12 xl:py-16",
  ].join(" "),

  // 📐 Tight box for text blocks or forms
  "box-narrow": "mx-auto max-w-lg px-4 md:px-6 lg:px-8",
};

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [
        "rounded",
        "rounded-none",
        "rounded-sm",
        "rounded-md",
        "rounded-lg",
        "rounded-xl",
        "rounded-2xl",
        "rounded-3xl",
        "rounded-full",
        "rounded-box",
        "rounded-btn",
      ],
      shadow: [
        "shadow",
        "shadow-sm",
        "shadow-md",
        "shadow-lg",
        "shadow-xl",
        "shadow-2xl",
        "shadow-inner",
      ],
    },
  },
});

// Base className combiner
export function cn(...inputs) {
  return twMerge(clsx(...inputs));
}

export function cnWith({}) {
  const resolved = [];

  function resolveKeys(keys, presetMap, groupName) {
    const keyArray = typeof keys === "string" ? [keys] : (keys ?? []);
    for (const key of keyArray) {
      if (presetMap[key]) {
        resolved.push(presetMap[key]);
      } else if (process.env.NODE_ENV !== "production") {
        console.warn(`[cnWith] Invalid ${groupName} key: '${key}'`);
      }
    }
  }

  // resolveKeys(backgroundPresets)

  return cn(...base.filter(Boolean), ...resolved, ...override);
}

function resolveKeys() {
  const resolved = [];
  const tailwind = [];

  const prekeyArray = [
    "max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8 xl:px-12 card",
    "post-section",
  ];

  const keyArray =
    typeof prekeyArray === "string" ? [prekeyArray] : (prekeyArray ?? []);

  for (const key of keyArray) {
    resolved.push(...key.split(" "));
  }

  for (const key of resolved) {
    if (presetMap[key]) {
      tailwind.push(presetMap[key]);
    } else {
      tailwind.push(key);
    }
  }
  return tailwind;
}

function resolvePreset(presetMap = {}) {
  let resolved = {};

  Object.entries(presetMap).map(([key, value]) => {
    if (typeof value === "object") {
      resolved = { ...resolved, ...resolvePreset(value) };
    } else {
      resolved[key] = value;
    }
  });

  return resolved;
}

console.log(resolvePreset(presetMap));
