module.exports=[(()=>{"use strict";return["[project]/src/app/(en)/about/page.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AboutRoutePage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteNav$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/SiteNav.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteFooter$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/SiteFooter.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FaqSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/FaqSection.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnalyticsRegion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/AnalyticsRegion.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/about/AboutView.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeStory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/HomeStory.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/HomeProof.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/about.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seo.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
const SEO = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["seoFor"])('/about');
const metadata = {
    title: SEO.metaTitle,
    description: SEO.metaDescription,
    keywords: [
        SEO.focusKeyword,
        ...SEO.secondary
    ],
    alternates: {
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`,
        languages: {
            'x-default': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`,
            en: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`,
            'ar-SA': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/ar/about`
        }
    },
    openGraph: {
        type: 'website',
        url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`,
        title: SEO.metaTitle,
        description: SEO.metaDescription,
        images: [
            {
                url: '/images/og/og-global.jpg',
                width: 1200,
                height: 630,
                alt: 'About Absolute Solutions'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        images: [
            '/images/og/og-global.jpg'
        ]
    }
};
const aboutLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'AboutPage',
            name: SEO.metaTitle,
            description: SEO.metaDescription,
            url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`,
            isPartOf: {
                '@id': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/#website`
            },
            mainEntity: {
                '@id': `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/#organization`
            }
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'About Us',
                    item: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}/about`
                }
            ]
        }
    ]
};
function AboutRoutePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-screen bg-ink text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(aboutLd)
                }
            }, void 0, false, {
                fileName: "[project]/src/app/(en)/about/page.jsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnalyticsRegion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                contentGroup: "about",
                marketRegion: "global",
                serviceCategory: "company",
                pageLanguage: "en"
            }, void 0, false, {
                fileName: "[project]/src/app/(en)/about/page.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteNav$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                contactHref: "#contact",
                regionId: "global"
            }, void 0, false, {
                fileName: "[project]/src/app/(en)/about/page.jsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutHero"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutStory"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutMissionVision"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutPractices"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeStory$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Stats"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutValues"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$about$2f$AboutView$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AboutIso"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Certificates"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Offices"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$FaqSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        title: "About Absolute Solutions",
                        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].faqs,
                        contactHref: "#contact"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Contact"], {}, void 0, false, {
                        fileName: "[project]/src/app/(en)/about/page.jsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(en)/about/page.jsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteFooter$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                contactHref: "#contact",
                regionId: "global"
            }, void 0, false, {
                fileName: "[project]/src/app/(en)/about/page.jsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(en)/about/page.jsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/about/AboutView.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AboutHero",
    ()=>AboutHero,
    "AboutIso",
    ()=>AboutIso,
    "AboutMissionVision",
    ()=>AboutMissionVision,
    "AboutPractices",
    ()=>AboutPractices,
    "AboutStory",
    ()=>AboutStory,
    "AboutValues",
    ()=>AboutValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/about.js [app-rsc] (ecmascript)");
;
;
;
;
;
function AboutHero() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        className: "spotlight relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} relative`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Breadcrumb",
                    className: "reveal is-in mb-10 text-center text-[13px] text-white/45",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/",
                            className: "hover:text-white",
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mx-2",
                            children: "/"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-white/75",
                            children: "About Us"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 17,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-[1000px] text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal is-in",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].eyebrow
                            }, void 0, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "reveal is-in mt-7 text-[clamp(42px,6.8vw,96px)] font-medium leading-[0.98]",
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].titleStart,
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-brand",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].titleAccent
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 24,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "reveal is-in mx-auto mt-6 max-w-[720px] text-[17px] leading-[1.7] text-white/60",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].intro
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal is-in mt-9 flex flex-wrap justify-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#contact",
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BTN_PRIMARY"],
                                    children: "Request a Consultation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 28,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/compliance-certificates",
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BTN_GREY"],
                                    children: "Certifications & Accreditations"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
