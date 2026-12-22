module.exports=[(()=>{"use strict";return["[project]/src/components/home/HomeHero.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomeHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/home.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/services.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/homepage.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const easeSmooth = (t)=>t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const clamp = (v, min, max)=>Math.min(max, Math.max(min, v));
const FOCUS_ORIGINS = [
    {
        x: -1,
        y: 0,
        rot: -3.5
    },
    {
        x: 0,
        y: 1,
        rot: 0
    },
    {
        x: 1,
        y: 0,
        rot: 3.5
    }
];
const HERO_PARALLAX_ITEMS = [
    {
        src: '/hero-images/icon4/icon5.svg',
        width: 135,
        height: 135,
        speed: 0.28,
        className: 'left-3 top-[195px] w-[124px] xl:left-5 xl:top-[185px] xl:w-[148px]'
    },
    {
        src: '/hero-images/icon4/icon6.svg',
        width: 73,
        height: 55,
        speed: 0.18,
        className: 'left-[86px] top-[360px] w-[62px] opacity-85 xl:left-[124px] xl:top-[368px] xl:w-[70px]'
    },
    {
        src: '/hero-images/icon4/icon3.svg',
        width: 277,
        height: 151,
        speed: 0.38,
        className: 'left-2 top-[470px] w-[205px] xl:left-4 xl:top-[490px] xl:w-[250px]'
    },
    {
        src: '/hero-images/icon4/icon1.svg',
        width: 233,
        height: 181,
        speed: 0.32,
        className: 'right-2 top-[385px] w-[180px] xl:right-4 xl:top-[415px] xl:w-[215px]'
    }
];
const BARS = [
    38,
    52,
    44,
    66,
    58,
    74,
    61,
    82,
    70,
    88,
    76,
    92
];
const EVENTS = [
    {
        t: '09:42',
        label: 'Critical SQL injection fixed: re-test passed',
        tone: 'bg-brand'
    },
    {
        t: '09:37',
        label: 'API security test finished: 0 critical',
        tone: 'bg-white'
    },
    {
        t: '09:31',
        label: 'Gray-box web application test started',
        tone: 'bg-white/40'
    },
    {
        t: '09:18',
        label: 'Cloud VAPT: public S3 bucket closed',
        tone: 'bg-white'
    }
];
const FINDINGS = [
    {
        sev: 'Critical',
        n: 0,
        w: '4%',
        tone: 'bg-brand'
    },
    {
        sev: 'High',
        n: 2,
        w: '22%',
        tone: 'bg-brand-soft'
    },
    {
        sev: 'Medium',
        n: 5,
        w: '48%',
        tone: 'bg-white/70'
    },
    {
        sev: 'Low',
        n: 9,
        w: '82%',
        tone: 'bg-white/30'
    }
];
const SURFACES = [
    'Web',
    'Mobile',
    'Network',
    'API',
    'Cloud'
];
/** VAPT-style security console used as the hero visual. Decorative only. */ function Console({ barRefs }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overflow-hidden rounded-[26px] border border-white/10 bg-[#0f0f11] shadow-[0_32px_80px_-28px_rgba(0,0,0,0.95)]",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-2.5 w-2.5 rounded-full bg-white/15"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-2.5 w-2.5 rounded-full bg-white/15"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-2.5 w-2.5 rounded-full bg-white/15"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ml-3 text-[13px] font-medium text-white/80",
                                children: "Security console · VAPT"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden gap-1 sm:flex",
                        children: [
                            'Overview',
                            'VAPT',
                            'SOC',
                            'Compliance'
                        ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `rounded-full px-3 py-1 text-[11px] ${t === 'VAPT' ? 'bg-white text-ink' : 'text-white/45'}`,
                                children: t
                            }, t, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-brand/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-soft",
                        children: "Testing"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeHero.jsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 p-4 sm:grid-cols-[1fr_1.6fr] sm:p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-3 sm:grid-cols-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-white/45",
                                        children: "Security score · after re-test"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-[28px] font-medium leading-none text-white",
                                        children: [
                                            "96",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[14px] text-white/40",
                                                children: "/100"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 98,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-[11px] text-brand-soft",
                                        children: "↑ from 61 before VAPT"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-white/45",
                                        children: "Open findings by severity"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 105,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-2.5 space-y-1.5",
                                        children: FINDINGS.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-center gap-2 text-[11px]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-[52px] text-white/60",
                                                        children: f.sev
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                                        lineNumber: 109,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `block h-full rounded-full ${f.tone}`,
                                                            style: {
                                                                width: f.w
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/HomeHero.jsx",
                                                            lineNumber: 111,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                                        lineNumber: 110,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-4 text-right font-medium text-white",
                                                        children: f.n
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                                        lineNumber: 113,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, f.sev, true, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 108,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 106,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 sm:block",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-white/45",
                                        children: "Attack surfaces tested"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 121,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-[22px] font-medium leading-none text-white",
                                        children: [
                                            "5",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[13px] text-white/40",
                                                children: "/5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 123,
                                                columnNumber: 16
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2.5 flex flex-wrap gap-1",
                                        children: SURFACES.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-white/70",
                                                children: x
                                            }, x, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 127,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[12px] text-white/60",
                                        children: "Vulnerabilities fixed · last 12 months"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[12px] text-white/40",
                                        children: "OWASP · PTES · NIST"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 flex h-[130px] items-end gap-1.5 sm:h-[150px]",
                                children: BARS.map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        ref: (el)=>{
                                            barRefs.current[i] = el;
                                        },
                                        className: `flex-1 origin-bottom rounded-t-md will-change-transform ${i === BARS.length - 1 ? 'bg-brand' : i % 3 === 0 ? 'bg-white/80' : 'bg-white/20'}`,
                                        style: {
                                            height: `${h}%`,
                                            transform: 'scaleY(0.22)'
                                        }
                                    }, i, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-4 hidden space-y-2 sm:block",
                                children: EVENTS.map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-3 text-[12px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-10 text-white/35",
                                                children: e.t
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 157,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `h-1.5 w-1.5 rounded-full ${e.tone}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 158,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-white/75",
                                                children: e.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                                lineNumber: 159,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, e.label, true, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 156,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeHero.jsx",
                lineNumber: 92,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeHero.jsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
function Chip({ className = '', children, style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "aria-hidden": "true",
        className: `absolute z-10 hidden rounded-2xl px-4 py-2.5 text-[13px] font-medium shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] md:inline-block ${className}`,
        style: style,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeHero.jsx",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
function FocusCards() {
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const onProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((p)=>{
        const mobile = window.innerWidth < 768;
        const dx = mobile ? 34 : 96;
        const dy = mobile ? 40 : 88;
        FOCUS_ORIGINS.forEach((origin, i)=>{
            const el = cardRefs.current[i];
            if (!el) return;
            // Center card leads gently from bottom-center while left & right glide in symmetrically
            const raw = i === 1 ? clamp(p / 0.88, 0, 1) : clamp((p - 0.08) / 0.92, 0, 1);
            const local = easeSmooth(raw);
            const rest = 1 - local;
            el.style.transform = `translate3d(${(origin.x * dx * rest).toFixed(1)}px, ${(origin.y * dy * rest).toFixed(1)}px, 0) rotate(${(origin.rot * rest).toFixed(2)}deg) scale(${(0.93 + 0.07 * local).toFixed(4)})`;
            el.style.opacity = (0.18 + 0.82 * local).toFixed(3);
        });
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollScrub"])(gridRef, onProgress, {
        start: 0.92,
        end: 0.22
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative overflow-x-clip pb-10 pt-24 sm:pt-32",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: gridRef,
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-4 md:grid-cols-3`,
            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SEO_SLIDES"].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    ref: (el)=>{
                        cardRefs.current[i] = el;
                    },
                    className: "flex flex-col rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 will-change-transform transition-colors duration-300 hover:border-white/20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[13px] font-medium text-brand-soft",
                            children: String(i + 1).padStart(2, '0')
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 215,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-white/40",
                            children: s.badge
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "mt-3 text-[24px] font-medium leading-[1.2] text-white",
                            children: s.heading
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 217,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 text-[15px] leading-[1.7] text-white/55",
                            children: s.seoParagraph
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 218,
                            columnNumber: 13
                        }, this),
                        s.href && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: s.href,
                            className: "mt-auto pt-6 text-[14px] font-medium text-brand-soft hover:text-white",
                            children: "Learn more →"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 220,
                            columnNumber: 15
                        }, this)
                    ]
                }, s.heading, true, {
                    fileName: "[project]/src/components/home/HomeHero.jsx",
                    lineNumber: 208,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeHero.jsx",
            lineNumber: 206,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeHero.jsx",
        lineNumber: 205,
        columnNumber: 5
    }, this);
}
function HomeHero() {
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const consoleTiltRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const parallaxRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const barRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Single GPU-only scroll loop (zero React re-renders, zero layout reflows).
    // Frame-locked to native/Lenis scroll so parallax widgets, console tilt, and chart bars glide smoothly.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            if (consoleTiltRef.current) {
                consoleTiltRef.current.style.transform = 'rotateX(0deg) scale(1)';
            }
            barRefs.current.forEach((bar)=>{
                if (bar) bar.style.transform = 'scaleY(1)';
            });
            return undefined;
        }
        let rafId = 0;
        const update = ()=>{
            rafId = 0;
            const y = window.scrollY;
            const clampedY = Math.min(Math.max(y, 0), 1200);
            // 1. Floating left/right hero widgets smoothly glide upward on scroll
            for(let i = 0; i < HERO_PARALLAX_ITEMS.length; i += 1){
                const el = parallaxRefs.current[i];
                if (el) {
                    el.style.transform = `translate3d(0, ${-(clampedY * HERO_PARALLAX_ITEMS[i].speed).toFixed(1)}px, 0)`;
                }
            }
            // 2. Console 3D tilt + bar chart scroll progress (0 -> 1 on scroll down, 1 -> 0 on scroll up)
            const stage = stageRef.current;
            if (stage) {
                const r = stage.getBoundingClientRect();
                const vh = window.innerHeight;
                const total = r.height + vh * 0.8;
                const p = Math.min(1, Math.max(0, (vh - r.top) / total));
                if (consoleTiltRef.current) {
                    const tilt = Math.max(0, 22 - p * 44);
                    const scale = 0.9 + Math.min(1, p * 2) * 0.1;
                    consoleTiltRef.current.style.transform = `rotateX(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                }
                // 3. Staggered GPU scaleY on the 12 bars: grows tall on scroll down, shrinks smoothly on scroll up
                const barProgress = Math.min(1, Math.max(0, (p - 0.16) / 0.56));
                const count = BARS.length;
                for(let i = 0; i < count; i += 1){
                    const bar = barRefs.current[i];
                    if (bar) {
                        const stagger = i / (count - 1) * 0.26;
                        const local = Math.min(1, Math.max(0, (barProgress - stagger) / 0.74));
                        const eased = 1 - Math.pow(1 - local, 3);
                        const sy = 0.18 + 0.82 * eased;
                        bar.style.transform = `scaleY(${sy.toFixed(4)})`;
                    }
                }
            }
        };
        const onScroll = ()=>{
            if (!rafId) rafId = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        window.addEventListener('resize', onScroll, {
            passive: true
        });
        return ()=>{
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
                id: "home",
                className: "relative overflow-hidden pt-36 sm:pt-44",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden select-none lg:block",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative mx-auto h-full w-full max-w-[1440px]",
                            children: HERO_PARALLAX_ITEMS.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: (el)=>{
                                        parallaxRefs.current[idx] = el;
                                    },
                                    className: `absolute will-change-transform ${item.className}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: item.src,
                                        alt: "",
                                        width: item.width,
                                        height: item.height,
                                        decoding: "async",
                                        className: "block h-auto w-full"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 327,
                                        columnNumber: 17
                                    }, this)
                                }, item.src, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 320,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 318,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 314,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-x-0 top-0 z-0 h-[800px] overflow-hidden select-none [contain:layout_style_paint] sm:h-[900px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/bg-tower.webp",
                                alt: "",
                                width: 1440,
                                height: 804,
                                decoding: "async",
                                fetchPriority: "high",
                                className: "absolute left-1/2 top-24 h-auto w-[115%] min-w-[760px] max-w-[1440px] -translate-x-1/2 object-contain opacity-[0.74] sm:top-16 sm:w-full sm:opacity-[0.8]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 345,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0",
                                style: {
                                    background: [
                                        'linear-gradient(180deg, rgba(10,10,11,0.72) 0%, rgba(10,10,11,0.16) 22%, rgba(10,10,11,0.16) 58%, rgba(10,10,11,0.86) 84%, #0a0a0b 100%)',
                                        'linear-gradient(90deg, #0a0a0b 0%, #0a0a0b 12%, rgba(10,10,11,0.65) 22%, transparent 34%, transparent 66%, rgba(10,10,11,0.65) 78%, #0a0a0b 88%, #0a0a0b 100%)'
                                    ].join(', ')
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 354,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute left-1/2 top-[-260px] z-[1] h-[620px] w-[1100px] -translate-x-1/2 rounded-full",
                        style: {
                            background: 'radial-gradient(closest-side, rgba(133,19,10,0.05), transparent)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 366,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} relative z-10 text-center`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal is-in",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].eyebrow
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 375,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 374,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "reveal is-in mx-auto mt-7 max-w-[1100px] text-[clamp(46px,8.6vw,128px)] font-medium leading-[0.95] text-white",
                                style: {
                                    '--d': '80ms'
                                },
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].titleStart,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-brand",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].titleAccent
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 381,
                                        columnNumber: 36
                                    }, this),
                                    " ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].titleEnd
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 377,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "reveal is-in mx-auto mt-7 max-w-[620px] text-[17px] leading-[1.65] text-white/65 sm:text-[19px]",
                                style: {
                                    '--d': '160ms'
                                },
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].intro
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 383,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal is-in mt-10 flex flex-wrap justify-center gap-3",
                                style: {
                                    '--d': '240ms'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#contact",
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BTN_PRIMARY"],
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$homepage$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_HERO"].primaryCta
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 387,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WHATSAPP_HREF"],
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BTN_GREY"],
                                        children: "Book a call"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHero.jsx",
                                        lineNumber: 390,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHero.jsx",
                                lineNumber: 386,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 373,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: stageRef,
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} relative z-10 mt-16 sm:mt-24`,
                        style: {
                            perspective: '1600px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: consoleTiltRef,
                            className: "relative mx-auto max-w-[1060px] will-change-transform",
                            style: {
                                transform: 'rotateX(12deg) scale(0.95)',
                                transformOrigin: '50% 100%'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                    className: "-left-6 top-10 animate-float bg-brand text-white",
                                    children: "NCA ECC aligned"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 403,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                    className: "-right-8 top-24 animate-float-slow bg-white text-ink",
                                    style: {
                                        animationDelay: '-2s'
                                    },
                                    children: "ISO 27001:2022"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 404,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                    className: "-left-8 -bottom-5 animate-float-slow border border-white/10 bg-ink-4 text-white",
                                    style: {
                                        animationDelay: '-4s'
                                    },
                                    children: "Black · Gray · White-box"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 407,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chip, {
                                    className: "-right-4 -bottom-5 animate-float bg-[#f6dcd7] text-brand-deep",
                                    style: {
                                        animationDelay: '-1s'
                                    },
                                    children: "VAPT certificate issued ✓"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 410,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Console, {
                                    barRefs: barRefs
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHero.jsx",
                                    lineNumber: 413,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomeHero.jsx",
                            lineNumber: 398,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHero.jsx",
                        lineNumber: 397,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeHero.jsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FocusCards, {}, void 0, false, {
                fileName: "[project]/src/components/home/HomeHero.jsx",
                lineNumber: 419,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeHero.jsx",
        lineNumber: 311,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/HomeProof.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/home.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ContactForm$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ContactForm.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$CertificateGallery$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/CertificateGallery.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
function LogoTile({ logo, i }) {
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "reveal flex aspect-[16/10] items-center justify-center rounded-[22px] border border-ink/[0.08] bg-white p-6 transition-colors duration-300 hover:border-ink/20",
        style: {
            '--d': `${i % 5 * 60}ms`
        },
        children: failed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[15px] font-semibold tracking-wide text-ink/60",
            children: logo.fallback || logo.name
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 19,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: logo.img,
            alt: logo.name,
            loading: "lazy",
            decoding: "async",
            onError: ()=>setFailed(true),
            className: "max-h-12 w-auto max-w-[70%] object-contain opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 21,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
function Clients() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
        className: "bg-paper pb-24 pt-28 text-ink sm:pt-36",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionHead"], {
                    tone: "light",
                    size: "md",
                    title: "Trusted by enterprises and technology partners across the region"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TRUST_LOGOS"].map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoTile, {
                            logo: l,
                            i: i
                        }, l.name, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 46,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16 flex flex-col items-center gap-6 border-t border-ink/[0.08] pt-12 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[13px] font-medium uppercase tracking-[0.16em] text-ink/45",
                            children: "Certified partner across cloud, security & enterprise platforms"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center justify-center gap-x-12 gap-y-6",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PARTNERS"].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: p.img,
                                    alt: p.name,
                                    loading: "lazy",
                                    className: "h-9 w-auto object-contain opacity-75 grayscale"
                                }, p.name, false, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 55,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 38,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
function Certificates() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "certificates",
        className: "py-28 sm:py-40",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionHead"], {
                    eyebrow: "Compliance & certifications",
                    title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "Our compliance ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white/35",
                                children: "& global certificates"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 72,
                                columnNumber: 30
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeProof.jsx",
                        lineNumber: 71,
                        columnNumber: 13
                    }, this),
                    sub: "Our commitment to excellence, security, and quality is validated by international standards."
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$CertificateGallery$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        lang: "en",
                        tone: "dark"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeProof.jsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 67,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function Reviews() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "google-reviews",
        className: "pb-28 sm:pb-40",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "reveal lg:sticky lg:top-28 lg:self-start",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Eyebrow"], {
                            children: "Google reviews"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-8 text-[120px] font-medium leading-none tracking-[-0.06em] text-white",
                            children: "4.4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Stars"], {
                            n: 5,
                            className: "mt-3 text-brand"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 text-[15px] text-white/50",
                            children: "Based on 14 Google reviews"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-6 text-[20px] leading-snug text-white/85",
                            children: "What global clients say about our offshore software development services."
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArrowLink"], {
                            href: "https://www.google.com/maps/search/Absolute+Solutions+Riyadh",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "mt-7",
                            children: "Read all reviews on Google"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 90,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "columns-1 gap-4 sm:columns-2",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOOGLE_REVIEWS"].map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                            className: "reveal mb-4 break-inside-avoid rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7",
                            style: {
                                '--d': `${i % 2 * 100}ms`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Stars"], {
                                    n: r.stars,
                                    className: "text-brand"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                    className: "mt-5 text-[18px] leading-[1.5] text-white/90",
                                    children: [
                                        "“",
                                        r.text,
                                        "”"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                    className: "mt-6 flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-semibold text-white",
                                            style: {
                                                background: r.color
                                            },
                                            "aria-hidden": "true",
                                            children: r.name.trim().split(/\s+/).map((w)=>w[0]).slice(0, 2).join('').toUpperCase()
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 110,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block text-[15px] font-medium text-white",
                                                    children: r.name.trim()
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                                    lineNumber: 118,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block text-[13px] text-white/40",
                                                    children: [
                                                        r.meta,
                                                        " · ",
                                                        r.time
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                                    lineNumber: 119,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 117,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 109,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, r.name, true, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 102,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 89,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
function Offices() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "offices",
        className: "pb-28 sm:pb-40",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionHead"], {
                    eyebrow: "Our offices",
                    size: "md",
                    title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "Global presence, local expertise: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white/35",
                                children: "4 offices across 3 continents"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 142,
                                columnNumber: 49
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeProof.jsx",
                        lineNumber: 141,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OFFICES"].map((o, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "reveal group overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2",
                            style: {
                                '--d': `${i * 80}ms`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative aspect-[4/3] overflow-hidden bg-ink-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: o.img,
                                            alt: `${o.role}`,
                                            loading: "lazy",
                                            decoding: "async",
                                            className: "h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 154,
                                            columnNumber: 17
                                        }, this),
                                        o.hq && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-[11px] font-medium text-white",
                                            children: "Headquarters"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 161,
                                            columnNumber: 26
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 153,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-[22px] font-medium text-white",
                                            children: o.country
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 164,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-0.5 text-[13px] text-white/45",
                                            children: o.role
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 165,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-[14px] leading-[1.6] text-white/60",
                                            children: o.address
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 166,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 space-y-1 text-[14px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: o.phoneHref,
                                                    className: "block text-white/80 hover:text-white",
                                                    children: o.phone
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                                    lineNumber: 168,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `mailto:${o.email}`,
                                                    className: "block text-white/80 hover:text-white",
                                                    children: o.email
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                                    lineNumber: 171,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ArrowLink"], {
                                            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "mt-5 text-[14px]",
                                            children: "View on map"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeProof.jsx",
                                            lineNumber: 175,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 163,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, o.country, true, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 148,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/HomeProof.jsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 136,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 135,
        columnNumber: 5
    }, this);
}
function Contact() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RevealSection"], {
        id: "contact",
        className: "pb-10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"],
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-12 rounded-[36px] border border-white/[0.08] bg-ink-2 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Eyebrow"], {
                                    children: "Request a Consultation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeProof.jsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "reveal mt-7 text-[clamp(40px,5vw,72px)] font-medium leading-[0.98] text-white",
                                style: {
                                    '--d': '80ms'
                                },
                                children: [
                                    "Request a ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-brand",
                                        children: "consultation"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeProof.jsx",
                                        lineNumber: 203,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "reveal mt-6 max-w-[460px] text-[16px] leading-[1.7] text-white/55",
                                style: {
                                    '--d': '160ms'
                                },
                                children: "Tell us what you need: a security assessment, SOC monitoring, a compliance programme or the Raptor Eye platform. Our team responds within one business day with technical answers, not a sales pitch."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reveal mt-10 space-y-2 text-[16px]",
                                style: {
                                    '--d': '220ms'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SALES_EMAIL"]}`,
                                        className: "block text-white hover:text-brand-soft",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SALES_EMAIL"]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeProof.jsx",
                                        lineNumber: 210,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAIN_PHONE_HREF"],
                                        className: "block text-white/60 hover:text-white",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAIN_PHONE"]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeProof.jsx",
                                        lineNumber: 213,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeProof.jsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeProof.jsx",
                        lineNumber: 198,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "reveal",
                        style: {
                            '--d': '120ms'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ContactForm$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            services: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTACT_SERVICES"],
                            subject: "Quote request: homepage"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeProof.jsx",
                            lineNumber: 219,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeProof.jsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeProof.jsx",
                lineNumber: 197,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeProof.jsx",
            lineNumber: 196,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeProof.jsx",
        lineNumber: 195,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/HomeStory.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Stats",
    ()=>Stats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/home.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/motion.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
/* Company numbers section used on the homepage. */ const firstSentence = (t)=>{
    const m = t.match(/^.*?[.!?](\s|$)/);
    return (m ? m[0] : t).trim();
};
const easeSmooth = (t)=>t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const clamp = (v, min, max)=>Math.min(max, Math.max(min, v));
const STAT_CORNERS = [
    {
        x: -1,
        y: -1,
        rot: -4.5
    },
    {
        x: 1,
        y: -1,
        rot: 4.5
    },
    {
        x: -1,
        y: 1,
        rot: 3.5
    },
    {
        x: 1,
        y: 1,
        rot: -3.5
    }
];
function Stats() {
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const onProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((p)=>{
        const mobile = window.innerWidth < 768;
        const dx = mobile ? 36 : 112;
        const dy = mobile ? 26 : 72;
        STAT_CORNERS.forEach((c, i)=>{
            const el = cardRefs.current[i];
            if (!el) return;
            const raw = i < 2 ? clamp(p / 0.82, 0, 1) : clamp((p - 0.18) / 0.82, 0, 1);
            const local = easeSmooth(raw);
            const rest = 1 - local;
            el.style.transform = `translate3d(${(c.x * dx * rest).toFixed(1)}px, ${(c.y * dy * rest).toFixed(1)}px, 0) rotate(${(c.rot * rest).toFixed(2)}deg) scale(${(0.92 + 0.08 * local).toFixed(4)})`;
            el.style.opacity = (0.18 + 0.82 * local).toFixed(3);
        });
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollScrub"])(gridRef, onProgress, {
        start: 0.9,
        end: 0.12
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "overflow-x-clip pb-28 sm:pb-40",
        "aria-label": "Absolute Solutions in numbers",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: gridRef,
            className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} grid gap-3 sm:gap-4 md:grid-cols-2`,
            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$home$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATS"].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    ref: (el)=>{
                        cardRefs.current[i] = el;
                    },
                    className: "group relative overflow-hidden rounded-[var(--radius-card)] border border-white/[0.08] bg-ink-2 p-7 will-change-transform transition-colors duration-300 hover:border-white/20 sm:p-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/0 blur-3xl transition-colors duration-700 group-hover:bg-brand/20"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeStory.jsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-flex rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55",
                            children: s.label.toLowerCase().replace(/^\w/, (c)=>c.toUpperCase())
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeStory.jsx",
                            lineNumber: 62,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-8 text-[clamp(56px,9vw,120px)] font-medium leading-none tracking-[-0.05em] text-white sm:mt-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$motion$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CountUp"], {
                                to: s.value,
                                suffix: s.suffix
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeStory.jsx",
                                lineNumber: 66,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeStory.jsx",
                            lineNumber: 65,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-5 max-w-[420px] text-[14.5px] leading-[1.7] text-white/55 sm:mt-6 sm:text-[15px]",
                            children: firstSentence(s.desc)
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/HomeStory.jsx",
                            lineNumber: 68,
                            columnNumber: 13
                        }, this)
                    ]
                }, s.label, true, {
                    fileName: "[project]/src/components/home/HomeStory.jsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeStory.jsx",
            lineNumber: 49,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeStory.jsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/AnalyticsRegion.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AnalyticsRegion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
function AnalyticsRegion({ region = 'global', category = 'general', language = 'en' }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'region_context',
            content_group: region,
            market_region: region,
            service_category: category,
            page_language: language
        });
    }, [
        region,
        category,
        language
    ]);
    return null;
}
}),"[project]/src/components/ui/CertificateGallery.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CertificateGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.mjs [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zoom-in.mjs [app-ssr] (ecmascript) <export default as ZoomIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
'use client';
;
;
;
const CERT_ITEMS = {
    en: [
        {
            code: 'ISO/IEC 27001:2022',
            name: 'Information Security Management System',
            certNo: 'No. 24-F-0251 Rev.0',
            issuer: 'GIC · IAS Accredited (MSCB-108)',
            validity: 'Valid May 2024 to May 2027',
            img: '/images/certificate-images/certificate-images.webp',
            alt: 'Absolute Solutions ISO/IEC 27001:2022 Information Security Management System Certificate',
            desc: 'Independently audited information security controls, risk governance and data-protection processes safeguarding client environments across system development, deployment and support.'
        },
        {
            code: 'ISO 9001:2015',
            name: 'Quality Management System',
            certNo: 'No. 24-A-2729 Rev.0',
            issuer: 'GIC · IAS Accredited (MSCB-108)',
            validity: 'Valid May 2024 to May 2027',
            img: '/images/certificate-images/certificate-images2.webp',
            alt: 'Absolute Solutions ISO 9001:2015 Quality Management System Certificate',
            desc: 'Internationally certified engineering, QA testing, automation and cybersecurity delivery processes ensuring predictable quality, clear documentation and continuous improvement.'
        }
    ],
    ar: [
        {
            code: 'ISO/IEC 27001:2022',
            name: 'نظام إدارة أمن المعلومات',
            certNo: 'رقم الشهادة: 24-F-0251 Rev.0',
            issuer: 'اعتماد دولي GIC · IAS (MSCB-108)',
            validity: 'سارية من مايو 2024 إلى مايو 2027',
            img: '/images/certificate-images/certificate-images.webp',
            alt: 'شهادة ISO/IEC 27001:2022 لأمن المعلومات | Absolute Solutions',
            desc: 'إجراءات مدققة دولياً لحماية البيانات وإدارة المخاطر وأمن البرمجيات خلال مراحل التطوير والتشغيل والدعم الفني.'
        },
        {
            code: 'ISO 9001:2015',
            name: 'نظام إدارة الجودة',
            certNo: 'رقم الشهادة: 24-A-2729 Rev.0',
            issuer: 'اعتماد دولي GIC · IAS (MSCB-108)',
            validity: 'سارية من مايو 2024 إلى مايو 2027',
            img: '/images/certificate-images/certificate-images2.webp',
            alt: 'شهادة ISO 9001:2015 لإدارة الجودة | Absolute Solutions',
            desc: 'منهجية تطوير واختبار وتوثيق معتمدة دولياً لضمان جودة تسليم الأنظمة المؤسسية واستمرارية التحسين.'
        }
    ]
};
function CertificateGallery({ lang = 'en', tone = 'dark' }) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const items = CERT_ITEMS[lang] || CERT_ITEMS.en;
    const isAr = lang === 'ar';
    const isLight = tone === 'light';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!active) return undefined;
        const onKey = (e)=>{
            if (e.key === 'Escape') setActive(null);
        };
        window.addEventListener('keydown', onKey);
        return ()=>window.removeEventListener('keydown', onKey);
    }, [
        active
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto grid max-w-[1140px] gap-6 md:grid-cols-2",
                children: items.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: `reveal group flex flex-col overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-300 ${isLight ? 'border-ink/10 bg-white hover:border-brand/40' : 'border-white/[0.08] bg-ink-2 hover:border-white/20'}`,
                        style: {
                            '--d': `${i * 100}ms`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setActive(c),
                                "aria-label": isAr ? `عرض شهادة ${c.code} بالحجم الكامل` : `View full ${c.code} certificate`,
                                className: `relative flex items-center justify-center overflow-hidden p-6 sm:p-8 ${isLight ? 'border-b border-ink/[0.08] bg-paper-2' : 'border-b border-white/[0.07] bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative mx-auto w-full max-w-[260px] overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:scale-[1.03]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: c.img,
                                            alt: c.alt,
                                            width: 1000,
                                            height: 1792,
                                            loading: "lazy",
                                            decoding: "async",
                                            className: "aspect-[1000/1792] w-full rounded-lg object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                            lineNumber: 97,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium backdrop-blur-md transition-colors ${isLight ? 'bg-ink/85 text-white group-hover:bg-brand' : 'border border-white/15 bg-ink/80 text-white/90 group-hover:border-brand group-hover:bg-brand'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__["ZoomIn"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 114,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isAr ? 'تكبير الشهادة' : 'View certificate'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 115,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 107,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-1 flex-col p-7 sm:p-9",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-flex items-center gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/15 text-brand",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                                            size: 18
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                            lineNumber: 124,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                        lineNumber: 123,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        dir: "ltr",
                                                        className: "text-[12.5px] font-semibold uppercase tracking-[0.15em] text-brand-soft",
                                                        children: c.code
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                        lineNumber: 126,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 122,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `rounded-full px-3 py-1 text-[11.5px] font-medium ${isLight ? 'bg-paper-2 text-ink/70' : 'border border-white/10 bg-white/[0.04] text-white/70'}`,
                                                children: c.validity
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 130,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 121,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: `mt-5 text-[23px] font-medium leading-[1.2] ${isLight ? 'text-ink' : 'text-white'}`,
                                        children: c.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `mt-3 flex-1 text-[15px] leading-[1.7] ${isLight ? 'text-ink/70' : 'text-white/60'}`,
                                        children: c.desc
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[12.5px] ${isLight ? 'border-ink/10 text-ink/55' : 'border-white/[0.08] text-white/50'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: c.certNo
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 151,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: c.issuer
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                                lineNumber: 152,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 146,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this)
                        ]
                    }, c.code, true, {
                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "dialog",
                "aria-modal": "true",
                "aria-label": active.name,
                onClick: ()=>setActive(null),
                className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "relative flex max-h-[92vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-ink-2 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between border-b border-white/10 px-5 py-3.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            dir: "ltr",
                                            className: "text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-soft",
                                            children: active.code
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                            lineNumber: 174,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[14.5px] font-medium text-white",
                                            children: active.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                            lineNumber: 177,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                    lineNumber: 173,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setActive(null),
                                    "aria-label": isAr ? 'إغلاق' : 'Close',
                                    className: "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 17
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                        lineNumber: 185,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-y-auto bg-black/40 p-4 sm:p-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: active.img,
                                alt: active.alt,
                                width: 1000,
                                height: 1792,
                                className: "mx-auto h-auto max-h-[76vh] w-auto rounded-xl bg-white shadow-2xl"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                                lineNumber: 189,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                            lineNumber: 188,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                    lineNumber: 168,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/CertificateGallery.jsx",
                lineNumber: 161,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/CertificateGallery.jsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/ContactForm.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ContactForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/regions.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const FIELD = 'w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-white/45';
function readUtmParams() {
    if ("TURBOPACK compile-time truthy", 1) return {};
    //TURBOPACK unreachable
    ;
    const sp = undefined;
}
function fireLeadEvent(payload) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function ContactForm({ services = [], subject = 'Project enquiry: website', regionId = 'global', defaultService = '' }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const region = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRegion"])(regionId);
    const isAr = region.dir === 'rtl';
    const [v, setV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        email: '',
        company: '',
        service: defaultService,
        message: '',
        consent: false,
        website: ''
    });
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('idle'); // idle | sending | failed
    const set = (k)=>(e)=>{
            const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
            setV((s)=>({
                    ...s,
                    [k]: val
                }));
            if (err[k]) setErr((s)=>({
                    ...s,
                    [k]: false
                }));
        };
    const validate = ()=>{
        const e = {};
        if (!v.name.trim()) e.name = true;
        if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = true;
        if (!v.message.trim()) e.message = true;
        if (!v.consent) e.consent = true;
        setErr(e);
        return Object.keys(e).length === 0;
    };
    const buildPayload = (method)=>{
        const utm = readUtmParams();
        const lines = [
            `Region: ${region.name} (${region.id.toUpperCase()})`,
            `Name: ${v.name}`,
            `Email: ${v.email}`,
            v.company && `Company: ${v.company}`,
            v.service && `Service: ${v.service}`,
            utm.landing_page && `Page: ${utm.landing_page}`,
            utm.utm_source && `UTM: ${utm.utm_source} / ${utm.utm_medium || '-'} / ${utm.utm_campaign || '-'}`,
            '',
            v.message
        ].filter((x)=>x !== false && x !== '');
        return {
            text: lines.join('\n'),
            tracking: {
                method,
                market_region: region.id,
                service_name: v.service || subject,
                ...utm
            }
        };
    };
    const mailtoHref = ()=>{
        const { text } = buildPayload('email_form');
        return `mailto:${region.email}?subject=${encodeURIComponent(`[${region.shortLabel}] ${subject}`)}&body=${encodeURIComponent(text)}`;
    };
    /** Sends the enquiry to /api/contact (SMTP). Falls back to the visitor's email app if sending fails. */ const sendEmail = async (e)=>{
        e.preventDefault();
        if (status === 'sending' || !validate()) return;
        const { tracking } = buildPayload('email_form');
        const utm = readUtmParams();
        setStatus('sending');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: v.name,
                    email: v.email,
                    company: v.company,
                    service: v.service,
                    message: v.message,
                    consent: v.consent,
                    website: v.website,
                    subject,
                    regionId: region.id,
                    page: utm.landing_page,
                    utm: utm.utm_source ? `${utm.utm_source} / ${utm.utm_medium || '-'} / ${utm.utm_campaign || '-'}` : ''
                })
            });
            const data = await res.json().catch(()=>({}));
            if (!res.ok || !data.ok) throw new Error(data.error || 'send_failed');
            fireLeadEvent(tracking);
            router.push(`/thank-you?region=${region.id}`);
        } catch  {
            setStatus('failed');
        }
    };
    const sendWhatsApp = ()=>{
        if (!validate()) return;
        const { text, tracking } = buildPayload('whatsapp_form');
        fireLeadEvent(tracking);
        window.open(`https://wa.me/${region.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        router.push(`/thank-you?region=${region.id}`);
    };
    const bad = (k)=>err[k] ? 'border-brand/80' : 'border-white/12';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        dir: region.dir,
        noValidate: true,
        onSubmit: sendEmail,
        className: "relative grid gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "sr-only",
                        htmlFor: "cf-name",
                        children: isAr ? 'الاسم الكامل' : 'Full name'
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "cf-name",
                        className: `${FIELD} ${bad('name')}`,
                        placeholder: isAr ? 'الاسم الكامل *' : 'Full name *',
                        autoComplete: "name",
                        value: v.name,
                        onChange: set('name'),
                        "aria-invalid": !!err.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "sr-only",
                        htmlFor: "cf-email",
                        children: isAr ? 'البريد الإلكتروني للعمل' : 'Work email'
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "cf-email",
                        type: "email",
                        className: `${FIELD} ${bad('email')}`,
                        placeholder: isAr ? 'البريد الإلكتروني للعمل *' : 'Work email *',
                        autoComplete: "email",
                        value: v.email,
                        onChange: set('email'),
                        "aria-invalid": !!err.email
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "sr-only",
                        htmlFor: "cf-company",
                        children: isAr ? 'الشركة / الجهة' : 'Company'
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "cf-company",
                        className: `${FIELD} border-white/12`,
                        placeholder: isAr ? 'اسم الشركة أو الجهة' : 'Company / Organisation',
                        autoComplete: "organization",
                        value: v.company,
                        onChange: set('company')
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    services.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "sr-only",
                                htmlFor: "cf-service",
                                children: isAr ? 'الخدمة المطلوبة' : 'Service'
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/ContactForm.jsx",
                                lineNumber: 196,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "cf-service",
                                className: `${FIELD} border-white/12 appearance-none ${v.service ? '' : 'text-white/40'}`,
                                value: v.service,
                                onChange: set('service'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: isAr ? 'اختر الخدمة المطلوبة' : 'Service you need'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                                        lineNumber: 205,
                                        columnNumber: 15
                                    }, this),
                                    services.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: s,
                                            className: "text-ink",
                                            children: s
                                        }, s, false, {
                                            fileName: "[project]/src/components/ui/ContactForm.jsx",
                                            lineNumber: 207,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/ContactForm.jsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 182,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "text",
                name: "website",
                tabIndex: -1,
                autoComplete: "off",
                "aria-hidden": "true",
                className: "absolute -left-[9999px] h-0 w-0 opacity-0",
                value: v.website,
                onChange: set('website')
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "sr-only",
                htmlFor: "cf-message",
                children: isAr ? 'تفاصيل المشروع' : 'Project details'
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: "cf-message",
                rows: 4,
                className: `${FIELD} ${bad('message')} resize-none`,
                placeholder: isAr ? 'أخبرنا عن مشروعك أو متطلباتك *' : 'Tell us about your project, timeline or goals *',
                value: v.message,
                onChange: set('message'),
                "aria-invalid": !!err.message
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: `flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed ${err.consent ? 'text-brand-soft' : 'text-white/60'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        checked: v.consent,
                        onChange: set('consent'),
                        className: "mt-1 h-4 w-4 shrink-0 accent-brand",
                        "aria-invalid": !!err.consent
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: region.consentText
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 242,
                columnNumber: 7
            }, this),
            Object.keys(err).some((k)=>err[k]) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[13px] text-brand-soft",
                role: "alert",
                children: isAr ? 'يرجى إدخال الاسم، بريد إلكتروني صحيح، تفاصيل الطلب، والموافقة على سياسة الخصوصية.' : 'Please fill in your name, a valid work email, a short message and accept the privacy notice.'
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 254,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 flex flex-wrap items-center gap-2.5",
                children: region.ctaMode === 'whatsapp' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: sendWhatsApp,
                            className: "inline-flex h-12 items-center rounded-xl bg-brand px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand-hover",
                            children: region.primaryCtaLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/ContactForm.jsx",
                            lineNumber: 264,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: status === 'sending',
                            className: "inline-flex h-12 items-center rounded-xl bg-white/[0.09] px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.16] disabled:opacity-60",
                            children: status === 'sending' ? isAr ? 'جارٍ الإرسال…' : 'Sending…' : region.secondaryCtaLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/ContactForm.jsx",
                            lineNumber: 271,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/ContactForm.jsx",
                    lineNumber: 263,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: status === 'sending',
                            className: "inline-flex h-12 items-center rounded-xl bg-brand px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60",
                            children: status === 'sending' ? isAr ? 'جارٍ الإرسال…' : 'Sending…' : region.primaryCtaLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/ContactForm.jsx",
                            lineNumber: 281,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: sendWhatsApp,
                            className: "inline-flex h-12 items-center rounded-xl bg-white/[0.09] px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/[0.16]",
                            children: "WhatsApp"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/ContactForm.jsx",
                            lineNumber: 288,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/ContactForm.jsx",
                    lineNumber: 280,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            status === 'failed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[13px] leading-relaxed text-brand-soft",
                role: "alert",
                children: [
                    isAr ? 'تعذر إرسال الرسالة الآن. ' : 'We could not send your message right now. ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: mailtoHref(),
                        className: "underline",
                        children: isAr ? 'أرسلها عبر البريد الإلكتروني' : 'Send it from your email app'
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/ContactForm.jsx",
                        lineNumber: 302,
                        columnNumber: 11
                    }, this),
                    isAr ? ' أو تواصل معنا عبر واتساب.' : ' or use WhatsApp instead.'
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 300,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[12.5px] text-white/50",
                children: region.responsePromise
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ContactForm.jsx",
                lineNumber: 309,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/ContactForm.jsx",
        lineNumber: 153,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/DaybreakGlobe.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DaybreakGlobe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/primitives.jsx [app-ssr] (ecmascript)");
