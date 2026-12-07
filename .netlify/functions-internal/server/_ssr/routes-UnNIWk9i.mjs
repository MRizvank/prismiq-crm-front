import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { A as FileCheckCorner, B as ChevronLeft, C as LogOut, D as Layers, E as LayoutDashboard, F as ClipboardCheck, G as Building2, H as Check, I as CircleDollarSign, J as ArrowDownLeft, K as BookOpen, L as CircleCheck, M as Ellipsis, N as Download, O as Landmark, P as Clock3, R as CircleAlert, S as Mail, T as Lock, U as ChartColumn, V as ChevronDown, W as Calendar, _ as Plus, a as UserPlus, b as PackageCheck, c as ShoppingCart, d as Settings, f as Send, g as Printer, h as Receipt, i as User, j as ExternalLink, k as FileText, l as ShieldCheck, m as Save, n as Wallet, o as Truck, p as Search, q as Bell, r as Users, s as Trash2, t as X, u as ShieldAlert, v as Phone, w as LogIn, x as Menu, y as Pen, z as ChevronRight } from "../_libs/lucide-react.mjs";
import { i as Slot } from "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { P as addDays, S as isValid, l as format } from "../_libs/date-fns.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import { i as Trigger, n as Portal, r as Root2, t as Content2 } from "../_libs/@radix-ui/react-popover+[...].mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as autoTable } from "../_libs/jspdf-autotable.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-UnNIWk9i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary-hover",
			accent: "bg-action text-action-foreground hover:bg-action-hover",
			outline: "border border-border bg-card/70 text-foreground hover:bg-muted",
			ghost: "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			destructive: "bg-red-600 text-white hover:bg-red-700"
		},
		size: {
			default: "h-9 px-3",
			sm: "h-7 px-2.5 text-[11px]",
			icon: "size-9 p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = (0, import_react.forwardRef)(({ className, variant, size, asChild, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		ref,
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
});
Button.displayName = "Button";
function Calendar$1({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn("w-fit", defaultClassNames.root),
			months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn("has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border", defaultClassNames.dropdown_root),
			dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
			caption_label: cn("select-none font-medium", captionLayout === "label" ? "text-sm" : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5", defaultClassNames.caption_label),
			table: "w-full border-collapse",
			weekdays: cn("flex", defaultClassNames.weekdays),
			weekday: cn("text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal", defaultClassNames.weekday),
			week: cn("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn("text-muted-foreground select-none text-[0.8rem]", defaultClassNames.week_number),
			day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", defaultClassNames.day),
			range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
			range_middle: cn("rounded-none", defaultClassNames.range_middle),
			range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
			today: cn("bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					className: cn("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					className: cn("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-4", className),
					...props
				});
			},
			DayButton: CalendarDayButton,
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers["focused"]) ref.current?.focus();
	}, [modifiers]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		ref,
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(),
		"data-selected-single": modifiers["selected"] && !modifiers["range_start"] && !modifiers["range_end"] && !modifiers["range_middle"],
		"data-range-start": modifiers["range_start"],
		"data-range-end": modifiers["range_end"],
		"data-range-middle": modifiers["range_middle"],
		className: cn("data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = Content2.displayName;
var prismiq_logo_png_asset_default = {
	version: 1,
	asset_id: "0d88e99c-1096-488d-9c62-74988e4a3782",
	project_id: "a1fa95e7-c1a1-42a9-ab79-a3980a961e3a",
	url: "/prismiq-logo.png",
	r2_key: "a/v1/a1fa95e7-c1a1-42a9-ab79-a3980a961e3a/0d88e99c-1096-488d-9c62-74988e4a3782/prismiq-logo.png",
	original_filename: "prismiq-logo.png",
	size: 39012,
	content_type: "image/png",
	created_at: "2026-09-21T12:31:08Z"
};
var PROD_API_URL = "https://prismq-crm-backend.onrender.com/api";
var envApiUrl = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
}["VITE_API_URL"]?.trim();
var API_BASE = envApiUrl && /^https?:\/\//i.test(envApiUrl) ? envApiUrl.replace(/\/+$/, "") : PROD_API_URL;
var TOKEN_KEY = "prismiq_auth_token";
var USER_KEY = "prismiq_auth_user";
var authApi = {
	getToken() {
		if (typeof window === "undefined") return null;
		return localStorage.getItem(TOKEN_KEY);
	},
	setToken(token) {
		if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, token);
	},
	removeToken() {
		if (typeof window !== "undefined") {
			localStorage.removeItem(TOKEN_KEY);
			localStorage.removeItem(USER_KEY);
		}
	},
	getStoredUser() {
		if (typeof window === "undefined") return null;
		const userStr = localStorage.getItem(USER_KEY);
		if (!userStr) return null;
		try {
			return JSON.parse(userStr);
		} catch {
			return null;
		}
	},
	setStoredUser(user) {
		if (typeof window !== "undefined") localStorage.setItem(USER_KEY, JSON.stringify(user));
	},
	async signup(payload) {
		const res = await fetch(`${API_BASE}/auth/signup`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload)
		});
		const data = await res.json();
		if (!res.ok) throw new Error(Array.isArray(data.message) ? data.message.join(", ") : data.message || "Signup failed");
		if (data.accessToken) {
			this.setToken(data.accessToken);
			this.setStoredUser(data.user);
		}
		return data;
	},
	async login(payload) {
		const res = await fetch(`${API_BASE}/auth/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload)
		});
		const data = await res.json();
		if (!res.ok) throw new Error(Array.isArray(data.message) ? data.message.join(", ") : data.message || "Login failed");
		if (data.accessToken) {
			this.setToken(data.accessToken);
			this.setStoredUser(data.user);
		}
		return data;
	},
	async getProfile() {
		const token = this.getToken();
		if (!token) throw new Error("Not authenticated");
		const res = await fetch(`${API_BASE}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
		const data = await res.json();
		if (!res.ok) throw new Error(data.message || "Failed to fetch user profile");
		this.setStoredUser(data.user);
		return data.user;
	},
	logout() {
		this.removeToken();
	}
};
function AuthModal({ isOpen, onClose, currentUser, onAuthSuccess, onLogout }) {
	const [tab, setTab] = (0, import_react.useState)("login");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [companyName, setCompanyName] = (0, import_react.useState)("Prismiq Technologies LLC");
	const [designation, setDesignation] = (0, import_react.useState)("Operations Admin");
	const [phone, setPhone] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!isOpen) {
			setError(null);
			setSuccessMsg(null);
		}
	}, [isOpen]);
	if (!isOpen) return null;
	const performLogin = async (loginEmail, loginPass) => {
		setError(null);
		setLoading(true);
		try {
			const res = await authApi.login({
				email: loginEmail,
				password: loginPass
			});
			setSuccessMsg(`Welcome, ${res.user.name}!`);
			onAuthSuccess(res.user);
			setTimeout(() => {
				onClose();
				setSuccessMsg(null);
			}, 600);
		} catch (err) {
			setError(err.message || "Invalid email or password.");
		} finally {
			setLoading(false);
		}
	};
	const handleLogin = async (e) => {
		e.preventDefault();
		await performLogin(email, password);
	};
	const handleSignup = async (e) => {
		e.preventDefault();
		setError("User self-registration is currently disabled. Please contact your Super Administrator.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-overlay/70 p-4 backdrop-blur-sm animate-enter",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative max-h-[92vh] w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-modal flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center justify-between border-b border-border bg-card/60 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: prismiq_logo_png_asset_default.url,
						alt: "Prismiq",
						className: "h-8 w-24 object-contain brightness-0 invert"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: "Identity & Access"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: onClose,
					className: "size-7 rounded-full text-muted-foreground hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-y-auto p-6 space-y-4",
				children: currentUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex size-14 items-center justify-center rounded-full bg-action/20 text-action",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: currentUser.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: currentUser.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.designation || currentUser.role }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentUser.companyName || "Prismiq Technologies LLC" })
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border bg-background p-3.5 text-left text-xs space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Session Status:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-success flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-success" }), " Active JWT"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Database:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] text-primary",
										children: "MongoDB Atlas (Live)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Assigned Role:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] font-semibold uppercase",
										children: currentUser.role
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "flex-1",
								onClick: onClose,
								children: "Close"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "destructive",
								className: "flex-1 gap-1.5",
								onClick: () => {
									authApi.logout();
									onLogout();
									onClose();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5" }), "Sign out"]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex rounded-lg border border-border bg-muted/40 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setTab("login");
									setError(null);
								},
								className: `flex flex-1 items-center justify-center gap-2 rounded-md py-1.5 text-xs font-semibold transition ${tab === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-3.5" }), "Sign in"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: true,
								onClick: () => {},
								className: `flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${tab === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground/60 cursor-not-allowed opacity-60"}`,
								title: "User self-registration is disabled. Accounts are managed by Super Admin.",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create account" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-muted px-1.5 py-0.2 text-[9px] font-semibold text-muted-foreground uppercase",
										children: "Disabled"
									})
								]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
							children: error
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md border border-success/30 bg-success/10 p-3 text-xs text-success flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						}),
						tab === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleLogin,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-medium text-muted-foreground",
									children: "Email address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										value: email,
										onChange: (e) => setEmail(e.target.value),
										placeholder: "name@prismiq.ae",
										className: "field pl-9"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-medium text-muted-foreground",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										required: true,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										placeholder: "••••••••",
										className: "field pl-9"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: loading,
									className: "w-full mt-2 font-semibold",
									children: loading ? "Authenticating…" : "Sign In"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0 mt-0.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-amber-300",
											children: "Registration Disabled"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground leading-relaxed",
											children: [
												"Public registration is disabled. User accounts and roles are provisioned exclusively by the ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Super Admin" }),
												"."
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
									onSubmit: handleSignup,
									className: "space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
										disabled: true,
										className: "space-y-3 opacity-60",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Full Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													value: name,
													onChange: (e) => setName(e.target.value),
													placeholder: "e.g. Omar Al Mazrouei",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Business Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													required: true,
													value: email,
													onChange: (e) => setEmail(e.target.value),
													placeholder: "name@prismiq.ae",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Password (min 6 characters)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "password",
													required: true,
													minLength: 6,
													value: password,
													onChange: (e) => setPassword(e.target.value),
													placeholder: "••••••••",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-[11px] font-medium text-muted-foreground",
													children: "Category / Role"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													className: "field mt-1 text-xs",
													value: designation,
													onChange: (e) => setDesignation(e.target.value),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Super Admin",
															children: "Super Admin"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Operations Admin",
															children: "Operations Admin"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Finance Manager",
															children: "Finance Manager"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Senior Accountant",
															children: "Senior Accountant"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Sales Executive",
															children: "Sales Executive"
														})
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-[11px] font-medium text-muted-foreground",
													children: "Company Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative mt-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "absolute left-3 top-2.5 size-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: companyName,
														onChange: (e) => setCompanyName(e.target.value),
														placeholder: "Prismiq LLC",
														className: "field pl-8 text-xs"
													})]
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: true,
												className: "w-full mt-2 font-semibold cursor-not-allowed opacity-60",
												children: "Registration Disabled by Admin"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center pt-1 border-t border-border/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTab("login"),
										className: "text-xs text-primary hover:underline font-medium",
										children: "← Return to Sign In"
									})
								})
							]
						})
					]
				})
			})]
		})
	});
}
function LoginPage({ onLoginSuccess }) {
	const [tab, setTab] = (0, import_react.useState)("login");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [companyName, setCompanyName] = (0, import_react.useState)("Prismiq Technologies LLC");
	const [designation, setDesignation] = (0, import_react.useState)("Operations Admin");
	const [phone, setPhone] = (0, import_react.useState)("");
	const performLogin = async (loginEmail, loginPass) => {
		setError(null);
		setLoading(true);
		try {
			const res = await authApi.login({
				email: loginEmail,
				password: loginPass
			});
			setSuccessMsg(`Welcome, ${res.user.name}! Redirecting to Dashboard...`);
			setTimeout(() => {
				onLoginSuccess(res.user);
			}, 500);
		} catch (err) {
			setError(err.message || "Invalid email or password. Please check your credentials.");
		} finally {
			setLoading(false);
		}
	};
	const handleLoginSubmit = async (e) => {
		e.preventDefault();
		await performLogin(email, password);
	};
	const handleSignupSubmit = async (e) => {
		e.preventDefault();
		setError("User self-registration is currently disabled. Please contact your Super Administrator.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen flex flex-col justify-center items-center p-4 bg-background text-foreground overflow-x-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ambient" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md animate-enter",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center mb-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-16 w-48 items-center justify-center rounded-xl bg-sidebar/80 p-2 border border-sidebar-border shadow-panel backdrop-blur-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: prismiq_logo_png_asset_default.url,
								alt: "Prismiq Technologies",
								className: "h-10 w-full object-contain brightness-0 invert"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 text-xl font-bold tracking-tight",
							children: "Prismiq Finance & CRM"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Dubai HQ · Confidential Accounting & Operations Workspace"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-popover shadow-modal p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex rounded-lg border border-border bg-muted/40 p-1 mb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setTab("login");
									setError(null);
								},
								className: `flex flex-1 items-center justify-center gap-2 rounded-md py-1.5 text-xs font-semibold transition ${tab === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-3.5" }), "Sign In"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: true,
								onClick: () => {},
								className: `flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${tab === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground/60 cursor-not-allowed opacity-60"}`,
								title: "User self-registration is disabled. Accounts are provisioned exclusively by Super Admin.",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Account" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-muted px-1.5 py-0.2 text-[9px] font-semibold text-muted-foreground uppercase",
										children: "Disabled"
									})
								]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
							children: error
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 rounded-md border border-success/30 bg-success/10 p-3 text-xs text-success flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						}),
						tab === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleLoginSubmit,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-medium text-muted-foreground",
									children: "Business Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										value: email,
										onChange: (e) => setEmail(e.target.value),
										placeholder: "name@prismiq.ae",
										className: "field pl-9"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-medium text-muted-foreground",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										required: true,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										placeholder: "••••••••",
										className: "field pl-9"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: loading,
									className: "w-full mt-2 font-semibold",
									children: loading ? "Verifying credentials..." : "Sign In to Prismiq CRM"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0 mt-0.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-amber-300",
											children: "Self-Registration Disabled"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground leading-relaxed",
											children: [
												"Public account creation is disabled. User accounts and role categories are provisioned exclusively by the ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Super Admin" }),
												" in the User Management workspace."
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
									onSubmit: handleSignupSubmit,
									className: "space-y-3.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
										disabled: true,
										className: "space-y-3.5 opacity-60",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Full Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													value: name,
													onChange: (e) => setName(e.target.value),
													placeholder: "e.g. Omar Al Mazrouei",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Business Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													required: true,
													value: email,
													onChange: (e) => setEmail(e.target.value),
													placeholder: "name@prismiq.ae",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Password (min 6 chars)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "password",
													required: true,
													minLength: 6,
													value: password,
													onChange: (e) => setPassword(e.target.value),
													placeholder: "••••••••",
													className: "field pl-9"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-[11px] font-medium text-muted-foreground",
													children: "Role Category"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													className: "field mt-1 text-xs",
													value: designation,
													onChange: (e) => setDesignation(e.target.value),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Super Admin",
															children: "Super Admin"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Operations Admin",
															children: "Operations Admin"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Finance Manager",
															children: "Finance Manager"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Senior Accountant",
															children: "Senior Accountant"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "Sales Executive",
															children: "Sales Executive"
														})
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-[11px] font-medium text-muted-foreground",
													children: "Company"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative mt-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "absolute left-3 top-2.5 size-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: companyName,
														onChange: (e) => setCompanyName(e.target.value),
														placeholder: "Prismiq LLC",
														className: "field pl-8 text-xs"
													})]
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-medium text-muted-foreground",
												children: "Phone (optional)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "absolute left-3 top-2.5 size-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: phone,
													onChange: (e) => setPhone(e.target.value),
													placeholder: "+971 50...",
													className: "field pl-8 text-xs"
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: true,
												className: "w-full mt-2 font-semibold cursor-not-allowed opacity-60",
												children: "Registration Disabled by Administrator"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center pt-1 border-t border-border/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTab("login"),
										className: "text-xs text-primary hover:underline font-medium",
										children: "← Return to Sign In"
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-[11px] text-muted-foreground",
					children: "Protected by JWT & MongoDB Atlas · Confidential Enterprise CRM"
				})
			]
		})]
	});
}
function getAuthHeaders() {
	return {
		"Content-Type": "application/json",
		Authorization: `Bearer ${authApi.getToken() || ""}`
	};
}
var usersApi = {
	async getAll() {
		const res = await fetch(`${API_BASE}/users`, { headers: getAuthHeaders() });
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(err.message || "Failed to fetch users. Super Admin access required.");
		}
		return res.json();
	},
	async getOne(id) {
		const res = await fetch(`${API_BASE}/users/${encodeURIComponent(id)}`, { headers: getAuthHeaders() });
		if (!res.ok) throw new Error("User not found");
		return res.json();
	},
	async create(payload) {
		const res = await fetch(`${API_BASE}/users`, {
			method: "POST",
			headers: getAuthHeaders(),
			body: JSON.stringify(payload)
		});
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(Array.isArray(err.message) ? err.message.join(", ") : err.message || "Failed to create user");
		}
		return res.json();
	},
	async update(id, payload) {
		const res = await fetch(`${API_BASE}/users/${encodeURIComponent(id)}`, {
			method: "PATCH",
			headers: getAuthHeaders(),
			body: JSON.stringify(payload)
		});
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(Array.isArray(err.message) ? err.message.join(", ") : err.message || "Failed to update user");
		}
		return res.json();
	},
	async remove(id) {
		const res = await fetch(`${API_BASE}/users/${encodeURIComponent(id)}`, {
			method: "DELETE",
			headers: getAuthHeaders()
		});
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(err.message || "Failed to delete user");
		}
		return res.json();
	}
};
var ROLE_OPTIONS = [
	{
		value: "super_admin",
		label: "Super Admin",
		color: "bg-purple-500/15 text-purple-400 border-purple-500/30",
		defaultDesig: "Super Admin & Director"
	},
	{
		value: "admin",
		label: "Operations Admin",
		color: "bg-blue-500/15 text-blue-400 border-blue-500/30",
		defaultDesig: "Operations Administrator"
	},
	{
		value: "manager",
		label: "Finance Manager",
		color: "bg-amber-500/15 text-amber-400 border-amber-500/30",
		defaultDesig: "Finance & Branch Manager"
	},
	{
		value: "accountant",
		label: "Senior Accountant",
		color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
		defaultDesig: "Senior Accountant"
	},
	{
		value: "sales",
		label: "Sales Executive",
		color: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
		defaultDesig: "Senior Sales Executive"
	}
];
function UserManagementWorkspace({ currentUser }) {
	const [users, setUsers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("All");
	const [createModalOpen, setCreateModalOpen] = (0, import_react.useState)(false);
	const [editingUser, setEditingUser] = (0, import_react.useState)(null);
	const [deleteConfirmUser, setDeleteConfirmUser] = (0, import_react.useState)(null);
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)(null);
	const loadUsers = async () => {
		setLoading(true);
		try {
			const data = await usersApi.getAll();
			setUsers(data);
		} catch (err) {
			setFeedbackMsg({
				type: "error",
				text: err.message || "Failed to load users"
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadUsers();
	}, []);
	const showFeedback = (text, type = "success") => {
		setFeedbackMsg({
			type,
			text
		});
		setTimeout(() => setFeedbackMsg(null), 3500);
	};
	const filteredUsers = (0, import_react.useMemo)(() => {
		return users.filter((u) => {
			const matchesQuery = `${u.name} ${u.email} ${u.designation || ""} ${u.role}`.toLowerCase().includes(query.toLowerCase());
			const matchesRole = roleFilter === "All" || u.role === roleFilter;
			return matchesQuery && matchesRole;
		});
	}, [
		users,
		query,
		roleFilter
	]);
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: users.length,
			active: users.filter((u) => u.isActive).length,
			superAdmins: users.filter((u) => u.role === "super_admin").length,
			opsStaff: users.filter((u) => u.role === "manager" || u.role === "accountant" || u.role === "sales").length
		};
	}, [users]);
	const handleDelete = async (userToDelete) => {
		try {
			await usersApi.remove(userToDelete._id);
			setUsers((prev) => prev.filter((u) => u._id !== userToDelete._id));
			showFeedback(`User ${userToDelete.name} has been removed.`);
			setDeleteConfirmUser(null);
		} catch (err) {
			showFeedback(err.message || "Failed to delete user", "error");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-purple-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-purple-400 border border-purple-500/20",
							children: "Super Admin Control"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-semibold",
						children: "User & Access Management"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Manage system users, access categories, designations and security permissions in MongoDB Atlas."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setCreateModalOpen(true),
					className: "gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4" }), "Add new user"]
				})]
			}),
			feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-2 rounded-lg border p-3 text-xs ${feedbackMsg.type === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}`,
				children: [feedbackMsg.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedbackMsg.text })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total System Users"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold",
								children: stats.total
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Live accounts in Atlas"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Active Users"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-success",
								children: stats.active
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Authenticated access granted"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Super Administrators"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-purple-400",
								children: stats.superAdmins
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Full governance access"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Operational Roles"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-primary",
								children: stats.opsStaff
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Managers, Accountants, Sales"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-b border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "searchbox flex min-w-64 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search user name, email, role or designation..."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "segmented",
							children: [
								"All",
								"super_admin",
								"admin",
								"manager",
								"accountant",
								"sales"
							].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRoleFilter(r),
								className: roleFilter === r ? "active capitalize" : "capitalize",
								children: r === "All" ? "All Roles" : r.replace("_", " ")
							}, r))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "User" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Access Category" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Designation" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Company" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Phone" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Actions"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "py-8 text-center text-xs text-muted-foreground",
								children: "Loading users from MongoDB Atlas..."
							}) }) : filteredUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "py-8 text-center text-xs text-muted-foreground",
								children: "No users found matching your criteria."
							}) }) : filteredUsers.map((u) => {
								const roleCfg = ROLE_OPTIONS.find((opt) => opt.value === u.role) || {
									label: u.role,
									color: "bg-muted text-foreground border-border"
								};
								const isCurrentSelf = currentUser.email === u.email;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid size-8 shrink-0 place-items-center rounded-md bg-primary-soft text-primary font-bold text-xs",
											children: u.name.slice(0, 2).toUpperCase()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-xs flex items-center gap-1.5",
											children: [u.name, isCurrentSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded bg-muted px-1.5 py-0.2 text-[9px] text-muted-foreground",
												children: "You"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground",
											children: u.email
										})] })]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${roleCfg.color}`,
										children: roleCfg.label
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-xs font-medium",
										children: u.designation || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-xs text-muted-foreground",
										children: u.companyName || "Prismiq LLC"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "font-mono text-xs text-muted-foreground",
										children: u.phone || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: u.isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] font-semibold text-success",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-success" }), " Active"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-muted-foreground" }), " Inactive"]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-end gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												onClick: () => setEditingUser(u),
												className: "size-7 text-muted-foreground hover:text-primary",
												title: "Edit User & Access",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "size-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												disabled: isCurrentSelf,
												onClick: () => setDeleteConfirmUser(u),
												className: `size-7 text-muted-foreground hover:text-destructive ${isCurrentSelf ? "opacity-30 cursor-not-allowed" : ""}`,
												title: isCurrentSelf ? "Cannot delete own Super Admin account" : "Remove User",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
											})]
										})
									})
								] }, u._id);
							}) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Total ",
							filteredUsers.length,
							" users"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono",
							children: "Super Admin Governance · Live MongoDB Atlas"
						})]
					})
				]
			}),
			createModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddUserModal, {
				onClose: () => setCreateModalOpen(false),
				onCreated: (newUser) => {
					setUsers((prev) => [newUser, ...prev]);
					showFeedback(`User ${newUser.name} created successfully!`);
					setCreateModalOpen(false);
				}
			}),
			editingUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditUserModal, {
				user: editingUser,
				onClose: () => setEditingUser(null),
				onUpdated: (updated) => {
					setUsers((prev) => prev.map((u) => u._id === updated._id ? updated : u));
					showFeedback(`User ${updated.name} updated successfully!`);
					setEditingUser(null);
				}
			}),
			deleteConfirmUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[110] flex items-center justify-center bg-overlay/70 p-4 backdrop-blur-sm animate-enter",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-xl border border-border bg-popover p-5 shadow-modal space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-10 place-items-center rounded-full bg-destructive/15",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-sm text-foreground",
								children: "Remove User Account?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: deleteConfirmUser.name
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground leading-5",
							children: [
								"Are you sure you want to permanently delete ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: deleteConfirmUser.email
								}),
								"? They will immediately lose all system access."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 justify-end pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => setDeleteConfirmUser(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								size: "sm",
								onClick: () => handleDelete(deleteConfirmUser),
								children: "Yes, Delete User"
							})]
						})
					]
				})
			})
		]
	});
}
function AddUserModal({ onClose, onCreated }) {
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("admin");
	const [designation, setDesignation] = (0, import_react.useState)("Operations Administrator");
	const [companyName, setCompanyName] = (0, import_react.useState)("Prismiq Technologies LLC");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const handleRoleChange = (newRole) => {
		setRole(newRole);
		const preset = ROLE_OPTIONS.find((r) => r.value === newRole);
		if (preset) setDesignation(preset.defaultDesig);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			onCreated(await usersApi.create({
				name,
				email,
				password,
				role,
				designation,
				companyName,
				phone
			}));
		} catch (err) {
			setError(err.message || "Failed to create user");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-overlay/70 p-4 backdrop-blur-sm animate-enter",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-modal",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-border bg-card/60 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: "Add New System User"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: onClose,
					className: "size-7 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-5 space-y-3.5",
				children: [
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-md border border-destructive/30 bg-destructive/10 p-2.5 text-xs text-destructive",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Full Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Tariq Mansoor",
							className: "field pl-9"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Email Address"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							required: true,
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: "tariq@prismiq.ae",
							className: "field pl-9"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Temporary Password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-2.5 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							required: true,
							minLength: 6,
							value: password,
							onChange: (e) => setPassword(e.target.value),
							placeholder: "••••••••",
							className: "field pl-9"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Access Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "field mt-1 text-xs",
							value: role,
							onChange: (e) => handleRoleChange(e.target.value),
							children: ROLE_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: opt.value,
								children: opt.label
							}, opt.value))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Designation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: designation,
							onChange: (e) => setDesignation(e.target.value),
							className: "field mt-1 text-xs"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Company"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: companyName,
							onChange: (e) => setCompanyName(e.target.value),
							className: "field mt-1 text-xs"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Phone (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							placeholder: "+971 50...",
							className: "field mt-1 text-xs"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							type: "button",
							className: "flex-1",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: loading,
							className: "flex-1",
							children: loading ? "Creating..." : "Save User"
						})]
					})
				]
			})]
		})
	});
}
function EditUserModal({ user, onClose, onUpdated }) {
	const [name, setName] = (0, import_react.useState)(user.name);
	const [email, setEmail] = (0, import_react.useState)(user.email);
	const [role, setRole] = (0, import_react.useState)(user.role);
	const [designation, setDesignation] = (0, import_react.useState)(user.designation || "");
	const [companyName, setCompanyName] = (0, import_react.useState)(user.companyName || "Prismiq Technologies LLC");
	const [phone, setPhone] = (0, import_react.useState)(user.phone || "");
	const [isActive, setIsActive] = (0, import_react.useState)(user.isActive);
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [confirmEdit, setConfirmEdit] = (0, import_react.useState)(false);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!confirmEdit) {
			setConfirmEdit(true);
			return;
		}
		setError(null);
		setLoading(true);
		try {
			const payload = {
				name,
				email,
				role,
				designation,
				companyName,
				phone,
				isActive,
				...newPassword ? { newPassword } : {}
			};
			onUpdated(await usersApi.update(user._id, payload));
		} catch (err) {
			setError(err.message || "Failed to update user");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-overlay/70 p-4 backdrop-blur-sm animate-enter",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-modal",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-border bg-card/60 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold uppercase tracking-wider text-primary",
						children: "Edit User & Access Category"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					onClick: onClose,
					className: "size-7 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-5 space-y-3.5",
				children: [
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-md border border-destructive/30 bg-destructive/10 p-2.5 text-xs text-destructive",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Full Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: name,
						onChange: (e) => setName(e.target.value),
						className: "field mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Email Address"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value),
						className: "field mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Access Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "field mt-1 text-xs",
							value: role,
							onChange: (e) => setRole(e.target.value),
							children: ROLE_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: opt.value,
								children: opt.label
							}, opt.value))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Designation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: designation,
							onChange: (e) => setDesignation(e.target.value),
							className: "field mt-1 text-xs"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Company"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: companyName,
							onChange: (e) => setCompanyName(e.target.value),
							className: "field mt-1 text-xs"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-medium text-muted-foreground",
							children: "Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							className: "field mt-1 text-xs"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: "Reset Password (leave empty to keep current)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						minLength: 6,
						value: newPassword,
						onChange: (e) => setNewPassword(e.target.value),
						placeholder: "••••••••",
						className: "field mt-1"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							id: "isActiveCheck",
							checked: isActive,
							onChange: (e) => setIsActive(e.target.checked),
							className: "size-4 rounded border-border"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "isActiveCheck",
							className: "text-xs font-medium cursor-pointer",
							children: "Account Active (User can authenticate and log in)"
						})]
					}),
					confirmEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-md border border-border bg-muted/20 p-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground",
							children: [
								"Confirm saving changes to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: name
								}),
								" (",
								email,
								")?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								type: "button",
								className: "flex-1",
								onClick: () => setConfirmEdit(false),
								disabled: loading,
								children: "Back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: loading,
								className: "flex-1",
								children: loading ? "Updating..." : "Confirm & Update"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							type: "button",
							className: "flex-1",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: loading,
							className: "flex-1",
							children: "Review & Update"
						})]
					})
				]
			})]
		})
	});
}
var suppliersApi = {
	async findAll() {
		const res = await fetch(`${API_BASE}/suppliers`);
		if (!res.ok) throw new Error("Failed to fetch suppliers");
		return res.json();
	},
	async findOne(id) {
		const res = await fetch(`${API_BASE}/suppliers/${id}`);
		if (!res.ok) throw new Error("Failed to fetch supplier");
		return res.json();
	},
	async create(data) {
		const res = await fetch(`${API_BASE}/suppliers`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to create supplier");
		return res.json();
	},
	async update(id, data) {
		const res = await fetch(`${API_BASE}/suppliers/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to update supplier");
		return res.json();
	},
	async remove(id) {
		if (!(await fetch(`${API_BASE}/suppliers/${id}`, { method: "DELETE" })).ok) throw new Error("Failed to delete supplier");
	}
};
function SupplierWorkspace() {
	const [suppliers, setSuppliers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)(null);
	const [createModalOpen, setCreateModalOpen] = (0, import_react.useState)(false);
	const [editingSupplier, setEditingSupplier] = (0, import_react.useState)(null);
	const [confirmUpdate, setConfirmUpdate] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const emptySupplier = {
		name: "",
		email: "",
		phone: "",
		trn: "",
		address: "",
		city: "",
		country: "",
		paymentTerms: "",
		isActive: true
	};
	const [formData, setFormData] = (0, import_react.useState)(emptySupplier);
	const loadSuppliers = async () => {
		setLoading(true);
		try {
			const data = await suppliersApi.findAll();
			setSuppliers(data);
		} catch (err) {
			setFeedbackMsg({
				type: "error",
				text: err.message || "Failed to load suppliers"
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadSuppliers();
	}, []);
	const showFeedback = (text, type = "success") => {
		setFeedbackMsg({
			type,
			text
		});
		setTimeout(() => setFeedbackMsg(null), 3500);
	};
	const filteredSuppliers = (0, import_react.useMemo)(() => {
		return suppliers.filter((s) => `${s.name} ${s.email || ""} ${s.phone || ""}`.toLowerCase().includes(query.toLowerCase()));
	}, [suppliers, query]);
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: suppliers.length,
			active: suppliers.filter((s) => s.isActive !== false).length,
			withContact: suppliers.filter((s) => s.email || s.phone).length
		};
	}, [suppliers]);
	const handleCreate = async () => {
		try {
			const result = await suppliersApi.create(formData);
			setSuppliers((prev) => [result, ...prev]);
			showFeedback(`Supplier ${formData.name} has been added.`);
			setCreateModalOpen(false);
			setFormData(emptySupplier);
		} catch (err) {
			showFeedback(err.message || "Failed to create supplier", "error");
		}
	};
	const handleUpdate = async () => {
		if (!editingSupplier) return;
		try {
			const result = await suppliersApi.update(editingSupplier._id, formData);
			setSuppliers((prev) => prev.map((s) => s._id === result._id ? result : s));
			showFeedback(`Supplier ${formData.name} has been updated.`);
			setEditingSupplier(null);
			setCreateModalOpen(false);
			setFormData(emptySupplier);
		} catch (err) {
			showFeedback(err.message || "Failed to update supplier", "error");
		}
	};
	const handleDelete = async (supplierToDelete) => {
		try {
			await suppliersApi.remove(supplierToDelete._id);
			setSuppliers((prev) => prev.filter((s) => s._id !== supplierToDelete._id));
			showFeedback(`Supplier ${supplierToDelete.name} has been removed.`);
		} catch (err) {
			showFeedback(err.message || "Failed to delete supplier", "error");
		}
	};
	const openCreateModal = () => {
		setEditingSupplier(null);
		setConfirmUpdate(false);
		setFormData(emptySupplier);
		setCreateModalOpen(true);
	};
	const openEditModal = (supplier) => {
		setEditingSupplier(supplier);
		setConfirmUpdate(false);
		setFormData(supplier);
		setCreateModalOpen(true);
	};
	const closeModal = () => {
		setCreateModalOpen(false);
		setEditingSupplier(null);
		setConfirmUpdate(false);
		setFormData(emptySupplier);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Suppliers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Manage suppliers, contacts and payment terms saved in MongoDB Atlas."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openCreateModal,
					className: "gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add supplier"]
				})]
			}),
			feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-2 rounded-lg border p-3 text-xs ${feedbackMsg.type === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}`,
				children: [feedbackMsg.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedbackMsg.text })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Suppliers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold",
								children: stats.total
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Live suppliers in Atlas"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Active Suppliers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-success",
								children: stats.active
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Currently active"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "With Contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-primary",
								children: stats.withContact
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Have email or phone"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "searchbox flex max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search suppliers, email or phone..."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-x-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Email" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Phone" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "TRN" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Payment Terms"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Actions"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredSuppliers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-semibold",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: s.email || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: s.phone || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: s.trn || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right font-mono text-xs",
									children: s.paymentTerms || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `status ${s.isActive !== false ? "status-success" : "status-neutral"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), s.isActive !== false ? "Active" : "Inactive"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-end gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												onClick: () => openEditModal(s),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												className: "hover:text-destructive",
												onClick: () => setDeleteTarget(s),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-3.5" })
											})
										]
									})
								})
							] }, s._id || s.name)) })]
						}), filteredSuppliers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-10 text-center text-xs text-muted-foreground",
							children: query ? "No suppliers match your search." : "No suppliers found. Add your first supplier above."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filteredSuppliers.length, " suppliers found"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono",
							children: "Live synchronization with MongoDB Atlas"
						})]
					})
				]
			}),
			createModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-overlay/60 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-background rounded-lg border border-border shadow-xl w-full max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: editingSupplier ? "Edit Supplier" : "Add New Supplier"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: closeModal,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Supplier Name *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.name,
										onChange: (e) => setFormData({
											...formData,
											name: e.target.value
										}),
										placeholder: "e.g. ABB Trading LLC"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "TRN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1 font-mono",
										value: formData.trn,
										onChange: (e) => setFormData({
											...formData,
											trn: e.target.value
										}),
										placeholder: "105124689800001"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										type: "email",
										value: formData.email,
										onChange: (e) => setFormData({
											...formData,
											email: e.target.value
										}),
										placeholder: "supplier@example.com"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.phone,
										onChange: (e) => setFormData({
											...formData,
											phone: e.target.value
										}),
										placeholder: "+971 4 123 4567"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: "field mt-1 min-h-[60px]",
									value: formData.address,
									onChange: (e) => setFormData({
										...formData,
										address: e.target.value
									}),
									placeholder: "Supplier address..."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "City"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.city,
										onChange: (e) => setFormData({
											...formData,
											city: e.target.value
										}),
										placeholder: "Dubai"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Country"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.country,
										onChange: (e) => setFormData({
											...formData,
											country: e.target.value
										}),
										placeholder: "UAE"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Payment Terms"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field mt-1",
									value: formData.paymentTerms,
									onChange: (e) => setFormData({
										...formData,
										paymentTerms: e.target.value
									}),
									placeholder: "Net 30 days, 50% advance..."
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end gap-2 border-t border-border p-4",
							children: editingSupplier && confirmUpdate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mr-auto self-center text-xs text-muted-foreground",
									children: [
										"Confirm saving changes to ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formData.name }),
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setConfirmUpdate(false),
									children: "Back"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: handleUpdate,
									children: "Confirm & Update"
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: closeModal,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: editingSupplier ? () => setConfirmUpdate(true) : handleCreate,
								children: editingSupplier ? "Review & Update" : "Create"
							})] })
						})
					]
				})
			}),
			deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-md p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: "Confirm Delete Supplier"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: deleteTarget.name
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleteTarget(null),
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground leading-5",
							children: [
								"Are you sure you want to permanently delete ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: deleteTarget.name
								}),
								"? This action cannot be undone."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setDeleteTarget(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								onClick: async () => {
									const target = deleteTarget;
									setDeleteTarget(null);
									await handleDelete(target);
								},
								children: "Confirm Delete"
							})]
						})
					]
				})
			})
		]
	});
}
var customersApi = {
	async findAll() {
		const res = await fetch(`${API_BASE}/customers`);
		if (!res.ok) throw new Error("Failed to fetch customers");
		return res.json();
	},
	async findOne(id) {
		const res = await fetch(`${API_BASE}/customers/${id}`);
		if (!res.ok) throw new Error("Failed to fetch customer");
		return res.json();
	},
	async create(data) {
		const res = await fetch(`${API_BASE}/customers`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to create customer");
		return res.json();
	},
	async update(id, data) {
		const res = await fetch(`${API_BASE}/customers/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to update customer");
		return res.json();
	},
	async remove(id) {
		if (!(await fetch(`${API_BASE}/customers/${id}`, { method: "DELETE" })).ok) throw new Error("Failed to delete customer");
	}
};
function CustomerWorkspace() {
	const [customers, setCustomers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)(null);
	const [createModalOpen, setCreateModalOpen] = (0, import_react.useState)(false);
	const [editingCustomer, setEditingCustomer] = (0, import_react.useState)(null);
	const [confirmUpdate, setConfirmUpdate] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const emptyCustomer = {
		name: "",
		email: "",
		phone: "",
		trn: "",
		address: "",
		city: "",
		country: "",
		paymentTerms: "",
		isActive: true
	};
	const [formData, setFormData] = (0, import_react.useState)(emptyCustomer);
	const loadCustomers = async () => {
		setLoading(true);
		try {
			const data = await customersApi.findAll();
			setCustomers(data);
		} catch (err) {
			setFeedbackMsg({
				type: "error",
				text: err.message || "Failed to load customers"
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadCustomers();
	}, []);
	const showFeedback = (text, type = "success") => {
		setFeedbackMsg({
			type,
			text
		});
		setTimeout(() => setFeedbackMsg(null), 3500);
	};
	const filteredCustomers = (0, import_react.useMemo)(() => {
		return customers.filter((c) => `${c.name} ${c.email || ""} ${c.phone || ""}`.toLowerCase().includes(query.toLowerCase()));
	}, [customers, query]);
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: customers.length,
			active: customers.filter((c) => c.isActive !== false).length,
			withContact: customers.filter((c) => c.email || c.phone).length,
			totalBalance: customers.reduce((sum, c) => sum + (c.balance ?? 0), 0)
		};
	}, [customers]);
	const handleCreate = async () => {
		try {
			const result = await customersApi.create(formData);
			setCustomers((prev) => [result, ...prev]);
			showFeedback(`Customer ${formData.name} has been added.`);
			setCreateModalOpen(false);
			setFormData(emptyCustomer);
		} catch (err) {
			showFeedback(err.message || "Failed to create customer", "error");
		}
	};
	const handleUpdate = async () => {
		if (!editingCustomer) return;
		try {
			const result = await customersApi.update(editingCustomer._id, formData);
			setCustomers((prev) => prev.map((c) => c._id === result._id ? result : c));
			showFeedback(`Customer ${formData.name} has been updated.`);
			setEditingCustomer(null);
			setCreateModalOpen(false);
			setFormData(emptyCustomer);
		} catch (err) {
			showFeedback(err.message || "Failed to update customer", "error");
		}
	};
	const handleDelete = async (customerToDelete) => {
		try {
			await customersApi.remove(customerToDelete._id);
			setCustomers((prev) => prev.filter((c) => c._id !== customerToDelete._id));
			showFeedback(`Customer ${customerToDelete.name} has been removed.`);
		} catch (err) {
			showFeedback(err.message || "Failed to delete customer", "error");
		}
	};
	const openCreateModal = () => {
		setEditingCustomer(null);
		setConfirmUpdate(false);
		setFormData(emptyCustomer);
		setCreateModalOpen(true);
	};
	const openEditModal = (customer) => {
		setEditingCustomer(customer);
		setConfirmUpdate(false);
		setFormData(customer);
		setCreateModalOpen(true);
	};
	const closeModal = () => {
		setCreateModalOpen(false);
		setEditingCustomer(null);
		setConfirmUpdate(false);
		setFormData(emptyCustomer);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Customers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Manage customers, contacts and payment terms saved in MongoDB Atlas."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openCreateModal,
					className: "gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add customer"]
				})]
			}),
			feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-2 rounded-lg border p-3 text-xs ${feedbackMsg.type === "success" ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive"}`,
				children: [feedbackMsg.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedbackMsg.text })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Customers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold",
								children: stats.total
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Live customers in Atlas"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Active Customers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-success",
								children: stats.active
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Currently active"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "With Contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-primary",
								children: stats.withContact
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Have email or phone"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Balance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-warning",
								children: ["AED ", stats.totalBalance.toLocaleString("en-AE", { minimumFractionDigits: 2 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Outstanding payments"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "searchbox flex max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search customers, email or phone..."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-x-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Customer" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Email" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Phone" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "TRN" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Payment Terms"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Actions"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredCustomers.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-semibold",
									children: c.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: c.code || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: c.email || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: c.phone || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px]",
									children: c.trn || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right font-mono text-xs",
									children: c.paymentTerms || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `status ${c.isActive !== false ? "status-success" : "status-neutral"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), c.isActive !== false ? "Active" : "Inactive"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-end gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												onClick: () => openEditModal(c),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												className: "hover:text-destructive",
												onClick: () => setDeleteTarget(c),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-3.5" })
											})
										]
									})
								})
							] }, c._id || c.name)) })]
						}), filteredCustomers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-10 text-center text-xs text-muted-foreground",
							children: query ? "No customers match your search." : "No customers found. Add your first customer above."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filteredCustomers.length, " customers found"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono",
							children: "Live synchronization with MongoDB Atlas"
						})]
					})
				]
			}),
			createModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-overlay/60 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-background rounded-lg border border-border shadow-xl w-full max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: editingCustomer ? "Edit Customer" : "Add New Customer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: closeModal,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Customer Name *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.name,
										onChange: (e) => setFormData({
											...formData,
											name: e.target.value
										}),
										placeholder: "e.g. Horizon Hospitality LLC"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Customer ID / Code"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1 font-mono",
										value: formData.code || "",
										onChange: (e) => setFormData({
											...formData,
											code: e.target.value
										}),
										placeholder: "e.g. PTC-1001"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										type: "email",
										value: formData.email || "",
										onChange: (e) => setFormData({
											...formData,
											email: e.target.value
										}),
										placeholder: "customer@example.com"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.phone || "",
										onChange: (e) => setFormData({
											...formData,
											phone: e.target.value
										}),
										placeholder: "+971 4 123 4567"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "TRN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1 font-mono",
										value: formData.trn || "",
										onChange: (e) => setFormData({
											...formData,
											trn: e.target.value
										}),
										placeholder: "105124689800001"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: "field mt-1 min-h-[60px]",
										value: formData.address || "",
										onChange: (e) => setFormData({
											...formData,
											address: e.target.value
										}),
										placeholder: "Customer address..."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "City"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.city || "",
										onChange: (e) => setFormData({
											...formData,
											city: e.target.value
										}),
										placeholder: "Dubai"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Country"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.country || "",
										onChange: (e) => setFormData({
											...formData,
											country: e.target.value
										}),
										placeholder: "UAE"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Payment Terms"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field mt-1",
									value: formData.paymentTerms || "",
									onChange: (e) => setFormData({
										...formData,
										paymentTerms: e.target.value
									}),
									placeholder: "Net 30 days, 50% advance..."
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end gap-2 border-t border-border p-4",
							children: editingCustomer && confirmUpdate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mr-auto self-center text-xs text-muted-foreground",
									children: [
										"Confirm saving changes to ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formData.name }),
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setConfirmUpdate(false),
									children: "Back"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: handleUpdate,
									children: "Confirm & Update"
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: closeModal,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: editingCustomer ? () => setConfirmUpdate(true) : handleCreate,
								children: editingCustomer ? "Review & Update" : "Create"
							})] })
						})
					]
				})
			}),
			deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-md p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: "Confirm Delete Customer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: deleteTarget.name
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleteTarget(null),
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground leading-5",
							children: [
								"Are you sure you want to permanently delete ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: deleteTarget.name
								}),
								"? This action cannot be undone."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setDeleteTarget(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								onClick: async () => {
									const target = deleteTarget;
									setDeleteTarget(null);
									await handleDelete(target);
								},
								children: "Confirm Delete"
							})]
						})
					]
				})
			})
		]
	});
}
var productsApi = {
	async findAll(search) {
		const url = search ? `${API_BASE}/products?search=${encodeURIComponent(search)}` : `${API_BASE}/products`;
		const res = await fetch(url);
		if (!res.ok) throw new Error("Failed to fetch products");
		return res.json();
	},
	async findOne(id) {
		const res = await fetch(`${API_BASE}/products/${id}`);
		if (!res.ok) throw new Error("Failed to fetch product");
		return res.json();
	},
	async findByCode(code) {
		const res = await fetch(`${API_BASE}/products/code/${code}`);
		if (!res.ok) throw new Error("Failed to fetch product by code");
		return res.json();
	},
	async create(data) {
		const res = await fetch(`${API_BASE}/products`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to create product");
		return res.json();
	},
	async update(id, data) {
		const res = await fetch(`${API_BASE}/products/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data)
		});
		if (!res.ok) throw new Error("Failed to update product");
		return res.json();
	},
	async remove(id) {
		if (!(await fetch(`${API_BASE}/products/${id}`, { method: "DELETE" })).ok) throw new Error("Failed to delete product");
	},
	async getStock() {
		const res = await fetch(`${API_BASE}/products/stock`);
		if (!res.ok) throw new Error("Failed to fetch stock data");
		return res.json();
	}
};
var emptyProductForm = {
	name: "",
	code: "",
	unit: "NOS",
	quantityOnHand: 0,
	reorderLevel: 5,
	price: 0,
	supplierName: "",
	description: ""
};
function getErrorMessage(err, fallback) {
	return err instanceof Error ? err.message : fallback;
}
function WarehouseWorkspace() {
	const [products, setProducts] = (0, import_react.useState)([]);
	const [stockData, setStockData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
	const [editingProduct, setEditingProduct] = (0, import_react.useState)(null);
	const [formData, setFormData] = (0, import_react.useState)(emptyProductForm);
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [confirmSave, setConfirmSave] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	const showFeedback = (text, type = "success") => {
		setFeedback({
			type,
			text
		});
	};
	const loadData = async () => {
		setLoading(true);
		try {
			const [productsList, stock] = await Promise.all([productsApi.findAll(), productsApi.getStock()]);
			setProducts(productsList);
			setStockData(stock);
		} catch (err) {
			console.error("Failed to load warehouse data:", err);
			showFeedback(getErrorMessage(err, "Failed to load warehouse data"), "error");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, []);
	const filteredProducts = (0, import_react.useMemo)(() => {
		return products.filter((p) => `${p.name} ${p.code || ""} ${p.supplierName || ""}`.toLowerCase().includes(query.toLowerCase()));
	}, [products, query]);
	const lowStockProducts = (0, import_react.useMemo)(() => {
		if (!stockData) return [];
		return stockData.lowStock || [];
	}, [stockData]);
	const stats = (0, import_react.useMemo)(() => {
		const totalQuantity = products.reduce((sum, p) => sum + (Number(p.quantityOnHand) || 0), 0);
		if (!stockData) return {
			totalProducts: 0,
			totalQuantity,
			totalValue: 0,
			lowStockCount: 0,
			availableCount: 0
		};
		const total = stockData.totalProducts || 0;
		const lowStock = lowStockProducts.length;
		return {
			totalProducts: total,
			totalQuantity,
			totalValue: stockData.totalValue || 0,
			lowStockCount: lowStock,
			availableCount: total - lowStock
		};
	}, [
		products,
		stockData,
		lowStockProducts
	]);
	const openEditModal = (p) => {
		setEditingProduct(p);
		setFormData({
			name: p.name || "",
			code: p.code || "",
			unit: p.unit || "NOS",
			quantityOnHand: Number(p.quantityOnHand) || 0,
			reorderLevel: Number(p.reorderLevel) || 0,
			price: Number(p.price) || 0,
			supplierName: p.supplierName || "",
			description: p.description || ""
		});
		setFormError(null);
		setConfirmSave(false);
		setModalOpen(true);
	};
	const closeModal = () => {
		setModalOpen(false);
		setEditingProduct(null);
		setFormError(null);
		setConfirmSave(false);
	};
	const handleRequestConfirmSave = () => {
		if (!formData.name.trim()) {
			setFormError("Product name is required.");
			return;
		}
		setFormError(null);
		setConfirmSave(true);
	};
	const handleConfirmedSave = async () => {
		if (!editingProduct?._id) return;
		setSubmitting(true);
		setFormError(null);
		try {
			const payload = {
				name: formData.name.trim(),
				...formData.code.trim() ? { code: formData.code.trim() } : {},
				unit: formData.unit.trim() || "NOS",
				quantityOnHand: Number(formData.quantityOnHand) || 0,
				reorderLevel: Number(formData.reorderLevel) || 0,
				price: Number(formData.price) || 0,
				...formData.supplierName.trim() ? { supplierName: formData.supplierName.trim() } : {},
				...formData.description.trim() ? { description: formData.description.trim() } : {}
			};
			await productsApi.update(editingProduct._id, payload);
			showFeedback(`Updated product "${payload.name}" in warehouse.`);
			closeModal();
			await loadData();
		} catch (err) {
			setFormError(getErrorMessage(err, "Failed to update product"));
			setConfirmSave(false);
		} finally {
			setSubmitting(false);
		}
	};
	const handleConfirmDelete = async () => {
		if (!deleteTarget?._id) return;
		setDeleting(true);
		try {
			await productsApi.remove(deleteTarget._id);
			showFeedback(`Deleted product "${deleteTarget.name}" from warehouse.`);
			setDeleteTarget(null);
			await loadData();
		} catch (err) {
			showFeedback(getErrorMessage(err, "Failed to delete product"), "error");
			setDeleteTarget(null);
		} finally {
			setDeleting(false);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4 animate-enter",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel p-8 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "mx-auto mb-2 h-8 w-8 text-muted-foreground animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: "Loading warehouse inventory..."
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Warehouse & Inventory"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Stock levels, quantity on hand and low stock alerts from MongoDB Atlas. Products are added via Purchase Post."
				})] })
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center justify-between rounded-md border px-3 py-2 text-xs ${feedback.type === "success" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700" : "border-red-500/30 bg-red-500/10 text-red-700"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [feedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" }), feedback.text]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFeedback(null),
					className: "opacity-70 hover:opacity-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Products"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold",
								children: stats.totalProducts
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Unique SKUs"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Quantity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-primary",
								children: stats.totalQuantity.toLocaleString("en-AE")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Total units on hand"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Total Value"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-mono text-2xl font-semibold",
								children: ["AED ", stockData?.totalValue ? stockData.totalValue.toLocaleString("en-AE", { minimumFractionDigits: 2 }) : "0"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Current inventory value"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4 border-destructive/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Low Stock Alerts"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-destructive",
								children: stats.lowStockCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Below reorder level"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Available"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-2xl font-semibold text-success",
								children: stats.availableCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-muted-foreground",
								children: "Above minimum levels"
							})
						]
					})
				]
			}),
			lowStockProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-border p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold",
							children: "Low Stock Alerts"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [lowStockProducts.length, " items"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Qty on Hand"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Reorder Level"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Value"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: lowStockProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-semibold",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-mono text-[11px]",
								children: p.code || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "tnum text-right font-mono text-danger",
								children: p.quantityOnHand ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "tnum text-right font-mono",
								children: p.reorderLevel ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "tnum text-right font-mono",
								children: ["AED ", ((p.quantityOnHand ?? 0) * (p.price ?? 0)).toLocaleString("en-AE", { minimumFractionDigits: 2 })]
							})
						] }, p._id)) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold",
								children: "All Products (MongoDB Atlas)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "searchbox flex min-w-64",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Search products..."
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-x-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Qty on Hand"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Reserved"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Reorder Level"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Unit Price"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Value"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right",
									children: "Actions"
								})
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-semibold",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: p.code || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-sm",
									children: p.supplierName || p.supplier || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "tnum text-right font-mono",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: (p.quantityOnHand ?? 0) <= (p.reorderLevel ?? 0) ? "text-danger" : "text-success",
										children: p.quantityOnHand ?? 0
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "tnum text-right font-mono text-muted-foreground",
									children: p.reservedQty ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "tnum text-right font-mono",
									children: p.reorderLevel ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "tnum text-right font-mono",
									children: ["AED ", p.price?.toLocaleString("en-AE", { minimumFractionDigits: 2 }) ?? "0.00"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "tnum text-right font-mono",
									children: ["AED ", ((p.quantityOnHand ?? 0) * (p.price ?? 0)).toLocaleString("en-AE", { minimumFractionDigits: 2 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "sm",
											onClick: () => openEditModal(p),
											title: "Edit product",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "size-3.5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "sm",
											className: "hover:text-destructive",
											onClick: () => setDeleteTarget(p),
											title: "Delete product",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
										})]
									})
								})
							] }, p._id)) })]
						}), filteredProducts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-10 text-center text-xs text-muted-foreground",
							children: query ? "No products match your search." : "No products found. Add products through Purchases → Purchase Post."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filteredProducts.length, " products in inventory"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono",
							children: "Live synchronization with MongoDB Atlas"
						})]
					})
				]
			}),
			modalOpen && editingProduct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-lg overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: "Edit Warehouse Product"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeModal,
							className: "text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}), !confirmSave ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Product Name *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field mt-1",
									value: formData.name,
									onChange: (e) => setFormData({
										...formData,
										name: e.target.value
									}),
									placeholder: "e.g. Industrial Drill Machine"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Product Code (SKU)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field mt-1 font-mono",
									value: formData.code,
									onChange: (e) => setFormData({
										...formData,
										code: e.target.value
									}),
									placeholder: "Auto-generated if empty"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Qty on Hand"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										className: "field mt-1 font-mono",
										value: formData.quantityOnHand,
										onChange: (e) => setFormData({
											...formData,
											quantityOnHand: Number(e.target.value)
										})
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Reorder Level"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										className: "field mt-1 font-mono",
										value: formData.reorderLevel,
										onChange: (e) => setFormData({
											...formData,
											reorderLevel: Number(e.target.value)
										})
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium",
										children: "Unit"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "field mt-1",
										value: formData.unit,
										onChange: (e) => setFormData({
											...formData,
											unit: e.target.value
										}),
										placeholder: "NOS"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Unit Price (AED)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.01",
									className: "field mt-1 font-mono",
									value: formData.price,
									onChange: (e) => setFormData({
										...formData,
										price: Number(e.target.value)
									})
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium",
									children: "Supplier Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field mt-1",
									value: formData.supplierName,
									onChange: (e) => setFormData({
										...formData,
										supplierName: e.target.value
									}),
									placeholder: "e.g. Global Tech Supplies"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field mt-1 min-h-[56px]",
								value: formData.description,
								onChange: (e) => setFormData({
									...formData,
									description: e.target.value
								}),
								placeholder: "Product specifications..."
							})] }),
							formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-red-600",
								children: formError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2 border-t border-border pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: closeModal,
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: handleRequestConfirmSave,
									children: "Review & Update"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Please confirm you want to update this warehouse product with the details below:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-md border border-border bg-muted/20 p-3 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Name:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formData.name })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Code:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: formData.code || "Auto-generated"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Quantity:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "font-mono",
											children: [
												formData.quantityOnHand,
												" ",
												formData.unit || "NOS"
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Unit Price:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono",
											children: ["AED ", formData.price.toFixed(2)]
										})
									] })
								]
							}),
							formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-red-600",
								children: formError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setConfirmSave(false),
									disabled: submitting,
									children: "Back"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: handleConfirmedSave,
									disabled: submitting,
									children: submitting ? "Updating..." : "Confirm & Update"
								})]
							})
						]
					})]
				})
			}),
			deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-md p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: "Confirm Delete Product"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: [
									deleteTarget.name,
									" ",
									deleteTarget.code ? `(${deleteTarget.code})` : ""
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleteTarget(null),
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground leading-5",
							children: [
								"Are you sure you want to permanently delete ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: deleteTarget.name
								}),
								" from the warehouse inventory? This action cannot be undone."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setDeleteTarget(null),
								disabled: deleting,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								onClick: handleConfirmDelete,
								disabled: deleting,
								children: deleting ? "Deleting..." : "Confirm Delete"
							})]
						})
					]
				})
			})
		]
	});
}
var purchasePostsApi = {
	async findAll() {
		const res = await fetch(`${API_BASE}/purchase-posts`);
		if (!res.ok) throw new Error("Failed to fetch purchase posts");
		return res.json();
	},
	async postPo(payload) {
		const res = await fetch(`${API_BASE}/purchase-posts`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload)
		});
		if (!res.ok) {
			const errBody = await res.json().catch(() => ({}));
			const msg = Array.isArray(errBody.message) ? errBody.message.join(", ") : errBody.message || "Failed to post Purchase Order to warehouse";
			throw new Error(msg);
		}
		return res.json();
	}
};
function PurchasePostWorkspace({ invoices, postedBy, onPosted, onOpenPo, embedded = false }) {
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedPo, setSelectedPo] = (0, import_react.useState)(null);
	const [notes, setNotes] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const loadPosts = async () => {
		setLoading(true);
		try {
			const data = await purchasePostsApi.findAll();
			setPosts(data);
		} catch (err) {
			setFeedback({
				type: "error",
				text: err.message || "Failed to load purchase posts"
			});
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadPosts();
	}, []);
	const purchaseOrders = (0, import_react.useMemo)(() => invoices.filter((i) => i.kind === "Purchase Order"), [invoices]);
	const pendingPos = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return purchaseOrders.filter((po) => {
			if (po.status === "Posted") return false;
			if (!q) return true;
			return `${po.no} ${po.customer}`.toLowerCase().includes(q);
		});
	}, [purchaseOrders, query]);
	const filteredPosts = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		if (!q) return posts;
		return posts.filter((p) => `${p.postNumber} ${p.poNumber} ${p.supplierName}`.toLowerCase().includes(q));
	}, [posts, query]);
	const totalUnitsPosted = (0, import_react.useMemo)(() => posts.reduce((sum, p) => sum + p.items.reduce((s, it) => s + (it.qty || 0), 0), 0), [posts]);
	const handleConfirmPost = async () => {
		if (!selectedPo) return;
		setSubmitting(true);
		setFeedback(null);
		try {
			const res = await purchasePostsApi.postPo({
				poIdOrNo: selectedPo._id || selectedPo.no,
				...notes.trim() ? { notes: notes.trim() } : {},
				...postedBy ? { postedBy } : {}
			});
			const summary = `Posted ${selectedPo.no} (${res.purchasePost.postNumber}): ${res.productsUpdated} updated, ${res.productsCreated} created in Warehouse.`;
			setFeedback({
				type: "success",
				text: summary
			});
			setPosts((prev) => [res.purchasePost, ...prev]);
			setSelectedPo(null);
			setNotes("");
			onPosted(selectedPo.no, summary);
		} catch (err) {
			setFeedback({
				type: "error",
				text: err.message || "Failed to post PO"
			});
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "Purchase Post"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Receive Purchase Orders and post their line items directly into Warehouse inventory."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "searchbox w-full sm:w-72",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search PO number or supplier..."
					})]
				})]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center justify-between rounded-md border px-3 py-2 text-xs ${feedback.type === "success" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700" : "border-red-500/30 bg-red-500/10 text-red-700"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [feedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" }), feedback.text]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFeedback(null),
					className: "opacity-70 hover:opacity-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase text-muted-foreground",
							children: "Pending POs to Post"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-2xl font-semibold text-primary",
							children: pendingPos.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase text-muted-foreground",
							children: "Posted Receipts"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-2xl font-semibold",
							children: posts.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase text-muted-foreground",
							children: "Units Added to Warehouse"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-2xl font-semibold",
							children: totalUnitsPosted
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-border px-4 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: "Pending Purchase Orders (Ready to Post)"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PO Number" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Items"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Amount (AED)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Action"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: pendingPos.map((po) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							onClick: () => onOpenPo(po),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px] font-semibold text-primary",
									children: po.no
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-medium",
									children: po.customer
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: po.date
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right font-mono text-[11px]",
									children: po.lines?.length ?? 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "tnum text-right font-mono font-semibold",
									children: new Intl.NumberFormat("en-AE", { minimumFractionDigits: 2 }).format(po.amount || 0)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										onClick: () => {
											setSelectedPo(po);
											setNotes("");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-3.5" }), "Post PO"]
									})
								})
							]
						}, po.no)) })]
					}), pendingPos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-muted-foreground",
						children: "No pending Purchase Orders to post."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-border px-4 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: "Posted Purchase History"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Post #" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PO Number" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Posted Date" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Items"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Total Qty"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right",
								children: "Posted By"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredPosts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-mono text-[11px] font-semibold text-primary",
								children: p.postNumber
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-mono text-[11px]",
								children: p.poNumber
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-medium",
								children: p.supplierName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-mono text-[11px] text-muted-foreground",
								children: p.postedDate
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right font-mono text-[11px]",
								children: p.items.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right font-mono font-semibold",
								children: p.items.reduce((s, it) => s + (it.qty || 0), 0)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "text-right text-xs text-muted-foreground",
								children: p.postedBy || "System"
							})
						] }, p._id)) })]
					}), !loading && filteredPosts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-muted-foreground",
						children: "No Purchase Orders have been posted to the warehouse yet."
					})]
				})]
			}),
			selectedPo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-lg overflow-hidden p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: "Post Purchase Order to Warehouse"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: [
									"PO ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-foreground",
										children: selectedPo.no
									}),
									" · ",
									selectedPo.customer
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedPo(null),
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-52 overflow-y-auto rounded-md border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "data-table",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right",
										children: "Qty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right",
										children: "Unit"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (selectedPo.lines || []).map((ln, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "font-mono text-[11px]",
										children: ln.code || "AUTO"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: ln.desc }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right font-mono font-semibold",
										children: ln.qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right text-xs",
										children: ln.unit
									})
								] }, idx)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-medium",
							children: "Receiving Notes (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field mt-1",
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: "e.g. Verified quantity & condition on arrival"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setSelectedPo(null),
								disabled: submitting,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: handleConfirmPost,
								disabled: submitting,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-4" }), submitting ? "Posting..." : "Confirm & Add to Warehouse"]
							})]
						})
					]
				})
			})
		]
	});
}
var invoicesApi = {
	async getAll(params) {
		const url = new URL(`${API_BASE}/invoices`);
		if (params?.kind && params.kind !== "All") url.searchParams.append("kind", params.kind);
		if (params?.status && params.status !== "All") url.searchParams.append("status", params.status);
		if (params?.search) url.searchParams.append("search", params.search);
		const res = await fetch(url.toString());
		if (!res.ok) throw new Error("Failed to fetch documents from database");
		return res.json();
	},
	async getOne(idOrNo) {
		const res = await fetch(`${API_BASE}/invoices/${encodeURIComponent(idOrNo)}`);
		if (!res.ok) throw new Error("Document not found");
		return res.json();
	},
	async create(invoice) {
		const res = await fetch(`${API_BASE}/invoices`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(invoice)
		});
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(err.message || "Failed to save document");
		}
		return res.json();
	},
	async update(idOrNo, patch) {
		const res = await fetch(`${API_BASE}/invoices/${encodeURIComponent(idOrNo)}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(patch)
		});
		if (!res.ok) {
			const err = await res.json().catch(() => ({}));
			throw new Error(err.message || "Failed to update document");
		}
		return res.json();
	},
	async approve(idOrNo) {
		return this.update(idOrNo, { status: "Approved" });
	},
	async remove(idOrNo) {
		const res = await fetch(`${API_BASE}/invoices/${encodeURIComponent(idOrNo)}`, { method: "DELETE" });
		if (!res.ok) throw new Error("Failed to delete document");
		return res.json();
	}
};
var autoTable$1 = typeof autoTable === "function" ? autoTable : autoTable;
var money$1 = (v) => v.toLocaleString("en-AE", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
});
async function toDataUrl(url) {
	try {
		const fullUrl = typeof window !== "undefined" && url.startsWith("/") ? `${window.location.origin}${url}` : url;
		const blob = await (await fetch(fullUrl)).blob();
		return await new Promise((resolve) => {
			const reader = new FileReader();
			reader.onloadend = () => resolve(String(reader.result));
			reader.onerror = () => resolve(null);
			reader.readAsDataURL(blob);
		});
	} catch {
		return null;
	}
}
async function createDocumentPdf(doc) {
	const pdf = new import_jspdf_node_min.jsPDF({
		unit: "pt",
		format: "a4"
	});
	const pageWidth = pdf.internal.pageSize.getWidth();
	const margin = 40;
	if (doc.logoUrl) {
		const data = await toDataUrl(doc.logoUrl);
		if (data) try {
			let logoWidth = 71;
			let logoHeight = 55;
			try {
				const imgProps = pdf.getImageProperties(data);
				if (imgProps.width && imgProps.height) {
					const aspect = imgProps.width / imgProps.height;
					const maxW = 140;
					const maxH = 55;
					if (aspect > maxW / maxH) {
						logoWidth = maxW;
						logoHeight = maxW / aspect;
					} else {
						logoHeight = maxH;
						logoWidth = maxH * aspect;
					}
				}
			} catch {}
			pdf.addImage(data, "PNG", margin, 36, logoWidth, logoHeight);
		} catch {}
	}
	pdf.setFont("helvetica", "bold");
	pdf.setFontSize(16);
	pdf.text(doc.type.toUpperCase(), pageWidth - margin, 52, { align: "right" });
	pdf.setFont("helvetica", "normal");
	pdf.setFontSize(10);
	pdf.text(doc.number, pageWidth - margin, 68, { align: "right" });
	pdf.setFontSize(8);
	pdf.setTextColor(110);
	pdf.text("TRN 105124689800001", pageWidth - margin, 82, { align: "right" });
	pdf.text("Dubai, United Arab Emirates", pageWidth - margin, 93, { align: "right" });
	pdf.setTextColor(30);
	let y = 120;
	pdf.setFontSize(8);
	pdf.setTextColor(110);
	pdf.text(doc.type === "Purchase Order" ? "VENDOR / SUPPLIER" : "BILL TO", margin, y);
	pdf.text("DOCUMENT DETAILS", pageWidth / 2 + 20, y);
	pdf.setTextColor(30);
	pdf.setFontSize(10);
	pdf.setFont("helvetica", "bold");
	pdf.text(doc.customer || "-", margin, y + 15);
	pdf.setFont("helvetica", "normal");
	pdf.setFontSize(9);
	pdf.text(doc.address || "-", margin, y + 29);
	pdf.text(doc.trn || "-", margin, y + 42);
	[
		["Document date", doc.docDate],
		["Due date", doc.dueDate],
		["LPO number", doc.lpo],
		["Payment terms", doc.terms]
	].forEach(([k, v], i) => {
		pdf.setTextColor(110);
		pdf.text(k, pageWidth / 2 + 20, y + 15 + i * 13);
		pdf.setTextColor(30);
		pdf.text(v || "-", pageWidth - margin, y + 15 + i * 13, { align: "right" });
	});
	autoTable$1(pdf, {
		head: doc.priced ? [[
			"Code",
			"Description",
			"Unit",
			"Qty",
			"Unit price",
			"Value"
		]] : [[
			"Code",
			"Description",
			"Unit",
			"Qty"
		]],
		body: doc.lines.map((l) => doc.priced ? [
			l.code,
			l.desc,
			l.unit,
			String(l.qty),
			money$1(l.price),
			money$1(l.qty * l.price)
		] : [
			l.code,
			l.desc,
			l.unit,
			String(l.qty)
		]),
		startY: y + 75,
		margin: {
			left: margin,
			right: margin
		},
		styles: {
			fontSize: 9,
			cellPadding: 6
		},
		headStyles: {
			fillColor: [
				17,
				45,
				92
			],
			textColor: 255,
			fontSize: 8
		},
		columnStyles: doc.priced ? {
			3: { halign: "right" },
			4: { halign: "right" },
			5: { halign: "right" }
		} : { 3: { halign: "right" } }
	});
	y = pdf.lastAutoTable.finalY + 20;
	if (doc.priced) {
		const subtotal = doc.lines.reduce((s, l) => s + l.qty * l.price, 0);
		const net = Math.max(subtotal - doc.discount, 0);
		const vat = net * .05;
		const rows = [
			["Total value", money$1(subtotal)],
			["Special discount", money$1(doc.discount)],
			["VAT 5%", money$1(vat)]
		];
		pdf.setFontSize(9);
		rows.forEach(([k, v], i) => {
			pdf.setTextColor(110);
			pdf.text(k, pageWidth - margin - 150, y + i * 14);
			pdf.setTextColor(30);
			pdf.text(v, pageWidth - margin, y + i * 14, { align: "right" });
		});
		y += rows.length * 14 + 6;
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(11);
		pdf.text("Net value", pageWidth - margin - 150, y);
		pdf.text(`AED ${money$1(net + vat)}`, pageWidth - margin, y, { align: "right" });
		pdf.setFont("helvetica", "normal");
		y += 24;
	}
	const blocks = [
		["Notes & terms", doc.notes],
		["Not in our scope", doc.scope],
		["Additional notes", doc.extraNotes]
	];
	pdf.setFontSize(9);
	for (const [label, text] of blocks) {
		if (!text || !text.trim()) continue;
		if (y > pdf.internal.pageSize.getHeight() - 120) {
			pdf.addPage();
			y = margin;
		}
		pdf.setTextColor(110);
		pdf.setFontSize(8);
		pdf.text(label.toUpperCase(), margin, y);
		pdf.setTextColor(30);
		pdf.setFontSize(9);
		const wrapped = pdf.splitTextToSize(text, pageWidth - 80);
		pdf.text(wrapped, margin, y + 13);
		y += 13 + wrapped.length * 12 + 12;
	}
	if (y > pdf.internal.pageSize.getHeight() - 90) {
		pdf.addPage();
		y = margin;
	}
	pdf.setTextColor(110);
	pdf.setFontSize(8);
	pdf.text("PREPARED BY", margin, y + 10);
	pdf.setTextColor(30);
	pdf.setFontSize(9);
	pdf.text(doc.preparedBy, margin, y + 24);
	pdf.setDrawColor(180);
	pdf.line(pageWidth - margin - 140, y + 40, pageWidth - margin, y + 40);
	pdf.setTextColor(110);
	pdf.setFontSize(8);
	pdf.text("Authorized signature", pageWidth - margin - 70, y + 52, { align: "center" });
	return pdf;
}
async function downloadDocumentPdf(doc) {
	(await createDocumentPdf(doc)).save(`${doc.number.replace(/[^\w-]+/g, "-")}-${doc.type.replace(/\s+/g, "-").toLowerCase()}.pdf`);
}
async function getDocumentPdfBlobUrl(doc) {
	const blob = (await createDocumentPdf(doc)).output("blob");
	return URL.createObjectURL(blob);
}
var modules = [
	{
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		label: "Sales",
		icon: FileText
	},
	{
		label: "Purchases",
		icon: ShoppingCart
	},
	{
		label: "Banking",
		icon: Landmark
	},
	{
		label: "Journal",
		icon: BookOpen
	},
	{
		label: "Customers",
		icon: Users
	},
	{
		label: "Suppliers",
		icon: Truck
	},
	{
		label: "Warehouse",
		icon: Layers
	},
	{
		label: "Reports",
		icon: ChartColumn
	}
];
var statusStyle = {
	Sent: "status-blue",
	"Partially Paid": "status-neutral",
	Accepted: "status-success",
	Approved: "status-success",
	Posted: "status-success",
	"Pending Approval": "status-warn",
	Overdue: "status-danger",
	Active: "status-success",
	"On hold": "status-warn"
};
function money(value) {
	return new Intl.NumberFormat("en-AE", { minimumFractionDigits: 2 }).format(value || 0);
}
function Status({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `status ${statusStyle[children] ?? "status-neutral"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), children]
	});
}
function AccountingApp() {
	const [view, setView] = (0, import_react.useState)("Dashboard");
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [createOpen, setCreateOpen] = (0, import_react.useState)(false);
	const [editorOpen, setEditorOpen] = (0, import_react.useState)(false);
	const [authModalOpen, setAuthModalOpen] = (0, import_react.useState)(false);
	const [user, setUser] = (0, import_react.useState)(() => authApi.getStoredUser());
	const [invoices, setInvoices] = (0, import_react.useState)([]);
	const [selectedInvoice, setSelectedInvoice] = (0, import_react.useState)(null);
	const [initialEditorKind, setInitialEditorKind] = (0, import_react.useState)("Tax Invoice");
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [salesCategory, setSalesCategory] = (0, import_react.useState)("All Sales");
	const [purchaseCategory, setPurchaseCategory] = (0, import_react.useState)("All Purchases");
	const [approved, setApproved] = (0, import_react.useState)([]);
	const isSuperAdmin = user?.role === "super_admin";
	(0, import_react.useEffect)(() => {
		if (view === "UserManagement" && !isSuperAdmin) setView("Dashboard");
	}, [view, isSuperAdmin]);
	(0, import_react.useEffect)(() => {
		if (authApi.getToken()) authApi.getProfile().then((profile) => setUser(profile)).catch(() => {
			authApi.logout();
			setUser(null);
		});
		const sampleNos = /* @__PURE__ */ new Set([
			"SI-DXB-2026-000123",
			"SI-DXB-2026-000122",
			"PT-100112291-R1",
			"PT2026-PO2070",
			"DN-DXB-2026-000088",
			"SI-DXB-2026-000118"
		]);
		invoicesApi.getAll().then((data) => {
			const cleaned = Array.isArray(data) ? data.filter((i) => !sampleNos.has(i.no)) : [];
			setInvoices(cleaned);
		}).catch((err) => {
			console.warn("Could not connect to MongoDB Atlas for invoices:", err);
			setInvoices([]);
		});
	}, []);
	const handleLogout = () => {
		authApi.logout();
		setUser(null);
		setAuthModalOpen(false);
	};
	const initials = (0, import_react.useMemo)(() => {
		if (!user?.name) return "PK";
		return user.name.split(" ").filter(Boolean).map((n) => n[0]).join("").toUpperCase().slice(0, 2);
	}, [user]);
	const visibleInvoices = (0, import_react.useMemo)(() => invoices.filter((invoice) => {
		const matchesQuery = `${invoice.no} ${invoice.customer} ${invoice.kind}`.toLowerCase().includes(query.toLowerCase());
		const matchesFilter = filter === "All" || invoice.status === filter;
		return matchesQuery && matchesFilter;
	}), [
		invoices,
		query,
		filter
	]);
	const salesRows = (0, import_react.useMemo)(() => {
		return visibleInvoices.filter((r) => {
			if (!!r.kind.startsWith("Purchase")) return false;
			if (salesCategory === "Tax Invoices") return r.kind === "Tax Invoice";
			if (salesCategory === "Quotations") return r.kind === "Quotation";
			if (salesCategory === "Delivery Notes") return r.kind === "Delivery Note";
			return true;
		});
	}, [visibleInvoices, salesCategory]);
	const purchaseRows = (0, import_react.useMemo)(() => {
		return visibleInvoices.filter((r) => {
			if (!r.kind.startsWith("Purchase")) return false;
			if (purchaseCategory === "Purchase Orders") return r.kind === "Purchase Order";
			return true;
		});
	}, [visibleInvoices, purchaseCategory]);
	const openDocument = (invoice) => {
		setSelectedInvoice(invoice);
		setInitialEditorKind(invoice.kind);
		setEditorOpen(true);
	};
	const handleOpenCreateKind = (kind) => {
		setSelectedInvoice(null);
		setInitialEditorKind(kind);
		setCreateOpen(false);
		setEditorOpen(true);
	};
	const handleSaveInvoice = (savedDoc) => {
		setInvoices((prev) => {
			const idx = prev.findIndex((i) => i.no === savedDoc.no);
			if (idx >= 0) {
				const copy = [...prev];
				copy[idx] = savedDoc;
				return copy;
			}
			return [savedDoc, ...prev];
		});
	};
	const [postingPoNo, setPostingPoNo] = (0, import_react.useState)(null);
	const [confirmPostPo, setConfirmPostPo] = (0, import_react.useState)(null);
	const [postNotes, setPostNotes] = (0, import_react.useState)("");
	const [poPostBanner, setPoPostBanner] = (0, import_react.useState)(null);
	const handleRequestPostPo = (po) => {
		setConfirmPostPo(po);
		setPostNotes("");
	};
	const handleConfirmPostPoFromList = async () => {
		if (!confirmPostPo) return;
		const po = confirmPostPo;
		setPostingPoNo(po.no);
		setPoPostBanner(null);
		try {
			const res = await purchasePostsApi.postPo({
				poIdOrNo: po._id || po.no,
				...postNotes.trim() ? { notes: postNotes.trim() } : {},
				...user?.name ? { postedBy: user.name } : {}
			});
			setInvoices((prev) => prev.map((inv) => inv.no === po.no || inv._id === po._id ? {
				...inv,
				status: "Posted"
			} : inv));
			setPoPostBanner({
				type: "success",
				text: `Posted ${po.no} (${res.purchasePost.postNumber}) to Warehouse: ${res.productsUpdated} updated, ${res.productsCreated} created.`
			});
			setConfirmPostPo(null);
			setPostNotes("");
		} catch (err) {
			setPoPostBanner({
				type: "error",
				text: err.message || "Failed to post Purchase Order"
			});
			setConfirmPostPo(null);
		} finally {
			setPostingPoNo(null);
		}
	};
	const handleApproveDocument = async (id) => {
		try {
			await invoicesApi.approve(id);
		} catch (e) {
			console.warn("Could not sync approval to backend:", e);
		}
		setApproved((items) => [...items, id]);
		setInvoices((prev) => prev.map((inv) => inv.no === id || inv._id === id ? {
			...inv,
			status: "Approved"
		} : inv));
	};
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginPage, { onLoginSuccess: (loggedInUser) => setUser(loggedInUser) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ambient" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-20 items-center justify-center border-b border-sidebar-border px-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: prismiq_logo_png_asset_default.url,
							alt: "Prismiq Technologies",
							className: "h-14 w-full object-contain brightness-0 invert"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex flex-1 flex-col gap-1 px-2.5 py-4",
						"aria-label": "Main navigation",
						children: [modules.map(({ label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							title: label,
							onClick: () => {
								setView(label);
								setMobileOpen(false);
							},
							className: `nav-item ${view === label ? "nav-active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-[18px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
						}, label)), isSuperAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 mt-2 border-t border-sidebar-border/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-2 pb-1 text-[10px] font-semibold tracking-wider text-purple-400 uppercase",
								children: "Super Admin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								title: "User Management (Super Admin Exclusive)",
								onClick: () => {
									setView("UserManagement");
									setMobileOpen(false);
								},
								className: `nav-item w-full ${view === "UserManagement" ? "nav-active !text-purple-300 !border-purple-500/40" : "text-purple-300/80 hover:text-purple-200 hover:bg-purple-500/10"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-[18px] text-purple-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1 text-left",
										children: "User Management"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-purple-500/20 px-1 py-0.5 text-[9px] font-bold text-purple-300 uppercase",
										children: "Only"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "nav-item mx-2.5 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-[18px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Settings" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-sidebar-border p-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAuthModalOpen(true),
							className: "flex w-full items-center gap-2 rounded-md p-1.5 text-left text-sidebar-foreground transition hover:bg-sidebar-accent",
							title: "User Profile & Roles",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-8 shrink-0 place-items-center rounded-md bg-action text-action-foreground text-[11px] font-bold",
								children: initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-[11px] font-semibold",
									children: user.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-[9px] text-sidebar-muted",
									children: user.designation || user.role
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleLogout,
							className: "flex w-full items-center justify-center gap-2 rounded-md border border-sidebar-border bg-sidebar-accent/20 py-1.5 text-xs font-medium text-sidebar-foreground hover:bg-destructive/15 hover:text-destructive hover:border-destructive/30 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign out" })]
						})]
					})
				]
			}),
			mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				"aria-label": "Close navigation",
				className: "fixed inset-0 z-30 bg-overlay lg:hidden",
				onClick: () => setMobileOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:pl-[190px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "topbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "lg:hidden",
							onClick: () => setMobileOpen(true),
							"aria-label": "Open navigation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm font-semibold",
							children: view === "UserManagement" ? "User Management & Access Control" : view
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden text-[10px] text-muted-foreground sm:block",
							children: view === "UserManagement" ? "Super Admin Governance · Prismiq Technologies LLC" : `Prismiq Technologies LLC · Dubai HQ · FY ${(/* @__PURE__ */ new Date()).getFullYear()}`
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "searchbox ml-auto hidden md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: query,
									onChange: (event) => setQuery(event.target.value),
									placeholder: "Search invoices, customers, refs…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘K" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": "Notifications",
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-2 top-2 size-1.5 rounded-full bg-action" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: handleLogout,
							className: "gap-1.5 text-xs text-muted-foreground hover:text-destructive",
							title: "Sign out of CRM",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Logout"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => setCreateOpen((value) => !value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
									"New",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3" })
								]
							}), createOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateMenu, { onCreateKind: handleOpenCreateKind })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "p-4 sm:p-6",
					children: [
						view === "Dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {
							onView: setView,
							onOpen: openDocument,
							invoices,
							approved,
							onApprove: handleApproveDocument
						}),
						view === "Sales" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentWorkspace, {
							title: "Sales documents",
							subtitle: "Quotations, tax invoices, and delivery notes saved in MongoDB Atlas",
							rows: salesRows,
							query,
							setQuery,
							filter,
							setFilter,
							categories: [
								"All Sales",
								"Tax Invoices",
								"Quotations",
								"Delivery Notes"
							],
							activeCategory: salesCategory,
							onSelectCategory: setSalesCategory,
							onOpen: openDocument,
							onNew: () => handleOpenCreateKind("Tax Invoice")
						}),
						view === "Purchases" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentWorkspace, {
							title: "Purchase documents",
							subtitle: "Purchase orders and supplier invoices saved in MongoDB Atlas",
							rows: purchaseRows,
							query,
							setQuery,
							filter,
							setFilter,
							categories: [
								"All Purchases",
								"Purchase Orders",
								"Purchase Post"
							],
							activeCategory: purchaseCategory,
							onSelectCategory: setPurchaseCategory,
							onOpen: openDocument,
							onNew: () => handleOpenCreateKind("Purchase Order"),
							onPostPo: handleRequestPostPo,
							postingPoNo,
							banner: poPostBanner,
							onClearBanner: () => setPoPostBanner(null),
							customContent: purchaseCategory === "Purchase Post" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchasePostWorkspace, {
									embedded: true,
									invoices,
									postedBy: user.name,
									onPosted: (poNo) => setInvoices((prev) => prev.map((inv) => inv.no === poNo ? {
										...inv,
										status: "Posted"
									} : inv)),
									onOpenPo: openDocument
								})
							}) : void 0
						}),
						view === "Customers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerWorkspace, {}),
						view === "Suppliers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupplierWorkspace, {}),
						view === "Warehouse" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WarehouseWorkspace, {}),
						view === "Banking" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BankingWorkspace, { invoices }),
						view === "Journal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JournalWorkspace, { invoices }),
						view === "Reports" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportsWorkspace, { invoices }),
						view === "UserManagement" && isSuperAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserManagementWorkspace, { currentUser: user })
					]
				})]
			}),
			confirmPostPo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel w-full max-w-lg overflow-hidden p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: "Confirm Post Purchase Order"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: [
									"PO ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-foreground",
										children: confirmPostPo.no
									}),
									" · ",
									confirmPostPo.customer
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmPostPo(null),
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-52 overflow-y-auto rounded-md border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "data-table",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Code" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right",
										children: "Qty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right",
										children: "Unit"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (confirmPostPo.lines || []).map((ln, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "font-mono text-[11px]",
										children: ln.code || "AUTO"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: ln.desc }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "tnum text-right font-mono font-semibold",
										children: ln.qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "text-right text-xs",
										children: ln.unit
									})
								] }, idx)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-medium",
							children: "Receiving Notes (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "field mt-1",
							value: postNotes,
							onChange: (e) => setPostNotes(e.target.value),
							placeholder: "e.g. Verified quantity & condition on arrival"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setConfirmPostPo(null),
								disabled: Boolean(postingPoNo),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: handleConfirmPostPoFromList,
								disabled: Boolean(postingPoNo),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-4" }), postingPoNo ? "Posting..." : "Confirm & Add to Warehouse"]
							})]
						})
					]
				})
			}),
			editorOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceEditor, {
				invoice: selectedInvoice,
				initialKind: initialEditorKind,
				user,
				onClose: () => setEditorOpen(false),
				onSave: handleSaveInvoice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthModal, {
				isOpen: authModalOpen,
				onClose: () => setAuthModalOpen(false),
				currentUser: user,
				onAuthSuccess: (u) => setUser(u),
				onLogout: () => setUser(null)
			})
		]
	});
}
function CreateMenu({ onCreateKind }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute right-0 top-11 z-50 w-56 rounded-md border border-border bg-popover p-1.5 shadow-panel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-2 py-1.5 text-[10px] font-semibold uppercase text-muted-foreground",
			children: "Create document"
		}), [
			[
				FileText,
				"Tax Invoice",
				"Tax invoice"
			],
			[
				FileCheckCorner,
				"Quotation",
				"Sales quotation"
			],
			[
				Truck,
				"Delivery Note",
				"Delivery note"
			],
			[
				ShoppingCart,
				"Purchase Order",
				"Purchase order"
			],
			[
				Receipt,
				"Tax Invoice",
				"Receipt / payment"
			],
			[
				BookOpen,
				"Tax Invoice",
				"Journal voucher"
			]
		].map(([Icon, kind, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => onCreateKind(kind),
			className: "flex w-full items-center gap-2.5 rounded px-2 py-2 text-left text-xs hover:bg-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" }),
				label,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto size-3 text-muted-foreground" })
			]
		}, label))]
	});
}
function Dashboard({ onView, onOpen, invoices, approved, onApprove }) {
	const totalReceivables = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Tax Invoice" && i.status !== "Paid").reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
	}, [invoices]);
	const overdueTotal = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.status === "Overdue").reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
	}, [invoices]);
	const overdueCount = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.status === "Overdue").length;
	}, [invoices]);
	const collectedTotal = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.status === "Partially Paid" || i.status === "Accepted" || i.status === "Approved").reduce((sum, i) => sum + Number(i.amount) * (i.status === "Partially Paid" ? .5 : 1), 0);
	}, [invoices]);
	const vatPayable = (0, import_react.useMemo)(() => {
		const outputVat = invoices.filter((i) => i.kind === "Tax Invoice").reduce((sum, i) => sum + (Number(i.vat) || 0), 0);
		const inputVat = invoices.filter((i) => i.kind === "Purchase Order").reduce((sum, i) => sum + (Number(i.vat) || 0), 0);
		return Math.max(outputVat - inputVat, 0);
	}, [invoices]);
	const kpis = [
		[
			"Total receivables",
			`AED ${money(totalReceivables)}`,
			`${invoices.filter((i) => i.kind === "Tax Invoice" && i.status !== "Paid").length} open invoices in Atlas`,
			ArrowDownLeft,
			"text-primary"
		],
		[
			"Overdue invoices",
			`AED ${money(overdueTotal)}`,
			`${overdueCount} accounts need attention`,
			Clock3,
			"text-action"
		],
		[
			"Collections / Approvals",
			`AED ${money(collectedTotal)}`,
			"Live recorded revenue",
			Wallet,
			"text-success"
		],
		[
			"VAT payable (5%)",
			`AED ${money(vatPayable)}`,
			"Net output tax · Q3 return",
			CircleDollarSign,
			"text-primary"
		]
	];
	const pendingApprovals = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.status === "Pending Approval" || i.status === "Draft");
	}, [invoices]);
	const ageingBuckets = (0, import_react.useMemo)(() => {
		const openInvoices = invoices.filter((i) => i.kind === "Tax Invoice" && i.status !== "Paid");
		const total = openInvoices.reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
		if (total === 0) return [
			{
				label: "0–30",
				value: "0.00",
				pct: 0
			},
			{
				label: "31–60",
				value: "0.00",
				pct: 0
			},
			{
				label: "61–90",
				value: "0.00",
				pct: 0
			},
			{
				label: "90+",
				value: "0.00",
				pct: 0
			}
		];
		const bucket90 = openInvoices.filter((i) => i.status === "Overdue").reduce((s, i) => s + (i.amount || 0), 0);
		const bucket60 = openInvoices.filter((i) => i.status === "Partially Paid").reduce((s, i) => s + (i.amount || 0), 0);
		const bucket30 = openInvoices.filter((i) => i.status === "Sent").reduce((s, i) => s + (i.amount || 0), 0);
		const remainder = Math.max(total - (bucket90 + bucket60 + bucket30), 0);
		const b0 = bucket30;
		const b1 = bucket60;
		const b2 = remainder;
		const b3 = bucket90;
		return [
			{
				label: "0–30",
				value: money(b0),
				pct: Math.min(100, Math.round(b0 / total * 100))
			},
			{
				label: "31–60",
				value: money(b1),
				pct: Math.min(100, Math.round(b1 / total * 100))
			},
			{
				label: "61–90",
				value: money(b2),
				pct: Math.min(100, Math.round(b2 / total * 100))
			},
			{
				label: "90+",
				value: money(b3),
				pct: Math.min(100, Math.round(b3 / total * 100))
			}
		];
	}, [invoices]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-semibold uppercase tracking-wide text-primary",
						children: "Dubai HQ · Real MongoDB Atlas Data"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-semibold",
						children: "Finance command centre"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Real-time status across Tax Invoices, Quotations, Purchase Orders & Delivery Notes."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => onView("Reports"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Export report"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => onView("Sales"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New invoice"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: kpis.map(([label, value, note, Icon, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `size-4 ${color}` })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tnum mt-3 font-mono text-xl font-semibold",
							children: value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] text-muted-foreground",
							children: note
						})
					]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 xl:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "glass-panel overflow-hidden xl:col-span-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Recent documents (MongoDB Atlas)",
						meta: "Live sync",
						action: "View all",
						onAction: () => onView("Sales")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentTable, {
						rows: invoices.slice(0, 6),
						onOpen
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "glass-panel overflow-hidden xl:col-span-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Approval queue",
						meta: `${pendingApprovals.length} pending`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: pendingApprovals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-muted-foreground",
							children: "All approval queues are cleared!"
						}) : pendingApprovals.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4",
							children: approved.includes(item.no) || item.status === "Approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-[70px] items-center justify-center gap-2 text-xs font-semibold text-success",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), "Approved"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-[11px] text-primary",
										children: item.no
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-semibold",
										children: item.customer
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[10px] text-muted-foreground",
										children: item.kind
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs font-semibold",
									children: ["AED ", money(item.amount)]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									onClick: () => onApprove(item.no),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }), "Approve"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => onOpen(item),
									children: "Review"
								})]
							})] })
						}, item.no))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "glass-panel p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Receivables ageing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"AED ",
									money(totalReceivables),
									" total outstanding"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => onView("Reports"),
								children: ["Open report", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex h-3 overflow-hidden rounded-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-primary",
									style: { width: `${ageingBuckets[0]?.pct ?? 0}%` }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-info",
									style: { width: `${ageingBuckets[1]?.pct ?? 0}%` }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-warning",
									style: { width: `${ageingBuckets[2]?.pct ?? 0}%` }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-action",
									style: { width: `${ageingBuckets[3]?.pct ?? 0}%` }
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid grid-cols-4 gap-2",
							children: ageingBuckets.map((bucket) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground",
								children: [bucket.label, " days"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tnum mt-1 font-mono text-[11px] font-semibold",
								children: bucket.value
							})] }, bucket.label))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "glass-panel p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-label",
							children: "Document pipeline"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Real document counts · UAE Compliance"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "status status-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), "Live in Atlas"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid grid-cols-4 gap-2",
						children: [
							[
								"Quotations",
								`${invoices.filter((i) => i.kind === "Quotation").length}`,
								`AED ${money(invoices.filter((i) => i.kind === "Quotation").reduce((s, i) => s + (i.amount || 0), 0))}`
							],
							[
								"Invoices",
								`${invoices.filter((i) => i.kind === "Tax Invoice").length}`,
								`AED ${money(invoices.filter((i) => i.kind === "Tax Invoice").reduce((s, i) => s + (i.amount || 0), 0))}`
							],
							[
								"Orders",
								`${invoices.filter((i) => i.kind === "Purchase Order").length}`,
								`AED ${money(invoices.filter((i) => i.kind === "Purchase Order").reduce((s, i) => s + (i.amount || 0), 0))}`
							],
							[
								"Deliveries",
								`${invoices.filter((i) => i.kind === "Delivery Note").length}`,
								"Dispatched"
							]
						].map(([a, b, c], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 rounded-sm bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-sm bg-primary",
										style: { width: `${100 - i * 18}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-[10px] text-muted-foreground",
									children: a
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-semibold",
									children: b
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-[10px] text-muted-foreground",
									children: c
								})
							]
						}, a))
					})]
				})]
			})
		]
	});
}
function PanelHeader({ title, meta, action, onAction }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-12 items-center border-b border-border px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xs font-semibold",
				children: title
			}),
			meta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground",
				children: meta
			}),
			action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onAction,
				className: "ml-auto text-[11px] font-semibold text-primary hover:underline",
				children: action
			})
		]
	});
}
function DocumentTable({ rows, onOpen, onPostPo, postingPoNo }) {
	const showPostAction = Boolean(onPostPo) && rows.some((r) => r.kind === "Purchase Order");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-x-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "data-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Document" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Party" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Due date" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "text-right",
					children: "Amount"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "text-right",
					children: "Status"
				}),
				showPostAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "text-right",
					children: "Warehouse"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				onClick: () => onOpen(row),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] font-semibold text-primary",
						children: row.no
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[9px] text-muted-foreground",
						children: row.kind
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "font-medium",
						children: row.customer
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "font-mono text-[11px] text-muted-foreground",
						children: row.date
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "font-mono text-[11px] text-muted-foreground",
						children: row.due
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "tnum text-right font-mono font-semibold",
						children: money(row.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { children: row.status })
					}),
					showPostAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "text-right",
						onClick: (e) => e.stopPropagation(),
						children: row.kind === "Purchase Order" && row.status !== "Posted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							disabled: postingPoNo === row.no,
							onClick: () => onPostPo?.(row),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-3.5" }), postingPoNo === row.no ? "Posting..." : "Post PO"]
						}) : row.kind === "Purchase Order" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-medium text-emerald-600",
							children: "Posted"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: "—"
						})
					})
				]
			}, row.no)) })]
		}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-10 text-center text-xs text-muted-foreground",
			children: "No documents found in this section."
		})]
	});
}
function DocumentWorkspace({ title, subtitle, rows, query, setQuery, filter, setFilter, categories, activeCategory, onSelectCategory, onOpen, onNew, onPostPo, postingPoNo, banner, onClearBanner, customContent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: subtitle
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: onNew,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New document"]
				})]
			}),
			banner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center justify-between rounded-md border px-3 py-2 text-xs ${banner.type === "success" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700" : "border-red-500/30 bg-red-500/10 text-red-700"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: banner.text }), onClearBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClearBanner,
					className: "opacity-70 hover:opacity-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 border-b border-border bg-muted/20 px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold uppercase text-muted-foreground mr-1",
						children: "Section:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "segmented",
						children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onSelectCategory(cat),
							className: activeCategory === cat ? "active" : "",
							children: cat
						}, cat))
					})]
				}), customContent ? customContent : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 border-b border-border p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "searchbox flex min-w-64 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Search by number, customer, or type"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "segmented",
								children: [
									"All",
									"Pending Approval",
									"Overdue",
									"Approved",
									"Posted",
									"Sent",
									"Accepted",
									"Partially Paid"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setFilter(item),
									className: filter === item ? "active" : "",
									children: item
								}, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								"aria-label": "More filters",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentTable, {
						rows,
						onOpen,
						onPostPo,
						postingPoNo
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Showing ",
							rows.length,
							" records in ",
							activeCategory
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono",
							children: "All amounts in AED · Live MongoDB Atlas"
						})]
					})
				] })]
			})
		]
	});
}
function BankingWorkspace({ invoices }) {
	const entries = (0, import_react.useMemo)(() => {
		const list = [];
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const salesInvs = invoices.filter((i) => i.kind === "Tax Invoice");
		for (const inv of salesInvs) list.push([
			`RC-DXB-${year}-${inv.no.slice(-4)}`,
			inv.customer,
			`Customer Receipt · ${inv.status === "Partially Paid" ? "Cheque (50%)" : "Bank transfer"}`,
			`AED ${money(inv.amount)}`
		]);
		const pos = invoices.filter((i) => i.kind === "Purchase Order");
		for (const po of pos) list.push([
			`PV-DXB-${year}-${po.no.slice(-4)}`,
			po.customer,
			"Supplier Payment · Direct Bank allocation",
			`AED ${money(po.amount)}`
		]);
		return list.slice(0, 8);
	}, [invoices]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleWorkspace, {
		title: "Receipts & payments",
		subtitle: "Live customer receipts, supplier payments and bank allocations",
		icon: Wallet,
		items: entries
	});
}
function JournalWorkspace({ invoices }) {
	const totalSales = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Tax Invoice").reduce((s, i) => s + (i.amount || 0), 0);
	}, [invoices]);
	const totalVat = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Tax Invoice").reduce((s, i) => s + (i.vat || 0), 0);
	}, [invoices]);
	const entries = (0, import_react.useMemo)(() => {
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const list = [];
		if (totalSales > 0) list.push([
			`JV-DXB-${year}-000101`,
			"Sales Revenue Accrual",
			"Auto-posted from confirmed Tax Invoices",
			`AED ${money(totalSales)}`
		]);
		if (totalVat > 0) list.push([
			`JV-DXB-${year}-000102`,
			"Output VAT 5% Provision",
			"UAE FTA Tax Liability Accrual",
			`AED ${money(totalVat)}`
		]);
		return list;
	}, [totalSales, totalVat]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleWorkspace, {
		title: "Journal vouchers",
		subtitle: "Balanced entries, revenue accruals, approvals and reversals",
		icon: BookOpen,
		items: entries
	});
}
function SimpleWorkspace({ title, subtitle, icon: Icon, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: subtitle
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New entry"] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass-panel overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Recent entries (Live Atlas Data)",
				meta: `${items.length} records`
			}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-10 text-center text-xs text-muted-foreground",
				children: "No entries recorded yet. Transactions will appear here as invoices and payments are created."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: items.map(([id, party, note, amount]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-9 place-items-center rounded-md bg-primary-soft text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] font-semibold text-primary",
								children: id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold",
								children: party
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-muted-foreground",
								children: note
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "ml-auto font-mono text-xs font-semibold",
							children: amount
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
						})
					]
				}, id))
			})]
		})]
	});
}
function ReportsWorkspace({ invoices }) {
	const totalInvoiced = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Tax Invoice").reduce((s, i) => s + (i.amount || 0), 0);
	}, [invoices]);
	const totalPurchases = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Purchase Order").reduce((s, i) => s + (i.amount || 0), 0);
	}, [invoices]);
	const outputVat = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Tax Invoice").reduce((s, i) => s + (i.vat || 0), 0);
	}, [invoices]);
	const inputVat = (0, import_react.useMemo)(() => {
		return invoices.filter((i) => i.kind === "Purchase Order").reduce((s, i) => s + (i.vat || 0), 0);
	}, [invoices]);
	const netVat = Math.max(outputVat - inputVat, 0);
	const reports = [
		[
			Users,
			"Customer outstanding",
			`Total AED ${money(totalInvoiced)} across all active accounts`
		],
		[
			Building2,
			"Supplier outstanding",
			`Total AED ${money(totalPurchases)} open purchase orders`
		],
		[
			CircleDollarSign,
			"VAT summary (UAE 5%)",
			`Output AED ${money(outputVat)} · Net payable AED ${money(netVat)}`
		],
		[
			ChartColumn,
			"Profit & loss",
			`Revenue AED ${money(totalInvoiced)} · Gross Margin AED ${money(Math.max(totalInvoiced - totalPurchases, 0))}`
		],
		[
			BookOpen,
			"General ledger",
			"Account activity, accruals and journal drill-down"
		],
		[
			ClipboardCheck,
			"Audit trail",
			"Live database changes across invoices, orders & quotations"
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl font-semibold",
			children: "Reports"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: "Financial, outstanding and UAE compliance reporting backed by MongoDB Atlas"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
			children: reports.map(([Icon, title, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "glass-panel flex items-start gap-3 p-4 text-left transition hover:border-primary/30 hover:bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 place-items-center rounded-md bg-primary-soft text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-semibold",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-[11px] leading-5 text-muted-foreground",
						children: desc
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-3 flex items-center gap-1 text-[10px] font-semibold text-primary",
						children: ["Open report ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3" })]
					})
				] })]
			}, title))
		})]
	});
}
function DateSelector({ value, onChange, placeholder = "Select date", presets }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const parsedDate = (0, import_react.useMemo)(() => {
		if (!value || value === "—") return void 0;
		const d = new Date(value);
		return isValid(d) ? d : void 0;
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mt-2 flex items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "field pr-9 font-mono text-xs",
			value,
			placeholder,
			onChange: (e) => onChange(e.target.value)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
			open,
			onOpenChange: setOpen,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Open date selector",
					className: "absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3.5" })
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
				className: "z-[80] w-auto p-2",
				align: "end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
					mode: "single",
					selected: parsedDate,
					onSelect: (d) => {
						if (d) {
							onChange(format(d, "dd MMM yyyy"));
							setOpen(false);
						}
					},
					initialFocus: true
				}), presets && presets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap items-center gap-1.5 border-t border-border pt-2",
					children: [presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						className: "h-6 px-2 text-[10px]",
						onClick: () => {
							if (p.text !== void 0) onChange(p.text);
							else if (p.days !== void 0) onChange(format(addDays(/* @__PURE__ */ new Date(), p.days), "dd MMM yyyy"));
							setOpen(false);
						},
						children: p.label
					}, p.label)), value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						className: "ml-auto h-6 px-2 text-[10px] text-muted-foreground hover:text-destructive",
						onClick: () => {
							onChange("");
							setOpen(false);
						},
						children: "Clear"
					})]
				})]
			})]
		})]
	});
}
var lineSeq = 100;
function InvoiceEditor({ invoice, initialKind = "Tax Invoice", user, onClose, onSave }) {
	const [type, setType] = (0, import_react.useState)(invoice?.kind ?? initialKind);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [discount, setDiscount] = (0, import_react.useState)(invoice?.discount ?? 0);
	const [customer, setCustomer] = (0, import_react.useState)(invoice?.customer ?? "");
	const [address, setAddress] = (0, import_react.useState)(invoice?.address ?? "");
	const [trn, setTrn] = (0, import_react.useState)(invoice?.trn ?? "");
	const [docDate, setDocDate] = (0, import_react.useState)(invoice?.date ?? "");
	const [dueDate, setDueDate] = (0, import_react.useState)(invoice?.due ?? "");
	const [lpoNumber, setLpoNumber] = (0, import_react.useState)(invoice?.lpo ?? "");
	const [paymentTerms, setPaymentTerms] = (0, import_react.useState)(invoice?.terms ?? "");
	const [notes, setNotes] = (0, import_react.useState)(invoice?.notes ?? "");
	const [scope, setScope] = (0, import_react.useState)(invoice?.scope ?? "");
	const [extraNotes, setExtraNotes] = (0, import_react.useState)(invoice?.extraNotes ?? "");
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [previewing, setPreviewing] = (0, import_react.useState)(false);
	const [previewUrl, setPreviewUrl] = (0, import_react.useState)(null);
	const [vendors, setVendors] = (0, import_react.useState)([]);
	const [customersList, setCustomersList] = (0, import_react.useState)([]);
	const [selectedPartyId, setSelectedPartyId] = (0, import_react.useState)("");
	const [vendorError, setVendorError] = (0, import_react.useState)(null);
	const [confirmEditStatus, setConfirmEditStatus] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		suppliersApi.findAll().then(setVendors).catch(() => {});
		customersApi.findAll().then(setCustomersList).catch(() => {});
	}, []);
	const clearPartySelection = () => {
		setSelectedPartyId("");
		setCustomer("");
		setAddress("");
		setTrn("");
		setPaymentTerms("");
		setVendorError(null);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			if (previewUrl) URL.revokeObjectURL(previewUrl);
		};
	}, [previewUrl]);
	const [lines, setLines] = (0, import_react.useState)(invoice?.lines && invoice.lines.length > 0 ? invoice.lines : [{
		id: 1,
		code: "",
		desc: "",
		unit: "NOS",
		qty: 1,
		price: 0
	}]);
	(0, import_react.useEffect)(() => {
		if (invoice) {
			setType(invoice.kind);
			setCustomer(invoice.customer || "");
			setAddress(invoice.address || "");
			setTrn(invoice.trn || "");
			setDocDate(invoice.date || "");
			setDueDate(invoice.due || "");
			setLpoNumber(invoice.lpo || "");
			setPaymentTerms(invoice.terms || "");
			setDiscount(invoice.discount || 0);
			setNotes(invoice.notes || "");
			setScope(invoice.scope || "");
			setExtraNotes(invoice.extraNotes || "");
			if (invoice.lines && invoice.lines.length > 0) setLines(invoice.lines);
			else setLines([{
				id: 1,
				code: "",
				desc: "",
				unit: "NOS",
				qty: 1,
				price: 0
			}]);
		} else {
			setType(initialKind);
			setCustomer("");
			setAddress("");
			setTrn("");
			setDocDate("");
			setDueDate("");
			setLpoNumber("");
			setPaymentTerms("");
			setDiscount(0);
			setNotes("");
			setScope("");
			setExtraNotes("");
			setLines([{
				id: 1,
				code: "",
				desc: "",
				unit: "NOS",
				qty: 1,
				price: 0
			}]);
		}
	}, [invoice, initialKind]);
	const priced = type !== "Delivery Note";
	const update = (id, patch) => {
		setSaved(false);
		setLines((ls) => ls.map((l) => l.id === id ? {
			...l,
			...patch
		} : l));
	};
	const addLine = () => {
		setSaved(false);
		setLines((ls) => [...ls, {
			id: ++lineSeq,
			code: "",
			desc: "",
			unit: "NOS",
			qty: 1,
			price: 0
		}]);
	};
	const removeLine = (id) => {
		setSaved(false);
		setLines((ls) => ls.filter((l) => l.id !== id));
	};
	const subtotal = lines.reduce((sum, l) => sum + (Number(l.qty) || 0) * (Number(l.price) || 0), 0);
	const net = Math.max(subtotal - discount, 0);
	const vat = priced ? net * .05 : 0;
	const num = (v) => (v || 0).toLocaleString("en-AE", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
	const generatedNo = (0, import_react.useMemo)(() => {
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const randomSuffix = Math.floor(1e5 + Math.random() * 9e5);
		if (type === "Quotation") return `PT-${randomSuffix}-R1`;
		if (type === "Purchase Order") return `PT${year}-PO${randomSuffix.toString().slice(0, 4)}`;
		if (type === "Delivery Note") return `DN-DXB-${year}-${randomSuffix.toString().slice(0, 6)}`;
		return `SI-DXB-${year}-${randomSuffix.toString().slice(0, 6)}`;
	}, [type]);
	const docNumber = invoice?.no ?? generatedNo;
	const handleSaveToDb = async (submitStatus, confirmed = false) => {
		setVendorError(null);
		const isPo = type === "Purchase Order";
		const missing = [];
		if (!customer.trim()) missing.push(isPo ? "Vendor Name" : "Customer Name");
		if (!address.trim()) missing.push(isPo ? "Vendor Address" : "Customer Address");
		if (type !== "Delivery Note" && !trn.trim()) missing.push(isPo ? "Vendor TRN" : "Customer TRN");
		if (missing.length > 0) {
			setVendorError(`${isPo ? "Vendor" : "Customer"} details are mandatory for ${type}: ${missing.join(", ")} required.`);
			return;
		}
		if (invoice && !confirmed) {
			setConfirmEditStatus(submitStatus !== void 0 ? { status: submitStatus } : {});
			return;
		}
		setConfirmEditStatus(null);
		setSaving(true);
		try {
			const payload = {
				no: docNumber,
				customer: customer.trim() || "Valued Customer",
				kind: type,
				date: docDate.trim() || (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				}),
				due: dueDate.trim() || "—",
				amount: priced ? net + vat : 0,
				subtotal,
				discount,
				vat,
				status: submitStatus || (invoice?.status ?? "Draft"),
				address: address.trim(),
				trn: trn.trim(),
				lpo: lpoNumber.trim(),
				terms: paymentTerms.trim(),
				notes: notes.trim(),
				...type === "Quotation" ? {
					scope: scope.trim(),
					extraNotes: extraNotes.trim()
				} : {},
				preparedBy: user?.name || "Rizvan K",
				lines
			};
			onSave(await invoicesApi.create(payload));
			setSaved(true);
			if (submitStatus) setTimeout(() => onClose(), 600);
		} catch (err) {
			alert("Error saving document to MongoDB Atlas: " + (err.message || err));
		} finally {
			setSaving(false);
		}
	};
	const handleDownload = async () => {
		setDownloading(true);
		try {
			await downloadDocumentPdf({
				type,
				number: docNumber,
				logoUrl: prismiq_logo_png_asset_default.url,
				customer: customer.trim() || (type === "Purchase Order" ? "Vendor / Supplier" : "Valued Customer"),
				address: address.trim(),
				trn: trn.trim(),
				docDate: docDate.trim() || (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				}),
				dueDate: dueDate.trim() || "—",
				lpo: lpoNumber.trim(),
				terms: paymentTerms.trim(),
				lines,
				priced,
				discount,
				notes: notes.trim(),
				...type === "Quotation" ? {
					scope: scope.trim(),
					extraNotes: extraNotes.trim()
				} : {},
				preparedBy: user?.name || "Rizvan K"
			});
		} catch (err) {
			alert("Error generating PDF: " + (err.message || err));
		} finally {
			setDownloading(false);
		}
	};
	const handlePreview = async () => {
		setPreviewing(true);
		try {
			const url = await getDocumentPdfBlobUrl({
				type,
				number: docNumber,
				logoUrl: prismiq_logo_png_asset_default.url,
				customer: customer.trim() || (type === "Purchase Order" ? "Vendor / Supplier" : "Valued Customer"),
				address: address.trim(),
				trn: trn.trim(),
				docDate: docDate.trim() || (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				}),
				dueDate: dueDate.trim() || "—",
				lpo: lpoNumber.trim(),
				terms: paymentTerms.trim(),
				lines,
				priced,
				discount,
				notes: notes.trim(),
				...type === "Quotation" ? {
					scope: scope.trim(),
					extraNotes: extraNotes.trim()
				} : {},
				preparedBy: user?.name || "Rizvan K"
			});
			if (previewUrl) URL.revokeObjectURL(previewUrl);
			setPreviewUrl(url);
		} catch (err) {
			alert("Error generating PDF preview: " + (err.message || err));
		} finally {
			setPreviewing(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[70] bg-overlay/60 p-0 backdrop-blur-sm sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-full max-w-6xl flex-col overflow-hidden bg-background shadow-modal sm:rounded-lg sm:border sm:border-border",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							onClick: onClose,
							"aria-label": "Close editor",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold",
							children: docNumber
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-muted-foreground",
							children: [type, " · Dubai branch · Live MongoDB Atlas"]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "hidden sm:inline-flex gap-1.5",
									onClick: handlePreview,
									disabled: previewing || downloading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), previewing ? "Preparing…" : "Preview"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "gap-1.5",
									onClick: handleDownload,
									disabled: downloading || previewing,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), downloading ? "Preparing…" : "PDF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => handleSaveToDb(invoice?.status ?? "Draft"),
									disabled: saving,
									className: "gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-4" }), saving ? "Saving…" : saved ? "Saved in Atlas" : "Save to DB"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: () => handleSaveToDb("Sent"),
									disabled: saving,
									className: "gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "Submit"]
								})
							]
						})
					]
				}),
				confirmEditStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-panel w-full max-w-md p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-base font-semibold",
									children: ["Confirm Update ", type]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-0.5 font-mono",
									children: docNumber
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmEditStatus(null),
									className: "text-muted-foreground hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground leading-5",
								children: [
									"Are you sure you want to save your changes to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: docNumber
									}),
									" (",
									customer,
									")?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setConfirmEditStatus(null),
									disabled: saving,
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => handleSaveToDb(confirmEditStatus.status, true),
									disabled: saving,
									children: saving ? "Saving..." : "Confirm & Save"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-4 sm:p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-5xl space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-label",
								children: "Document editor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-xl font-semibold",
								children: type
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "segmented",
								children: [
									"Tax Invoice",
									"Quotation",
									"Purchase Order",
									"Delivery Note"
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: type === t ? "active" : "",
									onClick: () => {
										setType(t);
										setSelectedPartyId("");
										setVendorError(null);
									},
									children: t
								}, t))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "editor-sheet",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-6 border-b border-border p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: prismiq_logo_png_asset_default.url,
										alt: "Prismiq Technologies",
										className: "h-16 w-40 object-contain object-left"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-lg font-bold uppercase tracking-wide",
												children: type
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 font-mono text-xs text-primary",
												children: docNumber
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2 text-[10px] leading-5 text-muted-foreground",
												children: [
													"TRN 105124689800001",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"Dubai, United Arab Emirates"
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 border-b border-border p-5 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "section-label",
											children: type === "Purchase Order" ? "Vendor / Supplier *" : type === "Delivery Note" ? "Deliver to / Consignee *" : type === "Quotation" ? "Client / Quotation to *" : "Bill to *"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "field flex-1",
												value: selectedPartyId,
												onChange: (e) => {
													const id = e.target.value;
													if (!id) {
														clearPartySelection();
														return;
													}
													setSelectedPartyId(id);
													setVendorError(null);
													if (type === "Purchase Order") {
														const v = vendors.find((s) => (s._id || s.name) === id);
														if (v) {
															setCustomer(v.name || "");
															setAddress([
																v.address,
																v.city,
																v.country
															].filter(Boolean).join(", "));
															setTrn(v.trn || "");
															if (v.paymentTerms) setPaymentTerms(v.paymentTerms);
														}
													} else {
														const c = customersList.find((item) => (item._id || item.name) === id);
														if (c) {
															setCustomer(c.name || "");
															setAddress([
																c.address,
																c.city,
																c.country
															].filter(Boolean).join(", "));
															setTrn(c.trn || "");
															if (c.paymentTerms) setPaymentTerms(c.paymentTerms);
														}
													}
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: type === "Purchase Order" ? `Choose existing vendor (${vendors.length} available)…` : `Choose existing customer (${customersList.length} available)…`
												}), (type === "Purchase Order" ? vendors : customersList).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: p._id || p.name,
													children: [p.name, p.trn ? ` · TRN ${p.trn}` : ""]
												}, p._id || p.name))]
											}), (selectedPartyId || customer || address || trn) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "outline",
												size: "sm",
												onClick: clearPartySelection,
												title: "Deselect & clear party details",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" }), "Deselect"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "field mt-2 font-semibold",
											value: customer,
											required: true,
											placeholder: type === "Purchase Order" ? "Vendor / Supplier name * (e.g. ABB Industries LLC)" : type === "Delivery Note" ? "Customer / Consignee name * (e.g. Horizon Hospitality)" : type === "Quotation" ? "Client / Prospect name * (e.g. Maison Eight Interiors)" : "Client / Customer name * (e.g. Asteria Villas LLC)",
											onChange: (e) => {
												setCustomer(e.target.value);
												if (selectedPartyId) setSelectedPartyId("");
												if (vendorError) setVendorError(null);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "field mt-2",
											value: address,
											required: true,
											placeholder: type === "Purchase Order" ? "Supplier address * (e.g. Jebel Ali Free Zone, Dubai)" : type === "Delivery Note" ? "Delivery site / address * (e.g. Downtown Dubai Boulevard)" : type === "Quotation" ? "Project site / client address * (e.g. Al Quoz Industrial 3, Dubai)" : "Billing address * (e.g. Villa 14, Palm Jumeirah, Dubai)",
											onChange: (e) => {
												setAddress(e.target.value);
												if (vendorError) setVendorError(null);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "field mt-2 font-mono",
											value: trn,
											required: type !== "Delivery Note",
											placeholder: type === "Purchase Order" ? "Supplier TRN * (e.g. 100192837400003)" : type === "Delivery Note" ? "Customer TRN (optional)" : "Tax Registration No. * (e.g. 100512468900003)",
											onChange: (e) => {
												setTrn(e.target.value);
												if (vendorError) setVendorError(null);
											}
										}),
										vendorError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs font-medium text-red-600",
											children: vendorError
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "section-label",
												children: "Document date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateSelector, {
												value: docDate,
												onChange: setDocDate,
												placeholder: "Select document date",
												presets: [{
													label: "Today",
													days: 0
												}, {
													label: "Yesterday",
													days: -1
												}]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "section-label",
												children: type === "Delivery Note" ? "Delivery date" : type === "Quotation" ? "Valid until" : type === "Purchase Order" ? "Expected delivery" : "Due date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateSelector, {
												value: dueDate,
												onChange: setDueDate,
												placeholder: type === "Delivery Note" ? "Select delivery date" : type === "Quotation" ? "Select expiry date" : type === "Purchase Order" ? "Select expected delivery date" : "Select due date (e.g. 30 Oct 2026)",
												presets: type === "Delivery Note" ? [
													{
														label: "Today",
														days: 0
													},
													{
														label: "+1 Day",
														days: 1
													},
													{
														label: "+3 Days",
														days: 3
													},
													{
														label: "+7 Days",
														days: 7
													}
												] : type === "Quotation" ? [
													{
														label: "+7 Days",
														days: 7
													},
													{
														label: "+15 Days",
														days: 15
													},
													{
														label: "+30 Days",
														days: 30
													},
													{
														label: "+60 Days",
														days: 60
													}
												] : [
													{
														label: "Due on receipt",
														text: "Due on receipt"
													},
													{
														label: "+15 Days",
														days: 15
													},
													{
														label: "+30 Days",
														days: 30
													},
													{
														label: "+45 Days",
														days: 45
													},
													{
														label: "+60 Days",
														days: 60
													}
												]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "section-label",
												children: type === "Purchase Order" ? "PR / Quote reference" : type === "Delivery Note" ? "LPO / DO number" : type === "Quotation" ? "Inquiry / RFP reference" : "LPO number"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "field mt-2",
												value: lpoNumber,
												placeholder: type === "Purchase Order" ? "e.g. PR-2026-0045" : type === "Delivery Note" ? "e.g. DO-DXB-8801 / LPO-2419" : type === "Quotation" ? "e.g. RFP-DXB-902" : "e.g. LPO-NSR-2419",
												onChange: (e) => setLpoNumber(e.target.value)
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "section-label",
												children: type === "Delivery Note" ? "Delivery terms" : "Payment terms"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "field mt-2",
												value: paymentTerms,
												placeholder: type === "Delivery Note" ? "e.g. Receiver sign-off on delivery" : type === "Quotation" ? "e.g. 50% advance, balance on delivery" : type === "Purchase Order" ? "e.g. Net 45 days / PDC on delivery" : "e.g. Net 30 days",
												onChange: (e) => setPaymentTerms(e.target.value)
											})] })
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "hidden overflow-x-auto sm:block",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												className: "data-table editor-table",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Product code" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Description" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Unit" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "text-right",
														children: "Qty"
													}),
													priced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "text-right",
														children: "Unit price"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "text-right",
														children: "Value"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
												] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "field font-mono text-primary",
														value: l.code,
														placeholder: "Item code (e.g. KNX-PS640)",
														onChange: (e) => update(l.id, { code: e.target.value })
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "field",
														value: l.desc,
														placeholder: "Description of goods or services",
														onChange: (e) => update(l.id, { desc: e.target.value })
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "field w-16",
														value: l.unit,
														placeholder: "NOS",
														onChange: (e) => update(l.id, { unit: e.target.value })
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														step: 1,
														className: "field w-20 text-right font-mono",
														value: l.qty === 0 ? "" : l.qty,
														placeholder: "1",
														onChange: (e) => update(l.id, { qty: e.target.value === "" ? 0 : Number(e.target.value) })
													}) }),
													priced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														step: .01,
														className: "field w-28 text-right font-mono",
														value: l.price === 0 ? "" : l.price,
														placeholder: "0.00",
														onChange: (e) => update(l.id, { price: e.target.value === "" ? 0 : Number(e.target.value) })
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-right font-mono font-semibold",
														children: num(l.qty * l.price)
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "text-right",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "ghost",
															size: "icon",
															"aria-label": "Remove line",
															onClick: () => removeLine(l.id),
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
														})
													})
												] }, l.id)), lines.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													colSpan: priced ? 7 : 5,
													className: "py-6 text-center text-[11px] text-muted-foreground",
													children: "No line items yet. Add your first item below."
												}) })] })]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3 sm:hidden",
											children: [lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-md border border-border p-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "section-label",
															children: ["Item ", i + 1]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "ghost",
															size: "icon",
															"aria-label": "Remove line",
															onClick: () => removeLine(l.id),
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "field mt-2 font-mono text-primary",
														value: l.code,
														placeholder: "Product code (e.g. KNX-PS640)",
														onChange: (e) => update(l.id, { code: e.target.value })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														className: "field mt-2",
														value: l.desc,
														placeholder: "Description of goods or services",
														onChange: (e) => update(l.id, { desc: e.target.value })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-2 grid grid-cols-3 gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "section-label",
																children: "Unit"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																className: "field mt-1",
																value: l.unit,
																placeholder: "NOS",
																onChange: (e) => update(l.id, { unit: e.target.value })
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "section-label",
																children: "Qty"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																step: 1,
																inputMode: "decimal",
																className: "field mt-1 text-right font-mono",
																value: l.qty === 0 ? "" : l.qty,
																placeholder: "1",
																onChange: (e) => update(l.id, { qty: e.target.value === "" ? 0 : Number(e.target.value) })
															})] }),
															priced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "section-label",
																children: "Unit price"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																step: .01,
																inputMode: "decimal",
																className: "field mt-1 text-right font-mono",
																value: l.price === 0 ? "" : l.price,
																placeholder: "0.00",
																onChange: (e) => update(l.id, { price: e.target.value === "" ? 0 : Number(e.target.value) })
															})] })
														]
													}),
													priced && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-right font-mono text-xs font-semibold",
														children: num(l.qty * l.price)
													})
												]
											}, l.id)), lines.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "py-6 text-center text-[11px] text-muted-foreground",
												children: "No line items yet. Add your first item below."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											className: "mt-3 w-full sm:w-auto",
											onClick: addLine,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3" }), "Add line item"]
										})
									]
								}),
								priced && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end border-t border-border p-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-full max-w-xs space-y-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Total value"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: num(subtotal)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Special discount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													step: .01,
													className: "field w-28 text-right font-mono",
													value: discount === 0 ? "" : discount,
													placeholder: "0.00",
													onChange: (e) => setDiscount(e.target.value === "" ? 0 : Number(e.target.value))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "VAT 5%"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: num(vat)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between border-t border-border pt-3 text-base font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Net value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono",
													children: ["AED ", num(net + vat)]
												})]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 border-t border-border p-5 md:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "section-label",
											children: "Notes & terms"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: "field mt-2 min-h-24 resize-none",
											value: notes,
											placeholder: type === "Delivery Note" ? "Enter delivery instructions, receiver details, vehicle or gate pass notes..." : type === "Quotation" ? "Enter payment terms, quotation validity, delivery lead time, and warranty terms..." : type === "Purchase Order" ? "Enter delivery instructions, supplier terms, receiving bay hours, and warranty..." : "Enter payment instructions, bank transfer details, or general invoice terms...",
											onChange: (e) => setNotes(e.target.value)
										})] }),
										type === "Quotation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "section-label",
											children: "Not in our scope"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: "field mt-2 min-h-24 resize-none",
											placeholder: "e.g. Civil works, painting, site wiring, and any municipal permits not included.",
											value: scope,
											onChange: (e) => setScope(e.target.value)
										})] }),
										type === "Quotation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "section-label",
											children: "Additional notes"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											className: "field mt-2 min-h-24 resize-none",
											placeholder: "e.g. Prices valid for 30 days. Material subject to prior sales.",
											value: extraNotes,
											onChange: (e) => setExtraNotes(e.target.value)
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-end justify-between gap-5 md:col-span-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "section-label",
													children: "Prepared by"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 text-xs font-semibold",
													children: user?.name || "Rizvan K"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-muted-foreground",
													children: (/* @__PURE__ */ new Date()).toLocaleString("en-GB")
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-16 w-32 border-b border-border text-center text-[10px] text-muted-foreground",
												children: "Authorized signature"
											})]
										})
									]
								})
							]
						})]
					})
				})
			]
		}), previewUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-2 sm:p-4 backdrop-blur-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex h-full max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-border bg-background shadow-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: docNumber
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: "· PDF Preview"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								className: "h-8 gap-1.5 text-xs",
								onClick: () => window.open(previewUrl, "_blank"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Open in tab"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "h-8 gap-1.5 text-xs",
								onClick: handleDownload,
								disabled: downloading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Download"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "size-8",
								onClick: () => setPreviewUrl(null),
								"aria-label": "Close preview",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 bg-muted/30 p-1 sm:p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						src: previewUrl,
						className: "size-full rounded border border-border bg-white",
						title: "PDF Document Preview"
					})
				})]
			})
		})]
	});
}
//#endregion
export { AccountingApp as component };