function AboutStory() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "history",
        className: "scroll-mt-24 bg-paper py-24 text-ink sm:py-32",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                tone: "light",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].storyEyebrow
                            }, void 0, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]",
                            style: {
                                '--d': '80ms'
                            },
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].storyHeading
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-5",
                    children: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].story.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "reveal text-[17px] leading-[1.8] text-ink/65",
                                style: {
                                    '--d': `${i * 70}ms`
                                },
                                children: p
                            }, i, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "reveal grid gap-3 pt-4 sm:grid-cols-3",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].milestones.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "rounded-[20px] bg-paper-2 p-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[28px] font-medium leading-none text-brand",
                                            children: m.value
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 62,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-[13.5px] leading-snug text-ink/60",
                                            children: m.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 63,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, m.label, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 61,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 44,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function AboutPractices() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        className: "bg-ink py-24 sm:py-32",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionHead"], {
                    eyebrow: "What we do",
                    title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "Cybersecurity is ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "all we do"
                            }, void 0, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 77,
                                columnNumber: 69
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 77,
                        columnNumber: 50
                    }, this),
                    size: "md"
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16 grid gap-4 lg:grid-cols-3",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].practices.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: p.href,
                            className: `reveal group flex flex-col rounded-[30px] border p-8 transition-colors duration-500 hover:border-brand/50 sm:p-10 ${i === 0 ? 'border-brand/30 bg-gradient-to-br from-brand/20 via-ink-2 to-ink-2' : 'border-white/[0.08] bg-ink-2'}`,
                            style: {
                                '--d': `${i * 90}ms`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-[12px] text-brand",
                                            children: [
                                                "0",
                                                i + 1
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 89,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowIcon"], {
                                            className: "text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 90,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 88,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-8 text-[28px] font-medium leading-tight",
                                    children: p.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 92,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-3 text-[15.5px] leading-[1.65] text-white/60",
                                    children: p.desc
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-6 flex flex-wrap gap-1.5",
                                    children: p.items.map((it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full bg-white/[0.05] px-3 py-1 text-[12.5px] text-white/70",
                                            children: it
                                        }, it, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 96,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 94,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, p.title, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 80,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 76,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
function AboutValues() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        className: "border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionHead"], {
                    eyebrow: "Why clients choose us",
                    title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "How we ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "work"
                            }, void 0, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 113,
                                columnNumber: 70
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 113,
                        columnNumber: 61
                    }, this),
                    size: "md"
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].values.map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal rounded-[24px] border border-white/[0.08] bg-ink p-7",
                            style: {
                                '--d': `${i * 70}ms`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[12px] text-brand",
                                    children: [
                                        "0",
                                        i + 1
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-5 text-[20px] font-medium leading-tight",
                                    children: v.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-[15px] leading-[1.6] text-white/55",
                                    children: v.desc
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 119,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, v.title, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 112,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
function AboutMissionVision() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        className: "bg-ink py-24 sm:py-32",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-4 lg:grid-cols-2`,
            children: [
                {
                    id: 'mission',
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].mission,
                    hot: true
                },
                {
                    id: 'vision',
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].vision
                }
            ].map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    id: b.id,
                    className: `reveal scroll-mt-28 rounded-[var(--radius-card)] p-8 sm:p-12 ${b.hot ? 'bg-brand text-white' : 'border border-white/[0.08] bg-ink-2'}`,
                    style: {
                        '--d': `${i * 90}ms`
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: `text-[12px] font-semibold uppercase tracking-[0.16em] ${b.hot ? 'text-white/70' : 'text-brand-soft'}`,
                            children: b.title
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 143,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-6 text-[clamp(22px,2.3vw,30px)] font-medium leading-[1.3]",
                            children: b.text
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "mt-8 grid gap-2.5",
                            children: b.points.map((pt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: `flex items-center gap-3 text-[15px] ${b.hot ? 'text-white/85' : 'text-white/70'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `h-1.5 w-1.5 shrink-0 rounded-full ${b.hot ? 'bg-white' : 'bg-brand'}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this),
                                        pt
                                    ]
                                }, pt, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 147,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, this)
                    ]
                }, b.id, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 137,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 132,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
function AboutIso() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "iso-certification",
        className: "scroll-mt-24 bg-paper py-20 text-ink sm:py-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-end lg:gap-20`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                tone: "light",
                                children: "ISO certified"
                            }, void 0, false, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 167,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "reveal mt-7 text-[clamp(32px,4.2vw,58px)] font-medium leading-[1.04]",
                            style: {
                                '--d': '80ms'
                            },
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].iso.title
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 169,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 165,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "reveal text-[17px] leading-[1.8] text-ink/65",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$about$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT"].iso.text
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 174,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/compliance-certificates",
                            className: `reveal mt-7 ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BTN_PRIMARY"]}`,
                            style: {
                                '--d': '120ms'
                            },
                            children: "View our certificates"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 164,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/HomeProof.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Certificates",
    ()=>Certificates,
    "Clients",
    ()=>Clients,
    "Contact",
    ()=>Contact,
    "Offices",
    ()=>Offices,
    "Reviews",
    ()=>Reviews
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Certificates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Certificates() from the server but Certificates is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeProof.jsx", "Certificates");
const Clients = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Clients() from the server but Clients is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeProof.jsx", "Clients");
const Contact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Contact() from the server but Contact is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeProof.jsx", "Contact");
const Offices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Offices() from the server but Offices is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeProof.jsx", "Offices");
const Reviews = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Reviews() from the server but Reviews is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeProof.jsx", "Reviews");
}),"[project]/src/components/home/HomeProof.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/home/HomeProof.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeProof$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/home/HomeStory.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Stats",
    ()=>Stats
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Stats() from the server but Stats is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/home/HomeStory.jsx", "Stats");
}),"[project]/src/components/home/HomeStory.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeStory$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/home/HomeStory.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeStory$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/ui/AnalyticsRegion.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ui/AnalyticsRegion.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/AnalyticsRegion.jsx", "default");
}),"[project]/src/components/ui/AnalyticsRegion.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnalyticsRegion$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ui/AnalyticsRegion.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$AnalyticsRegion$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/ui/DaybreakGlobe.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ui/DaybreakGlobe.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/DaybreakGlobe.jsx", "default");
}),"[project]/src/components/ui/DaybreakGlobe.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DaybreakGlobe$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ui/DaybreakGlobe.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DaybreakGlobe$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/ui/FaqSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FaqSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-rsc] (ecmascript)");
;
;
;
;
function FaqSection({ title, faqs, id = 'faq', contactHref = '#contact', withSchema = true }) {
    if (!faqs?.length) return null;
    const ld = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f)=>({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.a
                }
            }))
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: id,
        className: "bg-paper py-24 text-ink sm:py-32",
        children: [
            withSchema && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(ld)
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ui/FaqSection.jsx",
                lineNumber: 15,
                columnNumber: 22
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:sticky lg:top-28 lg:self-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                    tone: "light",
                                    children: "FAQ"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/FaqSection.jsx",
                                    lineNumber: 19,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                lineNumber: 18,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "reveal mt-7 text-[clamp(32px,4vw,56px)] font-medium leading-[1.04]",
                                style: {
                                    '--d': '80ms'
                                },
                                children: [
                                    title,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-ink/35",
                                        children: "questions, answered"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/FaqSection.jsx",
                                        lineNumber: 22,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "reveal mt-6 max-w-[380px] text-[16px] leading-[1.7] text-ink/55",
                                style: {
                                    '--d': '160ms'
                                },
                                children: "Can't find your answer? Our team in Riyadh is happy to help."
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowLink"], {
                                href: contactHref,
                                tone: "light",
                                className: "reveal mt-6",
                                children: "Ask our experts"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/FaqSection.jsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: faqs.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "reveal group rounded-[22px] bg-paper-2 px-6 py-5 open:bg-white open:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:px-8",
                                style: {
                                    '--d': `${Math.min(i, 4) * 60}ms`
                                },
                                ...i === 0 ? {
                                    open: true
                                } : {},
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        className: "flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-medium leading-[1.35] [&::-webkit-details-marker]:hidden",
                                        children: [
                                            f.q,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] text-white transition-transform duration-300 group-open:rotate-45 group-open:bg-brand",
                                                children: "+"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                                lineNumber: 41,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/FaqSection.jsx",
                                        lineNumber: 39,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 text-[15.5px] leading-[1.75] text-ink/65",
                                        children: f.a
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/FaqSection.jsx",
                                        lineNumber: 48,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, f.q, true, {
                                fileName: "[project]/src/components/ui/FaqSection.jsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/FaqSection.jsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/FaqSection.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/FaqSection.jsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/SiteFooter.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SiteFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/services.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/regions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DaybreakGlobe$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DaybreakGlobe.jsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const SERVICE_LINKS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SERVICES"].items.map((i)=>({
        label: i.short || i.label,
        href: i.href
    }));
const PRODUCT_LINKS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].items.map((i)=>({
        label: i.label,
        href: i.href
    }));
const INDUSTRY_LINKS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDUSTRIES"].items.map((i)=>({
        label: i.label,
        href: i.href
    }));
