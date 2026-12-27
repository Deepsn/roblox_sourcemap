!(function () {
	try {
		var e =
			"u" > typeof window
				? window
				: "u" > typeof global
					? global
					: "u" > typeof globalThis
						? globalThis
						: "u" > typeof self
							? self
							: {};
		e.SENTRY_RELEASE = { id: "49f56b33f77bdab3694ecfe29200d3ad35bd3b74" };
		var n = new e.Error().stack;
		n &&
			((e._sentryDebugIds = e._sentryDebugIds || {}),
			(e._sentryDebugIds[n] = "014016f3-b720-4e7e-8c8a-0fe4f8a0c2dc"),
			(e._sentryDebugIdIdentifier =
				"sentry-dbid-014016f3-b720-4e7e-8c8a-0fe4f8a0c2dc"));
	} catch (e) {}
})(),
	(function () {
		var e = {
				844: function (e, n, t) {
					"use strict";
					function r(e) {
						return e && "u" > typeof Symbol && e.constructor === Symbol
							? "symbol"
							: typeof e;
					}
					t.r(n),
						t.d(n, {
							_: function () {
								return r;
							},
						});
				},
				611: function (e, n, t) {
					var r = t(844);
					!(
						/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ (function () {
							"use strict";
							var n = {}.hasOwnProperty;
							function t() {
								for (var e = "", o = 0; o < arguments.length; o++) {
									var a = arguments[o];
									a &&
										(e = i(
											e,
											(function (e) {
												if ("string" == typeof e || "number" == typeof e)
													return e;
												if ((void 0 === e ? "undefined" : r._(e)) !== "object")
													return "";
												if (Array.isArray(e)) return t.apply(null, e);
												if (
													e.toString !== Object.prototype.toString &&
													!e.toString.toString().includes("[native code]")
												)
													return e.toString();
												var o = "";
												for (var a in e) n.call(e, a) && e[a] && (o = i(o, a));
												return o;
											})(a),
										));
								}
								return e;
							}
							function i(e, n) {
								return n ? (e ? e + " " + n : e + n) : e;
							}
							e.exports
								? ((t.default = t), (e.exports = t))
								: "function" == typeof define &&
										"object" === r._(define.amd) &&
										define.amd
									? define("classnames", [], function () {
											return t;
										})
									: (window.classNames = t);
						})()
					);
				},
			},
			n = {};
		function t(r) {
			var i = n[r];
			if (void 0 !== i) return i.exports;
			var o = (n[r] = { exports: {} });
			return e[r](o, o.exports, t), o.exports;
		}
		(t.m = e),
			(t.n = function (e) {
				var n =
					e && e.__esModule
						? function () {
								return e.default;
							}
						: function () {
								return e;
							};
				return t.d(n, { a: n }), n;
			}),
			(t.d = function (e, n) {
				for (var r in n)
					t.o(n, r) &&
						!t.o(e, r) &&
						Object.defineProperty(e, r, { enumerable: !0, get: n[r] });
			}),
			(t.o = function (e, n) {
				return Object.prototype.hasOwnProperty.call(e, n);
			}),
			(t.r = function (e) {
				"u" > typeof Symbol &&
					Symbol.toStringTag &&
					Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
					Object.defineProperty(e, "__esModule", { value: !0 });
			}),
			(t.rv = function () {
				return "1.7.12";
			}),
			(t.ruid = "bundler=rspack@1.7.12"),
			(function () {
				"use strict";
				var e,
					n,
					r,
					i,
					o,
					a,
					u = window.ReactJSX,
					l = window.TanstackQuery,
					c = window.Roblox["core-scripts"].util.ready,
					s = t.n(c),
					d = window.Roblox["core-scripts"].react;
				function f(e, n) {
					(null == n || n > e.length) && (n = e.length);
					for (var t = 0, r = Array(n); t < n; t++) r[t] = e[t];
					return r;
				}
				function p(e, n) {
					if (e) {
						if ("string" == typeof e) return f(e, n);
						var t = Object.prototype.toString.call(e).slice(8, -1);
						if (
							("Object" === t && e.constructor && (t = e.constructor.name),
							"Map" === t || "Set" === t)
						)
							return Array.from(t);
						if (
							"Arguments" === t ||
							/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
						)
							return f(e, n);
					}
				}
				function v(e, n) {
					return (
						(function (e) {
							if (Array.isArray(e)) return e;
						})(e) ||
						(function (e, n) {
							var t,
								r,
								i =
									null == e
										? null
										: ("u" > typeof Symbol && e[Symbol.iterator]) ||
											e["@@iterator"];
							if (null != i) {
								var o = [],
									a = !0,
									u = !1;
								try {
									for (
										i = i.call(e);
										!(a = (t = i.next()).done) &&
										(o.push(t.value), !n || o.length !== n);
										a = !0
									);
								} catch (e) {
									(u = !0), (r = e);
								} finally {
									try {
										a || null == i.return || i.return();
									} finally {
										if (u) throw r;
									}
								}
								return o;
							}
						})(e, n) ||
						p(e, n) ||
						(function () {
							throw TypeError(
								"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
							);
						})()
					);
				}
				var y = window.React,
					m = t.n(y);
				function h(e, n, t, r, i, o, a) {
					try {
						var u = e[o](a),
							l = u.value;
					} catch (e) {
						t(e);
						return;
					}
					u.done ? n(l) : Promise.resolve(l).then(r, i);
				}
				function b(e) {
					return function () {
						var n = this,
							t = arguments;
						return new Promise(function (r, i) {
							var o = e.apply(n, t);
							function a(e) {
								h(o, r, i, a, u, "next", e);
							}
							function u(e) {
								h(o, r, i, a, u, "throw", e);
							}
							a(void 0);
						});
					};
				}
				function g(e, n) {
					var t,
						r,
						i,
						o = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						a = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						),
						u = Object.defineProperty;
					return (
						u(a, "next", { value: l(0) }),
						u(a, "throw", { value: l(1) }),
						u(a, "return", { value: l(2) }),
						"function" == typeof Symbol &&
							u(a, Symbol.iterator, {
								value: function () {
									return this;
								},
							}),
						a
					);
					function l(u) {
						return function (l) {
							var c = [u, l];
							if (t) throw TypeError("Generator is already executing.");
							for (; a && ((a = 0), c[0] && (o = 0)), o; )
								try {
									if (
										((t = 1),
										r &&
											(i =
												2 & c[0]
													? r.return
													: c[0]
														? r.throw || ((i = r.return) && i.call(r), 0)
														: r.next) &&
											!(i = i.call(r, c[1])).done)
									)
										return i;
									switch (((r = 0), i && (c = [2 & c[0], i.value]), c[0])) {
										case 0:
										case 1:
											i = c;
											break;
										case 4:
											return o.label++, { value: c[1], done: !1 };
										case 5:
											o.label++, (r = c[1]), (c = [0]);
											continue;
										case 7:
											(c = o.ops.pop()), o.trys.pop();
											continue;
										default:
											if (
												!(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
												(6 === c[0] || 2 === c[0])
											) {
												o = 0;
												continue;
											}
											if (3 === c[0] && (!i || (c[1] > i[0] && c[1] < i[3]))) {
												o.label = c[1];
												break;
											}
											if (6 === c[0] && o.label < i[1]) {
												(o.label = i[1]), (i = c);
												break;
											}
											if (i && o.label < i[2]) {
												(o.label = i[2]), o.ops.push(c);
												break;
											}
											i[2] && o.ops.pop(), o.trys.pop();
											continue;
									}
									c = n.call(e, o);
								} catch (e) {
									(c = [6, e]), (r = 0);
								} finally {
									t = i = 0;
								}
							if (5 & c[0]) throw c[1];
							return { value: c[0] ? c[1] : void 0, done: !0 };
						};
					}
				}
				var _ = window.Roblox["core-scripts"].http.http,
					w = window.Roblox["core-scripts"].dataStore,
					j = t.n(w),
					x = window.Roblox["core-scripts"].guac,
					S = window.Roblox["core-scripts"].environmentUrls,
					k = t.n(S),
					O = j().gamesDataStore,
					z = function (e) {
						var n = {
							url: "".concat(
								k().apiGatewayUrl,
								"/experience-guidelines-api/experience-guidelines/get-age-recommendation",
							),
							withCredentials: !0,
						};
						return _.post(n, { universeId: e }).then(function (e) {
							return e.data;
						});
					},
					P = function (e) {
						var n =
								arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
							t = !!e && !n,
							r = (0, l.useQuery)({
								queryKey: ["ageRecommendation", e],
								queryFn: function () {
									return z(e);
								},
								enabled: t,
							}),
							i = r.data,
							o = r.isError,
							a = r.isLoading;
						return { ageRecommendationData: i, hasError: o, isLoading: t && a };
					},
					R = function () {
						var e,
							n =
								(null == (e = document.getElementById("game-detail-meta-data"))
									? void 0
									: e.dataset) || {};
						return Object.keys(n).reduce(function (e, t) {
							var r = n[t].toLowerCase();
							return (
								"true" === r
									? (e[t] = !0)
									: "false" === r
										? (e[t] = !1)
										: (e[t] = n[t]),
								e
							);
						}, {});
					},
					E = window.Roblox["core-scripts"].util.url,
					I = k().apiGatewayUrl,
					A = function (e) {
						return (0, E.getUrlWithLocale)(
							"/info/age-recommendations-policy",
							e,
						);
					},
					T = window.Roblox["core-scripts"].intl.intl,
					N = t.n(T),
					D = function (e) {
						var n,
							t,
							r = e.isDisplayAgeRecommendationDetails,
							i = e.experienceGuidelines,
							o = e.isBusy,
							a = e.headerDisplayName,
							l = e.communicationContainsStrongLanguage,
							c = e.contentContainsStrongLanguage,
							s = e.translate,
							d = new (N())().getRobloxLocale();
						if (!i)
							return r && !o
								? (0, u.jsxs)("div", {
										className: "age-rating-details col-xs-12 section-content",
										children: [
											(0, u.jsx)("a", {
												className: "age-rating-age-bracket text-lead text-link",
												href: A(d),
												target: "_blank",
												rel: "noopener noreferrer",
												children:
													null !=
													(n = null != a ? a : s("Label.ContentMaturity"))
														? n
														: "Content Maturity",
											}),
											(0, u.jsx)("span", {
												className: "age-rating-display-name text",
												children:
													null != (t = s("Label.Unavailable")) ? t : "N/A",
											}),
										],
									})
								: (0, u.jsx)(m().Fragment, {});
						if (r)
							return (0, u.jsxs)("div", {
								className: "age-rating-details col-xs-12 section-content",
								children: [
									(0, u.jsx)("a", {
										className: "age-rating-age-bracket text-lead text-link",
										href: A(d),
										target: "_blank",
										rel: "noopener noreferrer",
										children: i.ageRecommendationBracket,
									}),
									(0, u.jsx)("span", {
										className: "age-rating-display-name text",
										children: i.descriptorDisplayNames,
									}),
								],
							});
						if (l || c) {
							var f = s("Label.ContainsStrongLanguageWarningWithGuideline", {
								guideline: i.ageRecommendationBracket,
							});
							return (0, u.jsx)("a", {
								className: "age-recommendation-title text",
								href: "#game-age-recommendation-details-container",
								children: "" !== f ? f : i.ageRecommendationBracket,
							});
						}
						return (0, u.jsx)("a", {
							className: "age-recommendation-title text",
							href: "#game-age-recommendation-details-container",
							children: i.ageRecommendationBracket,
						});
					},
					C = t(611),
					L = t.n(C);
				function B(e) {
					var n = (function (e) {
							var n,
								t = e.contentId,
								r = e.fallbackContentId,
								i = e.displayText,
								o = e.aspectRatio,
								a = e.fallbackAspectRatio,
								u = !!t,
								l = u ? t : r,
								c = u ? o : a;
							if (
								"string" != typeof i ||
								"" === i.trim() ||
								"string" != typeof l
							)
								return null;
							var s =
								null == (n = /^rbxassetid:\/\/([0-9]+)$/.exec(l))
									? void 0
									: n[1];
							return void 0 !== s && /[1-9]/.test(s)
								? {
										src: ""
											.concat(k().assetDeliveryApi, "/v1/asset?id=")
											.concat(encodeURIComponent(s)),
										alt: i,
										aspectRatio:
											"number" == typeof c && Number.isFinite(c) && c > 0
												? c
												: void 0,
									}
								: null;
						})(e),
						t = v((0, y.useState)(null), 2),
						r = t[0],
						i = t[1];
					return null === n || r === n.src
						? null
						: (0, u.jsx)("img", {
								src: n.src,
								alt: n.alt,
								className: L()("block", e.className),
								style: {
									aspectRatio:
										void 0 === n.aspectRatio ? void 0 : String(n.aspectRatio),
									width: "auto",
									maxWidth: e.maxWidth,
									objectFit: "contain",
								},
								onError: function () {
									return i(n.src);
								},
							});
				}
				var M = function (e) {
					var n = e.title,
						t = e.description,
						r = e.iconContentId,
						i = e.iconAlt,
						o = e.iconAspectRatio;
					return (0, u.jsx)("div", {
						className:
							"content-rating-label radius-medium padding-medium stroke-standard stroke-default content-emphasis",
						"data-testid": "content-rating-label",
						children: (0, u.jsxs)("div", {
							className: "content-rating-label-content",
							children: [
								(0, u.jsx)(B, {
									contentId: r,
									displayText: null != i ? i : n,
									aspectRatio: o,
									className: "content-rating-label-icon",
								}),
								(0, u.jsxs)("div", {
									className: "content-rating-label-text",
									children: [
										n &&
											(0, u.jsx)("p", {
												className:
													"content-rating-label-title text-title-small",
												children: n,
											}),
										t &&
											(0, u.jsx)("p", {
												className:
													"content-rating-label-description text-body-small",
												children: t,
											}),
									],
								}),
							],
						}),
					});
				};
				function U(e) {
					return (
						(function (e) {
							if (Array.isArray(e)) return f(e);
						})(e) ||
						(function (e) {
							if (
								("u" > typeof Symbol && null != e[Symbol.iterator]) ||
								null != e["@@iterator"]
							)
								return Array.from(e);
						})(e) ||
						p(e) ||
						(function () {
							throw TypeError(
								"Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
							);
						})()
					);
				}
				function Z(e) {
					return (Z = Object.setPrototypeOf
						? Object.getPrototypeOf
						: function (e) {
								return e.__proto__ || Object.getPrototypeOf(e);
							})(e);
				}
				function G() {
					try {
						var e = !Boolean.prototype.valueOf.call(
							Reflect.construct(Boolean, [], function () {}),
						);
					} catch (e) {}
					return (G = function () {
						return !!e;
					})();
				}
				var F = t(844);
				function $(e, n, t) {
					n = Z(n);
					var r = G()
						? Reflect.construct(n, t || [], Z(e).constructor)
						: n.apply(e, t);
					if (r && ("object" === (0, F._)(r) || "function" == typeof r))
						return r;
					if (void 0 === e)
						throw ReferenceError(
							"this hasn't been initialised - super() hasn't been called",
						);
					return e;
				}
				function q(e, n) {
					return null != n && "u" > typeof Symbol && n[Symbol.hasInstance]
						? !!n[Symbol.hasInstance](e)
						: e instanceof n;
				}
				function W(e, n) {
					if (!q(e, n)) throw TypeError("Cannot call a class as a function");
				}
				function K(e, n) {
					return (K =
						Object.setPrototypeOf ||
						function (e, n) {
							return (e.__proto__ = n), e;
						})(e, n);
				}
				function H(e, n) {
					if ("function" != typeof n && null !== n)
						throw TypeError(
							"Super expression must either be null or a function",
						);
					(e.prototype = Object.create(n && n.prototype, {
						constructor: { value: e, writable: !0, configurable: !0 },
					})),
						n && K(e, n);
				}
				function Q(e, n, t) {
					return (Q = G()
						? Reflect.construct
						: function (e, n, t) {
								var r = [null];
								r.push.apply(r, n);
								var i = new (Function.bind.apply(e, r))();
								return t && K(i, t.prototype), i;
							}).apply(null, arguments);
				}
				function V(e) {
					var n = "function" == typeof Map ? new Map() : void 0;
					return (V = function (e) {
						if (
							null === e ||
							-1 === Function.toString.call(e).indexOf("[native code]")
						)
							return e;
						if ("function" != typeof e)
							throw TypeError(
								"Super expression must either be null or a function",
							);
						if (void 0 !== n) {
							if (n.has(e)) return n.get(e);
							n.set(e, t);
						}
						function t() {
							return Q(e, arguments, Z(this).constructor);
						}
						return (
							(t.prototype = Object.create(e.prototype, {
								constructor: {
									value: t,
									enumerable: !1,
									writable: !0,
									configurable: !0,
								},
							})),
							K(t, e)
						);
					})(e);
				}
				function J(e, n, t) {
					function r(t, r) {
						var i, o;
						for (var u in (Object.defineProperty(t, "_zod", {
							value: null != (i = t._zod) ? i : {},
							enumerable: !1,
						}),
						null != (o = t._zod).traits || (o.traits = new Set()),
						t._zod.traits.add(e),
						n(t, r),
						a.prototype))
							u in t ||
								Object.defineProperty(t, u, { value: a.prototype[u].bind(t) });
						(t._zod.constr = a), (t._zod.def = r);
					}
					var i,
						o = (function (e) {
							function n() {
								return W(this, n), $(this, n, arguments);
							}
							return H(n, e), n;
						})(null != (i = null == t ? void 0 : t.Parent) ? i : Object);
					function a(e) {
						var n = (null == t ? void 0 : t.Parent) ? new o() : this;
						r(n, e), null != (c = n._zod).deferred || (c.deferred = []);
						var i = !0,
							a = !1,
							u = void 0;
						try {
							for (
								var l, c, s, d = n._zod.deferred[Symbol.iterator]();
								!(i = (s = d.next()).done);
								i = !0
							)
								(0, s.value)();
						} catch (e) {
							(a = !0), (u = e);
						} finally {
							try {
								i || null == d.return || d.return();
							} finally {
								if (a) throw u;
							}
						}
						return n;
					}
					return (
						Object.defineProperty(o, "name", { value: e }),
						Object.defineProperty(a, "init", { value: r }),
						Object.defineProperty(a, Symbol.hasInstance, {
							value: function (n) {
								var r, i;
								return (
									!!((null == t ? void 0 : t.Parent) && q(n, t.Parent)) ||
									(null == n || null == (i = n._zod) || null == (r = i.traits)
										? void 0
										: r.has(e))
								);
							},
						}),
						Object.defineProperty(a, "name", { value: e }),
						a
					);
				}
				Object.freeze({ status: "aborted" }), Symbol("zod_brand");
				var X = (function (e) {
					function n() {
						return (
							W(this, n),
							$(this, n, [
								"Encountered Promise during synchronous parse. Use .parseAsync() instead.",
							])
						);
					}
					return H(n, e), n;
				})(V(Error));
				V(Error);
				var Y = {};
				function ee(e) {
					return e && Object.assign(Y, e), Y;
				}
				function en(e) {
					for (var n = 1; n < arguments.length; n++) {
						var t = null != arguments[n] ? arguments[n] : {},
							r = Object.keys(t);
						"function" == typeof Object.getOwnPropertySymbols &&
							(r = r.concat(
								Object.getOwnPropertySymbols(t).filter(function (e) {
									return Object.getOwnPropertyDescriptor(t, e).enumerable;
								}),
							)),
							r.forEach(function (n) {
								var r;
								(r = t[n]),
									n in e
										? Object.defineProperty(e, n, {
												value: r,
												enumerable: !0,
												configurable: !0,
												writable: !0,
											})
										: (e[n] = r);
							});
					}
					return e;
				}
				function et(e, n) {
					return (
						(n = null != n ? n : {}),
						Object.getOwnPropertyDescriptors
							? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
							: (function (e) {
									var n = Object.keys(e);
									if (Object.getOwnPropertySymbols) {
										var t = Object.getOwnPropertySymbols(e);
										n.push.apply(n, t);
									}
									return n;
								})(Object(n)).forEach(function (t) {
									Object.defineProperty(
										e,
										t,
										Object.getOwnPropertyDescriptor(n, t),
									);
								}),
						e
					);
				}
				function er(e, n) {
					return (void 0 === n ? "undefined" : (0, F._)(n)) === "bigint"
						? n.toString()
						: n;
				}
				function ei(e) {
					return {
						get value() {
							var n = e();
							return Object.defineProperty(this, "value", { value: n }), n;
						},
					};
				}
				var eo = Symbol("evaluating");
				function ea(e, n, t) {
					var r = void 0;
					Object.defineProperty(e, n, {
						get: function () {
							if (r !== eo) return void 0 === r && ((r = eo), (r = t())), r;
						},
						set: function (t) {
							Object.defineProperty(e, n, { value: t });
						},
						configurable: !0,
					});
				}
				var eu =
					"captureStackTrace" in Error
						? Error.captureStackTrace
						: function () {
								for (var e = arguments.length, n = Array(e), t = 0; t < e; t++)
									n[t] = arguments[t];
							};
				function el(e) {
					if (!e) return {};
					if ("string" == typeof e)
						return {
							error: function () {
								return e;
							},
						};
					if ((null == e ? void 0 : e.message) !== void 0) {
						if ((null == e ? void 0 : e.error) !== void 0)
							throw Error("Cannot specify both `message` and `error` params");
						e.error = e.message;
					}
					return (delete e.message, "string" == typeof e.error)
						? et(en({}, e), {
								error: function () {
									return e.error;
								},
							})
						: e;
				}
				function ec(e) {
					var n,
						t =
							arguments.length > 1 && void 0 !== arguments[1]
								? arguments[1]
								: 0;
					if (!0 === e.aborted) return !0;
					for (var r = t; r < e.issues.length; r++)
						if ((null == (n = e.issues[r]) ? void 0 : n.continue) !== !0)
							return !0;
					return !1;
				}
				function es(e) {
					return "string" == typeof e ? e : null == e ? void 0 : e.message;
				}
				function ed(e, n, t) {
					var r,
						i,
						o,
						a,
						u,
						l,
						c,
						s,
						d,
						f,
						p,
						v = et(en({}, e), { path: null != (r = e.path) ? r : [] });
					return (
						e.message ||
							(v.message =
								null !=
								(i =
									null !=
									(o =
										null !=
										(a =
											null !=
											(u = es(
												null == (s = e.inst) ||
													null == (c = s._zod.def) ||
													null == (l = c.error)
													? void 0
													: l.call(c, e),
											))
												? u
												: es(
														null == n || null == (d = n.error)
															? void 0
															: d.call(n, e),
													))
											? a
											: es(null == (f = t.customError) ? void 0 : f.call(t, e)))
										? o
										: es(null == (p = t.localeError) ? void 0 : p.call(t, e)))
									? i
									: "Invalid input"),
						delete v.inst,
						delete v.continue,
						(null == n ? void 0 : n.reportInput) || delete v.input,
						v
					);
				}
				ei(function () {
					var e, n;
					if (
						"u" > typeof navigator &&
						(null == (n = navigator) || null == (e = n.userAgent)
							? void 0
							: e.includes("Cloudflare"))
					)
						return !1;
					try {
						return Function(""), !0;
					} catch (e) {
						return !1;
					}
				});
				var ef = function (e, n) {
						(e.name = "$ZodError"),
							Object.defineProperty(e, "_zod", {
								value: e._zod,
								enumerable: !1,
							}),
							Object.defineProperty(e, "issues", { value: n, enumerable: !1 }),
							(e.message = JSON.stringify(n, er, 2)),
							Object.defineProperty(e, "toString", {
								value: function () {
									return e.message;
								},
								enumerable: !1,
							});
					},
					ep = J("$ZodError", ef),
					ev = J("$ZodError", ef, { Parent: Error }),
					ey =
						((e = ev),
						function (n, t, r, i) {
							var o = r ? Object.assign(r, { async: !1 }) : { async: !1 },
								a = n._zod.run({ value: t, issues: [] }, o);
							if (q(a, Promise)) throw new X();
							if (a.issues.length) {
								var u,
									l = new (null != (u = null == i ? void 0 : i.Err) ? u : e)(
										a.issues.map(function (e) {
											return ed(e, o, ee());
										}),
									);
								throw (eu(l, null == i ? void 0 : i.callee), l);
							}
							return a.value;
						}),
					em =
						((n = ev),
						function (e, t, r, i) {
							return b(function () {
								var o, a, u, l;
								return g(this, function (c) {
									switch (c.label) {
										case 0:
											if (
												((o = r
													? Object.assign(r, { async: !0 })
													: { async: !0 }),
												!q(
													(a = e._zod.run({ value: t, issues: [] }, o)),
													Promise,
												))
											)
												return [3, 2];
											return [4, a];
										case 1:
											(a = c.sent()), (c.label = 2);
										case 2:
											if (a.issues.length)
												throw (
													(eu(
														(l = new (
															null != (u = null == i ? void 0 : i.Err) ? u : n
														)(
															a.issues.map(function (e) {
																return ed(e, o, ee());
															}),
														)),
														null == i ? void 0 : i.callee,
													),
													l)
												);
											return [2, a.value];
									}
								});
							})();
						}),
					eh =
						((r = ev),
						function (e, n, t) {
							var i = t ? et(en({}, t), { async: !1 }) : { async: !1 },
								o = e._zod.run({ value: n, issues: [] }, i);
							if (q(o, Promise)) throw new X();
							return o.issues.length
								? {
										success: !1,
										error: new (null != r ? r : ep)(
											o.issues.map(function (e) {
												return ed(e, i, ee());
											}),
										),
									}
								: { success: !0, data: o.value };
						}),
					eb =
						((i = ev),
						function (e, n, t) {
							return b(function () {
								var r, o;
								return g(this, function (a) {
									switch (a.label) {
										case 0:
											if (
												((r = t
													? Object.assign(t, { async: !0 })
													: { async: !0 }),
												!q(
													(o = e._zod.run({ value: n, issues: [] }, r)),
													Promise,
												))
											)
												return [3, 2];
											return [4, o];
										case 1:
											(o = a.sent()), (a.label = 2);
										case 2:
											return [
												2,
												o.issues.length
													? {
															success: !1,
															error: new i(
																o.issues.map(function (e) {
																	return ed(e, r, ee());
																}),
															),
														}
													: { success: !0, data: o.value },
											];
									}
								});
							})();
						});
				RegExp('^[^\\s@"]{1,64}@[^\\s@]{1,255}$', "u");
				var eg = /^(?:true|false)$/i,
					e_ = { major: 4, minor: 1, patch: 11 },
					ew = J("$ZodType", function (e, n) {
						null != e || (e = {}),
							(e._zod.def = n),
							(e._zod.bag = e._zod.bag || {}),
							(e._zod.version = e_);
						var t,
							r = U(null != (u = e._zod.def.checks) ? u : []);
						e._zod.traits.has("$ZodCheck") && r.unshift(e);
						var i = !0,
							o = !1,
							a = void 0;
						try {
							for (
								var u, l, c, s = r[Symbol.iterator]();
								!(i = (c = s.next()).done);
								i = !0
							) {
								var d = c.value,
									f = !0,
									p = !1,
									v = void 0;
								try {
									for (
										var y, m = d._zod.onattach[Symbol.iterator]();
										!(f = (y = m.next()).done);
										f = !0
									)
										(0, y.value)(e);
								} catch (e) {
									(p = !0), (v = e);
								} finally {
									try {
										f || null == m.return || m.return();
									} finally {
										if (p) throw v;
									}
								}
							}
						} catch (e) {
							(o = !0), (a = e);
						} finally {
							try {
								i || null == s.return || s.return();
							} finally {
								if (o) throw a;
							}
						}
						if (0 === r.length)
							null != (l = e._zod).deferred || (l.deferred = []),
								null == (t = e._zod.deferred) ||
									t.push(function () {
										e._zod.run = e._zod.parse;
									});
						else {
							var h = function (e, n, t) {
									var r = ec(e),
										i = !0,
										o = !1,
										a = void 0;
									try {
										for (
											var u, l, c = n[Symbol.iterator]();
											!(i = (l = c.next()).done);
											i = !0
										)
											!(function () {
												var n = l.value;
												if (n._zod.def.when) {
													if (!n._zod.def.when(e)) return;
												} else if (r) return;
												var i = e.issues.length,
													o = n._zod.check(e);
												if (
													q(o, Promise) &&
													(null == t ? void 0 : t.async) === !1
												)
													throw new X();
												if (u || q(o, Promise))
													u = (null != u ? u : Promise.resolve()).then(
														function () {
															return b(function () {
																return g(this, function (n) {
																	switch (n.label) {
																		case 0:
																			return [4, o];
																		case 1:
																			if ((n.sent(), e.issues.length === i))
																				return [2];
																			return r || (r = ec(e, i)), [2];
																	}
																});
															})();
														},
													);
												else {
													if (e.issues.length === i) return;
													r || (r = ec(e, i));
												}
											})();
									} catch (e) {
										(o = !0), (a = e);
									} finally {
										try {
											i || null == c.return || c.return();
										} finally {
											if (o) throw a;
										}
									}
									return u
										? u.then(function () {
												return e;
											})
										: e;
								},
								_ = function (n, t, i) {
									if (ec(n)) return (n.aborted = !0), n;
									var o = h(t, r, i);
									if (q(o, Promise)) {
										if (!1 === i.async) throw new X();
										return o.then(function (n) {
											return e._zod.parse(n, i);
										});
									}
									return e._zod.parse(o, i);
								};
							e._zod.run = function (n, t) {
								if (t.skipChecks) return e._zod.parse(n, t);
								if ("backward" === t.direction) {
									var i = e._zod.parse(
										{ value: n.value, issues: [] },
										et(en({}, t), { skipChecks: !0 }),
									);
									return q(i, Promise)
										? i.then(function (e) {
												return _(e, n, t);
											})
										: _(i, n, t);
								}
								var o = e._zod.parse(n, t);
								if (q(o, Promise)) {
									if (!1 === t.async) throw new X();
									return o.then(function (e) {
										return h(e, r, t);
									});
								}
								return h(o, r, t);
							};
						}
						e["~standard"] = {
							validate: function (n) {
								try {
									var t,
										r = eh(e, n);
									return r.success
										? { value: r.data }
										: { issues: null == (t = r.error) ? void 0 : t.issues };
								} catch (t) {
									return eb(e, n).then(function (e) {
										var n;
										return e.success
											? { value: e.data }
											: { issues: null == (n = e.error) ? void 0 : n.issues };
									});
								}
							},
							vendor: "zod",
							version: 1,
						};
					}),
					ej = J("$ZodBoolean", function (e, n) {
						ew.init(e, n),
							(e._zod.pattern = eg),
							(e._zod.parse = function (t, r) {
								if (n.coerce)
									try {
										t.value = !!t.value;
									} catch (e) {}
								var i = t.value;
								return (
									"boolean" == typeof i ||
										t.issues.push({
											expected: "boolean",
											code: "invalid_type",
											input: i,
											inst: e,
										}),
									t
								);
							});
					});
				function ex(e, n, t, r) {
					if (e.issues.length) {
						var i;
						(i = n.issues).push.apply(
							i,
							U(
								e.issues.map(function (e) {
									return null != e.path || (e.path = []), e.path.unshift(t), e;
								}),
							),
						);
					}
					void 0 === e.value
						? t in r && (n.value[t] = void 0)
						: (n.value[t] = e.value);
				}
				var eS = J("$ZodObject", function (e, n) {
					ew.init(e, n);
					var t,
						r = Object.getOwnPropertyDescriptor(n, "shape");
					if (!(null == r ? void 0 : r.get)) {
						var i = n.shape;
						Object.defineProperty(n, "shape", {
							get: function () {
								var e = en({}, i);
								return Object.defineProperty(n, "shape", { value: e }), e;
							},
						});
					}
					var o = ei(function () {
						return (function (e) {
							var n,
								t = Object.keys(e.shape),
								r = !0,
								i = !1,
								o = void 0;
							try {
								for (
									var a, u = t[Symbol.iterator]();
									!(r = (a = u.next()).done);
									r = !0
								) {
									var l,
										c,
										s,
										d,
										f = a.value;
									if (
										!(null == (d = e.shape) ||
										null == (s = d[f]) ||
										null == (c = s._zod) ||
										null == (l = c.traits)
											? void 0
											: l.has("$ZodType"))
									)
										throw Error(
											'Invalid element at key "'.concat(
												f,
												'": expected a Zod schema',
											),
										);
								}
							} catch (e) {
								(i = !0), (o = e);
							} finally {
								try {
									r || null == u.return || u.return();
								} finally {
									if (i) throw o;
								}
							}
							var p = Object.keys((n = e.shape)).filter(function (e) {
								return (
									"optional" === n[e]._zod.optin &&
									"optional" === n[e]._zod.optout
								);
							});
							return et(en({}, e), {
								keys: t,
								keySet: new Set(t),
								numKeys: t.length,
								optionalKeys: new Set(p),
							});
						})(n);
					});
					ea(e._zod, "propValues", function () {
						var e = n.shape,
							t = {};
						for (var r in e) {
							var i = e[r]._zod;
							if (i.values) {
								null != t[r] || (t[r] = new Set());
								var o = !0,
									a = !1,
									u = void 0;
								try {
									for (
										var l, c, s = i.values[Symbol.iterator]();
										!(o = (c = s.next()).done);
										o = !0
									) {
										var d = c.value;
										t[r].add(d);
									}
								} catch (e) {
									(a = !0), (u = e);
								} finally {
									try {
										o || null == s.return || s.return();
									} finally {
										if (a) throw u;
									}
								}
							}
						}
						return t;
					});
					var a = n.catchall;
					e._zod.parse = function (n, r) {
						null != t || (t = o.value);
						var i = n.value;
						if (
							!(
								(void 0 === (f = i) ? "undefined" : (0, F._)(f)) === "object" &&
								null !== f &&
								!Array.isArray(f)
							)
						)
							return (
								n.issues.push({
									expected: "object",
									code: "invalid_type",
									input: i,
									inst: e,
								}),
								n
							);
						n.value = {};
						var u = [],
							l = t.shape,
							c = !0,
							s = !1,
							d = void 0;
						try {
							for (
								var f, p, v = t.keys[Symbol.iterator]();
								!(c = (p = v.next()).done);
								c = !0
							)
								!(function () {
									var e = p.value,
										t = l[e]._zod.run({ value: i[e], issues: [] }, r);
									q(t, Promise)
										? u.push(
												t.then(function (t) {
													return ex(t, n, e, i);
												}),
											)
										: ex(t, n, e, i);
								})();
						} catch (e) {
							(s = !0), (d = e);
						} finally {
							try {
								c || null == v.return || v.return();
							} finally {
								if (s) throw d;
							}
						}
						return a
							? (function (e, n, t, r, i, o) {
									var a = [],
										u = i.keySet,
										l = i.catchall._zod,
										c = l.def.type,
										s = !0,
										d = !1,
										f = void 0;
									try {
										for (
											var p, v = Object.keys(n)[Symbol.iterator]();
											!(s = (p = v.next()).done);
											s = !0
										)
											!(function () {
												var i = p.value;
												if (!u.has(i)) {
													if ("never" === c) return a.push(i);
													var o = l.run({ value: n[i], issues: [] }, r);
													q(o, Promise)
														? e.push(
																o.then(function (e) {
																	return ex(e, t, i, n);
																}),
															)
														: ex(o, t, i, n);
												}
											})();
									} catch (e) {
										(d = !0), (f = e);
									} finally {
										try {
											s || null == v.return || v.return();
										} finally {
											if (d) throw f;
										}
									}
									return (a.length &&
										t.issues.push({
											code: "unrecognized_keys",
											keys: a,
											input: n,
											inst: o,
										}),
									e.length)
										? Promise.all(e).then(function () {
												return t;
											})
										: t;
								})(u, i, n, r, o.value, e)
							: u.length
								? Promise.all(u).then(function () {
										return n;
									})
								: n;
					};
				});
				function ek(e, n) {
					return e.issues.length && void 0 === n
						? { issues: [], value: void 0 }
						: e;
				}
				var eO = J("$ZodOptional", function (e, n) {
					ew.init(e, n),
						(e._zod.optin = "optional"),
						(e._zod.optout = "optional"),
						ea(e._zod, "values", function () {
							return n.innerType._zod.values
								? new Set(U(n.innerType._zod.values).concat([void 0]))
								: void 0;
						}),
						ea(e._zod, "pattern", function () {
							var e,
								t,
								r,
								i = n.innerType._zod.pattern;
							return i
								? new RegExp(
										"^(".concat(
											((t = +!!(e = i.source).startsWith("^")),
											(r = e.endsWith("$") ? e.length - 1 : e.length),
											e.slice(t, r)),
											")?$",
										),
									)
								: void 0;
						}),
						(e._zod.parse = function (e, t) {
							if ("optional" === n.innerType._zod.optin) {
								var r = n.innerType._zod.run(e, t);
								return q(r, Promise)
									? r.then(function (n) {
											return ek(n, e.value);
										})
									: ek(r, e.value);
							}
							return void 0 === e.value ? e : n.innerType._zod.run(e, t);
						});
				});
				Symbol("ZodOutput"), Symbol("ZodInput");
				var ez = J("ZodMiniType", function (e, n) {
						if (!e._zod) throw Error("Uninitialized schema in ZodMiniType.");
						ew.init(e, n),
							(e.def = n),
							(e.type = n.type),
							(e.parse = function (n, t) {
								return ey(e, n, t, { callee: e.parse });
							}),
							(e.safeParse = function (n, t) {
								return eh(e, n, t);
							}),
							(e.parseAsync = function (n, t) {
								return b(function () {
									return g(this, function (r) {
										return [2, em(e, n, t, { callee: e.parseAsync })];
									});
								})();
							}),
							(e.safeParseAsync = function (n, t) {
								return b(function () {
									return g(this, function (r) {
										return [2, eb(e, n, t)];
									});
								})();
							}),
							(e.check = function () {
								for (
									var t, r = arguments.length, i = Array(r), o = 0;
									o < r;
									o++
								)
									i[o] = arguments[o];
								return e.clone(
									et(en({}, n), {
										checks: U(null != (t = n.checks) ? t : []).concat(
											U(
												i.map(function (e) {
													return "function" == typeof e
														? {
																_zod: {
																	check: e,
																	def: { check: "custom" },
																	onattach: [],
																},
															}
														: e;
												}),
											),
										),
									}),
								);
							}),
							(e.clone = function (n, t) {
								var r;
								return (
									(r = new e._zod.constr(null != n ? n : e._zod.def)),
									(!n || (null == t ? void 0 : t.parent)) &&
										(r._zod.parent = e),
									r
								);
							}),
							(e.brand = function () {
								return e;
							}),
							(e.register = function (n, t) {
								return n.add(e, t), e;
							});
					}),
					eP = J("ZodMiniBoolean", function (e, n) {
						ej.init(e, n), ez.init(e, n);
					}),
					eR = J("ZodMiniObject", function (e, n) {
						eS.init(e, n),
							ez.init(e, n),
							ea(e, "shape", function () {
								return n.shape;
							});
					}),
					eE = J("ZodMiniOptional", function (e, n) {
						eO.init(e, n), ez.init(e, n);
					}),
					eI = window.Roblox["core-lib"].http.index,
					eA = window.Roblox["core-lib"].url.index,
					eT = function (e, n) {
						var t = eA.Url.parse(k().apiGatewayUrl)
							.getOrThrow()
							.withPath("/guac-v2/v1/bundles/".concat(encodeURIComponent(e)));
						return n ? t.withSearchParams(n) : t;
					},
					eN = window.Roblox["core-lib"].index;
				U([
					"ar-001",
					"de-de",
					"en-us",
					"es-es",
					"fr-fr",
					"hi-in",
					"id-id",
					"it-it",
					"ja-jp",
					"ko-kr",
					"nl-nl",
					"pl-pl",
					"pt-br",
					"th-th",
					"tr-tr",
					"vi-vn",
					"zh-cn",
					"zh-tw",
				]).concat(
					U([
						"bg-bg",
						"bn-bd",
						"bs-ba",
						"cs-cz",
						"da-dk",
						"el-gr",
						"en-gb",
						"es-mx",
						"et-ee",
						"fi-fi",
						"fil-ph",
						"fr-ca",
						"hr-hr",
						"hu-hu",
						"ka-ge",
						"kk-kz",
						"km-kh",
						"lt-lt",
						"lv-lv",
						"ms-my",
						"my-mm",
						"nb-no",
						"pt-pt",
						"ro-ro",
						"ru-ru",
						"si-lk",
						"sk-sk",
						"sl-sl",
						"sq-al",
						"sr-rs",
						"sv-se",
						"uk-ua",
					]),
				);
				var eD = U([
						"ar_001",
						"de_de",
						"en_us",
						"es_es",
						"fr_fr",
						"hi_in",
						"id_id",
						"it_it",
						"ja_jp",
						"ko_kr",
						"nl_nl",
						"pl_pl",
						"pt_br",
						"th_th",
						"tr_tr",
						"vi_vn",
						"zh_cn",
						"zh_tw",
					]).concat(
						U([
							"bg_bg",
							"bn_bd",
							"bs_ba",
							"cs_cz",
							"da_dk",
							"el_gr",
							"en_gb",
							"es_mx",
							"et_ee",
							"fi_fi",
							"fil_ph",
							"fr_ca",
							"hr_hr",
							"hu_hu",
							"ka_ge",
							"kk_kz",
							"km_kh",
							"lt_lt",
							"lv_lv",
							"ms_my",
							"my_mm",
							"nb_no",
							"pt_pt",
							"ro_ro",
							"ru_ru",
							"si_lk",
							"sk_sk",
							"sl_sl",
							"sq_al",
							"sr_rs",
							"sv_se",
							"uk_ua",
						]),
					),
					eC = U([
						"ar-001",
						"de-DE",
						"en-US",
						"es-ES",
						"fr-FR",
						"hi-IN",
						"id-ID",
						"it-IT",
						"ja-JP",
						"ko-KR",
						"nl-NL",
						"pl-PL",
						"pt-BR",
						"th-TH",
						"tr-TR",
						"vi-VN",
						"zh-CN",
						"zh-TW",
					]).concat(
						U([
							"bg-BG",
							"bn-BD",
							"bs-BA",
							"cs-CZ",
							"da-DK",
							"el-GR",
							"en-GB",
							"es-MX",
							"et-EE",
							"fi-FI",
							"fil-PH",
							"fr-CA",
							"hr-HR",
							"hu-HU",
							"ka-GE",
							"kk-KZ",
							"km-KH",
							"lt-LT",
							"lv-LV",
							"ms-MY",
							"my-MM",
							"nb-NO",
							"pt-PT",
							"ro-RO",
							"ru-RU",
							"si-LK",
							"sk-SK",
							"sl-SL",
							"sq-AL",
							"sr-RS",
							"sv-SE",
							"uk-UA",
						]),
					);
				U([
					"ar",
					"de",
					"es",
					"fr",
					"hi",
					"id",
					"it",
					"ja",
					"ko",
					"nl",
					"pl",
					"pt",
					"th",
					"tr",
					"vi",
				]).concat(
					U([
						"ar-001",
						"de-de",
						"es-es",
						"fr-fr",
						"hi-in",
						"id-id",
						"it-it",
						"ja-jp",
						"ko-kr",
						"nl-nl",
						"pl-pl",
						"pt-br",
						"th-th",
						"tr-tr",
						"vi-vn",
					]),
				);
				var eL = new Map([["zh_cjv", "zh_cn"]]),
					eB = globalThis.document,
					eM = void 0 === eB ? void 0 : eB,
					eU = function (e) {
						return e;
					},
					eZ = function (e) {
						var n =
								arguments.length > 1 && void 0 !== arguments[1]
									? arguments[1]
									: 10,
							t = Number.parseInt(e, n);
						return Number.isNaN(t) ? null : t;
					},
					eG = function (e) {
						if (!e.trim()) return null;
						try {
							return BigInt(e);
						} catch (e) {
							return null;
						}
					},
					eF = function (e) {
						return e > 0 && e <= Number.MAX_SAFE_INTEGER
							? eU(e.toString())
							: null;
					},
					e$ = function (e) {
						if ("function" != typeof BigInt) {
							var n = e.trim(),
								t = /^\d+$/.test(n) ? eZ(n) : null;
							return null == t
								? null
								: Number.isSafeInteger(t) && t > 0
									? eU(t.toString())
									: null;
						}
						var r = eG(e);
						return null == r ? null : eF(r);
					},
					eq = "blackbird",
					eW = function (e) {
						var n = e.userid,
							t = null == n ? null : e$(n);
						return null == t
							? null
							: {
									id: t,
									userName: e.name,
									displayName: e.displayname,
									isVerified: "true" === e.hasverifiedbadge,
									membership: e.membership === eq ? eq : void 0,
									isPremiumUser: "true" === e.ispremiumuser,
									isUnder13: "true" === e.isunder13,
									isAuthenticated: !0,
								};
					},
					eK = function () {
						if (void 0 === a) {
							var e,
								n =
									null == eM ||
									null == (e = eM.querySelector('meta[name="user-data"]'))
										? void 0
										: e.dataset;
							null != n && (a = eW(n));
						}
						return null != a ? a : void 0;
					},
					eH =
						((o = {
							isIarcAgeRatingEnabled: new eE({
								type: "optional",
								innerType: new eP(en({ type: "boolean" }, el(void 0))),
							}),
						}),
						new eR(
							en({ type: "object", shape: null != o ? o : {} }, el(void 0)),
						)),
					eQ = function () {
						var e,
							n =
								!(arguments.length > 0) ||
								void 0 === arguments[0] ||
								arguments[0],
							t = null == (e = eK()) ? void 0 : e.id,
							r = n && !!t,
							i = (0, l.useQuery)({
								queryKey: [
									"discovery-common/game-guidelines/account-settings-ui",
									t,
								],
								queryFn: function () {
									return eI
										.get(eT("account-settings-ui", void 0), eH, {
											credentials: "include",
										})
										.getOrThrow();
								},
								select: function (e) {
									return (null == e ? void 0 : e.isIarcAgeRatingEnabled) === !0;
								},
								enabled: r,
								staleTime: 3e5,
								retry: !1,
								refetchOnWindowFocus: !1,
							}),
							o = i.data,
							a = i.isLoading;
						return {
							isIarcAgeRatingEnabled: null != o && o,
							isLoading: r && a,
						};
					},
					eV = function (e) {
						var n,
							t,
							r,
							i,
							o,
							a,
							u,
							l = null == e || null == (r = e.rating) ? void 0 : r.trim();
						if (
							((null == e ? void 0 : e.sourceType) ===
								"RATING_SOURCE_TYPE_RA" ||
								(null == e ? void 0 : e.sourceType) === 1) &&
							l
						) {
							var c = null == e || null == (i = e.source) ? void 0 : i.trim();
							return {
								title: l,
								description:
									U(
										null !=
											(n = null == e ? void 0 : e.localizedDescriptorStrings)
											? n
											: [],
									)
										.concat(
											U(
												null !=
													(t =
														null == e || null == (o = e.iarc)
															? void 0
															: o.interactiveElementsStrings)
													? t
													: [],
											),
										)
										.map(function (e) {
											return e.trim();
										})
										.filter(Boolean)
										.join(", ") || void 0,
								iconContentId:
									null == e || null == (a = e.minimizedIconVariant)
										? void 0
										: a.contentId,
								iconAlt: c ? "".concat(c, " ").concat(l) : l,
								iconAspectRatio:
									null == e || null == (u = e.minimizedIconVariant)
										? void 0
										: u.aspectRatio,
							};
						}
					},
					eJ = function (e) {
						var n,
							t,
							r,
							i =
								!(arguments.length > 1) ||
								void 0 === arguments[1] ||
								arguments[1],
							o = (
								null !=
								(n =
									null !=
									(t = (function () {
										if (!("u" < typeof document)) {
											var e = document.documentElement.lang;
											if (e)
												return (0, eN.arrayIncludes)(eC, e)
													? e.toLowerCase()
													: void 0;
										}
									})())
										? t
										: (function () {
												if ("u" < typeof document) return;
												var e,
													n = document.querySelector(
														'meta[name="locale-data"]',
													);
												if (q(n, HTMLMetaElement)) {
													var t = n.dataset.languageCode;
													if (t) {
														var r = null != (e = eL.get(t)) ? e : t;
														if ((0, eN.arrayIncludes)(eD, r))
															return r.replace("_", "-");
													}
												}
											})())
									? n
									: "en-us"
							)
								.replace("-", "_")
								.toLowerCase(),
							a = null == (r = eK()) ? void 0 : r.id,
							u = i && !!e,
							c = (0, l.useQuery)({
								queryKey: ["contentRating", e, a, o],
								queryFn: function () {
									return b(function () {
										return g(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														_.post(
															{
																url: "".concat(
																	I,
																	"/experience-guidelines-service/v2beta1/rating-display",
																),
																withCredentials: !0,
																timeout: 5e3,
															},
															{ universeId: e },
														),
													];
												case 1:
													return [2, n.sent().data];
											}
										});
									})();
								},
								select: function (e) {
									return eV(null == e ? void 0 : e.displayRating);
								},
								enabled: u,
								staleTime: 3e5,
								retry: !1,
								refetchOnWindowFocus: !1,
							}),
							s = c.data,
							d = c.isLoading;
						return { contentRating: s, isLoading: u && d };
					},
					eX = (0, d.withTranslations)(
						function (e) {
							var n,
								t = e.isDisplayAgeRecommendationDetails,
								r = e.translate,
								i = v((0, y.useState)(!1), 2),
								o = i[0],
								a = i[1],
								l = v((0, y.useState)(!1), 2),
								c = l[0],
								s = l[1],
								d = (R() || {}).universeId,
								f = void 0 === d ? "" : d,
								p = eQ(),
								m = p.isIarcAgeRatingEnabled,
								h = p.isLoading,
								w = eJ(f, m),
								j = w.contentRating,
								x = w.isLoading,
								S = P(f),
								k = S.ageRecommendationData,
								O = S.isLoading,
								z = null == k ? void 0 : k.ageRecommendationDetails,
								E =
									null != (n = null == k ? void 0 : k.headerDisplayName)
										? n
										: null;
							(0, y.useEffect)(
								function () {
									var e;
									if (!f) {
										s(!1), a(!1);
										return;
									}
									s(!0),
										((e = f),
										b(function () {
											var n;
											return g(this, function (t) {
												switch (t.label) {
													case 0:
														var r;
														return (
															(n = {
																url:
																	((r = e),
																	""
																		.concat(
																			I,
																			"/asset-text-filter-settings/public/universe/",
																		)
																		.concat(r)),
																retryable: !0,
																withCredentials: !0,
															}),
															[4, _.get(n)]
														);
													case 1:
														return [2, t.sent().data];
												}
											});
										})())
											.then(function (e) {
												a((null == e ? void 0 : e.Profanity) === !0);
											})
											.catch(function () {
												a(!1);
											})
											.finally(function () {
												s(!1);
											});
								},
								[f],
							);
							var A = (0, y.useMemo)(
									function () {
										var e,
											n,
											t = null == z ? void 0 : z.summary.ageRecommendation;
										if (!t) return null;
										var r =
											null == z || null == (n = z.descriptorUsages)
												? void 0
												: n
														.map(function (e) {
															return e.descriptor.displayName;
														})
														.join(", ");
										return (
											r ||
												(r = 0 === t.minimumAge ? "Suitable for everyone" : ""),
											{
												descriptorDisplayNames: r,
												ageRecommendationBracket:
													null != (e = t.displayNameWithHeaderShort)
														? e
														: t.displayName,
											}
										);
									},
									[z],
								),
								T = (0, y.useMemo)(
									function () {
										var e, n;
										return (
											(null == z ||
											null == (n = z.descriptorUsages) ||
											null ==
												(e = n.find(function (e) {
													return "strong-language" === e.name;
												}))
												? void 0
												: e.contains) === !0
										);
									},
									[z],
								);
							return h || (m && x)
								? null
								: m && j
									? t
										? null
										: (0, u.jsx)(M, {
												title: j.title,
												description: j.description,
												iconContentId: j.iconContentId,
												iconAlt: j.iconAlt,
												iconAspectRatio: j.iconAspectRatio,
											})
									: (0, u.jsx)("div", {
											"data-testid": "content-maturity-label-container",
											children: (0, u.jsx)(D, {
												isDisplayAgeRecommendationDetails: t,
												experienceGuidelines: A,
												isBusy: c || O,
												headerDisplayName: E,
												communicationContainsStrongLanguage: o,
												contentContainsStrongLanguage: T,
												translate: r,
											}),
										});
						},
						{ common: [], feature: "Feature.GameDetails" },
					),
					eY = JSON.parse('{"P":["Feature.GameDetails"]}');
				s()(function () {
					var e = document.getElementById("game-age-recommendation-details");
					e &&
						(0, d.renderWithErrorBoundary)(
							(0, u.jsx)(l.QueryClientProvider, {
								client: d.queryClient,
								children: (0, u.jsx)(d.TranslationProvider, {
									config: eY.P,
									children: (0, u.jsx)(eX, {
										isDisplayAgeRecommendationDetails: !0,
									}),
								}),
							}),
							e,
						);
					var n = document.getElementById("game-age-recommendation-container");
					n &&
						(0, d.renderWithErrorBoundary)(
							(0, u.jsx)(l.QueryClientProvider, {
								client: d.queryClient,
								children: (0, u.jsx)(d.TranslationProvider, {
									config: eY.P,
									children: (0, u.jsx)(eX, {
										isDisplayAgeRecommendationDetails: !1,
									}),
								}),
							}),
							n,
						);
				});
			})();
	})(),
	window.Roblox &&
		window.Roblox.BundleDetector &&
		window.Roblox.BundleDetector.bundleDetected(
			(document.currentScript &&
				document.currentScript.getAttribute("data-bundlename")) ||
				"GameGuidelines",
		);
//# sourceMappingURL=https://sourcemaps.rbxcdn.com/gameGuidelines-6fafc6c394497cc6.js.map