'use client';
;
;
;
const DEG = Math.PI / 180;
// Simplified continent polygons [lon, lat] for crisp Fibonacci-sphere land dots (~2 KB, zero external libs).
const LAND_POLYGONS = [
    // North America
    [
        [
            -168,
            66
        ],
        [
            -162,
            60
        ],
        [
            -148,
            61
        ],
        [
            -136,
            58
        ],
        [
            -125,
            49
        ],
        [
            -124,
            40
        ],
        [
            -117,
            32
        ],
        [
            -110,
            24
        ],
        [
            -105,
            20
        ],
        [
            -95,
            16
        ],
        [
            -88,
            14
        ],
        [
            -83,
            10
        ],
        [
            -78,
            9
        ],
        [
            -82,
            16
        ],
        [
            -87,
            21
        ],
        [
            -90,
            21
        ],
        [
            -97,
            22
        ],
        [
            -97,
            26
        ],
        [
            -90,
            29
        ],
        [
            -83,
            30
        ],
        [
            -81,
            25
        ],
        [
            -80,
            31
        ],
        [
            -75,
            36
        ],
        [
            -70,
            42
        ],
        [
            -66,
            45
        ],
        [
            -60,
            47
        ],
        [
            -55,
            52
        ],
        [
            -64,
            58
        ],
        [
            -78,
            62
        ],
        [
            -90,
            64
        ],
        [
            -108,
            68
        ],
        [
            -132,
            70
        ],
        [
            -156,
            71
        ],
        [
            -166,
            68
        ]
    ],
    // Greenland
    [
        [
            -52,
            60
        ],
        [
            -42,
            60
        ],
        [
            -34,
            68
        ],
        [
            -20,
            74
        ],
        [
            -22,
            81
        ],
        [
            -45,
            83
        ],
        [
            -62,
            80
        ],
        [
            -56,
            70
        ]
    ],
    // South America
    [
        [
            -80,
            9
        ],
        [
            -75,
            11
        ],
        [
            -62,
            10
        ],
        [
            -50,
            1
        ],
        [
            -35,
            -6
        ],
        [
            -38,
            -14
        ],
        [
            -41,
            -22
        ],
        [
            -48,
            -26
        ],
        [
            -54,
            -34
        ],
        [
            -65,
            -42
        ],
        [
            -68,
            -54
        ],
        [
            -74,
            -52
        ],
        [
            -73,
            -40
        ],
        [
            -71,
            -30
        ],
        [
            -70,
            -18
        ],
        [
            -81,
            -5
        ],
        [
            -79,
            2
        ]
    ],
    // Europe
    [
        [
            -10,
            36
        ],
        [
            -9,
            43
        ],
        [
            -2,
            43
        ],
        [
            -4,
            48
        ],
        [
            2,
            51
        ],
        [
            8,
            54
        ],
        [
            10,
            58
        ],
        [
            5,
            61
        ],
        [
            16,
            69
        ],
        [
            28,
            71
        ],
        [
            42,
            68
        ],
        [
            58,
            68
        ],
        [
            60,
            55
        ],
        [
            46,
            48
        ],
        [
            38,
            45
        ],
        [
            29,
            41
        ],
        [
            24,
            38
        ],
        [
            19,
            40
        ],
        [
            16,
            45
        ],
        [
            12,
            44
        ],
        [
            15,
            38
        ],
        [
            9,
            44
        ],
        [
            3,
            42
        ],
        [
            -5,
            36
        ]
    ],
    // UK & Ireland
    [
        [
            -6,
            50
        ],
        [
            2,
            51
        ],
        [
            1,
            55
        ],
        [
            -3,
            58
        ],
        [
            -6,
            57
        ],
        [
            -10,
            53
        ]
    ],
    // Africa
    [
        [
            -17,
            15
        ],
        [
            -16,
            21
        ],
        [
            -10,
            31
        ],
        [
            -5,
            36
        ],
        [
            10,
            37
        ],
        [
            12,
            33
        ],
        [
            24,
            32
        ],
        [
            32,
            31
        ],
        [
            35,
            25
        ],
        [
            43,
            12
        ],
        [
            51,
            12
        ],
        [
            48,
            4
        ],
        [
            41,
            -2
        ],
        [
            40,
            -11
        ],
        [
            35,
            -20
        ],
        [
            32,
            -26
        ],
        [
            28,
            -33
        ],
        [
            18,
            -34
        ],
        [
            14,
            -22
        ],
        [
            12,
            -12
        ],
        [
            9,
            -4
        ],
        [
            9,
            4
        ],
        [
            2,
            6
        ],
        [
            -8,
            5
        ],
        [
            -14,
            10
        ]
    ],
    // Madagascar
    [
        [
            44,
            -25
        ],
        [
            47,
            -25
        ],
        [
            50,
            -14
        ],
        [
            49,
            -12
        ],
        [
            44,
            -18
        ]
    ],
    // Arabian Peninsula + Middle East + Asia
    [
        [
            27,
            41
        ],
        [
            36,
            42
        ],
        [
            42,
            41
        ],
        [
            49,
            40
        ],
        [
            54,
            45
        ],
        [
            60,
            55
        ],
        [
            68,
            66
        ],
        [
            85,
            73
        ],
        [
            110,
            74
        ],
        [
            138,
            71
        ],
        [
            168,
            66
        ],
        [
            174,
            62
        ],
        [
            160,
            56
        ],
        [
            142,
            54
        ],
        [
            135,
            44
        ],
        [
            129,
            36
        ],
        [
            122,
            38
        ],
        [
            120,
            31
        ],
        [
            121,
            24
        ],
        [
            114,
            22
        ],
        [
            108,
            20
        ],
        [
            109,
            12
        ],
        [
            104,
            10
        ],
        [
            100,
            14
        ],
        [
            104,
            2
        ],
        [
            99,
            6
        ],
        [
            96,
            16
        ],
        [
            90,
            22
        ],
        [
            86,
            20
        ],
        [
            80,
            13
        ],
        [
            77,
            8
        ],
        [
            73,
            18
        ],
        [
            69,
            23
        ],
        [
            66,
            25
        ],
        [
            61,
            25
        ],
        [
            56,
            26
        ],
        [
            59,
            22
        ],
        [
            53,
            16
        ],
        [
            44,
            13
        ],
        [
            41,
            18
        ],
        [
            35,
            29
        ],
        [
            35,
            36
        ],
        [
            28,
            37
        ]
    ],
    // Japan
    [
        [
            130,
            31
        ],
        [
            136,
            34
        ],
        [
            141,
            36
        ],
        [
            145,
            44
        ],
        [
            141,
            45
        ],
        [
            138,
            39
        ],
        [
            131,
            34
        ]
    ],
    // Indonesia
    [
        [
            96,
            5
        ],
        [
            105,
            -6
        ],
        [
            115,
            -8
        ],
        [
            120,
            -2
        ],
        [
            118,
            5
        ],
        [
            110,
            2
        ],
        [
            103,
            -2
        ]
    ],
    // Australia
    [
        [
            114,
            -22
        ],
        [
            122,
            -18
        ],
        [
            131,
            -12
        ],
        [
            136,
            -12
        ],
        [
            142,
            -11
        ],
        [
            146,
            -18
        ],
        [
            153,
            -26
        ],
        [
            151,
            -34
        ],
        [
            147,
            -38
        ],
        [
            140,
            -38
        ],
        [
            136,
            -34
        ],
        [
            129,
            -32
        ],
        [
            115,
            -34
        ],
        [
            113,
            -26
        ]
    ],
    // New Zealand
    [
        [
            167,
            -46
        ],
        [
            172,
            -43
        ],
        [
            178,
            -37
        ],
        [
            174,
            -35
        ],
        [
            170,
            -41
        ]
    ]
];
const HUB_COORDS = [
    {
        id: 'sa',
        lat: 24.71,
        lon: 46.68
    },
    {
        id: 'pk',
        lat: 31.52,
        lon: 74.36
    },
    {
        id: 'us',
        lat: 26.14,
        lon: -81.79
    },
    {
        id: 'au',
        lat: -33.81,
        lon: 151.0
    }
];
const ARCS = [
    [
        'sa',
        'pk'
    ],
    [
        'sa',
        'us'
    ],
    [
        'pk',
        'au'
    ],
    [
        'sa',
        'au'
    ]
];
function pointInPolygon(lon, lat, poly) {
    let inside = false;
    for(let i = 0, j = poly.length - 1; i < poly.length; j = i++){
        const xi = poly[i][0];
        const yi = poly[i][1];
        const xj = poly[j][0];
        const yj = poly[j][1];
        const intersect = yi > lat !== yj > lat && lon < (xj - xi) * (lat - yi) / (yj - yi + 1e-9) + xi;
        if (intersect) inside = !inside;
    }
    return inside;
}
function isLand(lon, lat) {
    for(let i = 0; i < LAND_POLYGONS.length; i += 1){
        if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
    }
    return false;
}
function generateLandDots(count = 4200) {
    const dots = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for(let i = 0; i < count; i += 1){
        const y = 1 - i / (count - 1) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = golden * i;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        const lat = Math.asin(y) / DEG;
        const lon = Math.atan2(z, x) / DEG;
        if (isLand(lon, lat)) {
            dots.push({
                x,
                y,
                z,
                bright: i % 3 !== 0,
                sizeMul: i % 5 === 0 ? 1.16 : 0.9
            });
        }
    }
    return dots;
}
function latLonToVec(lat, lon) {
    const phi = lat * DEG;
    const lam = lon * DEG;
    const cosPhi = Math.cos(phi);
    return {
        x: cosPhi * Math.cos(lam),
        y: Math.sin(phi),
        z: cosPhi * Math.sin(lam)
    };
}
function rotatePoint(p, rotY, rotX) {
    const cy = Math.cos(rotY);
    const sy = Math.sin(rotY);
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.x * sy + p.z * cy;
    const cx = Math.cos(rotX);
    const sx = Math.sin(rotX);
    const y2 = p.y * cx - z1 * sx;
    const z2 = p.y * sx + z1 * cx;
    return {
        x: x1,
        y: y2,
        z: z2
    };
}
function initialAnglesFor(regionId) {
    const hub = HUB_COORDS.find((h)=>h.id === regionId) || HUB_COORDS[0];
    return {
        rotY: Math.PI / 2 - hub.lon * DEG,
        rotX: Math.max(-0.55, Math.min(0.55, hub.lat * DEG * 0.7))
    };
}
function DaybreakGlobe({ activeRegionId = 'sa' }) {
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rotRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(initialAnglesFor(activeRegionId));
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        active: false,
        x: 0,
        y: 0,
        vx: 0
    });
    const hoverRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        active: false,
        x: 0,
        y: 0,
        strength: 0
    });
    const dotsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Lazy start & auto-pause offscreen so initial page load cost is 0ms
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = sectionRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') return undefined;
        const io = new IntersectionObserver((entries)=>{
            setIsVisible(Boolean(entries[0]?.isIntersecting));
        }, {
            rootMargin: '220px 0px'
        });
        io.observe(el);
        return ()=>io.disconnect();
    }, []);
    // Lightweight Canvas 3D Dotted Globe (runs ONLY while visible)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!isVisible) return undefined;
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;
        if (!dotsRef.current) {
            // Adaptive grain density: ultra-crisp on desktop, lighter on small mobile for 60fps battery efficiency
            const isSmall = window.innerWidth < 640;
            dotsRef.current = generateLandDots(isSmall ? 2600 : 4200);
        }
        const dots = dotsRef.current;
        const hubVecs = HUB_COORDS.map((h)=>({
                ...h,
                vec: latLonToVec(h.lat, h.lon)
            }));
        const hubById = Object.fromEntries(hubVecs.map((h)=>[
                h.id,
                h
            ]));
        const arcSamples = ARCS.map(([aId, bId])=>{
            const a = hubById[aId]?.vec;
            const b = hubById[bId]?.vec;
            if (!a || !b) return [];
            const pts = [];
            const steps = 26;
            for(let i = 0; i <= steps; i += 1){
                const t = i / steps;
                const ix = a.x * (1 - t) + b.x * t;
                const iy = a.y * (1 - t) + b.y * t;
                const iz = a.z * (1 - t) + b.z * t;
                const len = Math.hypot(ix, iy, iz) || 1;
                const lift = 1 + Math.sin(Math.PI * t) * 0.14;
                pts.push({
                    x: ix / len * lift,
                    y: iy / len * lift,
                    z: iz / len * lift
                });
            }
            return pts;
        });
        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let width = 0;
        let height = 0;
        let dpr = 1;
        const resize = ()=>{
            const rect = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = Math.max(220, rect.width);
            height = Math.max(220, rect.height);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        let rafId = 0;
        const draw = (time)=>{
            if (!dragRef.current.active && !reduceMotion) {
                rotRef.current.rotY += 0.002 + dragRef.current.vx;
                dragRef.current.vx *= 0.92;
            }
            const cx = width / 2;
            const cy = height / 2;
            const R = Math.min(width, height) * 0.44;
            ctx.clearRect(0, 0, width, height);
            // Soft outer halo
            const halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.18);
            halo.addColorStop(0, 'rgba(133, 19, 10, 0.11)');
            halo.addColorStop(0.55, 'rgba(129, 140, 248, 0.04)');
            halo.addColorStop(1, 'rgba(10, 10, 11, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
            ctx.fill();
            // Dark ocean sphere
            const sphereGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.08, cx, cy, R);
            sphereGrad.addColorStop(0, '#18181c');
            sphereGrad.addColorStop(0.68, '#0d0d10');
            sphereGrad.addColorStop(1, '#060608');
            ctx.fillStyle = sphereGrad;
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
            ctx.lineWidth = 1;
            ctx.stroke();
            const { rotY, rotX } = rotRef.current;
            // Smoothly ease hover wave strength (0 -> 1 on enter, 1 -> 0 on leave)
            const hState = hoverRef.current;
            const targetStrength = hState.active ? 1 : 0;
            hState.strength += (targetStrength - hState.strength) * 0.1;
            const wavePower = hState.strength;
            const hoverRadius = R * 0.44;
            const hoverRadiusSq = hoverRadius * hoverRadius;
            // 2-tone monochrome continent dots (#ffffff & #8c8c96) with organic hover wave ripple
            for(let i = 0; i < dots.length; i += 1){
                const d = dots[i];
                const p = rotatePoint(d, rotY, rotX);
                if (p.z < -0.05) continue;
                let sx = cx + p.x * R;
                let sy = cy - p.y * R;
                const depth = Math.max(0.15, (p.z + 0.05) / 1.05);
                let radius = Math.max(1.05, R / 172 * d.sizeMul * (0.68 + 0.44 * depth));
                let waveBoost = 0;
                if (wavePower > 0.01) {
                    const dx = sx - hState.x;
                    const dy = sy - hState.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < hoverRadiusSq) {
                        const dist = Math.sqrt(distSq) || 0.001;
                        const falloff = 1 - dist / hoverRadius;
                        const smoothFalloff = falloff * falloff;
                        const ripple = Math.sin(dist * 0.09 - time * 0.0075);
                        const push = (ripple * 6.5 + 3.2) * smoothFalloff * wavePower;
                        sx += dx / dist * push;
                        sy += dy / dist * push;
                        waveBoost = smoothFalloff * wavePower;
                        radius *= 1 + waveBoost * (0.42 + 0.2 * ripple);
                    }
                }
                if (waveBoost > 0.25) {
                    const redMix = Math.min(1, (waveBoost - 0.25) * 1.1);
                    const alpha = Math.min(1, 0.45 + depth * 0.5 + waveBoost * 0.25);
                    ctx.fillStyle = redMix > 0.35 && d.bright ? `rgba(255,${Math.round(235 - redMix * 130)},${Math.round(235 - redMix * 125)},${alpha.toFixed(2)})` : `rgba(255,255,255,${alpha.toFixed(2)})`;
                } else {
                    ctx.fillStyle = d.bright ? `rgba(255,255,255,${(0.22 + depth * 0.72).toFixed(2)})` : `rgba(148,148,158,${(0.16 + depth * 0.56).toFixed(2)})`;
                }
                ctx.beginPath();
                ctx.arc(sx, sy, radius, 0, Math.PI * 2);
                ctx.fill();
            }
            // Geodesic arcs
            ctx.lineWidth = 1.25;
            for(let a = 0; a < arcSamples.length; a += 1){
                const pts = arcSamples[a];
                ctx.beginPath();
                let started = false;
                for(let j = 0; j < pts.length; j += 1){
                    const p = rotatePoint(pts[j], rotY, rotX);
                    if (p.z < 0) {
                        started = false;
                        continue;
                    }
                    const sx = cx + p.x * R;
                    const sy = cy - p.y * R;
                    if (!started) {
                        ctx.moveTo(sx, sy);
                        started = true;
                    } else {
                        ctx.lineTo(sx, sy);
                    }
                }
                ctx.strokeStyle = 'rgba(133, 19, 10, 0.5)';
                ctx.stroke();
            }
            // Pulsing office markers (pure visual, zero text overlays)
            const pulse = (Math.sin(time * 0.004) + 1) * 0.5;
            for(let i = 0; i < hubVecs.length; i += 1){
                const h = hubVecs[i];
                const p = rotatePoint(h.vec, rotY, rotX);
                if (p.z < -0.05) continue;
                const sx = cx + p.x * R;
                const sy = cy - p.y * R;
                ctx.strokeStyle = `rgba(133, 19, 10, ${(0.72 - pulse * 0.52).toFixed(2)})`;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.arc(sx, sy, 5.5 + pulse * 9, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = '#85130A';
                ctx.beginPath();
                ctx.arc(sx, sy, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
                ctx.fill();
            }
            if (!reduceMotion) {
                rafId = requestAnimationFrame(draw);
            }
        };
        rafId = requestAnimationFrame(draw);
        window.addEventListener('resize', resize, {
            passive: true
        });
        return ()=>{
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, [
        isVisible
    ]);
    const updateHoverPos = (e)=>{
        const rect = e.currentTarget.getBoundingClientRect();
        hoverRef.current.x = e.clientX - rect.left;
        hoverRef.current.y = e.clientY - rect.top;
        hoverRef.current.active = true;
    };
    const onPointerDown = (e)=>{
        updateHoverPos(e);
        dragRef.current = {
            active: true,
            x: e.clientX,
            y: e.clientY,
            vx: 0
        };
        e.currentTarget.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e)=>{
        updateHoverPos(e);
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        rotRef.current.rotY += dx * 0.0065;
        rotRef.current.rotX = Math.max(-0.85, Math.min(0.85, rotRef.current.rotX + dy * 0.005));
        dragRef.current.vx = dx * 0.0005;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;
    };
    const onPointerUp = ()=>{
        dragRef.current.active = false;
    };
    const onPointerLeave = ()=>{
        dragRef.current.active = false;
        hoverRef.current.active = false;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: sectionRef,
        dir: "ltr",
        className: "relative overflow-x-clip pt-8 sm:pt-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 overflow-hidden",
                style: {
                    maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-[85px] left-1/2 h-[300px] w-[560px] -translate-x-1/2 rounded-full blur-[90px] sm:bottom-[120px] sm:h-[360px] sm:w-[920px]",
                        style: {
                            background: 'radial-gradient(ellipse at center, rgba(255,220,200,0.32) 0%, rgba(133,19,10,0.22) 34%, rgba(129,140,248,0.12) 58%, transparent 76%)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                        lineNumber: 432,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-[120px] left-1/2 h-[22px] w-[150px] -translate-x-1/2 rounded-full blur-md sm:bottom-[170px] sm:w-[220px]",
                        style: {
                            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.92) 0%, rgba(226,120,106,0.48) 55%, transparent 100%)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                        lineNumber: 440,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-[-805px] left-1/2 h-[940px] w-[230%] max-w-[2600px] -translate-x-1/2 rounded-[50%] bg-ink sm:bottom-[-755px]",
                        style: {
                            boxShadow: 'inset 0 2px 24px rgba(255,255,255,0.24), 0 -1px 20px rgba(133,19,10,0.34), 0 -2px 46px rgba(129,140,248,0.2)',
                            borderTop: '1px solid rgba(255,255,255,0.28)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                        lineNumber: 448,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                lineNumber: 423,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 mx-auto flex h-[300px] w-full max-w-[340px] items-center justify-center sm:h-[430px] sm:max-w-[470px] lg:h-[520px] lg:max-w-[560px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: canvasRef,
                    onPointerDown: onPointerDown,
                    onPointerMove: onPointerMove,
                    onPointerUp: onPointerUp,
                    onPointerCancel: onPointerLeave,
                    onPointerLeave: onPointerLeave,
                    "aria-label": "Interactive 3D globe",
                    className: "h-full w-full cursor-grab touch-none active:cursor-grabbing"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                    lineNumber: 460,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                lineNumber: 459,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$primitives$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTAINER"]} relative z-10 -mt-5 overflow-hidden pb-1 sm:-mt-8`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    "aria-hidden": "true",
                    className: "pointer-events-none select-none whitespace-nowrap bg-gradient-to-b from-white/35 via-white/18 to-white/[0.04] bg-clip-text text-center text-[clamp(56px,15.5vw,216px)] font-semibold leading-[0.84] tracking-[-0.06em] text-transparent",
                    children: "ABSOLUTE"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                    lineNumber: 474,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
                lineNumber: 473,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DaybreakGlobe.jsx",
        lineNumber: 421,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/SiteNav.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SiteNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/services.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/regions.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
/*
 * Top navigation (Dec 2026)
 * Home · Cybersecurity Services · Product · Industries · About Us · [Request a Consultation].
 * Menu data: src/data/services.js
 */ function Chevron({ open }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 12 12",
        width: "10",
        height: "10",
        "aria-hidden": "true",
        className: `transition-transform duration-300 ${open ? 'rotate-180' : ''}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m2.5 4.5 3.5 3.5 3.5-3.5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SiteNav.jsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/SiteNav.jsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function Logo({ compact }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "/",
        className: `relative flex shrink-0 items-center h-11 rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${compact ? 'w-10' : 'w-[128px] sm:w-[144px] lg:w-[154px]'}`,
        "aria-label": "Absolute Solutions home",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/images/Logo.webp",
                alt: "Absolute Solutions",
                width: 160,
                height: 40,
                decoding: "async",
                className: `absolute left-0 top-1/2 -translate-y-1/2 h-8 w-auto max-w-none brightness-[1.2] saturate-[1.25] sm:h-9 lg:h-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${compact ? 'pointer-events-none scale-90 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0'}`
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/logo-mark.webp",
                alt: "",
                "aria-hidden": "true",
                width: 36,
                height: 38,
                decoding: "async",
                className: `absolute left-0.5 top-1/2 -translate-y-1/2 h-8 w-8 object-contain brightness-[1.3] saturate-[1.35] sm:h-9 sm:w-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${compact ? 'scale-100 opacity-100 blur-0' : 'pointer-events-none scale-75 opacity-0 blur-[2px]'}`
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SiteNav.jsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
/** Dropdown panel for one menu: intro card on the left, links on the right. */ function MenuPanel({ menu }) {
    const links = menu.items;
    const many = links.length > 4;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `grid gap-6 ${many ? 'grid-cols-[1fr_2.2fr]' : 'grid-cols-[1fr_1.4fr]'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: menu.href,
                className: "group rounded-[22px] bg-gradient-to-br from-brand/30 via-brand/5 to-transparent p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55",
                        children: menu.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-[19px] font-medium leading-[1.25] text-white",
                        children: menu.blurb
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mt-5 inline-flex text-[14px] font-medium text-brand-soft group-hover:text-white",
                        children: [
                            "Explore ",
                            menu.label,
                            " →"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: `grid content-start gap-x-6 gap-y-0.5 ${many ? 'grid-cols-2' : 'grid-cols-1'}`,
                children: links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: l.href,
                            className: "group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: l.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                    lineNumber: 80,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-brand-soft opacity-0 transition-opacity group-hover:opacity-100",
                                    "aria-hidden": "true",
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this)
                    }, l.href, false, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 75,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SiteNav.jsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
function SiteNav({ contactHref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QUOTE_HREF"], regionId = 'global' }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const region = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$regions$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRegion"])(regionId);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mobile, setMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileSection, setMobileSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [compact, setCompact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const closeTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        lastY.current = window.scrollY;
        const onScroll = ()=>{
            const y = window.scrollY;
            setScrolled(y > 24);
            if (y <= 80) setCompact(false);
            else if (y > lastY.current + 6) {
                setCompact(true);
                setOpen(null);
            } else if (y < lastY.current - 12) setCompact(false);
            lastY.current = y;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        const onKey = (e)=>{
            if (e.key === 'Escape') {
                setOpen(null);
                setMobile(false);
            }
        };
        window.addEventListener('keydown', onKey);
        return ()=>{
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('keydown', onKey);
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.documentElement.style.overflow = mobile ? 'hidden' : '';
        return ()=>{
            document.documentElement.style.overflow = '';
        };
    }, [
        mobile
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMobile(false);
        setOpen(null);
        setCompact(false);
    }, [
        pathname
    ]);
    const enter = (id)=>{
        clearTimeout(closeTimer.current);
        setOpen(id);
    };
    const leave = ()=>{
        clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(()=>setOpen(null), 160);
    };
    const isCompact = compact && !open && !mobile;
    const active = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MENU"].find((m)=>m.id === open);
    const isActive = (m)=>{
        const p = pathname || '';
        return p === m.href || m.items.some((i)=>p === i.href) || m.href !== '/about' && p.startsWith(`${m.href}/`);
    };
    const linkCls = (on)=>`flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-[14px] font-medium transition-colors ${on ? 'text-white' : 'text-white/65 hover:text-white'}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `pointer-events-auto relative w-full transition-[max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCompact ? 'max-w-[300px] sm:max-w-[420px]' : 'max-w-[1240px]'}`,
                onMouseLeave: leave,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Main",
                        className: `flex items-center justify-between overflow-hidden border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCompact ? 'h-[60px] gap-2 rounded-[20px] pl-3.5 pr-1.5' : 'h-[64px] gap-2 rounded-[22px] pl-5 pr-2'} ${scrolled || open ? 'border-white/10 bg-ink-3/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.92)]' : 'border-white/[0.08] bg-ink-3/75'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {
                                compact: isCompact
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 179,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                "aria-hidden": isCompact,
                                className: `hidden items-center gap-0 overflow-hidden whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:flex ${isCompact ? 'pointer-events-none max-w-0 scale-95 opacity-0' : 'max-w-[1080px] scale-100 opacity-100'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "/",
                                            tabIndex: isCompact ? -1 : 0,
                                            className: linkCls(pathname === '/'),
                                            onMouseEnter: ()=>setOpen(null),
                                            children: "Home"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                                            lineNumber: 188,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MENU"].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                tabIndex: isCompact ? -1 : 0,
                                                "aria-expanded": open === m.id,
                                                "aria-controls": "mega-menu",
                                                onMouseEnter: ()=>enter(m.id),
                                                onFocus: ()=>enter(m.id),
                                                onClick: ()=>setOpen(open === m.id ? null : m.id),
                                                className: linkCls(isActive(m) || open === m.id),
                                                children: [
                                                    m.label,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {
                                                        open: open === m.id
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                        lineNumber: 205,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                lineNumber: 194,
                                                columnNumber: 17
                                            }, this)
                                        }, m.id, false, {
                                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                                            lineNumber: 193,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex shrink-0 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/ar",
                                        lang: "ar",
                                        dir: "rtl",
                                        className: `hidden rounded-xl px-2.5 py-1.5 text-[13px] font-medium text-brand-soft transition-colors hover:text-white sm:inline-flex lg:hidden ${isCompact ? 'sm:hidden' : ''}`,
                                        children: "العربية"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: contactHref,
                                        className: `inline-flex shrink-0 whitespace-nowrap items-center rounded-[14px] bg-brand text-[14px] font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-hover motion-reduce:transition-none ${isCompact ? 'h-[46px] px-4 sm:px-5' : 'h-12 px-4 sm:px-5'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sm:hidden",
                                                children: "Consultation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                lineNumber: 226,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden sm:inline",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CTA_LABEL"]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                lineNumber: 227,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                                        lineNumber: 220,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `ml-1.5 inline-flex shrink-0 items-center justify-center rounded-[14px] bg-white/[0.1] text-white transition-all duration-300 lg:hidden ${isCompact ? 'h-[46px] w-[46px]' : 'h-12 w-12'}`,
                                        "aria-label": mobile ? 'Close menu' : 'Open menu',
                                        "aria-expanded": mobile,
                                        onClick: ()=>setMobile((v)=>!v),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "relative block h-3 w-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${mobile ? 'top-[5px] rotate-45' : 'top-0'}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                    lineNumber: 239,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `absolute left-0 top-[5px] h-[1.5px] w-4 bg-current transition-opacity ${mobile ? 'opacity-0' : ''}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                    lineNumber: 240,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${mobile ? 'top-[5px] -rotate-45' : 'top-[10px]'}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                    lineNumber: 241,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                                            lineNumber: 238,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                                        lineNumber: 229,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "mega-menu",
                        onMouseEnter: ()=>clearTimeout(closeTimer.current),
                        className: `absolute inset-x-0 top-[74px] mx-auto hidden max-w-[980px] origin-top rounded-[28px] border border-white/10 bg-ink-2/95 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 lg:block ${active ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`,
                        children: active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MenuPanel, {
                            menu: active
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                            lineNumber: 255,
                            columnNumber: 22
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `pointer-events-auto fixed inset-x-3 bottom-3 top-[84px] overflow-y-auto rounded-[28px] border border-white/10 bg-ink-2 p-5 transition-all duration-300 lg:hidden ${mobile ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "divide-y divide-white/[0.06]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/",
                                    className: "block py-3.5 text-[19px] font-medium text-white",
                                    children: "Home"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                    lineNumber: 267,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 266,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MENU"].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "py-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "flex w-full items-center justify-between py-3 text-left text-[19px] font-medium text-white",
                                            "aria-expanded": mobileSection === m.id,
                                            onClick: ()=>setMobileSection(mobileSection === m.id ? null : m.id),
                                            children: [
                                                m.label,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {
                                                    open: mobileSection === m.id
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                    lineNumber: 280,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                                            lineNumber: 273,
                                            columnNumber: 15
                                        }, this),
                                        mobileSection === m.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pb-3",
                                            children: m.items.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: l.href,
                                                    className: "block py-1.5 text-[15px] text-white/70",
                                                    children: l.label
                                                }, l.href, false, {
                                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                                    lineNumber: 285,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/SiteNav.jsx",
                                            lineNumber: 283,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, m.id, true, {
                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                    lineNumber: 272,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/ar",
                                    lang: "ar",
                                    dir: "rtl",
                                    className: "block py-3.5 text-[18px] font-medium text-brand-soft",
                                    children: "العربية"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SiteNav.jsx",
                                    lineNumber: 294,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 293,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 grid grid-cols-2 gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: region.phoneHref,
                                className: "inline-flex h-12 items-center justify-center rounded-xl bg-white/[0.1] text-[15px] font-medium",
                                children: "Call us"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 300,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: contactHref,
                                onClick: ()=>setMobile(false),
                                className: "inline-flex h-12 items-center justify-center rounded-xl bg-brand text-[15px] font-medium",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CTA_LABEL"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SiteNav.jsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SiteNav.jsx",
                        lineNumber: 299,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SiteNav.jsx",
                lineNumber: 260,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SiteNav.jsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/motion.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const reduceMotion = ()=>("TURBOPACK compile-time value", "undefined") !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function useRevealGroup() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const root = ref.current;
        if (!root) return undefined;
        const items = root.matches('.reveal') ? [
            root
        ] : [
            ...root.querySelectorAll('.reveal')
        ];
        if (reduceMotion() || !('IntersectionObserver' in window)) {
            items.forEach((el)=>el.classList.add('is-in'));
            return undefined;
        }
        const io = new IntersectionObserver((entries)=>{
            entries.forEach((e)=>{
                if (e.isIntersecting) {
                    e.target.classList.add('is-in');
                    io.unobserve(e.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -6% 0px'
        });
        items.forEach((el)=>io.observe(el));
        return ()=>io.disconnect();
    }, []);
    return ref;
}
function RevealSection({ as: Tag = 'section', children, ...rest }) {
    const ref = useRevealGroup();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/motion.jsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
function useScrollProgress(ref, { end = 0.5 } = {}) {
    const [p, setP] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return undefined;
        if (reduceMotion()) //TURBOPACK unreachable
        ;
        let raf = 0;
        const update = ()=>{
            raf = 0;
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const total = r.height + vh * (1 - end);
            const v = (vh - r.top) / total;
            setP(Math.min(1, Math.max(0, v)));
        };
        const onScroll = ()=>{
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        window.addEventListener('resize', onScroll);
        return ()=>{
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [
        ref,
        end
    ]);
    return p;
}
function WordReveal({ text, className = '', as: Tag = 'p', dim = 'text-white/15', lit = 'text-white' }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const p = useScrollProgress(ref, {
        end: 0.35
    });
    const words = text.split(' ');
    const shown = Math.round(p * 1.25 * words.length);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        className: className,
        "aria-label": text.replace(/\*/g, ''),
        children: words.map((w, i)=>{
            const accent = w.startsWith('*');
            const clean = w.replace(/\*/g, '');
            const on = i < shown;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: `transition-colors duration-300 ${on ? accent ? 'text-brand' : lit : dim}`,
                children: [
                    clean,
                    i < words.length - 1 ? ' ' : ''
                ]
            }, `${w}-${i}`, true, {
                fileName: "[project]/src/components/ui/motion.jsx",
                lineNumber: 103,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/ui/motion.jsx",
        lineNumber: 97,
        columnNumber: 5
    }, this);
}
function useScrollScrub(ref, onProgress, { start = 0.96, end = 0.3 } = {}) {
    const cbRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(onProgress);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        cbRef.current = onProgress;
    }, [
        onProgress
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return undefined;
        if (reduceMotion()) //TURBOPACK unreachable
        ;
        let rafId = 0;
        let active = false;
        const update = ()=>{
            rafId = 0;
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            const startY = vh * start;
            const endY = vh * end;
            const raw = (startY - r.top) / Math.max(1, startY - endY);
            cbRef.current(Math.min(1, Math.max(0, raw)));
        };
        const onScroll = ()=>{
            if (!rafId) rafId = requestAnimationFrame(update);
        };
        const startListening = ()=>{
            if (active) return;
            active = true;
            update();
            window.addEventListener('scroll', onScroll, {
                passive: true
            });
            window.addEventListener('resize', onScroll, {
                passive: true
            });
        };
        const stopListening = ()=>{
            if (!active) return;
            active = false;
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };
        update();
        const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) startListening();
            else stopListening();
        }, {
            rootMargin: '140px 0px 140px 0px'
        }) : null;
        if (io) io.observe(el);
        else startListening();
        return ()=>{
            io?.disconnect();
            stopListening();
        };
    }, [
        ref,
        start,
        end
    ]);
}
function CountUp({ to, suffix = '', duration = 1400, className = '' }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [v, setV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return undefined;
        if (reduceMotion()) //TURBOPACK unreachable
        ;
        let raf = 0;
        const io = new IntersectionObserver(([e])=>{
            if (!e.isIntersecting) return;
            io.disconnect();
            const t0 = performance.now();
            const tick = (t)=>{
                const k = Math.min(1, (t - t0) / duration);
                setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
                if (k < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }, {
            threshold: 0.4
        });
        io.observe(el);
        return ()=>{
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, [
        to,
        duration
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        className: className,
        children: [
            v,
            suffix
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/motion.jsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/primitives.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `relative inline-flex overflow-hidden rounded-full p-[1px] ${isDark ? 'bg-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]' : 'bg-ink/15 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)]'} ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${center ? 'mx-auto text-center' : ''} max-w-[980px] ${className}`,
        children: [
            eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "reveal mb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H, {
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
            sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 16 16",
        width: "14",
        height: "14",
        fill: "none",
        "aria-hidden": "true",
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        className: `group inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${c} ${className}`,
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "border-b border-current/30 pb-0.5",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/primitives.jsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ArrowIcon, {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex gap-0.5 ${className}`,
        "aria-label": `${n} out of 5 stars`,
        children: [
            0,
            1,
            2,
            3,
            4
        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 20 20",
                width: "14",
                height: "14",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
}),"[project]/src/data/home.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Homepage content (moved from the old homepage components).
__turbopack_context__.s([
    "CERTIFICATES",
    ()=>CERTIFICATES,
    "CONTACT_SERVICES",
    ()=>CONTACT_SERVICES,
    "GOOGLE_REVIEWS",
    ()=>GOOGLE_REVIEWS,
    "SEO_SLIDES",
    ()=>SEO_SLIDES,
    "STATS",
    ()=>STATS
]);
const GOOGLE_REVIEWS = [
    {
        name: 'Sehar Dev ',
        meta: '1 review',
        stars: 5,
        time: '4 months ago',
        text: 'Absolute Solutions is a professional and reliable IT company in Riyadh. Their team is skilled, cooperative, and delivers high-quality software solutions on time. Highly recommended for anyone looking for modern and efficient IT services.',
        color: '#4285F4'
    },
    {
        name: 'moazzam qau',
        meta: '3 reviews',
        stars: 5,
        time: 'a year ago',
        text: 'Experienced and Professional staff. Deliver Project within time frame.',
        color: '#34A853'
    },
    {
        name: 'Mirza Munir Baig',
        meta: 'Local Guide · 47 reviews',
        stars: 4,
        time: '2 years ago',
        text: 'Very experts and genius IT people.',
        color: '#EA4335'
    },
    {
        name: 'Mahar Junaid',
        meta: '2 reviews',
        stars: 5,
        time: 'a year ago',
        text: 'I have a good experience.',
        color: '#FBBC05'
    },
    {
        name: 'programming solution',
        meta: '1 review',
        stars: 4,
        time: '4 years ago',
        text: 'Heard good remarks about this company.',
        color: '#7C4DFF'
    }
];
const CONTACT_SERVICES = [
    'VAPT (Vulnerability Assessment & Penetration Testing)',
    'SOC Management / 24/7 Monitoring',
    'Raptor Eye Platform',
    'Not sure yet, need advice'
];
const STATS = [
    {
        value: 20,
        suffix: '+',
        label: 'YEARS OF EXPERIENCE',
        desc: 'For over two decades, we have built and measured software that runs in production. Our journey reflects an unwavering commitment to engineering excellence, industry best practices, and adapting to modern technological shifts. By continuously refining our development lifecycles and software architectures, we ensure that every digital solution we deliver remains robust, scalable, and tailored to long-term business goals.'
    },
    {
        value: 54,
        suffix: '',
        label: 'EXPERTS TEAM',
        desc: 'Our executive team has guided the company through 23 years of continuous growth, including maintaining 100% client delivery. Alongside our core technical capabilities, our specialists excel in driving advanced SEO strategies, high-performing digital marketing, and user-centric UI/UX design. By combining deep technical proficiency with data-driven optimization, we ensure that every platform we launch scales effectively and delivers maximum digital impact.'
    },
    {
        value: 375,
        suffix: '',
        label: 'PROJECTS COMPLETED',
        desc: 'Absolute Solutions has set up a strong dedicated development team with wide expertise in PHP, JavaScript, and other technologies necessary for successful product delivery. Our team consists of several back-end software developers, a team lead, a QA specialist, and a project manager. Together with the client’s team and other distributed teams, we collaborate on the back-end of the website.'
    },
    {
        value: 340,
        suffix: '+',
        label: 'HAPPY CLIENTS',
        desc: 'Trusted by enterprises across KSA, the US, UK, and Australia, we take pride in building long-lasting partnerships driven by transparency and exceptional results. Our commitment to quality software delivery, responsive communication, and continuous post-launch support ensures that every client achieves measurable business growth. We continuously adapt to evolving market demands to deliver secure, scalable, and high-performance digital solutions worldwide.'
    }
];
const CERTIFICATES = [
    {
        name: 'ISO 27001:2022 Certification',
        subtitle: 'Information Security Management System',
        desc: 'This certificate demonstrates our commitment to maintaining the highest standards of information security management. ISO 27001:2022 certification validates that Absolute Solutions has implemented robust security controls and risk management processes to protect client data and information assets.',
        img: '/images/iso27001.png'
    },
    {
        name: 'ISO 9001:2015 Certification',
        subtitle: 'Quality Management System',
        desc: 'Our ISO 9001:2015 certification reflects our dedication to quality management and continuous improvement. This internationally recognized standard ensures that we consistently provide products and services that meet customer and regulatory requirements.',
        img: '/images/iso9001.png'
    }
];
const SEO_SLIDES = [
    {
        badge: 'VAPT',
        heading: 'Penetration Testing Services in Saudi Arabia',
        seoParagraph: 'Vulnerability assessment and penetration testing for web applications, networks, cloud, Microsoft 365, mobile apps and APIs. Black, grey or white box testing with risk-ranked reports, remediation guidance and retesting.',
        href: '/vapt'
    },
    {
        badge: 'SOC Management',
        heading: '24/7 SOC, SIEM & SOAR Monitoring',
        seoParagraph: 'Round-the-clock security monitoring, SIEM management, SOAR automation, threat intelligence, threat hunting and incident response, delivered by our Security Operations Center on the Raptor Eye platform or your existing SIEM.',
        href: '/soc-management'
    },
    {
        badge: 'Compliance',
        heading: 'NCA ECC, SAMA & ISO 27001 Ready Evidence',
        seoParagraph: 'Testing reports and monitoring records that support NCA ECC, SAMA CSF, SBP, SECP, PDPL, ISO 27001 and PCI DSS, from an ISO 27001:2022 certified cybersecurity company headquartered in Riyadh since 2003.',
        href: '/vapt#compliance'
    }
];
}),"[project]/src/data/homepage.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Homepage content (final structure, Dec 2026).
__turbopack_context__.s([
    "HOME_COMPLIANCE",
    ()=>HOME_COMPLIANCE,
    "HOME_FAQS",
    ()=>HOME_FAQS,
    "HOME_HERO",
    ()=>HOME_HERO,
    "HOME_SERVICES",
    ()=>HOME_SERVICES
]);
const HOME_HERO = {
    eyebrow: 'Cybersecurity company in Riyadh · since 2003',
    titleStart: 'Cybersecurity,',
    titleAccent: 'VAPT',
    titleEnd: '& 24/7 SOC',
    intro: 'We find the vulnerabilities attackers would use, help you fix them, certify the result and watch your systems around the clock, NCA ECC aligned and ISO 27001 certified, for enterprises across Saudi Arabia and beyond.',
    primaryCta: 'Request a Consultation'
};
const HOME_SERVICES = {
    title: 'Two services that close the gaps',
    sub: 'We find the weaknesses in your systems, then watch over them around the clock. Each service has its own complete page.',
    cards: [
        {
            title: 'VAPT',
            desc: 'Vulnerability assessment and penetration testing that shows exactly where attackers could get in, ranked by risk, with clear fixes and retesting.',
            points: [
                'Web, mobile & API testing',
                'Network & cloud testing',
                'Microsoft 365 assessment',
                'Reports regulators accept'
            ],
            href: '/vapt',
            cta: 'Explore VAPT'
        },
        {
            title: 'SOC Management',
            desc: 'A 24/7 Security Operations Center that monitors your systems, confirms real threats and responds before they become breaches.',
            points: [
                '24/7 monitoring',
                'SIEM & XDR',
                'Threat detection & response',
                'Incident management'
            ],
            href: '/soc-management',
            cta: 'Explore SOC Management'
        }
    ]
};
const HOME_COMPLIANCE = {
    eyebrow: 'Compliance',
    heading: 'Testing and monitoring that regulators accept',
    sub: 'Our VAPT reports and SOC records give you the evidence these frameworks require.',
    frameworks: [
        {
            name: 'NCA ECC',
            desc: 'Saudi Essential Cybersecurity Controls'
        },
        {
            name: 'SAMA CSF',
            desc: 'Cyber Security Framework for financial institutions'
        },
        {
            name: 'SBP',
            desc: 'State Bank of Pakistan requirements'
        },
        {
            name: 'SECP',
            desc: 'Securities & Exchange Commission of Pakistan'
        },
        {
            name: 'ISO/IEC 27001',
            desc: 'Information security management'
        },
        {
            name: 'PCI DSS',
            desc: 'Payment card data security'
        }
    ]
};
const HOME_FAQS = [
    {
        q: 'What does Absolute Solutions do?',
        a: 'Absolute Solutions is a cybersecurity company headquartered in Riyadh, Saudi Arabia, since 2003. We provide VAPT (vulnerability assessment and penetration testing) and SOC Management, and we build our own Raptor Eye cybersecurity platform.'
    },
    {
        q: 'Do you provide VAPT services in Saudi Arabia?',
        a: 'Yes. We provide vulnerability assessment and penetration testing for web applications, mobile apps, networks, APIs and cloud environments, with executive and technical reports and a VAPT certificate after re-testing.'
    },
    {
        q: 'How long does a VAPT take and what do we receive?',
        a: 'Most single web applications or small networks take 1 to 2 weeks from kick-off to report. You receive an executive summary for management, a technical fix report for developers and, after re-testing, a VAPT certificate.'
    },
    {
        q: 'Do you offer 24/7 security monitoring?',
        a: 'Yes. Our managed SOC monitors your servers, cloud, endpoints and network around the clock, with SIEM, SOAR, threat hunting and incident response delivered on our Raptor Eye platform or your existing SIEM.'
    },
    {
        q: 'Can you help us comply with NCA ECC and SAMA requirements?',
        a: 'Yes. Our VAPT reports and SOC monitoring records provide the testing and monitoring evidence that NCA ECC, SAMA CSF, PDPL, ISO 27001 and PCI DSS auditors expect.'
    },
    {
        q: 'Are you ISO certified?',
        a: 'Yes. Absolute Solutions is certified to ISO/IEC 27001:2022 for information security and ISO 9001:2015 for quality management.'
    },
    {
        q: 'Which countries do you serve?',
        a: 'Our headquarters is in Riyadh with an engineering center in Lahore, Pakistan, and contact offices in the United States and Australia. Many services, including VAPT and SOC monitoring, are delivered remotely worldwide.'
    }
];
}),"[project]/src/data/regions.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/data/services.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Website navigation & page structure (Dec 2026).
// Navbar: Home · Cybersecurity Services (VAPT, SOC Management) · Product (Raptor Eye) ·
//         Industries (raptoreye.net) · About Us · [Request a Consultation]
// Navbar, footer, homepage and quote forms all read from this file.
__turbopack_context__.s([
    "ABOUT_MENU",
    ()=>ABOUT_MENU,
    "ALL_SERVICE_LABELS",
    ()=>ALL_SERVICE_LABELS,
    "CTA_LABEL",
    ()=>CTA_LABEL,
    "INDUSTRIES",
    ()=>INDUSTRIES,
    "LEGAL_LINKS",
    ()=>LEGAL_LINKS,
    "MENU",
    ()=>MENU,
    "PRODUCTS",
    ()=>PRODUCTS,
    "QUOTE_HREF",
    ()=>QUOTE_HREF,
    "RAPTOR_EYE_PATH",
    ()=>RAPTOR_EYE_PATH,
    "RAPTOR_EYE_URL",
    ()=>RAPTOR_EYE_URL,
    "READY_PAGES",
    ()=>READY_PAGES,
    "SERVICES",
    ()=>SERVICES,
    "SOC_PATH",
    ()=>SOC_PATH,
    "VAPT_PATH",
    ()=>VAPT_PATH,
    "WHATSAPP_HREF",
    ()=>WHATSAPP_HREF,
    "WHATSAPP_NUMBER",
    ()=>WHATSAPP_NUMBER,
    "linkFor",
    ()=>linkFor
]);
const QUOTE_HREF = '/contact#quote';
const CTA_LABEL = 'Request a Consultation';
const RAPTOR_EYE_URL = 'https://www.raptoreye.net/';
const RE = (page)=>`${RAPTOR_EYE_URL}${page}`;
const VAPT_PATH = '/vapt';
const SOC_PATH = '/soc-management';
const RAPTOR_EYE_PATH = '/products/raptor-eye';
const WHATSAPP_NUMBER = '966508250090';
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Absolute Solutions, I would like to book a call about your cybersecurity services.')}`;
const SERVICES = {
    id: 'services',
    label: 'Cybersecurity Services',
    href: VAPT_PATH,
    blurb: 'Vulnerability assessment & penetration testing, and 24/7 SOC management.',
    items: [
        {
            id: 'vapt',
            label: 'VAPT (Vulnerability Assessment & Penetration Testing)',
            short: 'VAPT',
            href: VAPT_PATH
        },
        {
            id: 'soc',
            label: 'SOC Management',
            short: 'SOC Management',
            href: SOC_PATH
        }
    ]
};
const INDUSTRIES = {
    id: 'industries',
    label: 'Industries',
    href: RAPTOR_EYE_URL,
    external: true,
    blurb: 'Cybersecurity shaped by the regulations and threats of your sector.',
    items: [
        {
            id: 'banking',
            label: 'Banking & Financial Services',
            href: RE('industry-banking')
        },
        {
            id: 'healthcare',
            label: 'Healthcare & Life Sciences',
            href: RE('industry-healthcare')
        },
        {
            id: 'government',
            label: 'Government & Public Sector',
            href: RE('industry-government')
        },
        {
            id: 'energy',
            label: 'Energy & Utilities',
            href: RE('industry-energy')
        },
        {
            id: 'telecom',
            label: 'Telecommunications',
            href: RE('industry-telecom')
        },
        {
            id: 'manufacturing',
            label: 'Manufacturing & Industrial',
            href: RE('industry-manufacturing')
        },
        {
            id: 'technology',
            label: 'Technology & SaaS',
            href: RE('industry-it-technology')
        }
    ]
};
const PRODUCTS = {
    id: 'products',
    label: 'Product',
    href: RAPTOR_EYE_PATH,
    blurb: 'Raptor Eye, our own cybersecurity platform (raptoreye.net).',
    items: [
        {
            id: 'raptor-eye',
            label: 'Raptor Eye Cybersecurity Platform',
            href: RAPTOR_EYE_PATH
        },
        {
            id: 'raptor-eye-site',
            label: 'Visit raptoreye.net',
            href: RAPTOR_EYE_URL
        }
    ]
};
const ABOUT_MENU = {
    id: 'about',
    label: 'About Us',
    href: '/about',
    blurb: 'ISO 27001 certified cybersecurity company, Riyadh, since 2003.',
    items: [
        {
            id: 'history',
            label: 'Company History',
            href: '/about#history'
        },
        {
            id: 'mission',
            label: 'Our Mission',
            href: '/about#mission'
        },
        {
            id: 'vision',
            label: 'Our Vision',
            href: '/about#vision'
        },
        {
            id: 'iso',
            label: 'ISO Certification',
            href: '/compliance-certificates'
        }
    ]
};
const LEGAL_LINKS = [
    {
        label: 'Privacy Policy',
        href: '/privacy-policy'
    },
    {
        label: 'Terms & Conditions',
        href: '/terms-and-conditions'
    },
    {
        label: 'Disclaimer',
        href: '/disclaimer'
    }
];
const MENU = [
    SERVICES,
    PRODUCTS,
    INDUSTRIES,
    ABOUT_MENU
];
const isLocal = (href)=>href.startsWith('/');
const READY_PAGES = new Set([
    '/',
    '/contact',
    ...LEGAL_LINKS.map((l)=>l.href),
    ...MENU.flatMap((m)=>[
            m.href,
            ...m.items.map((i)=>i.href.split('#')[0])
        ]).filter(isLocal)
]);
function linkFor(href, fallback = QUOTE_HREF) {
    if (!href) return fallback;
    if (href.startsWith(RAPTOR_EYE_URL)) return href;
    const base = href.split('#')[0];
    return READY_PAGES.has(base) ? href : fallback;
}
const ALL_SERVICE_LABELS = [
    'VAPT (Vulnerability Assessment & Penetration Testing)',
    'SOC Management',
    'Raptor Eye Cybersecurity Platform',
    'Not sure yet, need advice'
];
}),"[project]/src/data/site.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Site-wide content shared by every page: contact details, offices, logos and social links.
// Navigation and service structure live in src/data/services.js.
__turbopack_context__.s([
    "COMPLIANCE_CERTIFICATES_URL",
    ()=>COMPLIANCE_CERTIFICATES_URL,
    "MAIN_PHONE",
    ()=>MAIN_PHONE,
    "MAIN_PHONE_HREF",
    ()=>MAIN_PHONE_HREF,
    "OFFICES",
    ()=>OFFICES,
    "PARTNERS",
    ()=>PARTNERS,
    "SALES_EMAIL",
    ()=>SALES_EMAIL,
    "SITE_URL",
    ()=>SITE_URL,
    "SOCIAL_LINKS",
    ()=>SOCIAL_LINKS,
    "TRUST_LOGOS",
    ()=>TRUST_LOGOS,
    "WHATSAPP_NUMBER",
    ()=>WHATSAPP_NUMBER
]);
const SITE_URL = 'https://ab-sol.com';
const WHATSAPP_NUMBER = '966508250090';
const SALES_EMAIL = 'salesksa@ab-sol.net';
const MAIN_PHONE = '+966 50 825 0090';
const MAIN_PHONE_HREF = 'tel:+966508250090';
const OFFICES = [
    {
        id: 'sa',
        img: '/images/about/riyadh-office.webp',
        country: 'Saudi Arabia',
        role: 'Headquarters: Riyadh',
        hq: true,
        isStaffedOffice: true,
        href: '/contact',
        address: 'King Abdullah Road, Exit 10, P.O. Box 7021, Code 12482, Riyadh, Saudi Arabia.',
        email: 'salesksa@ab-sol.net',
        phone: '+966 50 825 0090',
        phoneHref: 'tel:+966508250090',
        mapQuery: 'King Abdullah Road Exit 10 Riyadh Saudi Arabia'
    },
    {
        id: 'us',
        img: '/images/Venture X Naples (Tamiami Trail North).jpg',
        country: 'United States',
        role: 'USA Contact Office: Naples, FL',
        isStaffedOffice: false,
        href: '/contact',
        address: '4850 Tamiami Trail North, Suite 301, Naples, FL 34103, USA.',
        email: 'salesusa@ab-sol.net',
        phone: '+1 (470) 233-5507',
        phoneHref: 'tel:+14702335507',
        mapQuery: '4850 Tamiami Trail North Naples FL 34103'
    },
    {
        id: 'au',
        img: '/images/Australia Post (Parramatta CBD Post Office).jpg',
        country: 'Australia',
        role: 'Australia Contact Desk: Parramatta',
        isStaffedOffice: false,
        href: '/contact',
        address: 'Parcel Collect 10016 58835, 57-59 Macquarie Street, Parramatta NSW 2150, Australia.',
        email: 'salesaus@ab-sol.net',
        phone: '+61 2 8107 0923',
        phoneHref: 'tel:+61281070923',
        mapQuery: '57-59 Macquarie Street Parramatta NSW 2150 Australia'
    },
    {
        id: 'pk',
        img: '/images/Haly Tower.jpg',
        country: 'Pakistan',
        role: 'Engineering Center: Lahore',
        isStaffedOffice: true,
        href: '/contact',
        address: '902-B, Haly Tower, Block R, DHA Phase 6, Lahore, Pakistan.',
        email: 'salespk@ab-sol.net',
        phone: '+92 322 884 4013',
        phoneHref: 'tel:+923228844013',
        mapQuery: 'Haly Tower DHA Phase 6 Block R Lahore Pakistan'
    }
];
const TRUST_LOGOS = [
    {
        name: 'IBM',
        img: '/images/IBM.png',
        fallback: 'IBM'
    },
    {
        name: 'HP',
        img: '/images/HP.png',
        fallback: 'HP'
    },
    {
        name: 'Fortinet',
        img: '/images/Fortinet.png',
        fallback: 'FORTINET'
    },
    {
        name: 'Oracle',
        img: '/images/Oracle.png',
        fallback: 'ORACLE'
    },
    {
        name: 'Imperva',
        img: '/images/Imperva.png',
        fallback: 'IMPERVA'
    },
    {
        name: 'Microrage',
        img: '/images/Microrage.png',
        fallback: 'MICRORAGE'
    },
    {
        name: 'Silver Peak',
        img: '/images/SilverPeak.png',
        fallback: 'SILVER PEAK'
    },
    {
        name: 'GFi',
        img: '/images/GFi.png',
        fallback: 'GFi'
    },
    {
        name: 'Array Networks',
        img: '/images/ArrayNetworks.png',
        fallback: 'ARRAY NETWORKS'
    },
    {
        name: 'Paragon',
        img: '/images/Paragon.svg',
        fallback: 'PARAGON'
    }
];
const PARTNERS = [
    {
        name: 'AWS',
        img: '/images/Amazon_Web_Services_Logo.svg.webp'
    },
    {
        name: 'Microsoft',
        img: '/images/Microsoft engineering softwares.avif'
    },
    {
        name: 'Google Cloud',
        img: '/images/Google Cloud development.png'
    },
    {
        name: 'IBM',
        img: '/images/IBM.png'
    }
];
const COMPLIANCE_CERTIFICATES_URL = '/compliance-certificates';
const SOCIAL_LINKS = [
    {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/absolue-solutions/'
    },
    {
        id: 'facebook',
        label: 'Facebook',
        href: 'https://www.facebook.com/absolutesolutions1'
    },
    {
        id: 'youtube',
        label: 'YouTube',
        href: 'https://www.youtube.com/@AbsoluteSolutions1'
    },
    {
        id: 'x',
        label: 'X',
        href: 'https://x.com/absoleSolution'
    }
];
})]})(),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0s10zdzeb9qx9._.js.map