const COMPANY_LINKS = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ABOUT_MENU"].items.map((i)=>({
            label: i.label,
            href: i.href
        })),
    {
        label: 'Contact Us',
        href: '/contact'
    },
    {
        label: 'العربية (السعودية)',
        href: '/ar'
    }
];
function SocialIcon({ id }) {
    if (id === 'facebook') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            className: "h-4 w-4 fill-current",
            "aria-hidden": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 21,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SiteFooter.jsx",
            lineNumber: 20,
            columnNumber: 7
        }, this);
    }
    if (id === 'youtube') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            className: "h-4 w-4 fill-current",
            "aria-hidden": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M23 12c0-2.6-.3-4.3-.6-5.2-.3-.9-1-1.6-1.9-1.9C19.6 4.6 15.8 4.5 12 4.5s-7.6.1-8.5.4c-.9.3-1.6 1-1.9 1.9C1.3 7.7 1 9.4 1 12s.3 4.3.6 5.2c.3.9 1 1.6 1.9 1.9.9.3 4.7.4 8.5.4s7.6-.1 8.5-.4c.9-.3 1.6-1 1.9-1.9.3-.9.6-2.6.6-5.2ZM9.8 15.3V8.7L15.6 12l-5.8 3.3Z"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 28,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SiteFooter.jsx",
            lineNumber: 27,
            columnNumber: 7
        }, this);
    }
    if (id === 'linkedin') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            className: "h-4 w-4 fill-current",
            "aria-hidden": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM5 10h3.8v11H5V10Zm6 0h3.6v1.5h.1c.5-1 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21H19v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21H11V10Z"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SiteFooter.jsx",
            lineNumber: 34,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: "h-4 w-4 fill-current",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M18.2 2.25h3.3l-7.2 8.23 8.48 11.27h-6.64l-5.2-6.8-5.95 6.8H1.68l7.7-8.8L1.25 2.25h6.8l4.7 6.2 5.45-6.2Zm-1.16 17.5h1.83L7.08 4.13H5.12l11.92 15.62Z"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SiteFooter.jsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/SiteFooter.jsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
function SiteFooter({ contactHref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["QUOTE_HREF"], regionId = 'global' }) {
    const year = new Date().getFullYear();
    const region = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRegion"])(regionId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "relative overflow-hidden bg-ink text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} pb-20 pt-28 text-center sm:pt-36`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-6 text-[13px] font-medium uppercase tracking-[0.18em] text-white/45",
                        children: "Worried about your security posture?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mx-auto m-0 max-w-[900px] text-[clamp(44px,8vw,120px)] font-medium leading-[0.95]",
                        children: [
                            "Let's find the gaps ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-brand",
                                children: "first"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 59,
                                columnNumber: 36
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 flex flex-wrap justify-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: contactHref,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BTN_PRIMARY"],
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CTA_LABEL"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WHATSAPP_HREF"],
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BTN_GREY"],
                                children: "WhatsApp us"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTAINER"]} pb-10`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-12 border-t border-white/[0.08] pt-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr_1fr]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/images/Logo.webp",
                                        alt: "Absolute Solutions",
                                        width: 180,
                                        height: 45,
                                        decoding: "async",
                                        className: "h-9 w-auto brightness-[1.2] saturate-[1.25] sm:h-10"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 max-w-[320px] text-[15px] leading-relaxed text-white/70",
                                        children: "ISO 27001 certified cybersecurity company offering VAPT, SOC Management and the Raptor Eye platform since 2003."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 space-y-1.5 text-[15px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: `mailto:${region.email}`,
                                                className: "block text-white hover:text-brand-soft",
                                                children: region.email
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                                lineNumber: 91,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: region.phoneHref,
                                                className: "block text-white/75 hover:text-white",
                                                children: region.phone
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                                lineNumber: 94,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 flex flex-wrap items-center gap-2",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SOCIAL_LINKS"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: s.href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                "aria-label": s.label,
                                                title: s.label,
                                                className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition-colors hover:border-brand/60 hover:bg-brand hover:text-white",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(SocialIcon, {
                                                    id: s.id
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                                    lineNumber: 109,
                                                    columnNumber: 19
                                                }, this)
                                            }, s.id, false, {
                                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                                lineNumber: 100,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterCol, {
                                        title: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SERVICES"].label,
                                        links: SERVICE_LINKS
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 116,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterCol, {
                                        title: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].label,
                                        links: PRODUCT_LINKS
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterCol, {
                                title: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDUSTRIES"].label,
                                links: INDUSTRY_LINKS
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 119,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterCol, {
                                title: "Company",
                                links: COMPANY_LINKS
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(FooterCol, {
                                title: "Legal",
                                links: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LEGAL_LINKS"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 121,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OFFICES"].map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-[22px] border border-white/[0.08] bg-white/[0.02] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15px] font-medium text-white",
                                        children: o.country
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[12px] text-white/50",
                                        children: o.role
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-[13px] leading-relaxed text-white/65",
                                        children: o.address
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 129,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: o.phoneHref,
                                        className: "mt-3 block text-[13px] text-white/80 hover:text-white",
                                        children: o.phone
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `mailto:${o.email}`,
                                        className: "block text-[13px] text-white/80 hover:text-white",
                                        children: o.email
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 133,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, o.country, true, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 text-[13px] text-white/70 sm:flex-row sm:items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "© ",
                                    year,
                                    " Absolute Solutions. All rights reserved."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Legal",
                                className: "flex flex-wrap gap-x-5 gap-y-2",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LEGAL_LINKS"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: l.href,
                                        className: "transition-colors hover:text-white",
                                        children: l.label
                                    }, l.href, false, {
                                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                        lineNumber: 144,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COMPLIANCE_CERTIFICATES_URL"],
                                className: "transition-colors hover:text-white",
                                children: "ISO/IEC 27001:2022 · ISO 9001:2015 certified"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DaybreakGlobe$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                lang: "en",
                activeRegionId: regionId
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 156,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SiteFooter.jsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
function FooterCol({ title, links }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60",
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "space-y-2",
                children: links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: l.href,
                            ...l.external ? {
                                target: '_blank',
                                rel: 'noopener noreferrer'
                            } : {},
                            className: "text-[14px] leading-snug text-white/75 transition-colors hover:text-white",
                            children: l.label
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/SiteFooter.jsx",
                            lineNumber: 168,
                            columnNumber: 13
                        }, this)
                    }, l.label, false, {
                        fileName: "[project]/src/components/ui/SiteFooter.jsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteFooter.jsx",
                lineNumber: 165,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SiteFooter.jsx",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/SiteNav.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ui/SiteNav.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/SiteNav.jsx", "default");
}),"[project]/src/components/ui/SiteNav.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteNav$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ui/SiteNav.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SiteNav$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/ui/motion.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CountUp",
    ()=>CountUp,
    "RevealSection",
    ()=>RevealSection,
    "WordReveal",
    ()=>WordReveal,
    "useRevealGroup",
    ()=>useRevealGroup,
    "useScrollProgress",
    ()=>useScrollProgress,
    "useScrollScrub",
    ()=>useScrollScrub
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const CountUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call CountUp() from the server but CountUp is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "CountUp");
const RevealSection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call RevealSection() from the server but RevealSection is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "RevealSection");
const WordReveal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call WordReveal() from the server but WordReveal is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "WordReveal");
const useRevealGroup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useRevealGroup() from the server but useRevealGroup is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "useRevealGroup");
const useScrollProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useScrollProgress() from the server but useScrollProgress is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "useScrollProgress");
const useScrollScrub = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useScrollScrub() from the server but useScrollScrub is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ui/motion.jsx", "useScrollScrub");
}),"[project]/src/components/ui/motion.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/ui/primitives.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ArrowIcon",
    ()=>ArrowIcon,
    "ArrowLink",
    ()=>ArrowLink,
    "BTN_BASE",
    ()=>BTN_BASE,
    "BTN_DARK",
    ()=>BTN_DARK,
    "BTN_GREY",
    ()=>BTN_GREY,
    "BTN_OUTLINE_DARK",
    ()=>BTN_OUTLINE_DARK,
    "BTN_PRIMARY",
    ()=>BTN_PRIMARY,
    "CARD_DARK",
    ()=>CARD_DARK,
    "CARD_LIGHT",
    ()=>CARD_LIGHT,
    "CONTAINER",
    ()=>CONTAINER,
    "Eyebrow",
    ()=>Eyebrow,
    "SectionHead",
    ()=>SectionHead,
    "Stars",
    ()=>Stars
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
;
;
const CONTAINER = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10';
const BTN_BASE = 'inline-flex items-center justify-center gap-2 rounded-xl h-12 px-6 text-[15px] font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand whitespace-nowrap';
const BTN_PRIMARY = `${BTN_BASE} bg-brand text-white hover:bg-brand-hover hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(133,19,10,0.7)]`;
const BTN_GREY = `${BTN_BASE} bg-white/[0.08] text-white hover:bg-white/[0.14] border border-white/10`;
const BTN_DARK = `${BTN_BASE} bg-ink text-white hover:bg-ink-4`;
const BTN_OUTLINE_DARK = `${BTN_BASE} border border-ink/15 text-ink hover:border-ink/40`;
const CARD_DARK = 'rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2';
const CARD_LIGHT = 'rounded-[var(--radius-card)] border border-ink/[0.08] bg-white';
function Eyebrow({ children, tone = 'dark', className = '' }) {
    const isDark = tone === 'dark';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `relative inline-flex overflow-hidden rounded-full p-[1px] ${isDark ? 'bg-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]' : 'bg-ink/15 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)]'} ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "aspect-square w-[160%] min-w-[200px] shrink-0 animate-spin motion-reduce:animate-none",
                    style: {
                        animationDuration: '4s',
                        background: isDark ? 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, rgba(255,255,255,0.28) 285deg, rgba(255,255,255,0.95) 336deg, rgba(255,255,255,0.35) 352deg, transparent 360deg)' : 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, rgba(10,10,11,0.28) 285deg, rgba(133,19,10,0.95) 336deg, rgba(10,10,11,0.28) 352deg, transparent 360deg)'
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/primitives.jsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `relative z-10 inline-flex items-center rounded-full px-5 py-2 text-[14px] font-normal leading-none tracking-[-0.01em] ${isDark ? 'text-white' : 'text-ink'}`,
                style: {
                    backgroundImage: isDark ? 'linear-gradient(180deg, #2c2c31 0%, #1d1d21 55%, #141417 100%)' : 'linear-gradient(180deg, #ffffff 0%, #f4f4f6 100%)',
                    boxShadow: isDark ? 'inset 0 1px 0 rgba(255,255,255,0.12)' : 'inset 0 1px 0 rgba(255,255,255,0.95)'
                },
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/primitives.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
function SectionHead({ eyebrow, title, sub, tone = 'dark', align = 'center', size = 'lg', className = '', as: H = 'h2' }) {
    const sizes = {
        xl: 'text-[clamp(44px,8vw,112px)] leading-[0.98]',
        lg: 'text-[clamp(36px,5.4vw,76px)] leading-[1.02]',
        md: 'text-[clamp(30px,3.8vw,52px)] leading-[1.08]'
    };
    const center = align === 'center';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${center ? 'mx-auto text-center' : ''} max-w-[980px] ${className}`,
        children: [
            eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "reveal mb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                    tone: tone,
                    children: eyebrow
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/primitives.jsx",
                    lineNumber: 79,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 78,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(H, {
                className: `reveal m-0 font-medium ${sizes[size]} ${tone === 'dark' ? 'text-white' : 'text-ink'} [&_em]:text-brand`,
                style: {
                    '--d': '80ms'
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: `reveal mt-6 text-[17px] leading-[1.65] ${center ? 'mx-auto' : ''} max-w-[640px] ${tone === 'dark' ? 'text-white/55' : 'text-ink/55'}`,
                style: {
                    '--d': '160ms'
                },
                children: sub
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 89,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/primitives.jsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
function ArrowIcon({ className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 16 16",
        width: "14",
        height: "14",
        fill: "none",
        "aria-hidden": "true",
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 12 12 4M5.5 4H12v6.5",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/primitives.jsx",
            lineNumber: 105,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.jsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
function ArrowLink({ href, children, tone = 'dark', className = '', ...rest }) {
    const c = tone === 'dark' ? 'text-white hover:text-brand-soft' : 'text-ink hover:text-brand';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        className: `group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${c} ${className}`,
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "border-b border-current/30 pb-0.5",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ArrowIcon, {
                className: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/primitives.jsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
function Stars({ n = 5, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex gap-0.5 ${className}`,
        "aria-label": `${n} out of 5 stars`,
        children: [
            0,
            1,
            2,
            3,
            4
        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 20 20",
                width: "14",
                height: "14",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z",
                    fill: i < n ? 'currentColor' : 'none',
                    stroke: "currentColor",
                    strokeWidth: "1.2"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/primitives.jsx",
                    lineNumber: 126,
                    columnNumber: 11
                }, this)
            }, i, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 125,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/primitives.jsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
}),"[project]/src/data/about.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// About page content (/about): redesign, Dec 2026.
__turbopack_context__.s([
    "ABOUT",
    ()=>ABOUT
]);
const ABOUT = {
    eyebrow: 'About Absolute Solutions · Riyadh, since 2003',
    titleStart: 'The cybersecurity partner',
    titleAccent: 'enterprises trust',
    intro: 'Absolute Solutions is an ISO 27001 certified cybersecurity company headquartered in Riyadh. We assess, monitor and secure the systems organisations depend on, with VAPT, SOC Management and our own Raptor Eye platform.',
    storyEyebrow: 'Company history',
    storyHeading: 'Two decades of protecting what matters',
    story: [
        'Founded in Riyadh in 2003, Absolute Solutions grew up building and securing mission-critical systems for banks, government entities, healthcare providers and enterprises across Saudi Arabia.',
        'Today cybersecurity is everything we do: VAPT (vulnerability assessment and penetration testing) and SOC Management, delivered through a Security Operations Center powered by our own Raptor Eye platform.',
        'Our engineering center in Lahore and contact offices in the United States and Australia let us deliver assessments, monitoring and security programmes to clients worldwide, with the same certified processes.'
    ],
    milestones: [
        {
            value: '2003',
            label: 'Founded in Riyadh'
        },
        {
            value: 'ISO',
            label: '27001:2022 & 9001:2015 certified'
        },
        {
            value: '4',
            label: 'Offices in Saudi Arabia, Pakistan, USA & Australia'
        }
    ],
    mission: {
        title: 'Our Mission',
        text: 'To help organisations find and fix their security weaknesses before attackers do, and to watch over their systems around the clock, with certified processes, clear reporting and people who stay with them until the job is done.',
        points: [
            'Find vulnerabilities before attackers do',
            'Detect and respond to threats 24/7',
            'Make compliance evidence simple'
        ]
    },
    vision: {
        title: 'Our Vision',
        text: 'To be the most trusted cybersecurity partner in Saudi Arabia and the region, known for security testing and security operations that measurably reduce risk for every client we serve.',
        points: [
            'Trusted by regulated industries',
            'Built on our own Raptor Eye platform',
            'Local expertise, global standards'
        ]
    },
    iso: {
        title: 'ISO Certification',
        text: 'Absolute Solutions is certified to ISO/IEC 27001:2022 for information security management and ISO 9001:2015 for quality management. Every VAPT engagement and SOC service is delivered under these certified processes.'
    },
    practices: [
        {
            title: 'VAPT',
            desc: 'Vulnerability assessment and penetration testing for web apps, networks, cloud, Microsoft 365, mobile apps and APIs.',
            href: '/vapt',
            items: [
                'Vulnerability assessment',
                'Penetration testing',
                'Web, mobile & API',
                'Cloud & Microsoft 365'
            ]
        },
        {
            title: 'SOC Management',
            desc: 'A Security Operations Center that monitors, detects and responds around the clock.',
            href: '/soc-management',
            items: [
                'Managed SOC',
                '24/7 monitoring',
                'SIEM & XDR',
                'Incident response'
            ]
        },
        {
            title: 'Raptor Eye Platform',
            desc: 'Our own SIEM, SOAR and threat intelligence platform, the engine behind our SOC.',
            href: '/products/raptor-eye',
            items: [
                'SIEM',
                'SOAR',
                'Threat intelligence',
                'Compliance dashboards'
            ]
        }
    ],
    values: [
        {
            title: 'Certified processes',
            desc: 'ISO 27001 and ISO 9001 certified: we hold ourselves to the standards we help you meet.'
        },
        {
            title: 'Our own platform',
            desc: 'Raptor Eye SIEM & SOAR gives our SOC full control over detection and response.'
        },
        {
            title: 'Local regulation expertise',
            desc: 'Hands-on experience with NCA ECC, SAMA CSF and PDPL requirements in Saudi Arabia.'
        },
        {
            title: 'Fix-ready results',
            desc: 'Every finding comes with clear priorities and remediation steps, and a re-test.'
        }
    ],
    faqs: [
        {
            q: 'Where is Absolute Solutions based?',
            a: 'Our headquarters is on King Abdullah Road in Riyadh, Saudi Arabia. We also have an engineering center in Lahore, Pakistan, and contact offices in Naples, Florida (USA) and Parramatta, NSW (Australia).'
        },
        {
            q: 'How long has Absolute Solutions been in business?',
            a: 'Absolute Solutions was founded in Riyadh in 2003.'
        },
        {
            q: 'What certifications does Absolute Solutions hold?',
            a: 'We are certified to ISO/IEC 27001:2022 for information security management and ISO 9001:2015 for quality management.'
        },
        {
            q: 'What is Raptor Eye?',
            a: 'Raptor Eye is our own cybersecurity platform combining SIEM, SOAR, threat intelligence and compliance visibility. It powers our SOC services.'
        }
    ]
};
}),"[project]/src/data/regions.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Master regional configuration for Absolute Solutions multi-market architecture.
// Implements the Phase 1 strategy: Saudi-first (EN + AR), Pakistan core, Global niche,
// and US/AU office presence pages (with LocalBusiness strictly limited to permanently staffed offices).
__turbopack_context__.s([
    "COUNTRY_SLUGS",
    ()=>COUNTRY_SLUGS,
    "REGIONS",
    ()=>REGIONS,
    "REGION_BY_SLUG",
    ()=>REGION_BY_SLUG,
    "getRegion",
    ()=>getRegion,
    "getRegionBySlug",
    ()=>getRegionBySlug
]);
const REGIONS = {
    global: {
        id: 'global',
        slug: '',
        heroBg: '/images/bg-tower.webp',
        ogImage: '/images/og/og-global.jpg',
        locale: 'en',
        hreflang: 'x-default',
        dir: 'ltr',
        name: 'Global',
        shortLabel: 'Global',
        inPhrase: 'Worldwide',
        urlSuffix: '',
        isStaffedOffice: false,
        ctaMode: 'demo',
        primaryCtaLabel: 'Book a demo',
        secondaryCtaLabel: 'Request a proposal',
        responsePromise: 'Reply within 1 business day',
        consentText: 'I agree that Absolute Solutions may contact me regarding this enquiry in line with our privacy notice (CCPA / APP aligned).',
        email: 'salesksa@ab-sol.net',
        phone: '+966 50 825 0090',
        phoneHref: 'tel:+966508250090',
        whatsapp: '966508250090',
        whatsappText: 'Hello Absolute Solutions, I would like to book a demo.',
        demoHref: '#contact',
        areaServed: [
            'SA',
            'US',
            'AU',
            'GB',
            'PK'
        ],
        cities: [
            'Riyadh',
            'Naples (FL)',
            'Sydney',
            'Lahore'
        ],
        complianceNote: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery, built to help enterprises align with regional security and regulatory requirements.',
        leadMagnet: {
            title: 'IBM Maximo & Enterprise Modernization Checklist',
            desc: 'Step-by-step migration timeline, risk checklist and team model guide for enterprise IT leaders.',
            href: '/vapt'
        }
    },
    sa: {
        id: 'sa',
        slug: 'saudi-arabia',
        heroBg: '/images/bg-tower.webp',
        ogImage: '/images/og/og-sa.jpg',
        locale: 'en-SA',
        hreflang: 'en-SA',
        dir: 'ltr',
        name: 'Saudi Arabia',
        shortLabel: 'KSA',
        inPhrase: 'in Saudi Arabia',
        urlSuffix: '-in-saudi-arabia',
        isStaffedOffice: true,
        ctaMode: 'whatsapp',
        primaryCtaLabel: 'Chat on WhatsApp',
        secondaryCtaLabel: 'Request a quote',
        responsePromise: 'Reply within 2 business hours (Sun-Thu)',
        consentText: 'I agree to Absolute Solutions processing my enquiry in accordance with the Saudi Personal Data Protection Law (PDPL).',
        email: 'salesksa@ab-sol.net',
        phone: '+966 50 825 0090',
        phoneHref: 'tel:+966508250090',
        whatsapp: '966508250090',
        whatsappText: 'Hello Absolute Solutions Riyadh team, I would like to request a quote.',
        areaServed: [
            'SA'
        ],
        cities: [
            'Riyadh',
            'Jeddah',
            'Dammam',
            'Al Khobar'
        ],
        office: {
            name: 'Absolute Solutions | Riyadh Headquarters',
            streetAddress: 'King Abdullah Road, Exit 10, P.O. Box 7021',
            postalCode: '12482',
            addressLocality: 'Riyadh',
            addressCountry: 'SA',
            fullAddress: 'King Abdullah Road, Exit 10, P.O. Box 7021, Code 12482, Riyadh, Saudi Arabia.',
            img: '/images/about/riyadh-office.webp'
        },
        complianceNote: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified. Engineered to help Saudi organisations align with NCA ECC, SAMA CSF and PDPL requirements.',
        leadMagnet: {
            title: 'NCA ECC Controls Checklist',
            desc: 'Practical compliance guide covering e-invoicing integration and cybersecurity controls for Saudi organisations.',
            href: '/vapt'
        }
    },
    ar: {
        id: 'ar',
        slug: 'ar',
        heroBg: '/images/bg-tower.webp',
        ogImage: '/images/og/og-sa.jpg',
        locale: 'ar-SA',
        hreflang: 'ar-SA',
        dir: 'rtl',
        name: 'المملكة العربية السعودية',
        shortLabel: 'العربية',
        inPhrase: 'في السعودية',
        urlSuffix: '',
        isStaffedOffice: true,
        ctaMode: 'whatsapp',
        primaryCtaLabel: 'تواصل عبر واتساب',
        secondaryCtaLabel: 'اطلب عرض سعر',
        responsePromise: 'الرد خلال ساعتي عمل (الأحد إلى الخميس)',
        consentText: 'أوافق على قيام شركة Absolute Solutions بالتواصل معي بخصوص هذا الطلب وفقاً لنظام حماية البيانات الشخصية السعودي (PDPL).',
        email: 'salesksa@ab-sol.net',
        phone: '+966 50 825 0090',
        phoneHref: 'tel:+966508250090',
        whatsapp: '966508250090',
        whatsappText: 'السلام عليكم فريق Absolute Solutions بالرياض، أرغب في الاستفسار وطلب عرض سعر.',
        areaServed: [
            'SA'
        ],
        cities: [
            'الرياض',
            'جدة',
            'الدمام',
            'الخبر'
        ],
        office: {
            name: 'Absolute Solutions | المقر الرئيسي بالرياض',
            streetAddress: 'طريق الملك عبدالله، مخرج 10، ص.ب 7021',
            postalCode: '12482',
            addressLocality: 'الرياض',
            addressCountry: 'SA',
            fullAddress: 'طريق الملك عبدالله، مخرج 10، ص.ب 7021، الرمز البريدي 12482، الرياض، المملكة العربية السعودية.',
            img: '/images/about/riyadh-office.webp'
        },
        complianceNote: 'معتمدون وفق ISO/IEC 27001:2022 و ISO 9001:2015، خدمات أمن سيبراني تساعد الجهات في السعودية على التوافق مع ضوابط الأمن السيبراني (NCA ECC)، وإطار ساما، ونظام حماية البيانات الشخصية.',
        leadMagnet: {
            title: 'دليل الامتثال لضوابط الأمن السيبراني الأساسية (NCA ECC)',
            desc: 'خطوات عملية لتقييم الجاهزية وسد الفجوات في ضوابط الهيئة الوطنية للأمن السيبراني.',
            href: '/ar'
        }
    },
    pk: {
        id: 'pk',
        slug: 'pakistan',
        heroBg: '/hero-images/hero-bg-towers/haly-tower.webp',
        ogImage: '/images/og/og-pk.jpg',
        locale: 'en-PK',
        hreflang: 'en-PK',
        dir: 'ltr',
        name: 'Pakistan',
        shortLabel: 'Pakistan',
        inPhrase: 'in Pakistan',
        urlSuffix: '-in-pakistan',
        isStaffedOffice: true,
        ctaMode: 'whatsapp',
        primaryCtaLabel: 'Chat on WhatsApp',
        secondaryCtaLabel: 'Request a quote',
        responsePromise: 'Reply within 2 business hours (Mon-Sat)',
        consentText: 'I agree that Absolute Solutions may contact me regarding this enquiry in accordance with our privacy policy.',
        email: 'salespk@ab-sol.net',
        phone: '+92 322 884 4013',
        phoneHref: 'tel:+923228844013',
        whatsapp: '923228844013',
        whatsappText: 'Hello Absolute Solutions Lahore team, I would like to discuss a software project.',
        areaServed: [
            'PK'
        ],
        cities: [
            'Lahore',
            'Karachi',
            'Islamabad',
            'Faisalabad'
        ],
        office: {
            name: 'Absolute Solutions | Lahore Engineering Center',
            streetAddress: '902-B, Haly Tower, Block R, DHA Phase 6',
            postalCode: '54792',
            addressLocality: 'Lahore',
            addressCountry: 'PK',
            fullAddress: '902-B, Haly Tower, Block R, DHA Phase 6, Lahore, Pakistan.',
            img: '/images/Haly Tower.jpg'
        },
        complianceNote: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified Lahore engineering center, delivering VAPT, SOC engineering and cybersecurity services for clients across Pakistan and worldwide.',
        leadMagnet: {
            title: 'Offshore QA & Software Testing Cost Guide',
            desc: 'Rates, team models and ROI for outsourced QA and software testing.',
            href: '/vapt'
        }
    },
    us: {
        id: 'us',
        slug: 'usa',
        heroBg: '/hero-images/hero-bg-towers/tamiami-trail.webp',
        ogImage: '/images/og/og-us.jpg',
        locale: 'en-US',
        hreflang: 'en-US',
        dir: 'ltr',
        name: 'United States',
        shortLabel: 'USA',
        inPhrase: 'in the USA',
        urlSuffix: '-in-usa',
        isStaffedOffice: false,
        ctaMode: 'demo',
        primaryCtaLabel: 'Book a demo',
        secondaryCtaLabel: 'Request a proposal',
        responsePromise: 'Reply within 1 business day (EST)',
        consentText: 'I agree that Absolute Solutions may contact me regarding this enquiry in line with our privacy notice (CCPA aligned).',
        email: 'salesusa@ab-sol.net',
        phone: '+1 (470) 233-5507',
        phoneHref: 'tel:+14702335507',
        whatsapp: '966508250090',
        whatsappText: 'Hello Absolute Solutions US team, I would like to book a technical demo.',
        demoHref: '#contact',
        areaServed: [
            'US'
        ],
        cities: [
            'Naples (FL)',
            'Miami',
            'New York',
            'Austin'
        ],
        office: {
            name: 'Absolute Solutions | US Contact Office (Naples, FL)',
            streetAddress: '4850 Tamiami Trail North, Suite 301',
            postalCode: '34103',
            addressLocality: 'Naples, FL',
            addressCountry: 'US',
            fullAddress: '4850 Tamiami Trail North, Suite 301, Naples, FL 34103, USA.',
            img: '/images/Venture X Naples (Tamiami Trail North).jpg'
        },
        complianceNote: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering teams supporting US enterprises on IBM Maximo, IBM MQ/WebSphere, QA automation and dedicated AI development.',
        leadMagnet: {
            title: 'IBM Maximo to MAS Migration & Offshore QA Guide',
            desc: 'Cost models, time-zone overlap patterns and technical checklists for US engineering leaders.',
            href: '/vapt'
        }
    },
    au: {
        id: 'au',
        slug: 'australia',
        heroBg: '/hero-images/hero-bg-towers/australia-post-parramatta.webp',
        ogImage: '/images/og/og-au.jpg',
        locale: 'en-AU',
        hreflang: 'en-AU',
        dir: 'ltr',
        name: 'Australia',
        shortLabel: 'Australia',
        inPhrase: 'in Australia',
        urlSuffix: '-in-australia',
        isStaffedOffice: false,
        ctaMode: 'demo',
        primaryCtaLabel: 'Book a demo',
        secondaryCtaLabel: 'Request a proposal',
        responsePromise: 'Reply within 1 business day (AEST)',
        consentText: 'I agree that Absolute Solutions may contact me regarding this enquiry in line with the Australian Privacy Principles (APP).',
        email: 'salesaus@ab-sol.net',
        phone: '+61 2 8107 0923',
        phoneHref: 'tel:+61281070923',
        whatsapp: '966508250090',
        whatsappText: 'Hello Absolute Solutions Australia team, I would like to book a demo.',
        demoHref: '#contact',
        areaServed: [
            'AU'
        ],
        cities: [
            'Sydney',
            'Melbourne',
            'Brisbane',
            'Perth'
        ],
        office: {
            name: 'Absolute Solutions | Australia Contact Desk (Parramatta)',
            streetAddress: 'Parcel Collect 10016 58835, 57-59 Macquarie Street',
            postalCode: '2150',
            addressLocality: 'Parramatta NSW',
            addressCountry: 'AU',
            fullAddress: 'Parcel Collect 10016 58835, 57-59 Macquarie Street, Parramatta NSW 2150, Australia.',
            img: '/images/Australia Post (Parramatta CBD Post Office).jpg'
        },
        complianceNote: 'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery teams supporting Australian organisations with IBM middleware, QA testing, AI engineering and cybersecurity.',
        leadMagnet: {
            title: 'Offshore QA & IBM Integration Guide for APAC Teams',
            desc: 'How Australian enterprises scale IBM Maximo, IBM MQ and automated testing with overlapping engineering hours.',
            href: '/vapt'
        }
    }
};
const COUNTRY_SLUGS = [
    'saudi-arabia',
    'pakistan',
    'usa',
    'australia'
];
const REGION_BY_SLUG = {
    'saudi-arabia': REGIONS.sa,
    pakistan: REGIONS.pk,
    usa: REGIONS.us,
    australia: REGIONS.au
};
function getRegion(id) {
    return REGIONS[id] || REGIONS.global;
}
function getRegionBySlug(slug) {
    return REGION_BY_SLUG[slug] || null;
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/(en)/about/page.jsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/(en)/about/page.jsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__05g9qzzv209fj._.js.map