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
		e.SENTRY_RELEASE = { id: "475254a486d515d3ef54dd8dc97c634782609f77" };
		var t = new e.Error().stack;
		t &&
			((e._sentryDebugIds = e._sentryDebugIds || {}),
			(e._sentryDebugIds[t] = "8421cf7f-fa6b-482c-9d68-be66a2469366"),
			(e._sentryDebugIdIdentifier =
				"sentry-dbid-8421cf7f-fa6b-482c-9d68-be66a2469366"));
	} catch (e) {}
})(),
	(function () {
		"use strict";
		var e,
			t,
			n,
			r,
			o,
			i,
			a,
			l,
			u,
			s,
			c,
			f,
			d,
			h,
			p,
			v,
			m,
			g,
			y,
			b,
			w,
			x,
			E,
			S,
			C,
			P,
			A,
			_,
			T,
			R,
			N,
			O,
			I,
			B,
			M,
			H,
			k,
			D,
			L,
			j,
			F,
			U,
			G,
			V,
			z,
			W,
			K = {},
			X = {};
		function Y(e) {
			var t = X[e];
			if (void 0 !== t) return t.exports;
			var n = (X[e] = { exports: {} });
			return K[e](n, n.exports, Y), n.exports;
		}
		(Y.m = K),
			(Y.n = function (e) {
				var t =
					e && e.__esModule
						? function () {
								return e.default;
							}
						: function () {
								return e;
							};
				return Y.d(t, { a: t }), t;
			}),
			(Y.d = function (e, t) {
				for (var n in t)
					Y.o(t, n) &&
						!Y.o(e, n) &&
						Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
			}),
			(Y.o = function (e, t) {
				return Object.prototype.hasOwnProperty.call(e, t);
			}),
			(Y.r = function (e) {
				"u" > typeof Symbol &&
					Symbol.toStringTag &&
					Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
					Object.defineProperty(e, "__esModule", { value: !0 });
			}),
			(Y.nc = void 0),
			(Y.rv = function () {
				return "1.7.12";
			}),
			(Y.ruid = "bundler=rspack@1.7.12");
		var Z = window.ReactJSX,
			q = window.Roblox["core-scripts"].util.ready,
			Q = Y.n(q),
			$ = window.Roblox["core-scripts"].react,
			J = window.React,
			ee = Y.n(J),
			et = window.TanstackQuery;
		function en(e, t, n, r, o, i, a) {
			try {
				var l = e[i](a),
					u = l.value;
			} catch (e) {
				n(e);
				return;
			}
			l.done ? t(u) : Promise.resolve(u).then(r, o);
		}
		function er(e) {
			return function () {
				var t = this,
					n = arguments;
				return new Promise(function (r, o) {
					var i = e.apply(t, n);
					function a(e) {
						en(i, r, o, a, l, "next", e);
					}
					function l(e) {
						en(i, r, o, a, l, "throw", e);
					}
					a(void 0);
				});
			};
		}
		function eo(e) {
			if (Array.isArray(e)) return e;
		}
		function ei() {
			throw TypeError(
				"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
			);
		}
		function ea(e, t) {
			(null == t || t > e.length) && (t = e.length);
			for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
			return r;
		}
		function el(e, t) {
			if (e) {
				if ("string" == typeof e) return ea(e, t);
				var n = Object.prototype.toString.call(e).slice(8, -1);
				if (
					("Object" === n && e.constructor && (n = e.constructor.name),
					"Map" === n || "Set" === n)
				)
					return Array.from(n);
				if (
					"Arguments" === n ||
					/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
				)
					return ea(e, t);
			}
		}
		function eu(e, t) {
			return (
				eo(e) ||
				(function (e, t) {
					var n,
						r,
						o =
							null == e
								? null
								: ("u" > typeof Symbol && e[Symbol.iterator]) ||
									e["@@iterator"];
					if (null != o) {
						var i = [],
							a = !0,
							l = !1;
						try {
							for (
								o = o.call(e);
								!(a = (n = o.next()).done) &&
								(i.push(n.value), !t || i.length !== t);
								a = !0
							);
						} catch (e) {
							(l = !0), (r = e);
						} finally {
							try {
								a || null == o.return || o.return();
							} finally {
								if (l) throw r;
							}
						}
						return i;
					}
				})(e, t) ||
				el(e, t) ||
				ei()
			);
		}
		function es(e) {
			if (
				("u" > typeof Symbol && null != e[Symbol.iterator]) ||
				null != e["@@iterator"]
			)
				return Array.from(e);
		}
		function ec(e) {
			return (
				(function (e) {
					if (Array.isArray(e)) return ea(e);
				})(e) ||
				es(e) ||
				el(e) ||
				(function () {
					throw TypeError(
						"Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
					);
				})()
			);
		}
		function ef(e, t) {
			var n,
				r,
				o,
				i = {
					label: 0,
					sent: function () {
						if (1 & o[0]) throw o[1];
						return o[1];
					},
					trys: [],
					ops: [],
				},
				a = Object.create(
					("function" == typeof Iterator ? Iterator : Object).prototype,
				),
				l = Object.defineProperty;
			return (
				l(a, "next", { value: u(0) }),
				l(a, "throw", { value: u(1) }),
				l(a, "return", { value: u(2) }),
				"function" == typeof Symbol &&
					l(a, Symbol.iterator, {
						value: function () {
							return this;
						},
					}),
				a
			);
			function u(l) {
				return function (u) {
					var s = [l, u];
					if (n) throw TypeError("Generator is already executing.");
					for (; a && ((a = 0), s[0] && (i = 0)), i; )
						try {
							if (
								((n = 1),
								r &&
									(o =
										2 & s[0]
											? r.return
											: s[0]
												? r.throw || ((o = r.return) && o.call(r), 0)
												: r.next) &&
									!(o = o.call(r, s[1])).done)
							)
								return o;
							switch (((r = 0), o && (s = [2 & s[0], o.value]), s[0])) {
								case 0:
								case 1:
									o = s;
									break;
								case 4:
									return i.label++, { value: s[1], done: !1 };
								case 5:
									i.label++, (r = s[1]), (s = [0]);
									continue;
								case 7:
									(s = i.ops.pop()), i.trys.pop();
									continue;
								default:
									if (
										!(o = (o = i.trys).length > 0 && o[o.length - 1]) &&
										(6 === s[0] || 2 === s[0])
									) {
										i = 0;
										continue;
									}
									if (3 === s[0] && (!o || (s[1] > o[0] && s[1] < o[3]))) {
										i.label = s[1];
										break;
									}
									if (6 === s[0] && i.label < o[1]) {
										(i.label = o[1]), (o = s);
										break;
									}
									if (o && i.label < o[2]) {
										(i.label = o[2]), i.ops.push(s);
										break;
									}
									o[2] && i.ops.pop(), i.trys.pop();
									continue;
							}
							s = t.call(e, i);
						} catch (e) {
							(s = [6, e]), (r = 0);
						} finally {
							n = o = 0;
						}
					if (5 & s[0]) throw s[1];
					return { value: s[0] ? s[1] : void 0, done: !0 };
				};
			}
		}
		var ed = window.Roblox["core-scripts"].meta.user,
			eh = function () {
				var e,
					t =
						(null == (e = document.getElementById("game-detail-meta-data"))
							? void 0
							: e.dataset) || {};
				return Object.keys(t).reduce(function (e, n) {
					var r = t[n].toLowerCase();
					return (
						"true" === r
							? (e[n] = !0)
							: "false" === r
								? (e[n] = !1)
								: (e[n] = t[n]),
						e
					);
				}, {});
			},
			ep = window.ReactStyleGuide,
			ev = window.RobloxThumbnails,
			em = window.Roblox["core-scripts"].environmentUrls,
			eg = Y.n(em),
			ey = eg().apiGatewayUrl,
			eb = function (e) {
				return {
					url: ""
						.concat(ey, "/experience-store/v1/universes/")
						.concat(e, "/store"),
					withCredentials: !0,
				};
			},
			ew = function (e, t) {
				return {
					url: "https://"
						.concat(eg().domain, "/developer-product/")
						.concat(e, "/product/")
						.concat(t),
				};
			},
			ex = function (e, t) {
				if (!(null == t ? void 0 : t.length)) return null;
				var n = t.reduce(function (e, t) {
					var n;
					return e + (null != (n = t.AmountInRobux) ? n : 0);
				}, 0);
				return {
					originalPrice: e + n,
					totalDiscountAmount: n,
					totalDiscountPercentage: t.reduce(function (e, t) {
						var n;
						return e + (null != (n = t.Percent) ? n : 0);
					}, 0),
					discounts: t.map(function (e) {
						return {
							discountAmount: e.AmountInRobux,
							discountPercentage: e.Percent,
							discountCampaign: e.Type,
							localizedDiscountAttribution: e.localizedDiscountAttribution,
						};
					}),
				};
			},
			eE = function (e) {
				var t = e.developerProduct,
					n = e.sellerName,
					r = e.sellerId,
					o = e.universeId,
					i = e.translate,
					a = eu(window.RobloxItemPurchase.createItemPurchase(), 2),
					l = a[0],
					u = a[1],
					s = ew(o.toString(), t.productId.toString()).url,
					c = (0, J.useMemo)(
						function () {
							var e;
							return (0, Z.jsx)(ev.Thumbnail2d, {
								type: ev.ThumbnailTypes.assetThumbnail,
								size: ev.ThumbnailGamePassIconSize.size150,
								targetId: null != (e = t.iconImageAssetId) ? e : 0,
								format: ev.ThumbnailFormat.webp,
								altName: t.name,
								imgClassName: "thumbnail",
								containerClass: "gear-passes-asset",
							});
						},
						[t.name, t.iconImageAssetId],
					),
					f = (0, J.useCallback)(
						function () {
							u.start();
						},
						[u],
					);
				return (0, Z.jsx)("li", {
					className: "list-item developer-product-tile",
					children: (0, Z.jsxs)("div", {
						className: "store-card",
						children: [
							(0, Z.jsx)("div", {
								className: "store-product-card-thumbnail",
								children: (0, Z.jsx)("a", { href: s, children: c }),
							}),
							(0, Z.jsxs)("div", {
								className: "store-product-card-caption",
								children: [
									(0, Z.jsx)("div", {
										className: "store-product-card-name",
										title: t.name,
										children: t.name,
									}),
									(0, Z.jsxs)("div", {
										className: "store-card-price",
										children: [
											(0, Z.jsx)("span", { className: "icon-robux-16x16" }),
											(0, Z.jsx)("span", {
												className: "text-robux",
												children: t.priceInRobux,
											}),
										],
									}),
									(0, Z.jsxs)("div", {
										className: "store-card-footer",
										children: [
											(0, Z.jsx)(ep.Button, {
												"data-product-id": t.productId,
												onClick: f,
												className:
													"PurchaseButton btn-buy-md btn-full-width rbx-gear-passes-purchase",
												children: (0, Z.jsx)("span", {
													children: i("Label.Buy"),
												}),
											}),
											(0, Z.jsx)(l, {
												translate: i,
												thumbnail: c,
												productId: t.productId,
												assetName: t.name,
												assetType: "Product",
												sellerName: n,
												expectedCurrency: 1,
												expectedSellerId: r,
												expectedPrice: t.priceInRobux,
												saleLocationId: o,
												requestLocationType: "WebExperienceDetailsPage",
												surface: {
													scopeType: "web",
													page: { pageType: "experienceDetail", universeId: o },
												},
												showSuccessBanner: !1,
												discountInformation: ex(
													t.priceInRobux,
													t.priceDiscountDetails,
												),
											}),
										],
									}),
								],
							}),
						],
					}),
				});
			},
			eS = function (e) {
				var t = e.translate,
					n = e.developerProducts,
					r = e.gameDetails,
					o = e.resultsPerPage,
					i = e.currentPage,
					a = e.onChangePage,
					l = e.numDeveloperProducts,
					u = Math.ceil(l / o),
					s =
						l > o
							? (0, Z.jsx)("div", {
									className: "overview-pagination-container",
									children: (0, Z.jsx)(ep.Pagination, {
										current: i,
										total: u,
										onChange: a,
										hasNext: !0,
									}),
								})
							: null;
				return (0, Z.jsxs)(ee().Fragment, {
					children: [
						(0, Z.jsx)("ul", {
							className: "hlist store-cards store-developer-products-row",
							children: n.map(function (e) {
								return (0, Z.jsx)(
									eE,
									{
										developerProduct: e,
										sellerName: r.creator.name,
										sellerId: r.creator.id,
										translate: t,
										universeId: r.id,
									},
									e.productId,
								);
							}),
						}),
						s,
					],
				});
			},
			eC = window.Roblox["core-scripts"].http.http;
		function eP(e) {
			var t;
			return (null == e ? void 0 : e.ProductId) &&
				null !== e.PriceInRobux &&
				void 0 !== e.PriceInRobux &&
				e.Name
				? {
						productId: e.ProductId,
						name: e.displayName || e.Name,
						priceInRobux: e.PriceInRobux,
						Description: e.displayDescription || e.Description,
						iconImageAssetId: e.displayIcon,
						priceDiscountDetails:
							null != (t = e.PriceDiscountDetails) ? t : null,
					}
				: null;
		}
		function eA(e) {
			var t,
				n = null == (t = /^\d+/.exec(e)) ? void 0 : t[0];
			return n ? [parseInt(n, 10), e.slice(n.length)] : [null, e];
		}
		function e_(e, t) {
			var n = eu(eA(e.name), 2),
				r = n[0],
				o = n[1],
				i = eu(eA(t.name), 2),
				a = i[0],
				l = i[1];
			return null == r && null != a
				? 1
				: null != r && null == a
					? -1
					: null != r && null != a && o === l
						? r - a
						: o.localeCompare(l);
		}
		function eT(e, t, n) {
			return (
				t in e
					? Object.defineProperty(e, t, {
							value: n,
							enumerable: !0,
							configurable: !0,
							writable: !0,
						})
					: (e[t] = n),
				e
			);
		}
		function eR(e) {
			for (var t = 1; t < arguments.length; t++) {
				var n = null != arguments[t] ? arguments[t] : {},
					r = Object.keys(n);
				"function" == typeof Object.getOwnPropertySymbols &&
					(r = r.concat(
						Object.getOwnPropertySymbols(n).filter(function (e) {
							return Object.getOwnPropertyDescriptor(n, e).enumerable;
						}),
					)),
					r.forEach(function (t) {
						eT(e, t, n[t]);
					});
			}
			return e;
		}
		var eN = window.Roblox["core-scripts"].intl.intl,
			eO = Y.n(eN),
			eI = window.Roblox["core-scripts"].dataStore,
			eB = Y.n(eI),
			eM = eg().gamesApi,
			eH = {
				getGameRecommendations: function (e) {
					return {
						url: "".concat(eM, "/v1/games/recommendations/game/").concat(e),
						withCredentials: !0,
					};
				},
				getUniverseVoiceStatus: function (e) {
					return {
						withCredentials: !0,
						url: "".concat(eg().voiceApi, "/v1/settings/universe/").concat(e),
					};
				},
				getVoiceOptInStatus: {
					withCredentials: !0,
					url: "".concat(eg().voiceApi, "/v1/settings/user-opt-in"),
				},
				getAssetDataFromAssetId: function (e) {
					return {
						url: "".concat(eg().assetDeliveryApi, "/v2/assetId/").concat(e),
						withCredentials: !0,
					};
				},
			},
			ek = { refreshCache: !1, expirationWindowMS: 3e4, useCache: !0 },
			eD = eB().gamesDataStore,
			eL = eB().userDataStoreV2,
			ej = eB().localeDataStore,
			eF = eB().userDataStore.FriendsUserSortType,
			eU = function (e) {
				var t = (0, et.useQuery)(
					eR(
						{},
						{
							queryKey: ["getGameDetails", e],
							queryFn: function () {
								var t, n;
								return (
									(t = e),
									(n = new (eO())().getRobloxLocale()),
									er(function () {
										return ef(this, function (e) {
											switch (e.label) {
												case 0:
													return [4, eD.getGameDetails([t], n)];
												case 1:
													return [2, e.sent().data.data[0]];
											}
										});
									})()
								);
							},
						},
					),
				);
				return {
					gameDetails: t.data,
					hasError: t.isError,
					isFetching: t.isFetching,
				};
			},
			eG = [0, 0, 0, 0, 544, 768, 992],
			eV = (0, $.withTranslations)(
				function (e) {
					var t,
						n = e.translate,
						r = (eh() || {}).universeId,
						o = void 0 === r ? "" : r,
						i = eu((0, J.useState)(void 0), 2),
						a = i[0],
						l = i[1],
						u = eu((0, J.useState)(!0), 2),
						s = u[0],
						c = u[1],
						f = !!(null == (t = (0, ed.authenticatedUser)()) ? void 0 : t.id),
						d = eu((0, J.useState)(1), 2),
						h = d[0],
						p = d[1],
						v = eu((0, J.useState)(12), 2),
						m = v[0],
						g = v[1],
						y = eU(o).gameDetails;
					(0, J.useEffect)(
						function () {
							var e = function () {
								for (
									var e = 0, t = window.innerWidth, n = eG.length - 1;
									n >= 0;
									n--
								)
									if (t >= eG[n]) {
										e = n;
										break;
									}
								var r = 2 * Math.min(Math.max(e, 3), 6);
								if ((g(r), null == a ? void 0 : a.length)) {
									var o = Math.ceil(a.length / r);
									p(function (e) {
										return e > o ? o : e;
									});
								}
							};
							return (
								e(),
								window.addEventListener("resize", e),
								function () {
									window.removeEventListener("resize", e);
								}
							);
						},
						[a],
					),
						(0, J.useEffect)(
							function () {
								s &&
									"" !== o &&
									er(function () {
										var e, t, n, r, i, a, l;
										return ef(this, function (u) {
											switch (u.label) {
												case 0:
													(e = []), (t = ""), (n = 0), (u.label = 1);
												case 1:
													var s, c;
													if (!(n < 50)) return [3, 4];
													return [
														4,
														((s = parseInt(o, 10)),
														(c = t),
														er(function () {
															var e, t, n;
															return ef(this, function (r) {
																switch (r.label) {
																	case 0:
																		return (
																			(e = eb(s.toString())),
																			(t = { cursor: c, limit: 200 }),
																			[
																				4,
																				eC.get(e, t).then(function (e) {
																					return e.data;
																				}),
																			]
																		);
																	case 1:
																		return [
																			2,
																			{
																				nextPageCursor: (n = r.sent())
																					.nextPageCursor,
																				developerProducts: n.developerProducts
																					.map(eP)
																					.filter(function (e) {
																						return null !== e;
																					}),
																			},
																		];
																}
															});
														})()),
													];
												case 2:
													if (
														((a = (i = u.sent()).nextPageCursor),
														(l = i.developerProducts),
														(r = e).push.apply(r, ec(l)),
														!a)
													)
														return [3, 4];
													(t = a), (u.label = 3);
												case 3:
													return n++, [3, 1];
												case 4:
													return [2, e];
											}
										});
									})()
										.then(function (e) {
											l(e);
										})
										.catch(function () {
											return l([]);
										})
										.finally(function () {
											return c(!1);
										});
							},
							[s, o],
						);
					var b = (0, J.useMemo)(
							function () {
								if (!s && void 0 !== a) return a.toSorted(e_);
							},
							[a, s],
						),
						w = (0, J.useMemo)(
							function () {
								return null == b
									? void 0
									: b.slice((h - 1) * m, Math.min(h * m, b.length));
							},
							[b, h, m],
						);
					return !f ||
						s ||
						void 0 === w ||
						void 0 === b ||
						void 0 === a ||
						void 0 === y ||
						0 === a.length
						? (0, Z.jsx)(ee().Fragment, {})
						: (0, Z.jsxs)(ee().Fragment, {
								children: [
									(0, Z.jsx)("div", {
										className: "container-header",
										children: (0, Z.jsx)("h2", {
											children: n("Heading.Products"),
										}),
									}),
									(0, Z.jsx)(eS, {
										translate: n,
										developerProducts: w,
										gameDetails: y,
										resultsPerPage: m,
										currentPage: h,
										onChangePage: p,
										numDeveloperProducts: a.length,
									}),
								],
							});
				},
				{ common: ["CommonUI.Controls"], feature: "Feature.DeveloperProducts" },
			),
			ez = window.ReactDOM,
			eW = Y.n(ez),
			eK = globalThis.window,
			eX = globalThis.document,
			eY = void 0 === eK ? void 0 : eK,
			eZ = void 0 === eX ? void 0 : eX;
		function eq(e, t) {
			return (
				(t = null != t ? t : {}),
				Object.getOwnPropertyDescriptors
					? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
					: (function (e) {
							var t = Object.keys(e);
							if (Object.getOwnPropertySymbols) {
								var n = Object.getOwnPropertySymbols(e);
								t.push.apply(t, n);
							}
							return t;
						})(Object(t)).forEach(function (n) {
							Object.defineProperty(
								e,
								n,
								Object.getOwnPropertyDescriptor(t, n),
							);
						}),
				e
			);
		}
		function eQ(e, t) {
			if (null == e) return {};
			var n,
				r,
				o,
				i = {};
			if ("u" > typeof Reflect && Reflect.ownKeys) {
				for (o = 0, n = Reflect.ownKeys(Object(e)); o < n.length; o++)
					(r = n[o]),
						!(t.indexOf(r) >= 0) &&
							Object.prototype.propertyIsEnumerable.call(e, r) &&
							(i[r] = e[r]);
				return i;
			}
			if (
				((i = (function (e, t) {
					if (null == e) return {};
					var n,
						r,
						o = {},
						i = Object.getOwnPropertyNames(e);
					for (r = 0; r < i.length; r++)
						(n = i[r]),
							!(t.indexOf(n) >= 0) &&
								Object.prototype.propertyIsEnumerable.call(e, n) &&
								(o[n] = e[n]);
					return o;
				})(e, t)),
				Object.getOwnPropertySymbols)
			)
				for (o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
					(r = n[o]),
						!(t.indexOf(r) >= 0) &&
							Object.prototype.propertyIsEnumerable.call(e, r) &&
							(i[r] = e[r]);
			return i;
		}
		function e$(e) {
			return e && "u" > typeof Symbol && e.constructor === Symbol
				? "symbol"
				: typeof e;
		}
		var eJ = function () {
			for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
				(e = arguments[n]) &&
					(t = (function e(t) {
						var n,
							r,
							o = "";
						if ("string" == typeof t || "number" == typeof t) o += t;
						else if ("object" == (void 0 === t ? "undefined" : e$(t)))
							if (Array.isArray(t)) {
								var i = t.length;
								for (n = 0; n < i; n++)
									t[n] && (r = e(t[n])) && (o && (o += " "), (o += r));
							} else for (r in t) t[r] && (o && (o += " "), (o += r));
						return o;
					})(e)) &&
					(r && (r += " "), (r += t));
			return r;
		};
		function e0(e, t) {
			var n =
					arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
				r = n.checkForDefaultPrevented,
				o = void 0 === r || r;
			return function (n) {
				if ((null == e || e(n), !1 === o || !n.defaultPrevented))
					return null == t ? void 0 : t(n);
			};
		}
		function e1(e, t) {
			if ("function" == typeof e) return e(t);
			null != e && (e.current = t);
		}
		function e2() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			return function (e) {
				var n = !1,
					r = t.map(function (t) {
						var r = e1(t, e);
						return n || "function" != typeof r || (n = !0), r;
					});
				if (n)
					return function () {
						for (var e = 0; e < r.length; e++) {
							var n = r[e];
							"function" == typeof n ? n() : e1(t[e], null);
						}
					};
			};
		}
		function e3() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			return J.useCallback(e2.apply(void 0, ec(t)), t);
		}
		function e5(e) {
			var t =
					arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
				n = [],
				r = function () {
					var t = n.map(function (e) {
						return J.createContext(e);
					});
					return function (n) {
						var r = (null == n ? void 0 : n[e]) || t;
						return J.useMemo(
							function () {
								return eT({}, "__scope".concat(e), eq(eR({}, n), eT({}, e, r)));
							},
							[n, r],
						);
					};
				};
			return (
				(r.scopeName = e),
				[
					function (t, r) {
						var o = J.createContext(r),
							i = n.length;
						n = ec(n).concat([r]);
						var a = function (t) {
							var n,
								r = t.scope,
								a = t.children,
								l = eQ(t, ["scope", "children"]),
								u = (null == r || null == (n = r[e]) ? void 0 : n[i]) || o,
								s = J.useMemo(function () {
									return l;
								}, Object.values(l));
							return (0, Z.jsx)(u.Provider, { value: s, children: a });
						};
						return (
							(a.displayName = t + "Provider"),
							[
								a,
								function (n, a) {
									var l,
										u = (null == a || null == (l = a[e]) ? void 0 : l[i]) || o,
										s = J.useContext(u);
									if (s) return s;
									if (void 0 !== r) return r;
									throw Error(
										"`".concat(n, "` must be used within `").concat(t, "`"),
									);
								},
							]
						);
					},
					e4.apply(void 0, [r].concat(ec(t))),
				]
			);
		}
		function e4() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			var r = t[0];
			if (1 === t.length) return r;
			var o = function () {
				var e = t.map(function (e) {
					return { useScope: e(), scopeName: e.scopeName };
				});
				return function (t) {
					var n = e.reduce(function (e, n) {
						var r = n.useScope,
							o = n.scopeName;
						return eR({}, e, r(t)["__scope".concat(o)]);
					}, {});
					return J.useMemo(
						function () {
							return eT({}, "__scope".concat(r.scopeName), n);
						},
						[n],
					);
				};
			};
			return (o.scopeName = r.scopeName), o;
		}
		var e6 = window.RadixUI["react-dismissable-layer"],
			e8 = window.RadixUI["react-focus-guards"],
			e9 = window.RadixUI["react-focus-scope"],
			e7 = (null == (U = globalThis) ? void 0 : U.document)
				? J.useLayoutEffect
				: function () {},
			te = J[" useId ".trim().toString()] || function () {},
			tt = 0;
		function tn(e) {
			var t = eu(J.useState(te()), 2),
				n = t[0],
				r = t[1];
			return (
				e7(
					function () {
						e ||
							r(function (e) {
								return null != e ? e : String(tt++);
							});
					},
					[e],
				),
				e || (n ? "radix-".concat(n) : "")
			);
		}
		var tr = ["top", "right", "bottom", "left"],
			to = Math.min,
			ti = Math.max,
			ta = Math.round,
			tl = Math.floor,
			tu = function (e) {
				return { x: e, y: e };
			},
			ts = { left: "right", right: "left", bottom: "top", top: "bottom" },
			tc = { start: "end", end: "start" };
		function tf(e, t) {
			return "function" == typeof e ? e(t) : e;
		}
		function td(e) {
			return e.split("-")[0];
		}
		function th(e) {
			return e.split("-")[1];
		}
		function tp(e) {
			return "x" === e ? "y" : "x";
		}
		function tv(e) {
			return "y" === e ? "height" : "width";
		}
		var tm = new Set(["top", "bottom"]);
		function tg(e) {
			return tm.has(td(e)) ? "y" : "x";
		}
		function ty(e) {
			return e.replace(/start|end/g, function (e) {
				return tc[e];
			});
		}
		var tb = ["left", "right"],
			tw = ["right", "left"],
			tx = ["top", "bottom"],
			tE = ["bottom", "top"];
		function tS(e) {
			return e.replace(/left|right|bottom|top/g, function (e) {
				return ts[e];
			});
		}
		function tC(e) {
			return "number" != typeof e
				? eR({ top: 0, right: 0, bottom: 0, left: 0 }, e)
				: { top: e, right: e, bottom: e, left: e };
		}
		function tP(e) {
			var t = e.x,
				n = e.y,
				r = e.width,
				o = e.height;
			return {
				width: r,
				height: o,
				top: n,
				left: t,
				right: t + r,
				bottom: n + o,
				x: t,
				y: n,
			};
		}
		function tA(e, t, n) {
			var r,
				o = e.reference,
				i = e.floating,
				a = tg(t),
				l = tp(tg(t)),
				u = tv(l),
				s = td(t),
				c = "y" === a,
				f = o.x + o.width / 2 - i.width / 2,
				d = o.y + o.height / 2 - i.height / 2,
				h = o[u] / 2 - i[u] / 2;
			switch (s) {
				case "top":
					r = { x: f, y: o.y - i.height };
					break;
				case "bottom":
					r = { x: f, y: o.y + o.height };
					break;
				case "right":
					r = { x: o.x + o.width, y: d };
					break;
				case "left":
					r = { x: o.x - i.width, y: d };
					break;
				default:
					r = { x: o.x, y: o.y };
			}
			switch (th(t)) {
				case "start":
					r[l] -= h * (n && c ? -1 : 1);
					break;
				case "end":
					r[l] += h * (n && c ? -1 : 1);
			}
			return r;
		}
		function t_(e, t) {
			return er(function () {
				var n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h,
					p,
					v,
					m,
					g,
					y,
					b,
					w,
					x,
					E,
					S,
					C,
					P,
					A,
					_,
					T,
					R,
					N,
					O,
					I;
				return ef(this, function (B) {
					switch (B.label) {
						case 0:
							return (
								void 0 === t && (t = {}),
								(r = e.x),
								(o = e.y),
								(i = e.platform),
								(a = e.rects),
								(l = e.elements),
								(u = e.strategy),
								(f =
									void 0 === (c = (s = tf(t, e)).boundary)
										? "clippingAncestors"
										: c),
								(h = void 0 === (d = s.rootBoundary) ? "viewport" : d),
								(v = void 0 === (p = s.elementContext) ? "floating" : p),
								(g = void 0 !== (m = s.altBoundary) && m),
								(b = tC(void 0 === (y = s.padding) ? 0 : y)),
								(w = "floating" === v ? "reference" : "floating"),
								(x = l[g ? w : v]),
								(S = i.getClippingRect),
								(C = {}),
								[4, null == i.isElement ? void 0 : i.isElement(x)]
							);
						case 1:
							if (!(null == (n = B.sent()) || n)) return [3, 2];
							return (P = x), [3, 5];
						case 2:
							if ((A = x.contextElement)) return [3, 4];
							return [
								4,
								null == i.getDocumentElement
									? void 0
									: i.getDocumentElement(l.floating),
							];
						case 3:
							(A = B.sent()), (B.label = 4);
						case 4:
							(P = A), (B.label = 5);
						case 5:
							return [
								4,
								S.apply(i, [
									((C.element = P),
									(C.boundary = f),
									(C.rootBoundary = h),
									(C.strategy = u),
									C),
								]),
							];
						case 6:
							return (
								(E = tP.apply(void 0, [B.sent()])),
								(_ =
									"floating" === v
										? {
												x: r,
												y: o,
												width: a.floating.width,
												height: a.floating.height,
											}
										: a.reference),
								[
									4,
									null == i.getOffsetParent
										? void 0
										: i.getOffsetParent(l.floating),
								]
							);
						case 7:
							return (
								(T = B.sent()),
								[4, null == i.isElement ? void 0 : i.isElement(T)]
							);
						case 8:
							if (!B.sent()) return [3, 10];
							return [4, null == i.getScale ? void 0 : i.getScale(T)];
						case 9:
							return (N = B.sent() || { x: 1, y: 1 }), [3, 11];
						case 10:
							(N = { x: 1, y: 1 }), (B.label = 11);
						case 11:
							if (
								((R = N),
								!i.convertOffsetParentRelativeRectToViewportRelativeRect)
							)
								return [3, 13];
							return [
								4,
								i.convertOffsetParentRelativeRectToViewportRelativeRect({
									elements: l,
									rect: _,
									offsetParent: T,
									strategy: u,
								}),
							];
						case 12:
							return (I = B.sent()), [3, 14];
						case 13:
							(I = _), (B.label = 14);
						case 14:
							return (
								(O = tP.apply(void 0, [I])),
								[
									2,
									{
										top: (E.top - O.top + b.top) / R.y,
										bottom: (O.bottom - E.bottom + b.bottom) / R.y,
										left: (E.left - O.left + b.left) / R.x,
										right: (O.right - E.right + b.right) / R.x,
									},
								]
							);
					}
				});
			})();
		}
		function tT(e, t) {
			return {
				top: e.top - t.height,
				right: e.right - t.width,
				bottom: e.bottom - t.height,
				left: e.left - t.width,
			};
		}
		function tR(e) {
			return tr.some(function (t) {
				return e[t] >= 0;
			});
		}
		var tN = new Set(["left", "top"]);
		function tO(e, t) {
			return null != t && "u" > typeof Symbol && t[Symbol.hasInstance]
				? !!t[Symbol.hasInstance](e)
				: e instanceof t;
		}
		function tI() {
			return "u" > typeof window;
		}
		function tB(e) {
			return tk(e) ? (e.nodeName || "").toLowerCase() : "#document";
		}
		function tM(e) {
			var t;
			return (
				(null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) ||
				window
			);
		}
		function tH(e) {
			var t;
			return null ==
				(t = (tk(e) ? e.ownerDocument : e.document) || window.document)
				? void 0
				: t.documentElement;
		}
		function tk(e) {
			return !!tI() && (tO(e, Node) || tO(e, tM(e).Node));
		}
		function tD(e) {
			return !!tI() && (tO(e, Element) || tO(e, tM(e).Element));
		}
		function tL(e) {
			return !!tI() && (tO(e, HTMLElement) || tO(e, tM(e).HTMLElement));
		}
		function tj(e) {
			return (
				!(!tI() || "u" < typeof ShadowRoot) &&
				(tO(e, ShadowRoot) || tO(e, tM(e).ShadowRoot))
			);
		}
		var tF = new Set(["inline", "contents"]);
		function tU(e) {
			var t = t$(e),
				n = t.overflow,
				r = t.overflowX,
				o = t.overflowY,
				i = t.display;
			return /auto|scroll|overlay|hidden|clip/.test(n + o + r) && !tF.has(i);
		}
		var tG = new Set(["table", "td", "th"]),
			tV = [":popover-open", ":modal"];
		function tz(e) {
			return tV.some(function (t) {
				try {
					return e.matches(t);
				} catch (e) {
					return !1;
				}
			});
		}
		var tW = ["transform", "translate", "scale", "rotate", "perspective"],
			tK = [
				"transform",
				"translate",
				"scale",
				"rotate",
				"perspective",
				"filter",
			],
			tX = ["paint", "layout", "strict", "content"];
		function tY(e) {
			var t = tZ(),
				n = tD(e) ? t$(e) : e;
			return (
				tW.some(function (e) {
					return !!n[e] && "none" !== n[e];
				}) ||
				(!!n.containerType && "normal" !== n.containerType) ||
				(!t && !!n.backdropFilter && "none" !== n.backdropFilter) ||
				(!t && !!n.filter && "none" !== n.filter) ||
				tK.some(function (e) {
					return (n.willChange || "").includes(e);
				}) ||
				tX.some(function (e) {
					return (n.contain || "").includes(e);
				})
			);
		}
		function tZ() {
			return (
				!("u" < typeof CSS) &&
				!!CSS.supports &&
				CSS.supports("-webkit-backdrop-filter", "none")
			);
		}
		var tq = new Set(["html", "body", "#document"]);
		function tQ(e) {
			return tq.has(tB(e));
		}
		function t$(e) {
			return tM(e).getComputedStyle(e);
		}
		function tJ(e) {
			return tD(e)
				? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
				: { scrollLeft: e.scrollX, scrollTop: e.scrollY };
		}
		function t0(e) {
			if ("html" === tB(e)) return e;
			var t = e.assignedSlot || e.parentNode || (tj(e) && e.host) || tH(e);
			return tj(t) ? t.host : t;
		}
		function t1(e, t, n) {
			void 0 === t && (t = []), void 0 === n && (n = !0);
			var r,
				o = (function e(t) {
					var n = t0(t);
					return tQ(n)
						? t.ownerDocument
							? t.ownerDocument.body
							: t.body
						: tL(n) && tU(n)
							? n
							: e(n);
				})(e),
				i = o === (null == (r = e.ownerDocument) ? void 0 : r.body),
				a = tM(o);
			if (i) {
				var l = t2(a);
				return t.concat(
					a,
					a.visualViewport || [],
					tU(o) ? o : [],
					l && n ? t1(l) : [],
				);
			}
			return t.concat(o, t1(o, [], n));
		}
		function t2(e) {
			return e.parent && Object.getPrototypeOf(e.parent)
				? e.frameElement
				: null;
		}
		function t3(e) {
			var t = t$(e),
				n = parseFloat(t.width) || 0,
				r = parseFloat(t.height) || 0,
				o = tL(e),
				i = o ? e.offsetWidth : n,
				a = o ? e.offsetHeight : r,
				l = ta(n) !== i || ta(r) !== a;
			return l && ((n = i), (r = a)), { width: n, height: r, $: l };
		}
		function t5(e) {
			return tD(e) ? e : e.contextElement;
		}
		function t4(e) {
			var t = t5(e);
			if (!tL(t)) return tu(1);
			var n = t.getBoundingClientRect(),
				r = t3(t),
				o = r.width,
				i = r.height,
				a = r.$,
				l = (a ? ta(n.width) : n.width) / o,
				u = (a ? ta(n.height) : n.height) / i;
			return (
				(l && Number.isFinite(l)) || (l = 1),
				(u && Number.isFinite(u)) || (u = 1),
				{ x: l, y: u }
			);
		}
		var t6 = tu(0);
		function t8(e) {
			var t = tM(e);
			return tZ() && t.visualViewport
				? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }
				: t6;
		}
		function t9(e, t, n, r) {
			void 0 === t && (t = !1), void 0 === n && (n = !1);
			var o,
				i = e.getBoundingClientRect(),
				a = t5(e),
				l = tu(1);
			t && (r ? tD(r) && (l = t4(r)) : (l = t4(e)));
			var u = (void 0 === (o = n) && (o = !1), r && (!o || r === tM(a)) && o)
					? t8(a)
					: tu(0),
				s = (i.left + u.x) / l.x,
				c = (i.top + u.y) / l.y,
				f = i.width / l.x,
				d = i.height / l.y;
			if (a)
				for (
					var h = tM(a), p = r && tD(r) ? tM(r) : r, v = h, m = t2(v);
					m && r && p !== v;
				) {
					var g = t4(m),
						y = m.getBoundingClientRect(),
						b = t$(m),
						w = y.left + (m.clientLeft + parseFloat(b.paddingLeft)) * g.x,
						x = y.top + (m.clientTop + parseFloat(b.paddingTop)) * g.y;
					(s *= g.x),
						(c *= g.y),
						(f *= g.x),
						(d *= g.y),
						(s += w),
						(c += x),
						(m = t2((v = tM(m))));
				}
			return tP({ width: f, height: d, x: s, y: c });
		}
		function t7(e, t) {
			var n = tJ(e).scrollLeft;
			return t ? t.left + n : t9(tH(e)).left + n;
		}
		function ne(e, t) {
			var n = e.getBoundingClientRect();
			return { x: n.left + t.scrollLeft - t7(e, n), y: n.top + t.scrollTop };
		}
		var nt = new Set(["absolute", "fixed"]);
		function nn(e, t, n) {
			if ("viewport" === t)
				r = (function (e, t) {
					var n = tM(e),
						r = tH(e),
						o = n.visualViewport,
						i = r.clientWidth,
						a = r.clientHeight,
						l = 0,
						u = 0;
					if (o) {
						(i = o.width), (a = o.height);
						var s = tZ();
						(!s || (s && "fixed" === t)) &&
							((l = o.offsetLeft), (u = o.offsetTop));
					}
					var c = t7(r);
					if (c <= 0) {
						var f = r.ownerDocument,
							d = f.body,
							h = getComputedStyle(d),
							p =
								("CSS1Compat" === f.compatMode &&
									parseFloat(h.marginLeft) + parseFloat(h.marginRight)) ||
								0,
							v = Math.abs(r.clientWidth - d.clientWidth - p);
						v <= 25 && (i -= v);
					} else c <= 25 && (i += c);
					return { width: i, height: a, x: l, y: u };
				})(e, n);
			else if ("document" === t)
				(o = tH(e)),
					(i = tH(o)),
					(a = tJ(o)),
					(l = o.ownerDocument.body),
					(u = ti(i.scrollWidth, i.clientWidth, l.scrollWidth, l.clientWidth)),
					(s = ti(
						i.scrollHeight,
						i.clientHeight,
						l.scrollHeight,
						l.clientHeight,
					)),
					(c = -a.scrollLeft + t7(o)),
					(f = -a.scrollTop),
					"rtl" === t$(l).direction &&
						(c += ti(i.clientWidth, l.clientWidth) - u),
					(r = { width: u, height: s, x: c, y: f });
			else if (tD(t))
				(h = (d = t9(t, !0, "fixed" === n)).top + t.clientTop),
					(p = d.left + t.clientLeft),
					(v = tL(t) ? t4(t) : tu(1)),
					(r = {
						width: t.clientWidth * v.x,
						height: t.clientHeight * v.y,
						x: p * v.x,
						y: h * v.y,
					});
			else {
				var r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h,
					p,
					v,
					m = t8(e);
				r = { x: t.x - m.x, y: t.y - m.y, width: t.width, height: t.height };
			}
			return tP(r);
		}
		function nr(e, t, n) {
			var r = tL(t),
				o = tH(t),
				i = "fixed" === n,
				a = t9(e, !0, i, t),
				l = { scrollLeft: 0, scrollTop: 0 },
				u = tu(0);
			if (r || (!r && !i))
				if ((("body" !== tB(t) || tU(o)) && (l = tJ(t)), r)) {
					var s = t9(t, !0, i, t);
					(u.x = s.x + t.clientLeft), (u.y = s.y + t.clientTop);
				} else o && (u.x = t7(o));
			i && !r && o && (u.x = t7(o));
			var c = !o || r || i ? tu(0) : ne(o, l);
			return {
				x: a.left + l.scrollLeft - u.x - c.x,
				y: a.top + l.scrollTop - u.y - c.y,
				width: a.width,
				height: a.height,
			};
		}
		function no(e) {
			return "static" === t$(e).position;
		}
		function ni(e, t) {
			if (!tL(e) || "fixed" === t$(e).position) return null;
			if (t) return t(e);
			var n = e.offsetParent;
			return tH(e) === n && (n = n.ownerDocument.body), n;
		}
		function na(e, t) {
			var n,
				r = tM(e);
			if (tz(e)) return r;
			if (!tL(e)) {
				for (var o = t0(e); o && !tQ(o); ) {
					if (tD(o) && !no(o)) return o;
					o = t0(o);
				}
				return r;
			}
			for (var i = ni(e, t); i && ((n = i), tG.has(tB(n))) && no(i); )
				i = ni(i, t);
			return i && tQ(i) && no(i) && !tY(i)
				? r
				: i ||
						(function (e) {
							for (var t = t0(e); tL(t) && !tQ(t); ) {
								if (tY(t)) return t;
								if (tz(t)) break;
								t = t0(t);
							}
							return null;
						})(e) ||
						r;
		}
		var nl = {
			convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
				var t = e.elements,
					n = e.rect,
					r = e.offsetParent,
					o = "fixed" === e.strategy,
					i = tH(r),
					a = !!t && tz(t.floating);
				if (r === i || (a && o)) return n;
				var l = { scrollLeft: 0, scrollTop: 0 },
					u = tu(1),
					s = tu(0),
					c = tL(r);
				if (
					(c || (!c && !o)) &&
					(("body" !== tB(r) || tU(i)) && (l = tJ(r)), tL(r))
				) {
					var f = t9(r);
					(u = t4(r)), (s.x = f.x + r.clientLeft), (s.y = f.y + r.clientTop);
				}
				var d = !i || c || o ? tu(0) : ne(i, l);
				return {
					width: n.width * u.x,
					height: n.height * u.y,
					x: n.x * u.x - l.scrollLeft * u.x + s.x + d.x,
					y: n.y * u.y - l.scrollTop * u.y + s.y + d.y,
				};
			},
			getDocumentElement: tH,
			getClippingRect: function (e) {
				var t = e.element,
					n = e.boundary,
					r = e.rootBoundary,
					o = e.strategy,
					i = ec(
						"clippingAncestors" === n
							? tz(t)
								? []
								: (function (e, t) {
										var n = t.get(e);
										if (n) return n;
										for (
											var r = t1(e, [], !1).filter(function (e) {
													return tD(e) && "body" !== tB(e);
												}),
												o = null,
												i = "fixed" === t$(e).position,
												a = i ? t0(e) : e;
											tD(a) && !tQ(a);
										) {
											var l = t$(a),
												u = tY(a);
											u || "fixed" !== l.position || (o = null),
												(
													i
														? !u && !o
														: (!u &&
																"static" === l.position &&
																!!o &&
																nt.has(o.position)) ||
															(tU(a) &&
																!u &&
																(function e(t, n) {
																	var r = t0(t);
																	return (
																		!(r === n || !tD(r) || tQ(r)) &&
																		("fixed" === t$(r).position || e(r, n))
																	);
																})(e, a))
												)
													? (r = r.filter(function (e) {
															return e !== a;
														}))
													: (o = l),
												(a = t0(a));
										}
										return t.set(e, r), r;
									})(t, this._c)
							: [].concat(n),
					).concat([r]),
					a = i[0],
					l = i.reduce(
						function (e, n) {
							var r = nn(t, n, o);
							return (
								(e.top = ti(r.top, e.top)),
								(e.right = to(r.right, e.right)),
								(e.bottom = to(r.bottom, e.bottom)),
								(e.left = ti(r.left, e.left)),
								e
							);
						},
						nn(t, a, o),
					);
				return {
					width: l.right - l.left,
					height: l.bottom - l.top,
					x: l.left,
					y: l.top,
				};
			},
			getOffsetParent: na,
			getElementRects: function (e) {
				return er(function () {
					var t, n, r, o;
					return ef(this, function (i) {
						switch (i.label) {
							case 0:
								return (
									(t = this.getOffsetParent || na),
									[4, (0, this.getDimensions)(e.floating)]
								);
							case 1:
								return (
									(n = i.sent()),
									(r = {}),
									(o = [e.reference]),
									[4, t(e.floating)]
								);
							case 2:
								return [
									2,
									((r.reference = nr.apply(
										void 0,
										o.concat([i.sent(), e.strategy]),
									)),
									(r.floating = {
										x: 0,
										y: 0,
										width: n.width,
										height: n.height,
									}),
									r),
								];
						}
					});
				}).call(this);
			},
			getClientRects: function (e) {
				return Array.from(e.getClientRects());
			},
			getDimensions: function (e) {
				var t = t3(e);
				return { width: t.width, height: t.height };
			},
			getScale: t4,
			isElement: tD,
			isRTL: function (e) {
				return "rtl" === t$(e).direction;
			},
		};
		function nu(e, t) {
			return (
				e.x === t.x &&
				e.y === t.y &&
				e.width === t.width &&
				e.height === t.height
			);
		}
		function ns(e, t, n, r) {
			void 0 === r && (r = {});
			var o,
				i = r.ancestorScroll,
				a = void 0 === i || i,
				l = r.ancestorResize,
				u = void 0 === l || l,
				s = r.elementResize,
				c = void 0 === s ? "function" == typeof ResizeObserver : s,
				f = r.layoutShift,
				d = void 0 === f ? "function" == typeof IntersectionObserver : f,
				h = r.animationFrame,
				p = void 0 !== h && h,
				v = t5(e),
				m = a || u ? ec(v ? t1(v) : []).concat(ec(t1(t))) : [];
			m.forEach(function (e) {
				a && e.addEventListener("scroll", n, { passive: !0 }),
					u && e.addEventListener("resize", n);
			});
			var g =
					v && d
						? (function (e, t) {
								var n,
									r = null,
									o = tH(e);
								function i() {
									var e;
									clearTimeout(n),
										null == (e = r) || e.disconnect(),
										(r = null);
								}
								return (
									!(function a(l, u) {
										void 0 === l && (l = !1), void 0 === u && (u = 1), i();
										var s = e.getBoundingClientRect(),
											c = s.left,
											f = s.top,
											d = s.width,
											h = s.height;
										if ((l || t(), d && h)) {
											var p = {
													rootMargin:
														-tl(f) +
														"px " +
														-tl(o.clientWidth - (c + d)) +
														"px " +
														-tl(o.clientHeight - (f + h)) +
														"px " +
														-tl(c) +
														"px",
													threshold: ti(0, to(1, u)) || 1,
												},
												v = !0;
											try {
												r = new IntersectionObserver(
													m,
													eq(eR({}, p), { root: o.ownerDocument }),
												);
											} catch (e) {
												r = new IntersectionObserver(m, p);
											}
											r.observe(e);
										}
										function m(t) {
											var r = t[0].intersectionRatio;
											if (r !== u) {
												if (!v) return a();
												r
													? a(!1, r)
													: (n = setTimeout(function () {
															a(!1, 1e-7);
														}, 1e3));
											}
											1 !== r || nu(s, e.getBoundingClientRect()) || a(),
												(v = !1);
										}
									})(!0),
									i
								);
							})(v, n)
						: null,
				y = -1,
				b = null;
			c &&
				((b = new ResizeObserver(function (e) {
					var r = eu(e, 1)[0];
					r &&
						r.target === v &&
						b &&
						(b.unobserve(t),
						cancelAnimationFrame(y),
						(y = requestAnimationFrame(function () {
							var e;
							null == (e = b) || e.observe(t);
						}))),
						n();
				})),
				v && !p && b.observe(v),
				b.observe(t));
			var w = p ? t9(e) : null;
			return (
				p &&
					(function t() {
						var r = t9(e);
						w && !nu(w, r) && n(), (w = r), (o = requestAnimationFrame(t));
					})(),
				n(),
				function () {
					var e;
					m.forEach(function (e) {
						a && e.removeEventListener("scroll", n),
							u && e.removeEventListener("resize", n);
					}),
						null == g || g(),
						null == (e = b) || e.disconnect(),
						(b = null),
						p && cancelAnimationFrame(o);
				}
			);
		}
		var nc = function (e) {
				return {
					name: "arrow",
					options: e,
					fn: function (t) {
						return er(function () {
							var n,
								r,
								o,
								i,
								a,
								l,
								u,
								s,
								c,
								f,
								d,
								h,
								p,
								v,
								m,
								g,
								y,
								b,
								w,
								x,
								E,
								S,
								C,
								P,
								A,
								_,
								T,
								R,
								N,
								O,
								I,
								B,
								M,
								H,
								k,
								D,
								L;
							return ef(this, function (j) {
								switch (j.label) {
									case 0:
										if (
											((n = t.x),
											(r = t.y),
											(o = t.placement),
											(i = t.rects),
											(a = t.platform),
											(l = t.elements),
											(u = t.middlewareData),
											(c = (s = tf(e, t) || {}).element),
											(d = void 0 === (f = s.padding) ? 0 : f),
											null == c)
										)
											return [2, {}];
										return (
											(h = tC(d)),
											(p = { x: n, y: r }),
											(m = tv((v = tp(tg(o))))),
											[4, a.getDimensions(c)]
										);
									case 1:
										return (
											(g = j.sent()),
											(b = (y = "y" === v) ? "top" : "left"),
											(w = y ? "bottom" : "right"),
											(x = y ? "clientHeight" : "clientWidth"),
											(E =
												i.reference[m] + i.reference[v] - p[v] - i.floating[m]),
											(S = p[v] - i.reference[v]),
											[
												4,
												null == a.getOffsetParent
													? void 0
													: a.getOffsetParent(c),
											]
										);
									case 2:
										if ((A = !(P = (C = j.sent()) ? C[x] : 0))) return [3, 4];
										return [4, null == a.isElement ? void 0 : a.isElement(C)];
									case 3:
										(A = !j.sent()), (j.label = 4);
									case 4:
										return (
											A && (P = l.floating[x] || i.floating[m]),
											(_ = E / 2 - S / 2),
											(T = P / 2 - g[m] / 2 - 1),
											(R = to(h[b], T)),
											(N = to(h[w], T)),
											(O = R),
											(I = P - g[m] - N),
											(M = ti(O, to((B = P / 2 - g[m] / 2 + _), I))),
											(k = (H =
												!u.arrow &&
												null != th(o) &&
												B !== M &&
												i.reference[m] / 2 - (B < O ? R : N) - g[m] / 2 < 0)
												? B < O
													? B - O
													: B - I
												: 0),
											[
												2,
												(eT((L = {}), v, p[v] + k),
												eT(
													L,
													"data",
													eR(
														(eT((D = {}), v, M),
														eT(D, "centerOffset", B - M - k),
														D),
														H && { alignmentOffset: k },
													),
												),
												eT(L, "reset", H),
												L),
											]
										);
								}
							});
						})();
					},
				};
			},
			nf = function (e, t, n) {
				var r,
					o = new Map(),
					i = eR({ platform: nl }, n),
					a = eq(eR({}, i.platform), { _c: o });
				return (
					(r = eq(eR({}, i), { platform: a })),
					er(function () {
						var n,
							o,
							i,
							a,
							l,
							u,
							s,
							c,
							f,
							d,
							h,
							p,
							v,
							m,
							g,
							y,
							b,
							w,
							x,
							E,
							S,
							C,
							P,
							A,
							_,
							T;
						return ef(this, function (R) {
							switch (R.label) {
								case 0:
									return (
										(o = void 0 === (n = r.placement) ? "bottom" : n),
										(a = void 0 === (i = r.strategy) ? "absolute" : i),
										(u = void 0 === (l = r.middleware) ? [] : l),
										(s = r.platform),
										(c = u.filter(Boolean)),
										[4, null == s.isRTL ? void 0 : s.isRTL(t)]
									);
								case 1:
									return (
										(f = R.sent()),
										[
											4,
											s.getElementRects({
												reference: e,
												floating: t,
												strategy: a,
											}),
										]
									);
								case 2:
									(p = (h = tA((d = R.sent()), o, f)).x),
										(v = h.y),
										(m = o),
										(g = {}),
										(y = 0),
										(b = 0),
										(R.label = 3);
								case 3:
									if (!(b < c.length)) return [3, 11];
									return (
										(x = (w = c[b]).name),
										[
											4,
											(0, w.fn)({
												x: p,
												y: v,
												initialPlacement: o,
												placement: m,
												strategy: a,
												middlewareData: g,
												rects: d,
												platform: s,
												elements: { reference: e, floating: t },
											}),
										]
									);
								case 4:
									if (
										((S = (E = R.sent()).x),
										(C = E.y),
										(P = E.data),
										(A = E.reset),
										(p = null != S ? S : p),
										(v = null != C ? C : v),
										(g = eq(eR({}, g), eT({}, x, eR({}, g[x], P)))),
										!(A && y <= 50))
									)
										return [3, 10];
									if ((y++, (void 0 === A ? "undefined" : e$(A)) !== "object"))
										return [3, 9];
									if ((A.placement && (m = A.placement), !A.rects))
										return [3, 8];
									if (!0 !== A.rects) return [3, 6];
									return [
										4,
										s.getElementRects({
											reference: e,
											floating: t,
											strategy: a,
										}),
									];
								case 5:
									return (_ = R.sent()), [3, 7];
								case 6:
									(_ = A.rects), (R.label = 7);
								case 7:
									(d = _), (R.label = 8);
								case 8:
									(p = (T = tA(d, m, f)).x), (v = T.y), (R.label = 9);
								case 9:
									(b = -1), (R.label = 10);
								case 10:
									return b++, [3, 3];
								case 11:
									return [
										2,
										{
											x: p,
											y: v,
											placement: m,
											strategy: a,
											middlewareData: g,
										},
									];
							}
						});
					})()
				);
			},
			nd = "u" > typeof document ? J.useLayoutEffect : function () {};
		function nh(e, t) {
			if (e === t) return !0;
			if (
				(void 0 === e ? "undefined" : e$(e)) !==
				(void 0 === t ? "undefined" : e$(t))
			)
				return !1;
			if ("function" == typeof e && e.toString() === t.toString()) return !0;
			if (e && t && (void 0 === e ? "undefined" : e$(e)) === "object") {
				if (Array.isArray(e)) {
					if ((n = e.length) !== t.length) return !1;
					for (r = n; 0 != r--; ) if (!nh(e[r], t[r])) return !1;
					return !0;
				}
				if ((n = (o = Object.keys(e)).length) !== Object.keys(t).length)
					return !1;
				for (r = n; 0 != r--; ) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
				for (r = n; 0 != r--; ) {
					var n,
						r,
						o,
						i = o[r];
					if (("_owner" !== i || !e.$$typeof) && !nh(e[i], t[i])) return !1;
				}
				return !0;
			}
			return e != e && t != t;
		}
		function np(e) {
			return "u" < typeof window
				? 1
				: (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
		}
		function nv(e, t) {
			var n = np(e);
			return Math.round(t * n) / n;
		}
		function nm(e) {
			var t = J.useRef(e);
			return (
				nd(function () {
					t.current = e;
				}),
				t
			);
		}
		function ng(e) {
			void 0 === e && (e = {});
			var t = e.placement,
				n = void 0 === t ? "bottom" : t,
				r = e.strategy,
				o = void 0 === r ? "absolute" : r,
				i = e.middleware,
				a = void 0 === i ? [] : i,
				l = e.platform,
				u = e.elements,
				s = void 0 === u ? {} : u,
				c = s.reference,
				f = s.floating,
				d = e.transform,
				h = void 0 === d || d,
				p = e.whileElementsMounted,
				v = e.open,
				m = eu(
					J.useState({
						x: 0,
						y: 0,
						strategy: o,
						placement: n,
						middlewareData: {},
						isPositioned: !1,
					}),
					2,
				),
				g = m[0],
				y = m[1],
				b = eu(J.useState(a), 2),
				w = b[0],
				x = b[1];
			nh(w, a) || x(a);
			var E = eu(J.useState(null), 2),
				S = E[0],
				C = E[1],
				P = eu(J.useState(null), 2),
				A = P[0],
				_ = P[1],
				T = J.useCallback(function (e) {
					e !== I.current && ((I.current = e), C(e));
				}, []),
				R = J.useCallback(function (e) {
					e !== B.current && ((B.current = e), _(e));
				}, []),
				N = c || S,
				O = f || A,
				I = J.useRef(null),
				B = J.useRef(null),
				M = J.useRef(g),
				H = null != p,
				k = nm(p),
				D = nm(l),
				L = nm(v),
				j = J.useCallback(
					function () {
						if (I.current && B.current) {
							var e = { placement: n, strategy: o, middleware: w };
							D.current && (e.platform = D.current),
								nf(I.current, B.current, e).then(function (e) {
									var t = eq(eR({}, e), { isPositioned: !1 !== L.current });
									F.current &&
										!nh(M.current, t) &&
										((M.current = t),
										ez.flushSync(function () {
											y(t);
										}));
								});
						}
					},
					[w, n, o, D, L],
				);
			nd(
				function () {
					!1 === v &&
						M.current.isPositioned &&
						((M.current.isPositioned = !1),
						y(function (e) {
							return eq(eR({}, e), { isPositioned: !1 });
						}));
				},
				[v],
			);
			var F = J.useRef(!1);
			nd(function () {
				return (
					(F.current = !0),
					function () {
						F.current = !1;
					}
				);
			}, []),
				nd(
					function () {
						if ((N && (I.current = N), O && (B.current = O), N && O)) {
							if (k.current) return k.current(N, O, j);
							j();
						}
					},
					[N, O, j, k, H],
				);
			var U = J.useMemo(
					function () {
						return {
							reference: I,
							floating: B,
							setReference: T,
							setFloating: R,
						};
					},
					[T, R],
				),
				G = J.useMemo(
					function () {
						return { reference: N, floating: O };
					},
					[N, O],
				),
				V = J.useMemo(
					function () {
						var e = { position: o, left: 0, top: 0 };
						if (!G.floating) return e;
						var t = nv(G.floating, g.x),
							n = nv(G.floating, g.y);
						return h
							? eR(
									eq(eR({}, e), {
										transform: "translate(" + t + "px, " + n + "px)",
									}),
									np(G.floating) >= 1.5 && { willChange: "transform" },
								)
							: { position: o, left: t, top: n };
					},
					[o, h, G.floating, g.x, g.y],
				);
			return J.useMemo(
				function () {
					return eq(eR({}, g), {
						update: j,
						refs: U,
						elements: G,
						floatingStyles: V,
					});
				},
				[g, j, U, G, V],
			);
		}
		var ny = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = 0),
						{
							name: "offset",
							options: n,
							fn: function (e) {
								return er(function () {
									var t, r, o, i, a, l, u;
									return ef(this, function (s) {
										switch (s.label) {
											case 0:
												var c;
												return (
													(o = e.x),
													(i = e.y),
													(a = e.placement),
													(l = e.middlewareData),
													[
														4,
														((c = n),
														er(function () {
															var t, n, r, o, i, a, l, u, s, f, d, h, p, v;
															return ef(this, function (m) {
																switch (m.label) {
																	case 0:
																		return (
																			(t = e.placement),
																			(n = e.platform),
																			(r = e.elements),
																			[
																				4,
																				null == n.isRTL
																					? void 0
																					: n.isRTL(r.floating),
																			]
																		);
																	case 1:
																		return (
																			(o = m.sent()),
																			(i = td(t)),
																			(a = th(t)),
																			(l = "y" === tg(t)),
																			(u = tN.has(i) ? -1 : 1),
																			(s = o && l ? -1 : 1),
																			(h = (d =
																				"number" == typeof (f = tf(c, e))
																					? {
																							mainAxis: f,
																							crossAxis: 0,
																							alignmentAxis: null,
																						}
																					: {
																							mainAxis: f.mainAxis || 0,
																							crossAxis: f.crossAxis || 0,
																							alignmentAxis: f.alignmentAxis,
																						}).mainAxis),
																			(p = d.crossAxis),
																			(v = d.alignmentAxis),
																			a &&
																				"number" == typeof v &&
																				(p = "end" === a ? -1 * v : v),
																			[
																				2,
																				l
																					? { x: p * s, y: h * u }
																					: { x: h * u, y: p * s },
																			]
																		);
																}
															});
														})()),
													]
												);
											case 1:
												if (
													((u = s.sent()),
													a ===
														(null == (t = l.offset) ? void 0 : t.placement) &&
														null != (r = l.arrow) &&
														r.alignmentOffset)
												)
													return [2, {}];
												return [
													2,
													{
														x: o + u.x,
														y: i + u.y,
														data: eq(eR({}, u), { placement: a }),
													},
												];
										}
									});
								})();
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nb = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = {}),
						{
							name: "shift",
							options: n,
							fn: function (e) {
								return er(function () {
									var t,
										r,
										o,
										i,
										a,
										l,
										u,
										s,
										c,
										f,
										d,
										h,
										p,
										v,
										m,
										g,
										y,
										b,
										w,
										x,
										E,
										S,
										C,
										P,
										A,
										_,
										T,
										R;
									return ef(this, function (N) {
										switch (N.label) {
											case 0:
												return (
													(t = e.x),
													(r = e.y),
													(o = e.placement),
													(l = void 0 === (a = (i = tf(n, e)).mainAxis) || a),
													(s = void 0 !== (u = i.crossAxis) && u),
													(f =
														void 0 === (c = i.limiter)
															? {
																	fn: function (e) {
																		return { x: e.x, y: e.y };
																	},
																}
															: c),
													(d = eQ(i, ["mainAxis", "crossAxis", "limiter"])),
													(h = { x: t, y: r }),
													[4, t_(e, d)]
												);
											case 1:
												return (
													(p = N.sent()),
													(g = h[(m = tp((v = tg(td(o)))))]),
													(y = h[v]),
													l &&
														((b = "y" === m ? "top" : "left"),
														(w = "y" === m ? "bottom" : "right"),
														(x = g + p[b]),
														(E = g - p[w]),
														(g = ti(x, to(g, E)))),
													s &&
														((S = "y" === v ? "top" : "left"),
														(C = "y" === v ? "bottom" : "right"),
														(P = y + p[S]),
														(A = y - p[C]),
														(y = ti(P, to(y, A)))),
													(T = f.fn(
														eq(eR({}, e), (eT((_ = {}), m, g), eT(_, v, y), _)),
													)),
													[
														2,
														eq(eR({}, T), {
															data: {
																x: T.x - t,
																y: T.y - r,
																enabled: (eT((R = {}), m, l), eT(R, v, s), R),
															},
														}),
													]
												);
										}
									});
								})();
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nw = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = {}),
						{
							options: n,
							fn: function (e) {
								var t,
									r = e.x,
									o = e.y,
									i = e.placement,
									a = e.rects,
									l = e.middlewareData,
									u = tf(n, e),
									s = u.offset,
									c = u.mainAxis,
									f = u.crossAxis,
									d = { x: r, y: o },
									h = tg(i),
									p = tp(h),
									v = d[p],
									m = d[h],
									g = tf(void 0 === s ? 0 : s, e),
									y =
										"number" == typeof g
											? { mainAxis: g, crossAxis: 0 }
											: eR({ mainAxis: 0, crossAxis: 0 }, g);
								if (void 0 === c || c) {
									var b = "y" === p ? "height" : "width",
										w = a.reference[p] - a.floating[b] + y.mainAxis,
										x = a.reference[p] + a.reference[b] - y.mainAxis;
									v < w ? (v = w) : v > x && (v = x);
								}
								if (void 0 === f || f) {
									var E,
										S,
										C = "y" === p ? "width" : "height",
										P = tN.has(td(i)),
										A =
											a.reference[h] -
											a.floating[C] +
											((P && (null == (E = l.offset) ? void 0 : E[h])) || 0) +
											(P ? 0 : y.crossAxis),
										_ =
											a.reference[h] +
											a.reference[C] +
											(P ? 0 : (null == (S = l.offset) ? void 0 : S[h]) || 0) -
											(P ? y.crossAxis : 0);
									m < A ? (m = A) : m > _ && (m = _);
								}
								return eT((t = {}), p, v), eT(t, h, m), t;
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nx = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = {}),
						{
							name: "flip",
							options: n,
							fn: function (e) {
								return er(function () {
									var t,
										r,
										o,
										i,
										a,
										l,
										u,
										s,
										c,
										f,
										d,
										h,
										p,
										v,
										m,
										g,
										y,
										b,
										w,
										x,
										E,
										S,
										C,
										P,
										A,
										_,
										T,
										R,
										N,
										O,
										I,
										B,
										M,
										H,
										k,
										D,
										L,
										j,
										F,
										U;
									return ef(this, function (G) {
										var V, z, W, K, X, Y, Z, q, Q, $, J, ee, et, en, er;
										switch (G.label) {
											case 0:
												if (
													((o = e.placement),
													(i = e.middlewareData),
													(a = e.rects),
													(l = e.initialPlacement),
													(u = e.platform),
													(s = e.elements),
													(d = void 0 === (f = (c = tf(n, e)).mainAxis) || f),
													(p = void 0 === (h = c.crossAxis) || h),
													(v = c.fallbackPlacements),
													(g =
														void 0 === (m = c.fallbackStrategy)
															? "bestFit"
															: m),
													(b =
														void 0 === (y = c.fallbackAxisSideDirection)
															? "none"
															: y),
													(x = void 0 === (w = c.flipAlignment) || w),
													(E = eQ(c, [
														"mainAxis",
														"crossAxis",
														"fallbackPlacements",
														"fallbackStrategy",
														"fallbackAxisSideDirection",
														"flipAlignment",
													])),
													null != (t = i.arrow) && t.alignmentOffset)
												)
													return [2, {}];
												return (
													(S = td(o)),
													(C = tg(l)),
													(P = td(l) === l),
													[4, null == u.isRTL ? void 0 : u.isRTL(s.floating)]
												);
											case 1:
												return (
													(A = G.sent()),
													(_ =
														v ||
														(P || !x
															? [tS(l)]
															: ((z = tS((V = l))), [ty(V), z, ty(z)]))),
													(T = "none" !== b),
													!v &&
														T &&
														(R = _).push.apply(
															R,
															ec(
																((W = l),
																(K = x),
																(X = b),
																(Y = A),
																(Z = th(W)),
																(q = (function (e, t, n) {
																	switch (e) {
																		case "top":
																		case "bottom":
																			if (n) return t ? tw : tb;
																			return t ? tb : tw;
																		case "left":
																		case "right":
																			return t ? tx : tE;
																		default:
																			return [];
																	}
																})(td(W), "start" === X, Y)),
																Z &&
																	((q = q.map(function (e) {
																		return e + "-" + Z;
																	})),
																	K && (q = q.concat(q.map(ty)))),
																q),
															),
														),
													(N = [l].concat(ec(_))),
													[4, t_(e, E)]
												);
											case 2:
												if (
													((O = G.sent()),
													(I = []),
													(B =
														(null == (r = i.flip) ? void 0 : r.overflows) ||
														[]),
													d && I.push(O[S]),
													p &&
														((Q = o),
														($ = a),
														void 0 === (J = A) && (J = !1),
														(ee = th(Q)),
														(en = tv((et = tp(tg(Q))))),
														(er =
															"x" === et
																? ee === (J ? "end" : "start")
																	? "right"
																	: "left"
																: "start" === ee
																	? "bottom"
																	: "top"),
														$.reference[en] > $.floating[en] && (er = tS(er)),
														(M = [er, tS(er)]),
														I.push(O[M[0]], O[M[1]])),
													(B = ec(B).concat([{ placement: o, overflows: I }])),
													!I.every(function (e) {
														return e <= 0;
													}))
												) {
													if (
														(L =
															N[
																(D =
																	((null == (H = i.flip) ? void 0 : H.index) ||
																		0) + 1)
															]) &&
														("alignment" !== p ||
															C === tg(L) ||
															B.every(function (e) {
																return (
																	tg(e.placement) !== C || e.overflows[0] > 0
																);
															}))
													)
														return [
															2,
															{
																data: { index: D, overflows: B },
																reset: { placement: L },
															},
														];
													if (
														!(j =
															null ==
															(k = B.filter(function (e) {
																return e.overflows[0] <= 0;
															}).sort(function (e, t) {
																return e.overflows[1] - t.overflows[1];
															})[0])
																? void 0
																: k.placement)
													)
														switch (g) {
															case "bestFit":
																(U =
																	null ==
																	(F = B.filter(function (e) {
																		if (T) {
																			var t = tg(e.placement);
																			return t === C || "y" === t;
																		}
																		return !0;
																	})
																		.map(function (e) {
																			return [
																				e.placement,
																				e.overflows
																					.filter(function (e) {
																						return e > 0;
																					})
																					.reduce(function (e, t) {
																						return e + t;
																					}, 0),
																			];
																		})
																		.sort(function (e, t) {
																			return e[1] - t[1];
																		})[0])
																		? void 0
																		: F[0]) && (j = U);
																break;
															case "initialPlacement":
																j = l;
														}
													if (o !== j) return [2, { reset: { placement: j } }];
												}
												return [2, {}];
										}
									});
								})();
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nE = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = {}),
						{
							name: "size",
							options: n,
							fn: function (e) {
								return er(function () {
									var t,
										r,
										o,
										i,
										a,
										l,
										u,
										s,
										c,
										f,
										d,
										h,
										p,
										v,
										m,
										g,
										y,
										b,
										w,
										x,
										E,
										S,
										C,
										P,
										A,
										_,
										T,
										R,
										N,
										O;
									return ef(this, function (I) {
										switch (I.label) {
											case 0:
												return (
													(o = e.placement),
													(i = e.rects),
													(a = e.platform),
													(l = e.elements),
													(c =
														void 0 === (s = (u = tf(n, e)).apply)
															? function () {}
															: s),
													[4, t_(e, eQ(u, ["apply"]))]
												);
											case 1:
												if (
													((f = I.sent()),
													(d = td(o)),
													(h = th(o)),
													(p = "y" === tg(o)),
													(m = (v = i.floating).width),
													(g = v.height),
													"top" !== d && "bottom" !== d)
												)
													return [3, 3];
												return (
													(y = d),
													[4, null == a.isRTL ? void 0 : a.isRTL(l.floating)]
												);
											case 2:
												return (
													(b =
														h === (I.sent() ? "start" : "end")
															? "left"
															: "right"),
													[3, 4]
												);
											case 3:
												(b = d),
													(y = "end" === h ? "top" : "bottom"),
													(I.label = 4);
											case 4:
												return (
													(w = g - f.top - f.bottom),
													(x = m - f.left - f.right),
													(E = to(g - f[y], w)),
													(S = to(m - f[b], x)),
													(C = !e.middlewareData.shift),
													(P = E),
													(A = S),
													null != (t = e.middlewareData.shift) &&
														t.enabled.x &&
														(A = x),
													null != (r = e.middlewareData.shift) &&
														r.enabled.y &&
														(P = w),
													C &&
														!h &&
														((_ = ti(f.left, 0)),
														(T = ti(f.right, 0)),
														(R = ti(f.top, 0)),
														(N = ti(f.bottom, 0)),
														p
															? (A =
																	m -
																	2 *
																		(0 !== _ || 0 !== T
																			? _ + T
																			: ti(f.left, f.right)))
															: (P =
																	g -
																	2 *
																		(0 !== R || 0 !== N
																			? R + N
																			: ti(f.top, f.bottom)))),
													[
														4,
														c(
															eq(eR({}, e), {
																availableWidth: A,
																availableHeight: P,
															}),
														),
													]
												);
											case 5:
												return I.sent(), [4, a.getDimensions(l.floating)];
											case 6:
												if (((O = I.sent()), m !== O.width || g !== O.height))
													return [2, { reset: { rects: !0 } }];
												return [2, {}];
										}
									});
								})();
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nS = function (e, t) {
				var n;
				return eq(
					eR(
						{},
						(void 0 === (n = e) && (n = {}),
						{
							name: "hide",
							options: n,
							fn: function (e) {
								return er(function () {
									var t, r, o, i, a, l, u;
									return ef(this, function (s) {
										switch (s.label) {
											case 0:
												switch (
													((t = e.rects),
													(i =
														void 0 === (o = (r = tf(n, e)).strategy)
															? "referenceHidden"
															: o),
													(a = eQ(r, ["strategy"])),
													i)
												) {
													case "referenceHidden":
														return [3, 1];
													case "escaped":
														return [3, 3];
												}
												return [3, 5];
											case 1:
												return [
													4,
													t_(e, eq(eR({}, a), { elementContext: "reference" })),
												];
											case 2:
												return [
													2,
													{
														data: {
															referenceHiddenOffsets: (l = tT(
																s.sent(),
																t.reference,
															)),
															referenceHidden: tR(l),
														},
													},
												];
											case 3:
												return [4, t_(e, eq(eR({}, a), { altBoundary: !0 }))];
											case 4:
												return [
													2,
													{
														data: {
															escapedOffsets: (u = tT(s.sent(), t.floating)),
															escaped: tR(u),
														},
													},
												];
											case 5:
												return [2, {}];
											case 6:
												return [2];
										}
									});
								})();
							},
						}),
					),
					{ options: [e, t] },
				);
			},
			nC = function (e, t) {
				return eq(
					eR(
						{},
						{
							name: "arrow",
							options: e,
							fn: function (t) {
								var n = "function" == typeof e ? e(t) : e,
									r = n.element,
									o = n.padding;
								return r && {}.hasOwnProperty.call(r, "current")
									? null != r.current
										? nc({ element: r.current, padding: o }).fn(t)
										: {}
									: r
										? nc({ element: r, padding: o }).fn(t)
										: {};
							},
						},
					),
					{ options: [e, t] },
				);
			};
		function nP(e) {
			var t,
				n,
				r =
					((t = e),
					((n = J.forwardRef(function (e, t) {
						var n = e.children,
							r = eQ(e, ["children"]);
						if (J.isValidElement(n)) {
							var o,
								i,
								a,
								l,
								u,
								s = (u =
									(l =
										null ==
										(i = Object.getOwnPropertyDescriptor((o = n).props, "ref"))
											? void 0
											: i.get) &&
									"isReactWarning" in l &&
									l.isReactWarning)
									? o.ref
									: (u =
												(l =
													null ==
													(a = Object.getOwnPropertyDescriptor(o, "ref"))
														? void 0
														: a.get) &&
												"isReactWarning" in l &&
												l.isReactWarning)
										? o.props.ref
										: o.props.ref || o.ref,
								c = (function (e, t) {
									var n = eR({}, t);
									for (var r in t)
										!(function (r) {
											var o = e[r],
												i = t[r];
											/^on[A-Z]/.test(r)
												? o && i
													? (n[r] = function () {
															for (
																var e = arguments.length, t = Array(e), n = 0;
																n < e;
																n++
															)
																t[n] = arguments[n];
															i.apply(void 0, ec(t)), o.apply(void 0, ec(t));
														})
													: o && (n[r] = o)
												: "style" === r
													? (n[r] = eR({}, o, i))
													: "className" === r &&
														(n[r] = [o, i].filter(Boolean).join(" "));
										})(r);
									return eR({}, e, n);
								})(r, n.props);
							return (
								n.type !== J.Fragment && (c.ref = t ? e2(t, s) : s),
								J.cloneElement(n, c)
							);
						}
						return J.Children.count(n) > 1 ? J.Children.only(null) : null;
					})).displayName = "".concat(t, ".SlotClone")),
					n),
				o = J.forwardRef(function (e, t) {
					var n = e.children,
						o = eQ(e, ["children"]),
						i = J.Children.toArray(n),
						a = i.find(n_);
					if (a) {
						var l = a.props.children,
							u = i.map(function (e) {
								return e !== a
									? e
									: J.Children.count(l) > 1
										? J.Children.only(null)
										: J.isValidElement(l)
											? l.props.children
											: null;
							});
						return (0, Z.jsx)(
							r,
							eq(eR({}, o), {
								ref: t,
								children: J.isValidElement(l)
									? J.cloneElement(l, void 0, u)
									: null,
							}),
						);
					}
					return (0, Z.jsx)(r, eq(eR({}, o), { ref: t, children: n }));
				});
			return (o.displayName = "".concat(e, ".Slot")), o;
		}
		var nA = Symbol("radix.slottable");
		function n_(e) {
			return (
				J.isValidElement(e) &&
				"function" == typeof e.type &&
				"__radixId" in e.type &&
				e.type.__radixId === nA
			);
		}
		var nT = [
				"a",
				"button",
				"div",
				"form",
				"h2",
				"h3",
				"img",
				"input",
				"label",
				"li",
				"nav",
				"ol",
				"p",
				"span",
				"svg",
				"ul",
			].reduce(function (e, t) {
				var n = nP("Primitive.".concat(t)),
					r = J.forwardRef(function (e, r) {
						var o = e.asChild,
							i = eQ(e, ["asChild"]),
							a = o ? n : t;
						return (
							"u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
							(0, Z.jsx)(a, eq(eR({}, i), { ref: r }))
						);
					});
				return (
					(r.displayName = "Primitive.".concat(t)), eq(eR({}, e), eT({}, t, r))
				);
			}, {}),
			nR = J.forwardRef(function (e, t) {
				var n = e.children,
					r = e.width,
					o = e.height,
					i = eQ(e, ["children", "width", "height"]);
				return (0, Z.jsx)(
					nT.svg,
					eq(eR({}, i), {
						ref: t,
						width: void 0 === r ? 10 : r,
						height: void 0 === o ? 5 : o,
						viewBox: "0 0 30 10",
						preserveAspectRatio: "none",
						children: e.asChild
							? n
							: (0, Z.jsx)("polygon", { points: "0,0 30,0 15,10" }),
					}),
				);
			});
		function nN(e) {
			var t = J.useRef(e);
			return (
				J.useEffect(function () {
					t.current = e;
				}),
				J.useMemo(function () {
					return function () {
						for (var e, n = arguments.length, r = Array(n), o = 0; o < n; o++)
							r[o] = arguments[o];
						return null == (e = t.current)
							? void 0
							: e.call.apply(e, [t].concat(ec(r)));
					};
				}, [])
			);
		}
		nR.displayName = "Arrow";
		var nO = "Popper",
			nI = eu(e5(nO), 2),
			nB = nI[0],
			nM = nI[1],
			nH = eu(nB(nO), 2),
			nk = nH[0],
			nD = nH[1],
			nL = function (e) {
				var t = e.__scopePopper,
					n = e.children,
					r = eu(J.useState(null), 2),
					o = r[0],
					i = r[1];
				return (0, Z.jsx)(nk, {
					scope: t,
					anchor: o,
					onAnchorChange: i,
					children: n,
				});
			};
		nL.displayName = nO;
		var nj = "PopperAnchor",
			nF = J.forwardRef(function (e, t) {
				var n = e.__scopePopper,
					r = e.virtualRef,
					o = eQ(e, ["__scopePopper", "virtualRef"]),
					i = nD(nj, n),
					a = J.useRef(null),
					l = e3(t, a);
				return (
					J.useEffect(function () {
						i.onAnchorChange((null == r ? void 0 : r.current) || a.current);
					}),
					r ? null : (0, Z.jsx)(nT.div, eq(eR({}, o), { ref: l }))
				);
			});
		nF.displayName = nj;
		var nU = "PopperContent",
			nG = eu(nB(nU), 2),
			nV = nG[0],
			nz = nG[1],
			nW = J.forwardRef(function (e, t) {
				var n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h = e.__scopePopper,
					p = e.side,
					v = e.sideOffset,
					m = e.align,
					g = void 0 === m ? "center" : m,
					y = e.alignOffset,
					b = e.arrowPadding,
					w = e.avoidCollisions,
					x = void 0 === w || w,
					E = e.collisionBoundary,
					S = void 0 === E ? [] : E,
					C = e.collisionPadding,
					P = void 0 === C ? 0 : C,
					A = e.sticky,
					_ = e.hideWhenDetached,
					T = e.updatePositionStrategy,
					R = void 0 === T ? "optimized" : T,
					N = e.onPlaced,
					O = eQ(e, [
						"__scopePopper",
						"side",
						"sideOffset",
						"align",
						"alignOffset",
						"arrowPadding",
						"avoidCollisions",
						"collisionBoundary",
						"collisionPadding",
						"sticky",
						"hideWhenDetached",
						"updatePositionStrategy",
						"onPlaced",
					]),
					I = nD(nU, h),
					B = eu(J.useState(null), 2),
					M = B[0],
					H = B[1],
					k = e3(t, function (e) {
						return H(e);
					}),
					D = eu(J.useState(null), 2),
					L = D[0],
					j = D[1],
					F =
						((r = (n = eu(J.useState(void 0), 2))[0]),
						(o = n[1]),
						e7(
							function () {
								if (L) {
									o({ width: L.offsetWidth, height: L.offsetHeight });
									var e = new ResizeObserver(function (e) {
										if (Array.isArray(e) && e.length) {
											var t,
												n,
												r = e[0];
											if ("borderBoxSize" in r) {
												var i = r.borderBoxSize,
													a = Array.isArray(i) ? i[0] : i;
												(t = a.inlineSize), (n = a.blockSize);
											} else (t = L.offsetWidth), (n = L.offsetHeight);
											o({ width: t, height: n });
										}
									});
									return (
										e.observe(L, { box: "border-box" }),
										function () {
											return e.unobserve(L);
										}
									);
								}
								o(void 0);
							},
							[L],
						),
						r),
					U = null != (i = null == F ? void 0 : F.width) ? i : 0,
					G = null != (a = null == F ? void 0 : F.height) ? a : 0,
					V =
						"number" == typeof P
							? P
							: eR({ top: 0, right: 0, bottom: 0, left: 0 }, P),
					z = Array.isArray(S) ? S : [S],
					W = z.length > 0,
					K = { padding: V, boundary: z.filter(nZ), altBoundary: W },
					X = ng({
						strategy: "fixed",
						placement:
							(void 0 === p ? "bottom" : p) + ("center" !== g ? "-" + g : ""),
						whileElementsMounted: function () {
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
								t[n] = arguments[n];
							return ns.apply(
								void 0,
								ec(t).concat([{ animationFrame: "always" === R }]),
							);
						},
						elements: { reference: I.anchor },
						middleware: [
							ny({
								mainAxis: (void 0 === v ? 0 : v) + G,
								alignmentAxis: void 0 === y ? 0 : y,
							}),
							x &&
								nb(
									eR(
										{
											mainAxis: !0,
											crossAxis: !1,
											limiter:
												"partial" === (void 0 === A ? "partial" : A)
													? nw()
													: void 0,
										},
										K,
									),
								),
							x && nx(eR({}, K)),
							nE(
								eq(eR({}, K), {
									apply: function (e) {
										var t = e.elements,
											n = e.rects,
											r = e.availableWidth,
											o = e.availableHeight,
											i = n.reference,
											a = i.width,
											l = i.height,
											u = t.floating.style;
										u.setProperty(
											"--radix-popper-available-width",
											"".concat(r, "px"),
										),
											u.setProperty(
												"--radix-popper-available-height",
												"".concat(o, "px"),
											),
											u.setProperty(
												"--radix-popper-anchor-width",
												"".concat(a, "px"),
											),
											u.setProperty(
												"--radix-popper-anchor-height",
												"".concat(l, "px"),
											);
									},
								}),
							),
							L && nC({ element: L, padding: void 0 === b ? 0 : b }),
							nq({ arrowWidth: U, arrowHeight: G }),
							void 0 !== _ && _ && nS(eR({ strategy: "referenceHidden" }, K)),
						],
					}),
					Y = X.refs,
					q = X.floatingStyles,
					Q = X.placement,
					$ = X.isPositioned,
					ee = X.middlewareData,
					et = eu(nQ(Q), 2),
					en = et[0],
					er = et[1],
					eo = nN(N);
				e7(
					function () {
						$ && (null == eo || eo());
					},
					[$, eo],
				);
				var ei = null == (l = ee.arrow) ? void 0 : l.x,
					ea = null == (u = ee.arrow) ? void 0 : u.y,
					el = (null == (s = ee.arrow) ? void 0 : s.centerOffset) !== 0,
					es = eu(J.useState(), 2),
					ef = es[0],
					ed = es[1];
				return (
					e7(
						function () {
							M && ed(window.getComputedStyle(M).zIndex);
						},
						[M],
					),
					(0, Z.jsx)("div", {
						ref: Y.setFloating,
						"data-radix-popper-content-wrapper": "",
						style: eR(
							eq(
								eR({}, q),
								eT(
									{
										transform: $ ? q.transform : "translate(0, -200%)",
										minWidth: "max-content",
										zIndex: ef,
									},
									"--radix-popper-transform-origin",
									[
										null == (c = ee.transformOrigin) ? void 0 : c.x,
										null == (f = ee.transformOrigin) ? void 0 : f.y,
									].join(" "),
								),
							),
							(null == (d = ee.hide) ? void 0 : d.referenceHidden) && {
								visibility: "hidden",
								pointerEvents: "none",
							},
						),
						dir: e.dir,
						children: (0, Z.jsx)(nV, {
							scope: h,
							placedSide: en,
							onArrowChange: j,
							arrowX: ei,
							arrowY: ea,
							shouldHideArrow: el,
							children: (0, Z.jsx)(
								nT.div,
								eq(eR({ "data-side": en, "data-align": er }, O), {
									ref: k,
									style: eq(eR({}, O.style), {
										animation: $ ? void 0 : "none",
									}),
								}),
							),
						}),
					})
				);
			});
		nW.displayName = nU;
		var nK = "PopperArrow",
			nX = { top: "bottom", right: "left", bottom: "top", left: "right" },
			nY = J.forwardRef(function (e, t) {
				var n,
					r = e.__scopePopper,
					o = eQ(e, ["__scopePopper"]),
					i = nz(nK, r),
					a = nX[i.placedSide];
				return (0, Z.jsx)("span", {
					ref: i.onArrowChange,
					style:
						(eT(
							(n = { position: "absolute", left: i.arrowX, top: i.arrowY }),
							a,
							0,
						),
						eT(
							n,
							"transformOrigin",
							{ top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[
								i.placedSide
							],
						),
						eT(
							n,
							"transform",
							{
								top: "translateY(100%)",
								right: "translateY(50%) rotate(90deg) translateX(-50%)",
								bottom: "rotate(180deg)",
								left: "translateY(50%) rotate(-90deg) translateX(50%)",
							}[i.placedSide],
						),
						eT(n, "visibility", i.shouldHideArrow ? "hidden" : void 0),
						n),
					children: (0, Z.jsx)(
						nR,
						eq(eR({}, o), {
							ref: t,
							style: eq(eR({}, o.style), { display: "block" }),
						}),
					),
				});
			});
		function nZ(e) {
			return null !== e;
		}
		nY.displayName = nK;
		var nq = function (e) {
			return {
				name: "transformOrigin",
				options: e,
				fn: function (t) {
					var n,
						r,
						o,
						i,
						a,
						l = t.placement,
						u = t.rects,
						s = t.middlewareData,
						c = (null == (o = s.arrow) ? void 0 : o.centerOffset) !== 0,
						f = c ? 0 : e.arrowWidth,
						d = c ? 0 : e.arrowHeight,
						h = eu(nQ(l), 2),
						p = h[0],
						v = { start: "0%", center: "50%", end: "100%" }[h[1]],
						m =
							(null != (n = null == (i = s.arrow) ? void 0 : i.x) ? n : 0) +
							f / 2,
						g =
							(null != (r = null == (a = s.arrow) ? void 0 : a.y) ? r : 0) +
							d / 2,
						y = "",
						b = "";
					return (
						"bottom" === p
							? ((y = c ? v : "".concat(m, "px")), (b = "".concat(-d, "px")))
							: "top" === p
								? ((y = c ? v : "".concat(m, "px")),
									(b = "".concat(u.floating.height + d, "px")))
								: "right" === p
									? ((y = "".concat(-d, "px")),
										(b = c ? v : "".concat(g, "px")))
									: "left" === p &&
										((y = "".concat(u.floating.width + d, "px")),
										(b = c ? v : "".concat(g, "px"))),
						{ data: { x: y, y: b } }
					);
				},
			};
		};
		function nQ(e) {
			var t = eu(e.split("-"), 2),
				n = t[0],
				r = t[1];
			return [n, void 0 === r ? "center" : r];
		}
		var n$ = J.forwardRef(function (e, t) {
			var n,
				r,
				o = e.container,
				i = eQ(e, ["container"]),
				a = eu(J.useState(!1), 2),
				l = a[0],
				u = a[1];
			e7(function () {
				return u(!0);
			}, []);
			var s =
				o ||
				(l &&
					(null == (r = globalThis) || null == (n = r.document)
						? void 0
						: n.body));
			return s
				? eW().createPortal((0, Z.jsx)(nT.div, eq(eR({}, i), { ref: t })), s)
				: null;
		});
		n$.displayName = "Portal";
		var nJ = function (e) {
			var t,
				n,
				r,
				o,
				i,
				a,
				l,
				u,
				s,
				c,
				f,
				d,
				h,
				p,
				v,
				m,
				g,
				y = e.present,
				b = e.children,
				w =
					((t = y),
					(i = (o = eu(J.useState(), 2))[0]),
					(a = o[1]),
					(l = J.useRef({})),
					(u = J.useRef(t)),
					(s = J.useRef("none")),
					(f = (c = eu(
						((n = t ? "mounted" : "unmounted"),
						(r = {
							mounted: {
								UNMOUNT: "unmounted",
								ANIMATION_OUT: "unmountSuspended",
							},
							unmountSuspended: {
								MOUNT: "mounted",
								ANIMATION_END: "unmounted",
							},
							unmounted: { MOUNT: "mounted" },
						}),
						J.useReducer(function (e, t) {
							var n = r[e][t];
							return null != n ? n : e;
						}, n)),
						2,
					))[0]),
					(d = c[1]),
					J.useEffect(
						function () {
							var e = n0(l.current);
							s.current = "mounted" === f ? e : "none";
						},
						[f],
					),
					e7(
						function () {
							var e = l.current,
								n = u.current;
							if (n !== t) {
								var r = s.current,
									o = n0(e);
								t
									? d("MOUNT")
									: "none" === o || (null == e ? void 0 : e.display) === "none"
										? d("UNMOUNT")
										: n && r !== o
											? d("ANIMATION_OUT")
											: d("UNMOUNT"),
									(u.current = t);
							}
						},
						[t, d],
					),
					e7(
						function () {
							if (i) {
								var e,
									t,
									n = null != (e = i.ownerDocument.defaultView) ? e : window,
									r = function (e) {
										var r = n0(l.current).includes(e.animationName);
										if (
											e.target === i &&
											r &&
											(d("ANIMATION_END"), !u.current)
										) {
											var o = i.style.animationFillMode;
											(i.style.animationFillMode = "forwards"),
												(t = n.setTimeout(function () {
													"forwards" === i.style.animationFillMode &&
														(i.style.animationFillMode = o);
												}));
										}
									},
									o = function (e) {
										e.target === i && (s.current = n0(l.current));
									};
								return (
									i.addEventListener("animationstart", o),
									i.addEventListener("animationcancel", r),
									i.addEventListener("animationend", r),
									function () {
										n.clearTimeout(t),
											i.removeEventListener("animationstart", o),
											i.removeEventListener("animationcancel", r),
											i.removeEventListener("animationend", r);
									}
								);
							}
							d("ANIMATION_END");
						},
						[i, d],
					),
					{
						isPresent: ["mounted", "unmountSuspended"].includes(f),
						ref: J.useCallback(function (e) {
							e && (l.current = getComputedStyle(e)), a(e);
						}, []),
					}),
				x =
					"function" == typeof b
						? b({ present: w.isPresent })
						: J.Children.only(b),
				E = e3(
					w.ref,
					(g =
						(m =
							null ==
							(p = Object.getOwnPropertyDescriptor((h = x).props, "ref"))
								? void 0
								: p.get) &&
						"isReactWarning" in m &&
						m.isReactWarning)
						? h.ref
						: (g =
									(m =
										null == (v = Object.getOwnPropertyDescriptor(h, "ref"))
											? void 0
											: v.get) &&
									"isReactWarning" in m &&
									m.isReactWarning)
							? h.props.ref
							: h.props.ref || h.ref,
				);
			return "function" == typeof b || w.isPresent
				? J.cloneElement(x, { ref: E })
				: null;
		};
		function n0(e) {
			return (null == e ? void 0 : e.animationName) || "none";
		}
		function n1(e) {
			var t,
				n,
				r,
				o,
				i,
				a,
				l,
				u = e.prop,
				s = e.defaultProp,
				c = e.onChange,
				f = void 0 === c ? function () {} : c,
				d = eu(
					((n = (t = { defaultProp: s, onChange: f }).defaultProp),
					(r = t.onChange),
					(i = eu((o = J.useState(n)), 1)[0]),
					(a = J.useRef(i)),
					(l = nN(r)),
					J.useEffect(
						function () {
							a.current !== i && (l(i), (a.current = i));
						},
						[i, a, l],
					),
					o),
					2,
				),
				h = d[0],
				p = d[1],
				v = void 0 !== u,
				m = v ? u : h,
				g = nN(f);
			return [
				m,
				J.useCallback(
					function (e) {
						if (v) {
							var t = "function" == typeof e ? e(u) : e;
							t !== u && g(t);
						} else p(e);
					},
					[v, u, p, g],
				),
			];
		}
		nJ.displayName = "Presence";
		var n2 = new WeakMap(),
			n3 = new WeakMap(),
			n5 = {},
			n4 = 0,
			n6 = function (e) {
				return e && (e.host || n6(e.parentNode));
			},
			n8 = function (e, t, n, r) {
				var o = (Array.isArray(e) ? e : [e])
					.map(function (e) {
						if (t.contains(e)) return e;
						var n = n6(e);
						return n && t.contains(n)
							? n
							: (console.error(
									"aria-hidden",
									e,
									"in not contained inside",
									t,
									". Doing nothing",
								),
								null);
					})
					.filter(function (e) {
						return !!e;
					});
				n5[n] || (n5[n] = new WeakMap());
				var i = n5[n],
					a = [],
					l = new Set(),
					u = new Set(o),
					s = function (e) {
						!e || l.has(e) || (l.add(e), s(e.parentNode));
					};
				o.forEach(s);
				var c = function (e) {
					!e ||
						u.has(e) ||
						Array.prototype.forEach.call(e.children, function (e) {
							if (l.has(e)) c(e);
							else
								try {
									var t = e.getAttribute(r),
										o = null !== t && "false" !== t,
										u = (n2.get(e) || 0) + 1,
										s = (i.get(e) || 0) + 1;
									n2.set(e, u),
										i.set(e, s),
										a.push(e),
										1 === u && o && n3.set(e, !0),
										1 === s && e.setAttribute(n, "true"),
										o || e.setAttribute(r, "true");
								} catch (t) {
									console.error("aria-hidden: cannot operate on ", e, t);
								}
						});
				};
				return (
					c(t),
					l.clear(),
					n4++,
					function () {
						a.forEach(function (e) {
							var t = n2.get(e) - 1,
								o = i.get(e) - 1;
							n2.set(e, t),
								i.set(e, o),
								t || (n3.has(e) || e.removeAttribute(r), n3.delete(e)),
								o || e.removeAttribute(n);
						}),
							--n4 ||
								((n2 = new WeakMap()),
								(n2 = new WeakMap()),
								(n3 = new WeakMap()),
								(n5 = {}));
					}
				);
			},
			n9 = function (e, t, n) {
				void 0 === n && (n = "data-aria-hidden");
				var r = Array.from(Array.isArray(e) ? e : [e]),
					o =
						t ||
						("u" < typeof document
							? null
							: (Array.isArray(e) ? e[0] : e).ownerDocument.body);
				return o
					? (r.push.apply(
							r,
							Array.from(o.querySelectorAll("[aria-live], script")),
						),
						n8(r, o, n, "aria-hidden"))
					: function () {
							return null;
						};
			},
			n7 = function () {
				return (n7 =
					Object.assign ||
					function (e) {
						for (var t, n = 1, r = arguments.length; n < r; n++)
							for (var o in (t = arguments[n]))
								Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
						return e;
					}).apply(this, arguments);
			};
		function re(e, t) {
			var n = {};
			for (var r in e)
				Object.prototype.hasOwnProperty.call(e, r) &&
					0 > t.indexOf(r) &&
					(n[r] = e[r]);
			if (null != e && "function" == typeof Object.getOwnPropertySymbols)
				for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
					0 > t.indexOf(r[o]) &&
						Object.prototype.propertyIsEnumerable.call(e, r[o]) &&
						(n[r[o]] = e[r[o]]);
			return n;
		}
		var rt = "right-scroll-bar-position",
			rn = "width-before-scroll-bar";
		function rr(e, t) {
			return "function" == typeof e ? e(t) : e && (e.current = t), e;
		}
		var ro = "u" > typeof window ? J.useLayoutEffect : J.useEffect,
			ri = new WeakMap(),
			ra =
				(void 0 === t && (t = {}),
				((void 0 === n &&
					(n = function (e) {
						return e;
					}),
				(r = []),
				(o = !1),
				(i = {
					read: function () {
						if (o)
							throw Error(
								"Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
							);
						return r.length ? r[r.length - 1] : null;
					},
					useMedium: function (e) {
						var t = n(e, o);
						return (
							r.push(t),
							function () {
								r = r.filter(function (e) {
									return e !== t;
								});
							}
						);
					},
					assignSyncMedium: function (e) {
						for (o = !0; r.length; ) {
							var t = r;
							(r = []), t.forEach(e);
						}
						r = {
							push: function (t) {
								return e(t);
							},
							filter: function () {
								return r;
							},
						};
					},
					assignMedium: function (e) {
						o = !0;
						var t = [];
						if (r.length) {
							var n = r;
							(r = []), n.forEach(e), (t = r);
						}
						var i = function () {
								var n = t;
								(t = []), n.forEach(e);
							},
							a = function () {
								return Promise.resolve().then(i);
							};
						a(),
							(r = {
								push: function (e) {
									t.push(e), a();
								},
								filter: function (e) {
									return (t = t.filter(e)), r;
								},
							});
					},
				})).options = n7({ async: !0, ssr: !1 }, t)),
				i),
			rl = function () {},
			ru = J.forwardRef(function (e, t) {
				var n,
					r,
					o,
					i,
					a = J.useRef(null),
					l = J.useState({
						onScrollCapture: rl,
						onWheelCapture: rl,
						onTouchMoveCapture: rl,
					}),
					u = l[0],
					s = l[1],
					c = e.forwardProps,
					f = e.children,
					d = e.className,
					h = e.removeScrollBar,
					p = e.enabled,
					v = e.shards,
					m = e.sideCar,
					g = e.noRelative,
					y = e.noIsolation,
					b = e.inert,
					w = e.allowPinchZoom,
					x = e.as,
					E = e.gapMode,
					S = re(e, [
						"forwardProps",
						"children",
						"className",
						"removeScrollBar",
						"enabled",
						"shards",
						"sideCar",
						"noRelative",
						"noIsolation",
						"inert",
						"allowPinchZoom",
						"as",
						"gapMode",
					]),
					C =
						((n = [a, t]),
						(r = function (e) {
							return n.forEach(function (t) {
								return rr(t, e);
							});
						}),
						((o = (0, J.useState)(function () {
							return {
								value: null,
								callback: r,
								facade: {
									get current() {
										return o.value;
									},
									set current(value) {
										var e = o.value;
										e !== value && ((o.value = value), o.callback(value, e));
									},
								},
							};
						})[0]).callback = r),
						(i = o.facade),
						ro(
							function () {
								var e = ri.get(i);
								if (e) {
									var t = new Set(e),
										r = new Set(n),
										o = i.current;
									t.forEach(function (e) {
										r.has(e) || rr(e, null);
									}),
										r.forEach(function (e) {
											t.has(e) || rr(e, o);
										});
								}
								ri.set(i, n);
							},
							[n],
						),
						i),
					P = n7(n7({}, S), u);
				return J.createElement(
					J.Fragment,
					null,
					p &&
						J.createElement(m, {
							sideCar: ra,
							removeScrollBar: h,
							shards: v,
							noRelative: g,
							noIsolation: y,
							inert: b,
							setCallbacks: s,
							allowPinchZoom: !!w,
							lockRef: a,
							gapMode: E,
						}),
					c
						? J.cloneElement(J.Children.only(f), n7(n7({}, P), { ref: C }))
						: J.createElement(
								void 0 === x ? "div" : x,
								n7({}, P, { className: d, ref: C }),
								f,
							),
				);
			});
		(ru.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
			(ru.classNames = { fullWidth: rn, zeroRight: rt });
		var rs = function (e) {
			var t = e.sideCar,
				n = re(e, ["sideCar"]);
			if (!t)
				throw Error(
					"Sidecar: please provide `sideCar` property to import the right car",
				);
			var r = t.read();
			if (!r) throw Error("Sidecar medium not found");
			return J.createElement(r, n7({}, n));
		};
		rs.isSideCarExport = !0;
		var rc = function () {
				var e = 0,
					t = null;
				return {
					add: function (n) {
						if (
							0 == e &&
							(t = (function () {
								if (!document) return null;
								var e = document.createElement("style");
								e.type = "text/css";
								var t = G || Y.nc;
								return t && e.setAttribute("nonce", t), e;
							})())
						) {
							var r, o;
							(r = t).styleSheet
								? (r.styleSheet.cssText = n)
								: r.appendChild(document.createTextNode(n)),
								(o = t),
								(
									document.head || document.getElementsByTagName("head")[0]
								).appendChild(o);
						}
						e++;
					},
					remove: function () {
						--e ||
							!t ||
							(t.parentNode && t.parentNode.removeChild(t), (t = null));
					},
				};
			},
			rf = function () {
				var e = rc();
				return function (t, n) {
					J.useEffect(
						function () {
							return (
								e.add(t),
								function () {
									e.remove();
								}
							);
						},
						[t && n],
					);
				};
			},
			rd = function () {
				var e = rf();
				return function (t) {
					return e(t.styles, t.dynamic), null;
				};
			},
			rh = { left: 0, top: 0, right: 0, gap: 0 },
			rp = function (e) {
				return parseInt(e || "", 10) || 0;
			},
			rv = function (e) {
				var t = window.getComputedStyle(document.body),
					n = t["padding" === e ? "paddingLeft" : "marginLeft"],
					r = t["padding" === e ? "paddingTop" : "marginTop"],
					o = t["padding" === e ? "paddingRight" : "marginRight"];
				return [rp(n), rp(r), rp(o)];
			},
			rm = function (e) {
				if ((void 0 === e && (e = "margin"), "u" < typeof window)) return rh;
				var t = rv(e),
					n = document.documentElement.clientWidth,
					r = window.innerWidth;
				return {
					left: t[0],
					top: t[1],
					right: t[2],
					gap: Math.max(0, r - n + t[2] - t[0]),
				};
			},
			rg = rd(),
			ry = "data-scroll-locked",
			rb = function (e, t, n, r) {
				var o = e.left,
					i = e.top,
					a = e.right,
					l = e.gap;
				return (
					void 0 === n && (n = "margin"),
					"\n  ."
						.concat("with-scroll-bars-hidden", " {\n   overflow: hidden ")
						.concat(r, ";\n   padding-right: ")
						.concat(l, "px ")
						.concat(r, ";\n  }\n  body[")
						.concat(ry, "] {\n    overflow: hidden ")
						.concat(r, ";\n    overscroll-behavior: contain;\n    ")
						.concat(
							[
								t && "position: relative ".concat(r, ";"),
								"margin" === n &&
									"\n    padding-left: "
										.concat(o, "px;\n    padding-top: ")
										.concat(i, "px;\n    padding-right: ")
										.concat(
											a,
											"px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ",
										)
										.concat(l, "px ")
										.concat(r, ";\n    "),
								"padding" === n &&
									"padding-right: ".concat(l, "px ").concat(r, ";"),
							]
								.filter(Boolean)
								.join(""),
							"\n  }\n  \n  .",
						)
						.concat(rt, " {\n    right: ")
						.concat(l, "px ")
						.concat(r, ";\n  }\n  \n  .")
						.concat(rn, " {\n    margin-right: ")
						.concat(l, "px ")
						.concat(r, ";\n  }\n  \n  .")
						.concat(rt, " .")
						.concat(rt, " {\n    right: 0 ")
						.concat(r, ";\n  }\n  \n  .")
						.concat(rn, " .")
						.concat(rn, " {\n    margin-right: 0 ")
						.concat(r, ";\n  }\n  \n  body[")
						.concat(ry, "] {\n    ")
						.concat("--removed-body-scroll-bar-size", ": ")
						.concat(l, "px;\n  }\n")
				);
			},
			rw = function () {
				var e = parseInt(document.body.getAttribute(ry) || "0", 10);
				return isFinite(e) ? e : 0;
			},
			rx = function () {
				J.useEffect(function () {
					return (
						document.body.setAttribute(ry, (rw() + 1).toString()),
						function () {
							var e = rw() - 1;
							e <= 0
								? document.body.removeAttribute(ry)
								: document.body.setAttribute(ry, e.toString());
						}
					);
				}, []);
			},
			rE = function (e) {
				var t = e.noRelative,
					n = e.noImportant,
					r = e.gapMode,
					o = void 0 === r ? "margin" : r;
				rx();
				var i = J.useMemo(
					function () {
						return rm(o);
					},
					[o],
				);
				return J.createElement(rg, {
					styles: rb(i, !t, o, n ? "" : "!important"),
				});
			},
			rS = !1;
		if ("u" > typeof window)
			try {
				var rC = Object.defineProperty({}, "passive", {
					get: function () {
						return (rS = !0), !0;
					},
				});
				window.addEventListener("test", rC, rC),
					window.removeEventListener("test", rC, rC);
			} catch (e) {
				rS = !1;
			}
		var rP = !!rS && { passive: !1 },
			rA = function (e, t) {
				if (!tO(e, Element)) return !1;
				var n = window.getComputedStyle(e);
				return (
					"hidden" !== n[t] &&
					(n.overflowY !== n.overflowX ||
						"TEXTAREA" === e.tagName ||
						"visible" !== n[t])
				);
			},
			r_ = function (e, t) {
				var n = t.ownerDocument,
					r = t;
				do {
					if (
						("u" > typeof ShadowRoot && tO(r, ShadowRoot) && (r = r.host),
						rT(e, r))
					) {
						var o = rR(e, r);
						if (o[1] > o[2]) return !0;
					}
					r = r.parentNode;
				} while (r && r !== n.body);
				return !1;
			},
			rT = function (e, t) {
				return "v" === e ? rA(t, "overflowY") : rA(t, "overflowX");
			},
			rR = function (e, t) {
				return "v" === e
					? [t.scrollTop, t.scrollHeight, t.clientHeight]
					: [t.scrollLeft, t.scrollWidth, t.clientWidth];
			},
			rN = function (e, t, n, r, o) {
				var i,
					a =
						((i = window.getComputedStyle(t).direction),
						"h" === e && "rtl" === i ? -1 : 1),
					l = a * r,
					u = n.target,
					s = t.contains(u),
					c = !1,
					f = l > 0,
					d = 0,
					h = 0;
				do {
					if (!u) break;
					var p = rR(e, u),
						v = p[0],
						m = p[1] - p[2] - a * v;
					(v || m) && rT(e, u) && ((d += m), (h += v));
					var g = u.parentNode;
					u = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
				} while (
					(!s && u !== document.body) ||
					(s && (t.contains(u) || t === u))
				);
				return (
					f && ((o && 1 > Math.abs(d)) || (!o && l > d))
						? (c = !0)
						: !f && ((o && 1 > Math.abs(h)) || (!o && -l > h)) && (c = !0),
					c
				);
			},
			rO = function (e) {
				return "changedTouches" in e
					? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
					: [0, 0];
			},
			rI = function (e) {
				return [e.deltaX, e.deltaY];
			},
			rB = function (e) {
				return e && "current" in e ? e.current : e;
			},
			rM = 0,
			rH = [],
			rk =
				((a = function (e) {
					var t = J.useRef([]),
						n = J.useRef([0, 0]),
						r = J.useRef(),
						o = J.useState(rM++)[0],
						i = J.useState(rd)[0],
						a = J.useRef(e);
					J.useEffect(
						function () {
							a.current = e;
						},
						[e],
					),
						J.useEffect(
							function () {
								if (e.inert) {
									document.body.classList.add("block-interactivity-".concat(o));
									var t = (function (e, t, n) {
										if (n || 2 == arguments.length)
											for (var r, o = 0, i = t.length; o < i; o++)
												(!r && o in t) ||
													(r || (r = Array.prototype.slice.call(t, 0, o)),
													(r[o] = t[o]));
										return e.concat(r || Array.prototype.slice.call(t));
									})([e.lockRef.current], (e.shards || []).map(rB), !0).filter(
										Boolean,
									);
									return (
										t.forEach(function (e) {
											return e.classList.add("allow-interactivity-".concat(o));
										}),
										function () {
											document.body.classList.remove(
												"block-interactivity-".concat(o),
											),
												t.forEach(function (e) {
													return e.classList.remove(
														"allow-interactivity-".concat(o),
													);
												});
										}
									);
								}
							},
							[e.inert, e.lockRef.current, e.shards],
						);
					var l = J.useCallback(function (e, t) {
							if (
								("touches" in e && 2 === e.touches.length) ||
								("wheel" === e.type && e.ctrlKey)
							)
								return !a.current.allowPinchZoom;
							var o,
								i = rO(e),
								l = n.current,
								u = "deltaX" in e ? e.deltaX : l[0] - i[0],
								s = "deltaY" in e ? e.deltaY : l[1] - i[1],
								c = e.target,
								f = Math.abs(u) > Math.abs(s) ? "h" : "v";
							if ("touches" in e && "h" === f && "range" === c.type) return !1;
							var d = r_(f, c);
							if (!d) return !0;
							if (
								(d ? (o = f) : ((o = "v" === f ? "h" : "v"), (d = r_(f, c))),
								!d)
							)
								return !1;
							if (
								(!r.current &&
									"changedTouches" in e &&
									(u || s) &&
									(r.current = o),
								!o)
							)
								return !0;
							var h = r.current || o;
							return rN(h, t, e, "h" === h ? u : s, !0);
						}, []),
						u = J.useCallback(function (e) {
							if (rH.length && rH[rH.length - 1] === i) {
								var n = "deltaY" in e ? rI(e) : rO(e),
									r = t.current.filter(function (t) {
										var r;
										return (
											t.name === e.type &&
											(t.target === e.target || e.target === t.shadowParent) &&
											((r = t.delta), r[0] === n[0] && r[1] === n[1])
										);
									})[0];
								if (r && r.should) {
									e.cancelable && e.preventDefault();
									return;
								}
								if (!r) {
									var o = (a.current.shards || [])
										.map(rB)
										.filter(Boolean)
										.filter(function (t) {
											return t.contains(e.target);
										});
									(o.length > 0 ? l(e, o[0]) : !a.current.noIsolation) &&
										e.cancelable &&
										e.preventDefault();
								}
							}
						}, []),
						s = J.useCallback(function (e, n, r, o) {
							var i = {
								name: e,
								delta: n,
								target: r,
								should: o,
								shadowParent: (function (e) {
									for (var t = null; null !== e; )
										tO(e, ShadowRoot) && ((t = e.host), (e = e.host)),
											(e = e.parentNode);
									return t;
								})(r),
							};
							t.current.push(i),
								setTimeout(function () {
									t.current = t.current.filter(function (e) {
										return e !== i;
									});
								}, 1);
						}, []),
						c = J.useCallback(function (e) {
							(n.current = rO(e)), (r.current = void 0);
						}, []),
						f = J.useCallback(function (t) {
							s(t.type, rI(t), t.target, l(t, e.lockRef.current));
						}, []),
						d = J.useCallback(function (t) {
							s(t.type, rO(t), t.target, l(t, e.lockRef.current));
						}, []);
					J.useEffect(function () {
						return (
							rH.push(i),
							e.setCallbacks({
								onScrollCapture: f,
								onWheelCapture: f,
								onTouchMoveCapture: d,
							}),
							document.addEventListener("wheel", u, rP),
							document.addEventListener("touchmove", u, rP),
							document.addEventListener("touchstart", c, rP),
							function () {
								(rH = rH.filter(function (e) {
									return e !== i;
								})),
									document.removeEventListener("wheel", u, rP),
									document.removeEventListener("touchmove", u, rP),
									document.removeEventListener("touchstart", c, rP);
							}
						);
					}, []);
					var h = e.removeScrollBar,
						p = e.inert;
					return J.createElement(
						J.Fragment,
						null,
						p
							? J.createElement(i, {
									styles: "\n  .block-interactivity-"
										.concat(
											o,
											" {pointer-events: none;}\n  .allow-interactivity-",
										)
										.concat(o, " {pointer-events: all;}\n"),
								})
							: null,
						h
							? J.createElement(rE, {
									noRelative: e.noRelative,
									gapMode: e.gapMode,
								})
							: null,
					);
				}),
				ra.useMedium(a),
				rs),
			rD = J.forwardRef(function (e, t) {
				return J.createElement(ru, n7({}, e, { ref: t, sideCar: rk }));
			});
		rD.classNames = ru.classNames;
		var rL = "Popover",
			rj = eu(e5(rL, [nM]), 2),
			rF = rj[0];
		rj[1];
		var rU = nM(),
			rG = eu(rF(rL), 2),
			rV = rG[0],
			rz = rG[1],
			rW = function (e) {
				var t = e.__scopePopover,
					n = e.children,
					r = e.open,
					o = e.defaultOpen,
					i = e.onOpenChange,
					a = e.modal,
					l = rU(t),
					u = J.useRef(null),
					s = eu(J.useState(!1), 2),
					c = s[0],
					f = s[1],
					d = eu(n1({ prop: r, defaultProp: o, onChange: i }), 2),
					h = d[0],
					p = d[1];
				return (0, Z.jsx)(
					nL,
					eq(eR({}, l), {
						children: (0, Z.jsx)(rV, {
							scope: t,
							contentId: tn(),
							triggerRef: u,
							open: void 0 !== h && h,
							onOpenChange: p,
							onOpenToggle: J.useCallback(
								function () {
									return p(function (e) {
										return !e;
									});
								},
								[p],
							),
							hasCustomAnchor: c,
							onCustomAnchorAdd: J.useCallback(function () {
								return f(!0);
							}, []),
							onCustomAnchorRemove: J.useCallback(function () {
								return f(!1);
							}, []),
							modal: void 0 !== a && a,
							children: n,
						}),
					}),
				);
			};
		rW.displayName = rL;
		var rK = "PopoverAnchor";
		J.forwardRef(function (e, t) {
			var n = e.__scopePopover,
				r = eQ(e, ["__scopePopover"]),
				o = rz(rK, n),
				i = rU(n),
				a = o.onCustomAnchorAdd,
				l = o.onCustomAnchorRemove;
			return (
				J.useEffect(
					function () {
						return (
							a(),
							function () {
								return l();
							}
						);
					},
					[a, l],
				),
				(0, Z.jsx)(nF, eq(eR({}, i, r), { ref: t }))
			);
		}).displayName = rK;
		var rX = "PopoverTrigger",
			rY = J.forwardRef(function (e, t) {
				var n = e.__scopePopover,
					r = eQ(e, ["__scopePopover"]),
					o = rz(rX, n),
					i = rU(n),
					a = e3(t, o.triggerRef),
					l = (0, Z.jsx)(
						nT.button,
						eq(
							eR(
								{
									type: "button",
									"aria-haspopup": "dialog",
									"aria-expanded": o.open,
									"aria-controls": o.contentId,
									"data-state": r8(o.open),
								},
								r,
							),
							{ ref: a, onClick: e0(e.onClick, o.onOpenToggle) },
						),
					);
				return o.hasCustomAnchor
					? l
					: (0, Z.jsx)(nF, eq(eR({ asChild: !0 }, i), { children: l }));
			});
		rY.displayName = rX;
		var rZ = "PopoverPortal",
			rq = eu(rF(rZ, { forceMount: void 0 }), 2),
			rQ = rq[0],
			r$ = rq[1],
			rJ = function (e) {
				var t = e.__scopePopover,
					n = e.forceMount,
					r = e.children,
					o = e.container,
					i = rz(rZ, t);
				return (0, Z.jsx)(rQ, {
					scope: t,
					forceMount: n,
					children: (0, Z.jsx)(nJ, {
						present: n || i.open,
						children: (0, Z.jsx)(n$, {
							asChild: !0,
							container: o,
							children: r,
						}),
					}),
				});
			};
		rJ.displayName = rZ;
		var r0 = "PopoverContent",
			r1 = J.forwardRef(function (e, t) {
				var n = r$(r0, e.__scopePopover),
					r = e.forceMount,
					o = void 0 === r ? n.forceMount : r,
					i = eQ(e, ["forceMount"]),
					a = rz(r0, e.__scopePopover);
				return (0, Z.jsx)(nJ, {
					present: o || a.open,
					children: a.modal
						? (0, Z.jsx)(r3, eq(eR({}, i), { ref: t }))
						: (0, Z.jsx)(r5, eq(eR({}, i), { ref: t })),
				});
			});
		r1.displayName = r0;
		var r2 = nP("PopoverContent.RemoveScroll"),
			r3 = J.forwardRef(function (e, t) {
				var n = rz(r0, e.__scopePopover),
					r = J.useRef(null),
					o = e3(t, r),
					i = J.useRef(!1);
				return (
					J.useEffect(function () {
						var e = r.current;
						if (e) return n9(e);
					}, []),
					(0, Z.jsx)(rD, {
						as: r2,
						allowPinchZoom: !0,
						children: (0, Z.jsx)(
							r4,
							eq(eR({}, e), {
								ref: o,
								trapFocus: n.open,
								disableOutsidePointerEvents: !0,
								onCloseAutoFocus: e0(e.onCloseAutoFocus, function (e) {
									var t;
									e.preventDefault(),
										i.current ||
											null == (t = n.triggerRef.current) ||
											t.focus();
								}),
								onPointerDownOutside: e0(
									e.onPointerDownOutside,
									function (e) {
										var t = e.detail.originalEvent,
											n = 0 === t.button && !0 === t.ctrlKey;
										i.current = 2 === t.button || n;
									},
									{ checkForDefaultPrevented: !1 },
								),
								onFocusOutside: e0(
									e.onFocusOutside,
									function (e) {
										return e.preventDefault();
									},
									{ checkForDefaultPrevented: !1 },
								),
							}),
						),
					})
				);
			}),
			r5 = J.forwardRef(function (e, t) {
				var n = rz(r0, e.__scopePopover),
					r = J.useRef(!1),
					o = J.useRef(!1);
				return (0, Z.jsx)(
					r4,
					eq(eR({}, e), {
						ref: t,
						trapFocus: !1,
						disableOutsidePointerEvents: !1,
						onCloseAutoFocus: function (t) {
							var i, a;
							null == (i = e.onCloseAutoFocus) || i.call(e, t),
								t.defaultPrevented ||
									(r.current || null == (a = n.triggerRef.current) || a.focus(),
									t.preventDefault()),
								(r.current = !1),
								(o.current = !1);
						},
						onInteractOutside: function (t) {
							null == (i = e.onInteractOutside) || i.call(e, t),
								t.defaultPrevented ||
									((r.current = !0),
									"pointerdown" === t.detail.originalEvent.type &&
										(o.current = !0));
							var i,
								a,
								l = t.target;
							(null == (a = n.triggerRef.current) ? void 0 : a.contains(l)) &&
								t.preventDefault(),
								"focusin" === t.detail.originalEvent.type &&
									o.current &&
									t.preventDefault();
						},
					}),
				);
			}),
			r4 = J.forwardRef(function (e, t) {
				var n = e.__scopePopover,
					r = e.trapFocus,
					o = e.onOpenAutoFocus,
					i = e.onCloseAutoFocus,
					a = e.disableOutsidePointerEvents,
					l = e.onEscapeKeyDown,
					u = e.onPointerDownOutside,
					s = e.onFocusOutside,
					c = e.onInteractOutside,
					f = eQ(e, [
						"__scopePopover",
						"trapFocus",
						"onOpenAutoFocus",
						"onCloseAutoFocus",
						"disableOutsidePointerEvents",
						"onEscapeKeyDown",
						"onPointerDownOutside",
						"onFocusOutside",
						"onInteractOutside",
					]),
					d = rz(r0, n),
					h = rU(n);
				return (
					(0, e8.useFocusGuards)(),
					(0, Z.jsx)(e9.FocusScope, {
						asChild: !0,
						loop: !0,
						trapped: r,
						onMountAutoFocus: o,
						onUnmountAutoFocus: i,
						children: (0, Z.jsx)(e6.DismissableLayer, {
							asChild: !0,
							disableOutsidePointerEvents: a,
							onInteractOutside: c,
							onEscapeKeyDown: l,
							onPointerDownOutside: u,
							onFocusOutside: s,
							onDismiss: function () {
								return d.onOpenChange(!1);
							},
							children: (0, Z.jsx)(
								nW,
								eq(
									eR(
										{
											"data-state": r8(d.open),
											role: "dialog",
											id: d.contentId,
										},
										h,
										f,
									),
									{
										ref: t,
										style: eR({}, f.style, {
											"--radix-popover-content-transform-origin":
												"var(--radix-popper-transform-origin)",
											"--radix-popover-content-available-width":
												"var(--radix-popper-available-width)",
											"--radix-popover-content-available-height":
												"var(--radix-popper-available-height)",
											"--radix-popover-trigger-width":
												"var(--radix-popper-anchor-width)",
											"--radix-popover-trigger-height":
												"var(--radix-popper-anchor-height)",
										}),
									},
								),
							),
						}),
					})
				);
			}),
			r6 = "PopoverClose";
		function r8(e) {
			return e ? "open" : "closed";
		}
		(J.forwardRef(function (e, t) {
			var n = e.__scopePopover,
				r = eQ(e, ["__scopePopover"]),
				o = rz(r6, n);
			return (0, Z.jsx)(
				nT.button,
				eq(eR({ type: "button" }, r), {
					ref: t,
					onClick: e0(e.onClick, function () {
						return o.onOpenChange(!1);
					}),
				}),
			);
		}).displayName = r6),
			(J.forwardRef(function (e, t) {
				var n = e.__scopePopover,
					r = eQ(e, ["__scopePopover"]),
					o = rU(n);
				return (0, Z.jsx)(nY, eq(eR({}, o, r), { ref: t }));
			}).displayName = "PopoverArrow");
		var r9 = function (e) {
			var t,
				n,
				r,
				o,
				i,
				a,
				l =
					null !=
						(t =
							null == (r = (o = window).matchMedia) ||
							null == (n = r.call(o, "(pointer: coarse)"))
								? void 0
								: n.matches) && t,
				u =
					null == (i = document.activeElement)
						? void 0
						: i.matches(":focus-visible");
			if (l && !u) return void e.preventDefault();
			var s =
				null == (a = e.currentTarget)
					? void 0
					: a.querySelector('[role="menuitem"]:not([aria-disabled="true"])');
			s && (e.preventDefault(), s.focus());
		};
		function r7(e) {
			var t = e.open,
				n = e.defaultOpen,
				r = e.onOpenChange,
				o = e.children;
			return J.createElement(
				rW,
				{ open: t, defaultOpen: n, onOpenChange: r },
				o,
			);
		}
		function oe(e) {
			var t = e.asChild,
				n = e.disabled,
				r = e.className,
				o = e.children;
			return J.createElement(rY, { asChild: t, disabled: n, className: r }, o);
		}
		function ot(e) {
			var t = e.side,
				n = e.align,
				r = e.sideOffset,
				o = e.className,
				i = e.children,
				a = e.ariaLabel,
				l = e.onOpenAutoFocus,
				u = eQ(e, [
					"side",
					"align",
					"sideOffset",
					"className",
					"children",
					"ariaLabel",
					"onOpenAutoFocus",
				]);
			return J.createElement(
				rJ,
				null,
				J.createElement(
					r1,
					eq(
						eR(
							{
								side: void 0 === t ? "bottom" : t,
								align: void 0 === n ? "center" : n,
								sideOffset: void 0 === r ? 4 : r,
							},
							u,
						),
						{
							"aria-label": null != a ? a : u["aria-label"],
							onOpenAutoFocus: null != l ? l : r9,
							className: eJ("foundation-web-portal-zindex", o),
						},
					),
					i,
				),
			);
		}
		function on(e) {
			return eo(e) || es(e) || el(e) || ei();
		}
		var or =
				"relative clip group/interactable focus-visible:outline-focus disabled:outline-none",
			oo = function (e) {
				var t = e.className;
				return ee().createElement("div", {
					"aria-hidden": !0,
					"data-testid": "foundation-web-state-layer",
					className: eJ(
						"absolute inset-[0] transition-colors group-hover/interactable:bg-[var(--color-state-hover)] group-active/interactable:bg-[var(--color-state-press)] group-disabled/interactable:bg-none",
						t,
					),
				});
			},
			oi = Symbol.for("react.lazy"),
			oa = J[" use ".trim().toString()];
		function ol(e) {
			var t;
			return (
				null != e &&
				(void 0 === e ? "undefined" : e$(e)) === "object" &&
				"$$typeof" in e &&
				e.$$typeof === oi &&
				"_payload" in e &&
				(void 0 === (t = e._payload) ? "undefined" : e$(t)) === "object" &&
				null !== t &&
				"then" in t
			);
		}
		var ou =
				(((e = J.forwardRef(function (e, t) {
					var n = e.children,
						r = eQ(e, ["children"]);
					if (
						(ol(n) && "function" == typeof oa && (n = oa(n._payload)),
						J.isValidElement(n))
					) {
						var o,
							i,
							a,
							l,
							u,
							s = (u =
								(l =
									null ==
									(i = Object.getOwnPropertyDescriptor((o = n).props, "ref"))
										? void 0
										: i.get) &&
								"isReactWarning" in l &&
								l.isReactWarning)
								? o.ref
								: (u =
											(l =
												null == (a = Object.getOwnPropertyDescriptor(o, "ref"))
													? void 0
													: a.get) &&
											"isReactWarning" in l &&
											l.isReactWarning)
									? o.props.ref
									: o.props.ref || o.ref,
							c = (function (e, t) {
								var n = eR({}, t);
								for (var r in t)
									!(function (r) {
										var o = e[r],
											i = t[r];
										/^on[A-Z]/.test(r)
											? o && i
												? (n[r] = function () {
														for (
															var e = arguments.length, t = Array(e), n = 0;
															n < e;
															n++
														)
															t[n] = arguments[n];
														var r = i.apply(void 0, ec(t));
														return o.apply(void 0, ec(t)), r;
													})
												: o && (n[r] = o)
											: "style" === r
												? (n[r] = eR({}, o, i))
												: "className" === r &&
													(n[r] = [o, i].filter(Boolean).join(" "));
									})(r);
								return eR({}, e, n);
							})(r, n.props);
						return (
							n.type !== J.Fragment && (c.ref = t ? e2(t, s) : s),
							J.cloneElement(n, c)
						);
					}
					return J.Children.count(n) > 1 ? J.Children.only(null) : null;
				})).displayName = "".concat("Slot", ".SlotClone")),
				(l = e),
				((u = J.forwardRef(function (e, t) {
					var n = e.children,
						r = eQ(e, ["children"]);
					ol(n) && "function" == typeof oa && (n = oa(n._payload));
					var o = J.Children.toArray(n),
						i = o.find(oc);
					if (i) {
						var a = i.props.children,
							u = o.map(function (e) {
								return e !== i
									? e
									: J.Children.count(a) > 1
										? J.Children.only(null)
										: J.isValidElement(a)
											? a.props.children
											: null;
							});
						return (0, Z.jsx)(
							l,
							eq(eR({}, r), {
								ref: t,
								children: J.isValidElement(a)
									? J.cloneElement(a, void 0, u)
									: null,
							}),
						);
					}
					return (0, Z.jsx)(l, eq(eR({}, r), { ref: t, children: n }));
				})).displayName = "".concat("Slot", ".Slot")),
				u),
			os = Symbol("radix.slottable");
		function oc(e) {
			return (
				J.isValidElement(e) &&
				"function" == typeof e.type &&
				"__radixId" in e.type &&
				e.type.__radixId === os
			);
		}
		var of = {
				Large: "size-1200",
				Medium: "size-1000",
				Small: "size-800",
				XSmall: "size-600",
			},
			od = {
				XSmall: "size-400",
				Small: "size-500",
				Medium: "size-600",
				Large: "size-700",
			},
			oh = {
				Large: { circular: "radius-circle", square: "radius-medium" },
				Medium: { circular: "radius-circle", square: "radius-medium" },
				Small: { circular: "radius-circle", square: "radius-medium" },
				XSmall: { circular: "radius-circle", square: "radius-small" },
			},
			op = {
				Emphasis: "bg-action-emphasis",
				Standard: "bg-action-standard",
				Alert: "bg-action-alert",
				Utility: "bg-action-link",
				OverMedia: "bg-over-media-0",
			},
			ov = {
				Emphasis: "bg-action-standard",
				Standard: "bg-action-standard",
				Alert: "bg-action-standard",
				Utility: "bg-action-link",
				OverMedia: "bg-over-media-0",
			},
			om = {
				Emphasis: "bg-action-emphasis",
				Standard: "bg-action-standard",
				Alert: "bg-action-standard",
				Utility: "bg-shift-300",
				OverMedia: "bg-over-media-0",
			},
			og = {
				Default: {
					Emphasis: "content-action-emphasis",
					Standard: "content-action-standard",
					Alert: "content-action-alert",
					Utility: "content-emphasis",
					OverMedia: "content-emphasis",
				},
				Inverse: {
					Emphasis: "content-inverse-action-emphasis",
					Standard: "content-inverse-action-standard",
					Alert: "content-inverse-action-alert",
					Utility: "content-inverse-emphasis",
					OverMedia: "content-inverse-emphasis",
				},
			},
			oy = {
				Default: {
					Emphasis: "content-action-standard",
					Standard: "content-action-standard",
					Alert: "content-action-standard",
					Utility: "content-emphasis",
					OverMedia: "content-emphasis",
				},
				Inverse: {
					Emphasis: "content-inverse-action-standard",
					Standard: "content-inverse-action-standard",
					Alert: "content-inverse-action-standard",
					Utility: "content-inverse-emphasis",
					OverMedia: "content-inverse-emphasis",
				},
			},
			ob = (0, J.forwardRef)(function (e, t) {
				var n,
					r = on([e, t]),
					o = r[0],
					i = r.slice(1),
					a = o.className,
					l = o.icon,
					u = o.ariaLabel,
					s = o.isDisabled,
					c = void 0 !== s && s,
					f = o.isCircular,
					d = o.isSelected,
					h = o.size,
					p = void 0 === h ? "Large" : h,
					v = o.variant,
					m = void 0 === v ? "Emphasis" : v,
					g = o.iconColor,
					y = void 0 === g ? "Default" : g,
					b = o.asChild,
					w = o.children,
					x = eQ(o, [
						"className",
						"icon",
						"ariaLabel",
						"isDisabled",
						"isCircular",
						"isSelected",
						"size",
						"variant",
						"iconColor",
						"asChild",
						"children",
					]),
					E = eu(i, 1)[0];
				n = c ? ov[m] : void 0 !== d && d ? om[m] : op[m];
				var S = eJ(
						"foundation-web-icon-button",
						c ? "opacity-[0.5]" : [or, "cursor-pointer"],
						"relative flex items-center justify-center padding-none stroke-none select-none",
						of[p],
						oh[p][void 0 !== f && f ? "circular" : "square"],
						n,
						a,
					),
					C = ee().createElement(
						ee().Fragment,
						null,
						ee().createElement(oo, null),
						ee().createElement("span", {
							className: eJ("icon", l, od[p], c ? oy[y][m] : og[y][m]),
						}),
					);
				if (b) {
					x.as;
					var P = eQ(x, ["as"]),
						A = ee().Children.only(w);
					return ee().createElement(
						ou,
						eq(eR({ ref: E }, P), {
							className: S,
							"aria-label": u,
							"aria-disabled": c || void 0,
						}),
						ee().cloneElement(A, {}, C),
					);
				}
				if ("a" === x.as) {
					x.as;
					var _ = x.href,
						T = eQ(x, ["as", "href"]);
					return ee().createElement(
						"a",
						eq(eR({ ref: E }, T), {
							"aria-label": u,
							"aria-disabled": c,
							href: c ? void 0 : _,
							className: S,
						}),
						C,
					);
				}
				x.as;
				var R = eQ(x, ["as"]);
				return ee().createElement(
					"button",
					eq(eR({ ref: E, type: "button" }, R), {
						"aria-label": u,
						disabled: c,
						className: S,
					}),
					C,
				);
			}),
			ow = 0,
			ox = function () {
				var e =
						arguments.length > 0 && void 0 !== arguments[0]
							? arguments[0]
							: "\xabr",
					t = (0, J.useRef)();
				return (
					t.current || ((ow += 1), (t.current = "".concat(e).concat(ow))),
					t.current
				);
			},
			oE = {
				XSmall: "size-[var(--icon-size-xsmall)]",
				Small: "size-[var(--icon-size-small)]",
				Medium: "size-[var(--icon-size-medium)]",
				Large: "size-[var(--icon-size-large)]",
				XLarge: "size-[var(--icon-size-xlarge)]",
				XXLarge: "size-[var(--icon-size-xxlarge)]",
			},
			oS = ee().forwardRef(function (e, t) {
				var n = on([e, t]),
					r = n[0],
					o = n.slice(1),
					i = r.name,
					a = r.size,
					l = r.className,
					u = (r.children, eQ(r, ["name", "size", "className", "children"])),
					s = eu(o, 1)[0];
				return ee().createElement(
					"span",
					eR(
						{
							ref: s,
							"aria-hidden": !0,
							"data-testid": "foundation-web-icon",
							className: eJ(
								"grow-0 shrink-0 basis-auto icon",
								i,
								oE[void 0 === a ? "Medium" : a],
								l,
							),
						},
						u,
					),
				);
			});
		function oC(e) {
			var t = e.className;
			return ee().createElement(
				"svg",
				{
					xmlns: "http://www.w3.org/2000/svg",
					width: "13",
					height: "6",
					viewBox: "0 0 13 6",
					fill: "none",
					className: eJ("block", t),
					style: { marginTop: -1 },
				},
				ee().createElement("path", {
					d: "M0.249999 0.666628L4.83579 5.25241C5.61683 6.03346 6.88316 6.03346 7.66421 5.25241L12.25 0.666626L0.249999 0.666628Z",
					fill: "currentColor",
				}),
			);
		}
		function oP(e, t) {
			var n =
					arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
				r = n.checkForDefaultPrevented,
				o = void 0 === r || r;
			return function (n) {
				if ((null == e || e(n), !1 === o || !n.defaultPrevented))
					return null == t ? void 0 : t(n);
			};
		}
		function oA(e, t) {
			if ("function" == typeof e) return e(t);
			null != e && (e.current = t);
		}
		function o_() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			return function (e) {
				var n = !1,
					r = t.map(function (t) {
						var r = oA(t, e);
						return n || "function" != typeof r || (n = !0), r;
					});
				if (n)
					return function () {
						for (var e = 0; e < r.length; e++) {
							var n = r[e];
							"function" == typeof n ? n() : oA(t[e], null);
						}
					};
			};
		}
		function oT() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			return J.useCallback(o_.apply(void 0, ec(t)), t);
		}
		function oR(e) {
			var t =
					arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
				n = [],
				r = function () {
					var t = n.map(function (e) {
						return J.createContext(e);
					});
					return function (n) {
						var r = (null == n ? void 0 : n[e]) || t;
						return J.useMemo(
							function () {
								return eT({}, "__scope".concat(e), eq(eR({}, n), eT({}, e, r)));
							},
							[n, r],
						);
					};
				};
			return (
				(r.scopeName = e),
				[
					function (t, r) {
						var o = J.createContext(r),
							i = n.length;
						n = ec(n).concat([r]);
						var a = function (t) {
							var n,
								r = t.scope,
								a = t.children,
								l = eQ(t, ["scope", "children"]),
								u = (null == r || null == (n = r[e]) ? void 0 : n[i]) || o,
								s = J.useMemo(function () {
									return l;
								}, Object.values(l));
							return (0, Z.jsx)(u.Provider, { value: s, children: a });
						};
						return (
							(a.displayName = t + "Provider"),
							[
								a,
								function (n, a) {
									var l,
										u = (null == a || null == (l = a[e]) ? void 0 : l[i]) || o,
										s = J.useContext(u);
									if (s) return s;
									if (void 0 !== r) return r;
									throw Error(
										"`".concat(n, "` must be used within `").concat(t, "`"),
									);
								},
							]
						);
					},
					oN.apply(void 0, [r].concat(ec(t))),
				]
			);
		}
		function oN() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			var r = t[0];
			if (1 === t.length) return r;
			var o = function () {
				var e = t.map(function (e) {
					return { useScope: e(), scopeName: e.scopeName };
				});
				return function (t) {
					var n = e.reduce(function (e, n) {
						var r = n.useScope,
							o = n.scopeName;
						return eR({}, e, r(t)["__scope".concat(o)]);
					}, {});
					return J.useMemo(
						function () {
							return eT({}, "__scope".concat(r.scopeName), n);
						},
						[n],
					);
				};
			};
			return (o.scopeName = r.scopeName), o;
		}
		oS.displayName = "Icon";
		var oO = (null == (V = globalThis) ? void 0 : V.document)
				? J.useLayoutEffect
				: function () {},
			oI = J["useId".toString()] || function () {},
			oB = 0,
			oM = J.forwardRef(function (e, t) {
				var n = e.children,
					r = eQ(e, ["children"]),
					o = J.Children.toArray(n),
					i = o.find(oD);
				if (i) {
					var a = i.props.children,
						l = o.map(function (e) {
							return e !== i
								? e
								: J.Children.count(a) > 1
									? J.Children.only(null)
									: J.isValidElement(a)
										? a.props.children
										: null;
						});
					return (0, Z.jsx)(
						oH,
						eq(eR({}, r), {
							ref: t,
							children: J.isValidElement(a)
								? J.cloneElement(a, void 0, l)
								: null,
						}),
					);
				}
				return (0, Z.jsx)(oH, eq(eR({}, r), { ref: t, children: n }));
			});
		oM.displayName = "Slot";
		var oH = J.forwardRef(function (e, t) {
			var n = e.children,
				r = eQ(e, ["children"]);
			if (J.isValidElement(n)) {
				var o,
					i,
					a,
					l,
					u,
					s = (u =
						(l =
							null ==
							(i = Object.getOwnPropertyDescriptor((o = n).props, "ref"))
								? void 0
								: i.get) &&
						"isReactWarning" in l &&
						l.isReactWarning)
						? o.ref
						: (u =
									(l =
										null == (a = Object.getOwnPropertyDescriptor(o, "ref"))
											? void 0
											: a.get) &&
									"isReactWarning" in l &&
									l.isReactWarning)
							? o.props.ref
							: o.props.ref || o.ref;
				return J.cloneElement(
					n,
					eq(
						eR(
							{},
							(function (e, t) {
								var n = eR({}, t);
								for (var r in t)
									!(function (r) {
										var o = e[r],
											i = t[r];
										/^on[A-Z]/.test(r)
											? o && i
												? (n[r] = function () {
														for (
															var e = arguments.length, t = Array(e), n = 0;
															n < e;
															n++
														)
															t[n] = arguments[n];
														i.apply(void 0, ec(t)), o.apply(void 0, ec(t));
													})
												: o && (n[r] = o)
											: "style" === r
												? (n[r] = eR({}, o, i))
												: "className" === r &&
													(n[r] = [o, i].filter(Boolean).join(" "));
									})(r);
								return eR({}, e, n);
							})(r, n.props),
						),
						{ ref: t ? o_(t, s) : s },
					),
				);
			}
			return J.Children.count(n) > 1 ? J.Children.only(null) : null;
		});
		oH.displayName = "SlotClone";
		var ok = function (e) {
			var t = e.children;
			return (0, Z.jsx)(Z.Fragment, { children: t });
		};
		function oD(e) {
			return J.isValidElement(e) && e.type === ok;
		}
		var oL = [
				"a",
				"button",
				"div",
				"form",
				"h2",
				"h3",
				"img",
				"input",
				"label",
				"li",
				"nav",
				"ol",
				"p",
				"span",
				"svg",
				"ul",
			].reduce(function (e, t) {
				var n = J.forwardRef(function (e, n) {
					var r = e.asChild,
						o = eQ(e, ["asChild"]),
						i = r ? oM : t;
					return (
						"u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
						(0, Z.jsx)(i, eq(eR({}, o), { ref: n }))
					);
				});
				return (
					(n.displayName = "Primitive.".concat(t)), eq(eR({}, e), eT({}, t, n))
				);
			}, {}),
			oj = J.forwardRef(function (e, t) {
				var n = e.children,
					r = e.width,
					o = e.height,
					i = eQ(e, ["children", "width", "height"]);
				return (0, Z.jsx)(
					oL.svg,
					eq(eR({}, i), {
						ref: t,
						width: void 0 === r ? 10 : r,
						height: void 0 === o ? 5 : o,
						viewBox: "0 0 30 10",
						preserveAspectRatio: "none",
						children: e.asChild
							? n
							: (0, Z.jsx)("polygon", { points: "0,0 30,0 15,10" }),
					}),
				);
			});
		function oF(e) {
			var t = J.useRef(e);
			return (
				J.useEffect(function () {
					t.current = e;
				}),
				J.useMemo(function () {
					return function () {
						for (var e, n = arguments.length, r = Array(n), o = 0; o < n; o++)
							r[o] = arguments[o];
						return null == (e = t.current)
							? void 0
							: e.call.apply(e, [t].concat(ec(r)));
					};
				}, [])
			);
		}
		oj.displayName = "Arrow";
		var oU = "Popper",
			oG = eu(oR(oU), 2),
			oV = oG[0],
			oz = oG[1],
			oW = eu(oV(oU), 2),
			oK = oW[0],
			oX = oW[1],
			oY = function (e) {
				var t = e.__scopePopper,
					n = e.children,
					r = eu(J.useState(null), 2),
					o = r[0],
					i = r[1];
				return (0, Z.jsx)(oK, {
					scope: t,
					anchor: o,
					onAnchorChange: i,
					children: n,
				});
			};
		oY.displayName = oU;
		var oZ = "PopperAnchor",
			oq = J.forwardRef(function (e, t) {
				var n = e.__scopePopper,
					r = e.virtualRef,
					o = eQ(e, ["__scopePopper", "virtualRef"]),
					i = oX(oZ, n),
					a = J.useRef(null),
					l = oT(t, a);
				return (
					J.useEffect(function () {
						i.onAnchorChange((null == r ? void 0 : r.current) || a.current);
					}),
					r ? null : (0, Z.jsx)(oL.div, eq(eR({}, o), { ref: l }))
				);
			});
		oq.displayName = oZ;
		var oQ = "PopperContent",
			o$ = eu(oV(oQ), 2),
			oJ = o$[0],
			o0 = o$[1],
			o1 = J.forwardRef(function (e, t) {
				var n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h = e.__scopePopper,
					p = e.side,
					v = e.sideOffset,
					m = e.align,
					g = void 0 === m ? "center" : m,
					y = e.alignOffset,
					b = e.arrowPadding,
					w = e.avoidCollisions,
					x = void 0 === w || w,
					E = e.collisionBoundary,
					S = void 0 === E ? [] : E,
					C = e.collisionPadding,
					P = void 0 === C ? 0 : C,
					A = e.sticky,
					_ = e.hideWhenDetached,
					T = e.updatePositionStrategy,
					R = void 0 === T ? "optimized" : T,
					N = e.onPlaced,
					O = eQ(e, [
						"__scopePopper",
						"side",
						"sideOffset",
						"align",
						"alignOffset",
						"arrowPadding",
						"avoidCollisions",
						"collisionBoundary",
						"collisionPadding",
						"sticky",
						"hideWhenDetached",
						"updatePositionStrategy",
						"onPlaced",
					]),
					I = oX(oQ, h),
					B = eu(J.useState(null), 2),
					M = B[0],
					H = B[1],
					k = oT(t, function (e) {
						return H(e);
					}),
					D = eu(J.useState(null), 2),
					L = D[0],
					j = D[1],
					F =
						((r = (n = eu(J.useState(void 0), 2))[0]),
						(o = n[1]),
						oO(
							function () {
								if (L) {
									o({ width: L.offsetWidth, height: L.offsetHeight });
									var e = new ResizeObserver(function (e) {
										if (Array.isArray(e) && e.length) {
											var t,
												n,
												r = e[0];
											if ("borderBoxSize" in r) {
												var i = r.borderBoxSize,
													a = Array.isArray(i) ? i[0] : i;
												(t = a.inlineSize), (n = a.blockSize);
											} else (t = L.offsetWidth), (n = L.offsetHeight);
											o({ width: t, height: n });
										}
									});
									return (
										e.observe(L, { box: "border-box" }),
										function () {
											return e.unobserve(L);
										}
									);
								}
								o(void 0);
							},
							[L],
						),
						r),
					U = null != (i = null == F ? void 0 : F.width) ? i : 0,
					G = null != (a = null == F ? void 0 : F.height) ? a : 0,
					V =
						"number" == typeof P
							? P
							: eR({ top: 0, right: 0, bottom: 0, left: 0 }, P),
					z = Array.isArray(S) ? S : [S],
					W = z.length > 0,
					K = { padding: V, boundary: z.filter(o4), altBoundary: W },
					X = ng({
						strategy: "fixed",
						placement:
							(void 0 === p ? "bottom" : p) + ("center" !== g ? "-" + g : ""),
						whileElementsMounted: function () {
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
								t[n] = arguments[n];
							return ns.apply(
								void 0,
								ec(t).concat([{ animationFrame: "always" === R }]),
							);
						},
						elements: { reference: I.anchor },
						middleware: [
							ny({
								mainAxis: (void 0 === v ? 0 : v) + G,
								alignmentAxis: void 0 === y ? 0 : y,
							}),
							x &&
								nb(
									eR(
										{
											mainAxis: !0,
											crossAxis: !1,
											limiter:
												"partial" === (void 0 === A ? "partial" : A)
													? nw()
													: void 0,
										},
										K,
									),
								),
							x && nx(eR({}, K)),
							nE(
								eq(eR({}, K), {
									apply: function (e) {
										var t = e.elements,
											n = e.rects,
											r = e.availableWidth,
											o = e.availableHeight,
											i = n.reference,
											a = i.width,
											l = i.height,
											u = t.floating.style;
										u.setProperty(
											"--radix-popper-available-width",
											"".concat(r, "px"),
										),
											u.setProperty(
												"--radix-popper-available-height",
												"".concat(o, "px"),
											),
											u.setProperty(
												"--radix-popper-anchor-width",
												"".concat(a, "px"),
											),
											u.setProperty(
												"--radix-popper-anchor-height",
												"".concat(l, "px"),
											);
									},
								}),
							),
							L && nC({ element: L, padding: void 0 === b ? 0 : b }),
							o6({ arrowWidth: U, arrowHeight: G }),
							void 0 !== _ && _ && nS(eR({ strategy: "referenceHidden" }, K)),
						],
					}),
					Y = X.refs,
					q = X.floatingStyles,
					Q = X.placement,
					$ = X.isPositioned,
					ee = X.middlewareData,
					et = eu(o8(Q), 2),
					en = et[0],
					er = et[1],
					eo = oF(N);
				oO(
					function () {
						$ && (null == eo || eo());
					},
					[$, eo],
				);
				var ei = null == (l = ee.arrow) ? void 0 : l.x,
					ea = null == (u = ee.arrow) ? void 0 : u.y,
					el = (null == (s = ee.arrow) ? void 0 : s.centerOffset) !== 0,
					es = eu(J.useState(), 2),
					ef = es[0],
					ed = es[1];
				return (
					oO(
						function () {
							M && ed(window.getComputedStyle(M).zIndex);
						},
						[M],
					),
					(0, Z.jsx)("div", {
						ref: Y.setFloating,
						"data-radix-popper-content-wrapper": "",
						style: eR(
							eq(
								eR({}, q),
								eT(
									{
										transform: $ ? q.transform : "translate(0, -200%)",
										minWidth: "max-content",
										zIndex: ef,
									},
									"--radix-popper-transform-origin",
									[
										null == (c = ee.transformOrigin) ? void 0 : c.x,
										null == (f = ee.transformOrigin) ? void 0 : f.y,
									].join(" "),
								),
							),
							(null == (d = ee.hide) ? void 0 : d.referenceHidden) && {
								visibility: "hidden",
								pointerEvents: "none",
							},
						),
						dir: e.dir,
						children: (0, Z.jsx)(oJ, {
							scope: h,
							placedSide: en,
							onArrowChange: j,
							arrowX: ei,
							arrowY: ea,
							shouldHideArrow: el,
							children: (0, Z.jsx)(
								oL.div,
								eq(eR({ "data-side": en, "data-align": er }, O), {
									ref: k,
									style: eq(eR({}, O.style), {
										animation: $ ? void 0 : "none",
									}),
								}),
							),
						}),
					})
				);
			});
		o1.displayName = oQ;
		var o2 = "PopperArrow",
			o3 = { top: "bottom", right: "left", bottom: "top", left: "right" },
			o5 = J.forwardRef(function (e, t) {
				var n,
					r = e.__scopePopper,
					o = eQ(e, ["__scopePopper"]),
					i = o0(o2, r),
					a = o3[i.placedSide];
				return (0, Z.jsx)("span", {
					ref: i.onArrowChange,
					style:
						(eT(
							(n = { position: "absolute", left: i.arrowX, top: i.arrowY }),
							a,
							0,
						),
						eT(
							n,
							"transformOrigin",
							{ top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[
								i.placedSide
							],
						),
						eT(
							n,
							"transform",
							{
								top: "translateY(100%)",
								right: "translateY(50%) rotate(90deg) translateX(-50%)",
								bottom: "rotate(180deg)",
								left: "translateY(50%) rotate(-90deg) translateX(50%)",
							}[i.placedSide],
						),
						eT(n, "visibility", i.shouldHideArrow ? "hidden" : void 0),
						n),
					children: (0, Z.jsx)(
						oj,
						eq(eR({}, o), {
							ref: t,
							style: eq(eR({}, o.style), { display: "block" }),
						}),
					),
				});
			});
		function o4(e) {
			return null !== e;
		}
		o5.displayName = o2;
		var o6 = function (e) {
			return {
				name: "transformOrigin",
				options: e,
				fn: function (t) {
					var n,
						r,
						o,
						i,
						a,
						l = t.placement,
						u = t.rects,
						s = t.middlewareData,
						c = (null == (o = s.arrow) ? void 0 : o.centerOffset) !== 0,
						f = c ? 0 : e.arrowWidth,
						d = c ? 0 : e.arrowHeight,
						h = eu(o8(l), 2),
						p = h[0],
						v = { start: "0%", center: "50%", end: "100%" }[h[1]],
						m =
							(null != (n = null == (i = s.arrow) ? void 0 : i.x) ? n : 0) +
							f / 2,
						g =
							(null != (r = null == (a = s.arrow) ? void 0 : a.y) ? r : 0) +
							d / 2,
						y = "",
						b = "";
					return (
						"bottom" === p
							? ((y = c ? v : "".concat(m, "px")), (b = "".concat(-d, "px")))
							: "top" === p
								? ((y = c ? v : "".concat(m, "px")),
									(b = "".concat(u.floating.height + d, "px")))
								: "right" === p
									? ((y = "".concat(-d, "px")),
										(b = c ? v : "".concat(g, "px")))
									: "left" === p &&
										((y = "".concat(u.floating.width + d, "px")),
										(b = c ? v : "".concat(g, "px"))),
						{ data: { x: y, y: b } }
					);
				},
			};
		};
		function o8(e) {
			var t = eu(e.split("-"), 2),
				n = t[0],
				r = t[1];
			return [n, void 0 === r ? "center" : r];
		}
		var o9 = J.forwardRef(function (e, t) {
			var n,
				r,
				o = e.container,
				i = eQ(e, ["container"]),
				a = eu(J.useState(!1), 2),
				l = a[0],
				u = a[1];
			oO(function () {
				return u(!0);
			}, []);
			var s =
				o ||
				(l &&
					(null == (r = globalThis) || null == (n = r.document)
						? void 0
						: n.body));
			return s
				? eW().createPortal((0, Z.jsx)(oL.div, eq(eR({}, i), { ref: t })), s)
				: null;
		});
		o9.displayName = "Portal";
		var o7 = function (e) {
			var t,
				n,
				r,
				o,
				i,
				a,
				l,
				u,
				s,
				c,
				f,
				d,
				h,
				p,
				v,
				m,
				g,
				y = e.present,
				b = e.children,
				w =
					((t = y),
					(i = (o = eu(J.useState(), 2))[0]),
					(a = o[1]),
					(l = J.useRef({})),
					(u = J.useRef(t)),
					(s = J.useRef("none")),
					(f = (c = eu(
						((n = t ? "mounted" : "unmounted"),
						(r = {
							mounted: {
								UNMOUNT: "unmounted",
								ANIMATION_OUT: "unmountSuspended",
							},
							unmountSuspended: {
								MOUNT: "mounted",
								ANIMATION_END: "unmounted",
							},
							unmounted: { MOUNT: "mounted" },
						}),
						J.useReducer(function (e, t) {
							var n = r[e][t];
							return null != n ? n : e;
						}, n)),
						2,
					))[0]),
					(d = c[1]),
					J.useEffect(
						function () {
							var e = ie(l.current);
							s.current = "mounted" === f ? e : "none";
						},
						[f],
					),
					oO(
						function () {
							var e = l.current,
								n = u.current;
							if (n !== t) {
								var r = s.current,
									o = ie(e);
								t
									? d("MOUNT")
									: "none" === o || (null == e ? void 0 : e.display) === "none"
										? d("UNMOUNT")
										: n && r !== o
											? d("ANIMATION_OUT")
											: d("UNMOUNT"),
									(u.current = t);
							}
						},
						[t, d],
					),
					oO(
						function () {
							if (i) {
								var e,
									t,
									n = null != (e = i.ownerDocument.defaultView) ? e : window,
									r = function (e) {
										var r = ie(l.current).includes(e.animationName);
										if (
											e.target === i &&
											r &&
											(d("ANIMATION_END"), !u.current)
										) {
											var o = i.style.animationFillMode;
											(i.style.animationFillMode = "forwards"),
												(t = n.setTimeout(function () {
													"forwards" === i.style.animationFillMode &&
														(i.style.animationFillMode = o);
												}));
										}
									},
									o = function (e) {
										e.target === i && (s.current = ie(l.current));
									};
								return (
									i.addEventListener("animationstart", o),
									i.addEventListener("animationcancel", r),
									i.addEventListener("animationend", r),
									function () {
										n.clearTimeout(t),
											i.removeEventListener("animationstart", o),
											i.removeEventListener("animationcancel", r),
											i.removeEventListener("animationend", r);
									}
								);
							}
							d("ANIMATION_END");
						},
						[i, d],
					),
					{
						isPresent: ["mounted", "unmountSuspended"].includes(f),
						ref: J.useCallback(function (e) {
							e && (l.current = getComputedStyle(e)), a(e);
						}, []),
					}),
				x =
					"function" == typeof b
						? b({ present: w.isPresent })
						: J.Children.only(b),
				E = oT(
					w.ref,
					(g =
						(m =
							null ==
							(p = Object.getOwnPropertyDescriptor((h = x).props, "ref"))
								? void 0
								: p.get) &&
						"isReactWarning" in m &&
						m.isReactWarning)
						? h.ref
						: (g =
									(m =
										null == (v = Object.getOwnPropertyDescriptor(h, "ref"))
											? void 0
											: v.get) &&
									"isReactWarning" in m &&
									m.isReactWarning)
							? h.props.ref
							: h.props.ref || h.ref,
				);
			return "function" == typeof b || w.isPresent
				? J.cloneElement(x, { ref: E })
				: null;
		};
		function ie(e) {
			return (null == e ? void 0 : e.animationName) || "none";
		}
		o7.displayName = "Presence";
		var it = J.forwardRef(function (e, t) {
			return (0, Z.jsx)(
				oL.span,
				eq(eR({}, e), {
					ref: t,
					style: eR(
						{
							position: "absolute",
							border: 0,
							width: 1,
							height: 1,
							padding: 0,
							margin: -1,
							overflow: "hidden",
							clip: "rect(0, 0, 0, 0)",
							whiteSpace: "nowrap",
							wordWrap: "normal",
						},
						e.style,
					),
				}),
			);
		});
		it.displayName = "VisuallyHidden";
		var ir = eu(oR("Tooltip", [oz]), 2),
			io = ir[0];
		ir[1];
		var ii = oz(),
			ia = "TooltipProvider",
			il = "tooltip.open",
			iu = eu(io(ia), 2),
			is = iu[0],
			ic = iu[1],
			id = function (e) {
				var t = e.__scopeTooltip,
					n = e.delayDuration,
					r = e.skipDelayDuration,
					o = void 0 === r ? 300 : r,
					i = e.disableHoverableContent,
					a = e.children,
					l = eu(J.useState(!0), 2),
					u = l[0],
					s = l[1],
					c = J.useRef(!1),
					f = J.useRef(0);
				return (
					J.useEffect(function () {
						var e = f.current;
						return function () {
							return window.clearTimeout(e);
						};
					}, []),
					(0, Z.jsx)(is, {
						scope: t,
						isOpenDelayed: u,
						delayDuration: void 0 === n ? 700 : n,
						onOpen: J.useCallback(function () {
							window.clearTimeout(f.current), s(!1);
						}, []),
						onClose: J.useCallback(
							function () {
								window.clearTimeout(f.current),
									(f.current = window.setTimeout(function () {
										return s(!0);
									}, o));
							},
							[o],
						),
						isPointerInTransitRef: c,
						onPointerInTransitChange: J.useCallback(function (e) {
							c.current = e;
						}, []),
						disableHoverableContent: void 0 !== i && i,
						children: a,
					})
				);
			};
		id.displayName = ia;
		var ih = "Tooltip",
			ip = eu(io(ih), 2),
			iv = ip[0],
			im = ip[1],
			ig = function (e) {
				var t,
					n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h,
					p,
					v,
					m,
					g,
					y,
					b,
					w,
					x = e.__scopeTooltip,
					E = e.children,
					S = e.open,
					C = e.defaultOpen,
					P = e.onOpenChange,
					A = e.disableHoverableContent,
					_ = e.delayDuration,
					T = ic(ih, e.__scopeTooltip),
					R = ii(x),
					N = eu(J.useState(null), 2),
					O = N[0],
					I = N[1],
					B =
						((s = (u = eu(J.useState(oI()), 2))[0]),
						(c = u[1]),
						oO(
							function () {
								c(function (e) {
									return null != e ? e : String(oB++);
								});
							},
							[void 0],
						),
						s ? "radix-".concat(s) : ""),
					M = J.useRef(0),
					H = null != A ? A : T.disableHoverableContent,
					k = null != _ ? _ : T.delayDuration,
					D = J.useRef(!1),
					L = eu(
						((d = (f = {
							prop: S,
							defaultProp: void 0 !== C && C,
							onChange: function (e) {
								e
									? (T.onOpen(), document.dispatchEvent(new CustomEvent(il)))
									: T.onClose(),
									null == P || P(e);
							},
						}).prop),
						(m = (v = eu(
							((n = (t = {
								defaultProp: f.defaultProp,
								onChange: (p =
									void 0 === (h = f.onChange) ? function () {} : h),
							}).defaultProp),
							(r = t.onChange),
							(i = eu((o = J.useState(n)), 1)[0]),
							(a = J.useRef(i)),
							(l = oF(r)),
							J.useEffect(
								function () {
									a.current !== i && (l(i), (a.current = i));
								},
								[i, a, l],
							),
							o),
							2,
						))[0]),
						(g = v[1]),
						(b = (y = void 0 !== d) ? d : m),
						(w = oF(p)),
						[
							b,
							J.useCallback(
								function (e) {
									if (y) {
										var t = "function" == typeof e ? e(d) : e;
										t !== d && w(t);
									} else g(e);
								},
								[y, d, g, w],
							),
						]),
						2,
					),
					j = L[0],
					F = void 0 !== j && j,
					U = L[1],
					G = J.useMemo(
						function () {
							return F
								? D.current
									? "delayed-open"
									: "instant-open"
								: "closed";
						},
						[F],
					),
					V = J.useCallback(
						function () {
							window.clearTimeout(M.current),
								(M.current = 0),
								(D.current = !1),
								U(!0);
						},
						[U],
					),
					z = J.useCallback(
						function () {
							window.clearTimeout(M.current), (M.current = 0), U(!1);
						},
						[U],
					),
					W = J.useCallback(
						function () {
							window.clearTimeout(M.current),
								(M.current = window.setTimeout(function () {
									(D.current = !0), U(!0), (M.current = 0);
								}, k));
						},
						[k, U],
					);
				return (
					J.useEffect(function () {
						return function () {
							M.current && (window.clearTimeout(M.current), (M.current = 0));
						};
					}, []),
					(0, Z.jsx)(
						oY,
						eq(eR({}, R), {
							children: (0, Z.jsx)(iv, {
								scope: x,
								contentId: B,
								open: F,
								stateAttribute: G,
								trigger: O,
								onTriggerChange: I,
								onTriggerEnter: J.useCallback(
									function () {
										T.isOpenDelayed ? W() : V();
									},
									[T.isOpenDelayed, W, V],
								),
								onTriggerLeave: J.useCallback(
									function () {
										H ? z() : (window.clearTimeout(M.current), (M.current = 0));
									},
									[z, H],
								),
								onOpen: V,
								onClose: z,
								disableHoverableContent: H,
								children: E,
							}),
						}),
					)
				);
			};
		ig.displayName = ih;
		var iy = "TooltipTrigger",
			ib = J.forwardRef(function (e, t) {
				var n = e.__scopeTooltip,
					r = eQ(e, ["__scopeTooltip"]),
					o = im(iy, n),
					i = ic(iy, n),
					a = ii(n),
					l = oT(t, J.useRef(null), o.onTriggerChange),
					u = J.useRef(!1),
					s = J.useRef(!1),
					c = J.useCallback(function () {
						return (u.current = !1);
					}, []);
				return (
					J.useEffect(
						function () {
							return function () {
								return document.removeEventListener("pointerup", c);
							};
						},
						[c],
					),
					(0, Z.jsx)(
						oq,
						eq(eR({ asChild: !0 }, a), {
							children: (0, Z.jsx)(
								oL.button,
								eq(
									eR(
										{
											"aria-describedby": o.open ? o.contentId : void 0,
											"data-state": o.stateAttribute,
										},
										r,
									),
									{
										ref: l,
										onPointerMove: oP(e.onPointerMove, function (e) {
											"touch" !== e.pointerType &&
												(s.current ||
													i.isPointerInTransitRef.current ||
													(o.onTriggerEnter(), (s.current = !0)));
										}),
										onPointerLeave: oP(e.onPointerLeave, function () {
											o.onTriggerLeave(), (s.current = !1);
										}),
										onPointerDown: oP(e.onPointerDown, function () {
											(u.current = !0),
												document.addEventListener("pointerup", c, { once: !0 });
										}),
										onFocus: oP(e.onFocus, function () {
											u.current || o.onOpen();
										}),
										onBlur: oP(e.onBlur, o.onClose),
										onClick: oP(e.onClick, o.onClose),
									},
								),
							),
						}),
					)
				);
			});
		ib.displayName = iy;
		var iw = "TooltipPortal",
			ix = eu(io(iw, { forceMount: void 0 }), 2),
			iE = ix[0],
			iS = ix[1],
			iC = function (e) {
				var t = e.__scopeTooltip,
					n = e.forceMount,
					r = e.children,
					o = e.container,
					i = im(iw, t);
				return (0, Z.jsx)(iE, {
					scope: t,
					forceMount: n,
					children: (0, Z.jsx)(o7, {
						present: n || i.open,
						children: (0, Z.jsx)(o9, {
							asChild: !0,
							container: o,
							children: r,
						}),
					}),
				});
			};
		iC.displayName = iw;
		var iP = "TooltipContent",
			iA = J.forwardRef(function (e, t) {
				var n = iS(iP, e.__scopeTooltip),
					r = e.forceMount,
					o = void 0 === r ? n.forceMount : r,
					i = e.side,
					a = void 0 === i ? "top" : i,
					l = eQ(e, ["forceMount", "side"]),
					u = im(iP, e.__scopeTooltip);
				return (0, Z.jsx)(o7, {
					present: o || u.open,
					children: u.disableHoverableContent
						? (0, Z.jsx)(iO, eq(eR({ side: a }, l), { ref: t }))
						: (0, Z.jsx)(i_, eq(eR({ side: a }, l), { ref: t })),
				});
			}),
			i_ = J.forwardRef(function (e, t) {
				var n = im(iP, e.__scopeTooltip),
					r = ic(iP, e.__scopeTooltip),
					o = J.useRef(null),
					i = oT(t, o),
					a = eu(J.useState(null), 2),
					l = a[0],
					u = a[1],
					s = n.trigger,
					c = n.onClose,
					f = o.current,
					d = r.onPointerInTransitChange,
					h = J.useCallback(
						function () {
							u(null), d(!1);
						},
						[d],
					),
					p = J.useCallback(
						function (e, t) {
							var n,
								r,
								o,
								i,
								a,
								l,
								s = e.currentTarget,
								c = { x: e.clientX, y: e.clientY },
								f = (function (e, t) {
									var n = Math.abs(t.top - e.y),
										r = Math.abs(t.bottom - e.y),
										o = Math.abs(t.right - e.x),
										i = Math.abs(t.left - e.x);
									switch (Math.min(n, r, o, i)) {
										case i:
											return "left";
										case o:
											return "right";
										case n:
											return "top";
										case r:
											return "bottom";
										default:
											throw Error("unreachable");
									}
								})(c, s.getBoundingClientRect()),
								h = (function (e, t) {
									var n =
											arguments.length > 2 && void 0 !== arguments[2]
												? arguments[2]
												: 5,
										r = [];
									switch (t) {
										case "top":
											r.push(
												{ x: e.x - n, y: e.y + n },
												{ x: e.x + n, y: e.y + n },
											);
											break;
										case "bottom":
											r.push(
												{ x: e.x - n, y: e.y - n },
												{ x: e.x + n, y: e.y - n },
											);
											break;
										case "left":
											r.push(
												{ x: e.x + n, y: e.y - n },
												{ x: e.x + n, y: e.y + n },
											);
											break;
										case "right":
											r.push(
												{ x: e.x - n, y: e.y - n },
												{ x: e.x - n, y: e.y + n },
											);
									}
									return r;
								})(c, f),
								p =
									((r = (n = t.getBoundingClientRect()).top),
									(o = n.right),
									(i = n.bottom),
									[
										{ x: (a = n.left), y: r },
										{ x: o, y: r },
										{ x: o, y: i },
										{ x: a, y: i },
									]);
							u(
								((l = ec(h).concat(ec(p)).slice()).sort(function (e, t) {
									return e.x < t.x
										? -1
										: e.x > t.x
											? 1
											: e.y < t.y
												? -1
												: 1 * !!(e.y > t.y);
								}),
								(function (e) {
									if (e.length <= 1) return e.slice();
									for (var t = [], n = 0; n < e.length; n++) {
										for (var r = e[n]; t.length >= 2; ) {
											var o = t[t.length - 1],
												i = t[t.length - 2];
											if (
												(o.x - i.x) * (r.y - i.y) >=
												(o.y - i.y) * (r.x - i.x)
											)
												t.pop();
											else break;
										}
										t.push(r);
									}
									t.pop();
									for (var a = [], l = e.length - 1; l >= 0; l--) {
										for (var u = e[l]; a.length >= 2; ) {
											var s = a[a.length - 1],
												c = a[a.length - 2];
											if (
												(s.x - c.x) * (u.y - c.y) >=
												(s.y - c.y) * (u.x - c.x)
											)
												a.pop();
											else break;
										}
										a.push(u);
									}
									return (a.pop(),
									1 === t.length &&
										1 === a.length &&
										t[0].x === a[0].x &&
										t[0].y === a[0].y)
										? t
										: t.concat(a);
								})(l)),
							),
								d(!0);
						},
						[d],
					);
				return (
					J.useEffect(
						function () {
							return function () {
								return h();
							};
						},
						[h],
					),
					J.useEffect(
						function () {
							if (s && f) {
								var e = function (e) {
										return p(e, f);
									},
									t = function (e) {
										return p(e, s);
									};
								return (
									s.addEventListener("pointerleave", e),
									f.addEventListener("pointerleave", t),
									function () {
										s.removeEventListener("pointerleave", e),
											f.removeEventListener("pointerleave", t);
									}
								);
							}
						},
						[s, f, p, h],
					),
					J.useEffect(
						function () {
							if (l) {
								var e = function (e) {
									var t = e.target,
										n = { x: e.clientX, y: e.clientY },
										r =
											(null == s ? void 0 : s.contains(t)) ||
											(null == f ? void 0 : f.contains(t)),
										o = !(function (e, t) {
											for (
												var n = e.x, r = e.y, o = !1, i = 0, a = t.length - 1;
												i < t.length;
												a = i++
											) {
												var l = t[i].x,
													u = t[i].y,
													s = t[a].x,
													c = t[a].y;
												u > r != c > r &&
													n < ((s - l) * (r - u)) / (c - u) + l &&
													(o = !o);
											}
											return o;
										})(n, l);
									r ? h() : o && (h(), c());
								};
								return (
									document.addEventListener("pointermove", e),
									function () {
										return document.removeEventListener("pointermove", e);
									}
								);
							}
						},
						[s, f, l, c, h],
					),
					(0, Z.jsx)(iO, eq(eR({}, e), { ref: i }))
				);
			}),
			iT = eu(io(ih, { isInside: !1 }), 2),
			iR = iT[0],
			iN = iT[1],
			iO = J.forwardRef(function (e, t) {
				var n = e.__scopeTooltip,
					r = e.children,
					o = e["aria-label"],
					i = e.onEscapeKeyDown,
					a = e.onPointerDownOutside,
					l = eQ(e, [
						"__scopeTooltip",
						"children",
						"aria-label",
						"onEscapeKeyDown",
						"onPointerDownOutside",
					]),
					u = im(iP, n),
					s = ii(n),
					c = u.onClose;
				return (
					J.useEffect(
						function () {
							return (
								document.addEventListener(il, c),
								function () {
									return document.removeEventListener(il, c);
								}
							);
						},
						[c],
					),
					J.useEffect(
						function () {
							if (u.trigger) {
								var e = function (e) {
									var t = e.target;
									(null == t ? void 0 : t.contains(u.trigger)) && c();
								};
								return (
									window.addEventListener("scroll", e, { capture: !0 }),
									function () {
										return window.removeEventListener("scroll", e, {
											capture: !0,
										});
									}
								);
							}
						},
						[u.trigger, c],
					),
					(0, Z.jsx)(e6.DismissableLayer, {
						asChild: !0,
						disableOutsidePointerEvents: !1,
						onEscapeKeyDown: i,
						onPointerDownOutside: a,
						onFocusOutside: function (e) {
							return e.preventDefault();
						},
						onDismiss: c,
						children: (0, Z.jsxs)(
							o1,
							eq(eR({ "data-state": u.stateAttribute }, s, l), {
								ref: t,
								style: eR({}, l.style, {
									"--radix-tooltip-content-transform-origin":
										"var(--radix-popper-transform-origin)",
									"--radix-tooltip-content-available-width":
										"var(--radix-popper-available-width)",
									"--radix-tooltip-content-available-height":
										"var(--radix-popper-available-height)",
									"--radix-tooltip-trigger-width":
										"var(--radix-popper-anchor-width)",
									"--radix-tooltip-trigger-height":
										"var(--radix-popper-anchor-height)",
								}),
								children: [
									(0, Z.jsx)(ok, { children: r }),
									(0, Z.jsx)(iR, {
										scope: n,
										isInside: !0,
										children: (0, Z.jsx)(it, {
											id: u.contentId,
											role: "tooltip",
											children: o || r,
										}),
									}),
								],
							}),
						),
					})
				);
			});
		iA.displayName = iP;
		var iI = "TooltipArrow",
			iB = J.forwardRef(function (e, t) {
				var n = e.__scopeTooltip,
					r = eQ(e, ["__scopeTooltip"]),
					o = ii(n);
				return iN(iI, n).isInside
					? null
					: (0, Z.jsx)(o5, eq(eR({}, o, r), { ref: t }));
			});
		function iM(e) {
			var t = e.position,
				n = e.hasBeak,
				r = e.title,
				o = e.description,
				i = e.ariaLabel,
				a = e.delayDurationMs,
				l = e.children,
				u = e.open,
				s = e.onOpenChange,
				c = e.contentClassName,
				f = eu(t.split("-"), 2),
				d = f[0],
				h = f[1],
				p = null != i ? i : "string" == typeof r && null == o ? r : void 0;
			return J.createElement(
				id,
				{ delayDuration: void 0 === a ? 500 : a },
				J.createElement(
					ig,
					{ open: u, onOpenChange: s },
					l,
					J.createElement(
						iC,
						null,
						J.createElement(
							iA,
							{
								side: d,
								align: h,
								"aria-label": p,
								className: eJ(
									"foundation-web-portal-zindex bg-inverse-surface-0 padding-y-xsmall padding-x-small radius-small shadow-transient-low",
									c,
								),
								sideOffset: 5,
							},
							(void 0 === n || n) &&
								J.createElement(
									iB,
									{ asChild: !0 },
									J.createElement(oC, {
										className: "content-[var(--inverse-surface-0)]",
									}),
								),
							J.createElement(
								"div",
								{ className: "flex flex-col text-truncate-split" },
								J.createElement(
									"div",
									{ className: "text-caption-medium content-inverse-default" },
									r,
								),
								o &&
									J.createElement(
										"div",
										{
											className:
												"text-body-small padding-top-xsmall content-inverse-default max-width-[calc(var(--size-100)*50)]",
										},
										o,
									),
							),
						),
					),
				),
			);
		}
		function iH(e) {
			var t = e.children,
				n = e.asChild,
				r = e.className;
			return J.createElement(ib, { asChild: n, className: r }, t);
		}
		iB.displayName = iI;
		var ik = function (e) {
				var t = e.title,
					n = e.description,
					r = e.position;
				return ee().createElement(
					iM,
					{
						position: void 0 === r ? "top-center" : r,
						title: t,
						description: n,
					},
					ee().createElement(
						iH,
						{ asChild: !0 },
						ee().createElement(
							"span",
							{
								role: "button",
								tabIndex: 0,
								"aria-label": t,
								className: "flex items-center content-muted",
								"data-testid": "label-tooltip-trigger",
							},
							ee().createElement(oS, {
								name: "icon-regular-circle-i",
								size: "Small",
							}),
						),
					),
				);
			},
			iD = {
				Standard: "bg-none",
				Contrast: "bg-shift-200",
				Utility: "bg-none",
			},
			iL = {
				Standard: "stroke-standard",
				Contrast: "stroke-none",
				Utility: "stroke-none",
			};
		function ij(e, t) {
			var n = eu(t, 2),
				r = n[0];
			return Math.min(n[1], Math.max(r, e));
		}
		var iF = J.createContext(void 0);
		function iU(e) {
			var t = J.useContext(iF);
			return e || t || "ltr";
		}
		var iG = J.forwardRef(function (e, t) {
			return (0, Z.jsx)(
				nT.span,
				eq(eR({}, e), {
					ref: t,
					style: eR(
						{
							position: "absolute",
							border: 0,
							width: 1,
							height: 1,
							padding: 0,
							margin: -1,
							overflow: "hidden",
							clip: "rect(0, 0, 0, 0)",
							whiteSpace: "nowrap",
							wordWrap: "normal",
						},
						e.style,
					),
				}),
			);
		});
		iG.displayName = "VisuallyHidden";
		var iV = [" ", "Enter", "ArrowUp", "ArrowDown"],
			iz = [" ", "Enter"],
			iW = "Select",
			iK = eu(
				((f = (c = eu(e5((s = iW + "CollectionProvider")), 2))[0]),
				(d = c[1]),
				(p = (h = eu(
					f(s, { collectionRef: { current: null }, itemMap: new Map() }),
					2,
				))[0]),
				(v = h[1]),
				((m = function (e) {
					var t = e.scope,
						n = e.children,
						r = ee().useRef(null),
						o = ee().useRef(new Map()).current;
					return (0, Z.jsx)(p, {
						scope: t,
						itemMap: o,
						collectionRef: r,
						children: n,
					});
				}).displayName = s),
				(y = nP((g = iW + "CollectionSlot"))),
				((b = ee().forwardRef(function (e, t) {
					var n = e.scope,
						r = e.children,
						o = e3(t, v(g, n).collectionRef);
					return (0, Z.jsx)(y, { ref: o, children: r });
				})).displayName = g),
				(x = "data-radix-collection-item"),
				(E = nP((w = iW + "CollectionItemSlot"))),
				((S = ee().forwardRef(function (e, t) {
					var n = e.scope,
						r = e.children,
						o = eQ(e, ["scope", "children"]),
						i = ee().useRef(null),
						a = e3(t, i),
						l = v(w, n);
					return (
						ee().useEffect(function () {
							return (
								l.itemMap.set(i, eR({ ref: i }, o)),
								function () {
									l.itemMap.delete(i);
								}
							);
						}),
						(0, Z.jsx)(E, eq(eR({}, eT({}, x, "")), { ref: a, children: r }))
					);
				})).displayName = w),
				[
					{ Provider: m, Slot: b, ItemSlot: S },
					function (e) {
						var t = v(iW + "CollectionConsumer", e);
						return ee().useCallback(
							function () {
								var e = t.collectionRef.current;
								if (!e) return [];
								var n = Array.from(e.querySelectorAll("[".concat(x, "]")));
								return Array.from(t.itemMap.values()).sort(function (e, t) {
									return n.indexOf(e.ref.current) - n.indexOf(t.ref.current);
								});
							},
							[t.collectionRef, t.itemMap],
						);
					},
					d,
				]),
				3,
			),
			iX = iK[0],
			iY = iK[1],
			iZ = eu(e5(iW, [iK[2], nM]), 2),
			iq = iZ[0];
		iZ[1];
		var iQ = nM(),
			i$ = eu(iq(iW), 2),
			iJ = i$[0],
			i0 = i$[1],
			i1 = eu(iq(iW), 2),
			i2 = i1[0],
			i3 = i1[1],
			i5 = function (e) {
				var t = e.__scopeSelect,
					n = e.children,
					r = e.open,
					o = e.defaultOpen,
					i = e.onOpenChange,
					a = e.value,
					l = e.defaultValue,
					u = e.onValueChange,
					s = e.dir,
					c = e.name,
					f = e.autoComplete,
					d = e.disabled,
					h = e.required,
					p = e.form,
					v = iQ(t),
					m = eu(J.useState(null), 2),
					g = m[0],
					y = m[1],
					b = eu(J.useState(null), 2),
					w = b[0],
					x = b[1],
					E = eu(J.useState(!1), 2),
					S = E[0],
					C = E[1],
					P = iU(s),
					A = eu(n1({ prop: r, defaultProp: o, onChange: i }), 2),
					_ = A[0],
					T = A[1],
					R = eu(n1({ prop: a, defaultProp: l, onChange: u }), 2),
					N = R[0],
					O = R[1],
					I = J.useRef(null),
					B = !g || p || !!g.closest("form"),
					M = eu(J.useState(new Set()), 2),
					H = M[0],
					k = M[1],
					D = Array.from(H)
						.map(function (e) {
							return e.props.value;
						})
						.join(";");
				return (0, Z.jsx)(
					nL,
					eq(eR({}, v), {
						children: (0, Z.jsxs)(iJ, {
							required: h,
							scope: t,
							trigger: g,
							onTriggerChange: y,
							valueNode: w,
							onValueNodeChange: x,
							valueNodeHasChildren: S,
							onValueNodeHasChildrenChange: C,
							contentId: tn(),
							value: N,
							onValueChange: O,
							open: void 0 !== _ && _,
							onOpenChange: T,
							dir: P,
							triggerPointerDownPosRef: I,
							disabled: d,
							children: [
								(0, Z.jsx)(iX.Provider, {
									scope: t,
									children: (0, Z.jsx)(i2, {
										scope: e.__scopeSelect,
										onNativeOptionAdd: J.useCallback(function (e) {
											k(function (t) {
												return new Set(t).add(e);
											});
										}, []),
										onNativeOptionRemove: J.useCallback(function (e) {
											k(function (t) {
												var n = new Set(t);
												return n.delete(e), n;
											});
										}, []),
										children: n,
									}),
								}),
								B
									? (0, Z.jsxs)(
											aB,
											{
												"aria-hidden": !0,
												required: h,
												tabIndex: -1,
												name: c,
												autoComplete: f,
												value: N,
												onChange: function (e) {
													return O(e.target.value);
												},
												disabled: d,
												form: p,
												children: [
													void 0 === N
														? (0, Z.jsx)("option", { value: "" })
														: null,
													Array.from(H),
												],
											},
											D,
										)
									: null,
							],
						}),
					}),
				);
			};
		i5.displayName = iW;
		var i4 = "SelectTrigger",
			i6 = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r = e.disabled,
					o = eQ(e, ["__scopeSelect", "disabled"]),
					i = iQ(n),
					a = i0(i4, n),
					l = a.disabled || (void 0 !== r && r),
					u = e3(t, a.onTriggerChange),
					s = iY(n),
					c = J.useRef("touch"),
					f = eu(
						aM(function (e) {
							var t = s().filter(function (e) {
									return !e.disabled;
								}),
								n = t.find(function (e) {
									return e.value === a.value;
								}),
								r = aH(t, e, n);
							void 0 !== r && a.onValueChange(r.value);
						}),
						3,
					),
					d = f[0],
					h = f[1],
					p = f[2],
					v = function (e) {
						l || (a.onOpenChange(!0), p()),
							e &&
								(a.triggerPointerDownPosRef.current = {
									x: Math.round(e.pageX),
									y: Math.round(e.pageY),
								});
					};
				return (0, Z.jsx)(
					nF,
					eq(eR({ asChild: !0 }, i), {
						children: (0, Z.jsx)(
							nT.button,
							eq(
								eR(
									{
										type: "button",
										role: "combobox",
										"aria-controls": a.contentId,
										"aria-expanded": a.open,
										"aria-required": a.required,
										"aria-autocomplete": "none",
										dir: a.dir,
										"data-state": a.open ? "open" : "closed",
										disabled: l,
										"data-disabled": l ? "" : void 0,
										"data-placeholder": aI(a.value) ? "" : void 0,
									},
									o,
								),
								{
									ref: u,
									onClick: e0(o.onClick, function (e) {
										e.currentTarget.focus(), "mouse" !== c.current && v(e);
									}),
									onPointerDown: e0(o.onPointerDown, function (e) {
										c.current = e.pointerType;
										var t = e.target;
										t.hasPointerCapture(e.pointerId) &&
											t.releasePointerCapture(e.pointerId),
											0 === e.button &&
												!1 === e.ctrlKey &&
												"mouse" === e.pointerType &&
												(v(e), e.preventDefault());
									}),
									onKeyDown: e0(o.onKeyDown, function (e) {
										var t = "" !== d.current;
										e.ctrlKey ||
											e.altKey ||
											e.metaKey ||
											1 !== e.key.length ||
											h(e.key),
											(!t || " " !== e.key) &&
												iV.includes(e.key) &&
												(v(), e.preventDefault());
									}),
								},
							),
						),
					}),
				);
			});
		i6.displayName = i4;
		var i8 = "SelectValue",
			i9 = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r = (e.className, e.style, e.children),
					o = e.placeholder,
					i = eQ(e, [
						"__scopeSelect",
						"className",
						"style",
						"children",
						"placeholder",
					]),
					a = i0(i8, n),
					l = a.onValueNodeHasChildrenChange,
					u = void 0 !== r,
					s = e3(t, a.onValueNodeChange);
				return (
					e7(
						function () {
							l(u);
						},
						[l, u],
					),
					(0, Z.jsx)(
						nT.span,
						eq(eR({}, i), {
							ref: s,
							style: { pointerEvents: "none" },
							children: aI(a.value)
								? (0, Z.jsx)(Z.Fragment, { children: void 0 === o ? "" : o })
								: r,
						}),
					)
				);
			});
		i9.displayName = i8;
		var i7 = J.forwardRef(function (e, t) {
			e.__scopeSelect;
			var n = e.children,
				r = eQ(e, ["__scopeSelect", "children"]);
			return (0, Z.jsx)(
				nT.span,
				eq(eR({ "aria-hidden": !0 }, r), { ref: t, children: n || "▼" }),
			);
		});
		i7.displayName = "SelectIcon";
		var ae = function (e) {
			return (0, Z.jsx)(n$, eR({ asChild: !0 }, e));
		};
		ae.displayName = "SelectPortal";
		var at = "SelectContent",
			an = J.forwardRef(function (e, t) {
				var n = i0(at, e.__scopeSelect),
					r = eu(J.useState(), 2),
					o = r[0],
					i = r[1];
				return (e7(function () {
					i(new DocumentFragment());
				}, []),
				n.open)
					? (0, Z.jsx)(al, eq(eR({}, e), { ref: t }))
					: o
						? ez.createPortal(
								(0, Z.jsx)(ao, {
									scope: e.__scopeSelect,
									children: (0, Z.jsx)(iX.Slot, {
										scope: e.__scopeSelect,
										children: (0, Z.jsx)("div", { children: e.children }),
									}),
								}),
								o,
							)
						: null;
			});
		an.displayName = at;
		var ar = eu(iq(at), 2),
			ao = ar[0],
			ai = ar[1],
			aa = nP("SelectContent.RemoveScroll"),
			al = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r = e.position,
					o = void 0 === r ? "item-aligned" : r,
					i = e.onCloseAutoFocus,
					a = e.onEscapeKeyDown,
					l = e.onPointerDownOutside,
					u = e.side,
					s = e.sideOffset,
					c = e.align,
					f = e.alignOffset,
					d = e.arrowPadding,
					h = e.collisionBoundary,
					p = e.collisionPadding,
					v = e.sticky,
					m = e.hideWhenDetached,
					g = e.avoidCollisions,
					y = eQ(e, [
						"__scopeSelect",
						"position",
						"onCloseAutoFocus",
						"onEscapeKeyDown",
						"onPointerDownOutside",
						"side",
						"sideOffset",
						"align",
						"alignOffset",
						"arrowPadding",
						"collisionBoundary",
						"collisionPadding",
						"sticky",
						"hideWhenDetached",
						"avoidCollisions",
					]),
					b = i0(at, n),
					w = eu(J.useState(null), 2),
					x = w[0],
					E = w[1],
					S = eu(J.useState(null), 2),
					C = S[0],
					P = S[1],
					A = e3(t, function (e) {
						return E(e);
					}),
					_ = eu(J.useState(null), 2),
					T = _[0],
					R = _[1],
					N = eu(J.useState(null), 2),
					O = N[0],
					I = N[1],
					B = iY(n),
					M = eu(J.useState(!1), 2),
					H = M[0],
					k = M[1],
					D = J.useRef(!1);
				J.useEffect(
					function () {
						if (x) return n9(x);
					},
					[x],
				),
					(0, e8.useFocusGuards)();
				var L = J.useCallback(
						function (e) {
							var t = on(
									B().map(function (e) {
										return e.ref.current;
									}),
								),
								n = t[0],
								r = eu(t.slice(1).slice(-1), 1)[0],
								o = document.activeElement,
								i = !0,
								a = !1,
								l = void 0;
							try {
								for (
									var u, s = e[Symbol.iterator]();
									!(i = (u = s.next()).done);
									i = !0
								) {
									var c = u.value;
									if (
										c === o ||
										(null == c || c.scrollIntoView({ block: "nearest" }),
										c === n && C && (C.scrollTop = 0),
										c === r && C && (C.scrollTop = C.scrollHeight),
										null == c || c.focus(),
										document.activeElement !== o)
									)
										return;
								}
							} catch (e) {
								(a = !0), (l = e);
							} finally {
								try {
									i || null == s.return || s.return();
								} finally {
									if (a) throw l;
								}
							}
						},
						[B, C],
					),
					j = J.useCallback(
						function () {
							return L([T, x]);
						},
						[L, T, x],
					);
				J.useEffect(
					function () {
						H && j();
					},
					[H, j],
				);
				var F = b.onOpenChange,
					U = b.triggerPointerDownPosRef;
				J.useEffect(
					function () {
						if (x) {
							var e = { x: 0, y: 0 },
								t = function (t) {
									var n, r, o, i;
									e = {
										x: Math.abs(
											Math.round(t.pageX) -
												(null != (n = null == (o = U.current) ? void 0 : o.x)
													? n
													: 0),
										),
										y: Math.abs(
											Math.round(t.pageY) -
												(null != (r = null == (i = U.current) ? void 0 : i.y)
													? r
													: 0),
										),
									};
								},
								n = function (n) {
									e.x <= 10 && e.y <= 10
										? n.preventDefault()
										: x.contains(n.target) || F(!1),
										document.removeEventListener("pointermove", t),
										(U.current = null);
								};
							return (
								null !== U.current &&
									(document.addEventListener("pointermove", t),
									document.addEventListener("pointerup", n, {
										capture: !0,
										once: !0,
									})),
								function () {
									document.removeEventListener("pointermove", t),
										document.removeEventListener("pointerup", n, {
											capture: !0,
										});
								}
							);
						}
					},
					[x, F, U],
				),
					J.useEffect(
						function () {
							var e = function () {
								return F(!1);
							};
							return (
								window.addEventListener("blur", e),
								window.addEventListener("resize", e),
								function () {
									window.removeEventListener("blur", e),
										window.removeEventListener("resize", e);
								}
							);
						},
						[F],
					);
				var G = eu(
						aM(function (e) {
							var t = B().filter(function (e) {
									return !e.disabled;
								}),
								n = t.find(function (e) {
									return e.ref.current === document.activeElement;
								}),
								r = aH(t, e, n);
							r &&
								setTimeout(function () {
									return r.ref.current.focus();
								});
						}),
						2,
					),
					V = G[0],
					z = G[1],
					W = J.useCallback(
						function (e, t, n) {
							var r = !D.current && !n;
							((void 0 !== b.value && b.value === t) || r) &&
								(R(e), r && (D.current = !0));
						},
						[b.value],
					),
					K = J.useCallback(
						function () {
							return null == x ? void 0 : x.focus();
						},
						[x],
					),
					X = J.useCallback(
						function (e, t, n) {
							var r = !D.current && !n;
							((void 0 !== b.value && b.value === t) || r) && I(e);
						},
						[b.value],
					),
					Y = "popper" === o ? as : au,
					q =
						Y === as
							? {
									side: u,
									sideOffset: s,
									align: c,
									alignOffset: f,
									arrowPadding: d,
									collisionBoundary: h,
									collisionPadding: p,
									sticky: v,
									hideWhenDetached: m,
									avoidCollisions: g,
								}
							: {};
				return (0, Z.jsx)(ao, {
					scope: n,
					content: x,
					viewport: C,
					onViewportChange: P,
					itemRefCallback: W,
					selectedItem: T,
					onItemLeave: K,
					itemTextRefCallback: X,
					focusSelectedItem: j,
					selectedItemText: O,
					position: o,
					isPositioned: H,
					searchRef: V,
					children: (0, Z.jsx)(rD, {
						as: aa,
						allowPinchZoom: !0,
						children: (0, Z.jsx)(e9.FocusScope, {
							asChild: !0,
							trapped: b.open,
							onMountAutoFocus: function (e) {
								e.preventDefault();
							},
							onUnmountAutoFocus: e0(i, function (e) {
								var t;
								null == (t = b.trigger) || t.focus({ preventScroll: !0 }),
									e.preventDefault();
							}),
							children: (0, Z.jsx)(e6.DismissableLayer, {
								asChild: !0,
								disableOutsidePointerEvents: !0,
								onEscapeKeyDown: a,
								onPointerDownOutside: l,
								onFocusOutside: function (e) {
									return e.preventDefault();
								},
								onDismiss: function () {
									return b.onOpenChange(!1);
								},
								children: (0, Z.jsx)(
									Y,
									eq(
										eR(
											{
												role: "listbox",
												id: b.contentId,
												"data-state": b.open ? "open" : "closed",
												dir: b.dir,
												onContextMenu: function (e) {
													return e.preventDefault();
												},
											},
											y,
											q,
										),
										{
											onPlaced: function () {
												return k(!0);
											},
											ref: A,
											style: eR(
												{
													display: "flex",
													flexDirection: "column",
													outline: "none",
												},
												y.style,
											),
											onKeyDown: e0(y.onKeyDown, function (e) {
												var t = e.ctrlKey || e.altKey || e.metaKey;
												if (
													("Tab" === e.key && e.preventDefault(),
													t || 1 !== e.key.length || z(e.key),
													["ArrowUp", "ArrowDown", "Home", "End"].includes(
														e.key,
													))
												) {
													var n = B()
														.filter(function (e) {
															return !e.disabled;
														})
														.map(function (e) {
															return e.ref.current;
														});
													if (
														(["ArrowUp", "End"].includes(e.key) &&
															(n = n.slice().reverse()),
														["ArrowUp", "ArrowDown"].includes(e.key))
													) {
														var r = e.target,
															o = n.indexOf(r);
														n = n.slice(o + 1);
													}
													setTimeout(function () {
														return L(n);
													}),
														e.preventDefault();
												}
											}),
										},
									),
								),
							}),
						}),
					}),
				});
			});
		al.displayName = "SelectContentImpl";
		var au = J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = e.onPlaced,
				o = eQ(e, ["__scopeSelect", "onPlaced"]),
				i = i0(at, n),
				a = ai(at, n),
				l = eu(J.useState(null), 2),
				u = l[0],
				s = l[1],
				c = eu(J.useState(null), 2),
				f = c[0],
				d = c[1],
				h = e3(t, function (e) {
					return d(e);
				}),
				p = iY(n),
				v = J.useRef(!1),
				m = J.useRef(!0),
				g = a.viewport,
				y = a.selectedItem,
				b = a.selectedItemText,
				w = a.focusSelectedItem,
				x = J.useCallback(
					function () {
						if (i.trigger && i.valueNode && u && f && g && y && b) {
							var e = i.trigger.getBoundingClientRect(),
								t = f.getBoundingClientRect(),
								n = i.valueNode.getBoundingClientRect(),
								o = b.getBoundingClientRect();
							if ("rtl" !== i.dir) {
								var a = o.left - t.left,
									l = n.left - a,
									s = e.left - l,
									c = e.width + s,
									d = Math.max(c, t.width),
									h = ij(l, [10, Math.max(10, window.innerWidth - 10 - d)]);
								(u.style.minWidth = c + "px"), (u.style.left = h + "px");
							} else {
								var m = t.right - o.right,
									w = window.innerWidth - n.right - m,
									x = window.innerWidth - e.right - w,
									E = e.width + x,
									S = Math.max(E, t.width),
									C = ij(w, [10, Math.max(10, window.innerWidth - 10 - S)]);
								(u.style.minWidth = E + "px"), (u.style.right = C + "px");
							}
							var P = p(),
								A = window.innerHeight - 20,
								_ = g.scrollHeight,
								T = window.getComputedStyle(f),
								R = parseInt(T.borderTopWidth, 10),
								N = parseInt(T.paddingTop, 10),
								O = parseInt(T.borderBottomWidth, 10),
								I = R + N + _ + parseInt(T.paddingBottom, 10) + O,
								B = Math.min(5 * y.offsetHeight, I),
								M = window.getComputedStyle(g),
								H = parseInt(M.paddingTop, 10),
								k = parseInt(M.paddingBottom, 10),
								D = e.top + e.height / 2 - 10,
								L = y.offsetHeight / 2,
								j = R + N + (y.offsetTop + L);
							if (j <= D) {
								var F = P.length > 0 && y === P[P.length - 1].ref.current;
								u.style.bottom = "0px";
								var U = Math.max(
									A - D,
									L +
										(F ? k : 0) +
										(f.clientHeight - g.offsetTop - g.offsetHeight) +
										O,
								);
								u.style.height = j + U + "px";
							} else {
								var G = P.length > 0 && y === P[0].ref.current;
								u.style.top = "0px";
								var V = Math.max(D, R + g.offsetTop + (G ? H : 0) + L);
								(u.style.height = V + (I - j) + "px"),
									(g.scrollTop = j - D + g.offsetTop);
							}
							(u.style.margin = "".concat(10, "px 0")),
								(u.style.minHeight = B + "px"),
								(u.style.maxHeight = A + "px"),
								null == r || r(),
								requestAnimationFrame(function () {
									return (v.current = !0);
								});
						}
					},
					[p, i.trigger, i.valueNode, u, f, g, y, b, i.dir, r],
				);
			e7(
				function () {
					return x();
				},
				[x],
			);
			var E = eu(J.useState(), 2),
				S = E[0],
				C = E[1];
			e7(
				function () {
					f && C(window.getComputedStyle(f).zIndex);
				},
				[f],
			);
			var P = J.useCallback(
				function (e) {
					e && !0 === m.current && (x(), null == w || w(), (m.current = !1));
				},
				[x, w],
			);
			return (0, Z.jsx)(af, {
				scope: n,
				contentWrapper: u,
				shouldExpandOnScrollRef: v,
				onScrollButtonChange: P,
				children: (0, Z.jsx)("div", {
					ref: s,
					style: {
						display: "flex",
						flexDirection: "column",
						position: "fixed",
						zIndex: S,
					},
					children: (0, Z.jsx)(
						nT.div,
						eq(eR({}, o), {
							ref: h,
							style: eR(
								{ boxSizing: "border-box", maxHeight: "100%" },
								o.style,
							),
						}),
					),
				}),
			});
		});
		au.displayName = "SelectItemAlignedPosition";
		var as = J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = e.align,
				o = e.collisionPadding,
				i = eQ(e, ["__scopeSelect", "align", "collisionPadding"]),
				a = iQ(n);
			return (0, Z.jsx)(
				nW,
				eq(eR({}, a, i), {
					ref: t,
					align: void 0 === r ? "start" : r,
					collisionPadding: void 0 === o ? 10 : o,
					style: eR({ boxSizing: "border-box" }, i.style, {
						"--radix-select-content-transform-origin":
							"var(--radix-popper-transform-origin)",
						"--radix-select-content-available-width":
							"var(--radix-popper-available-width)",
						"--radix-select-content-available-height":
							"var(--radix-popper-available-height)",
						"--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
						"--radix-select-trigger-height":
							"var(--radix-popper-anchor-height)",
					}),
				}),
			);
		});
		as.displayName = "SelectPopperPosition";
		var ac = eu(iq(at, {}), 2),
			af = ac[0],
			ad = ac[1],
			ah = "SelectViewport",
			ap = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r = e.nonce,
					o = eQ(e, ["__scopeSelect", "nonce"]),
					i = ai(ah, n),
					a = ad(ah, n),
					l = e3(t, i.onViewportChange),
					u = J.useRef(0);
				return (0, Z.jsxs)(Z.Fragment, {
					children: [
						(0, Z.jsx)("style", {
							dangerouslySetInnerHTML: {
								__html:
									"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}",
							},
							nonce: r,
						}),
						(0, Z.jsx)(iX.Slot, {
							scope: n,
							children: (0, Z.jsx)(
								nT.div,
								eq(
									eR(
										{ "data-radix-select-viewport": "", role: "presentation" },
										o,
									),
									{
										ref: l,
										style: eR(
											{
												position: "relative",
												flex: 1,
												overflow: "hidden auto",
											},
											o.style,
										),
										onScroll: e0(o.onScroll, function (e) {
											var t = e.currentTarget,
												n = a.contentWrapper,
												r = a.shouldExpandOnScrollRef;
											if ((null == r ? void 0 : r.current) && n) {
												var o = Math.abs(u.current - t.scrollTop);
												if (o > 0) {
													var i = window.innerHeight - 20,
														l = Math.max(
															parseFloat(n.style.minHeight),
															parseFloat(n.style.height),
														);
													if (l < i) {
														var s = l + o,
															c = Math.min(i, s),
															f = s - c;
														(n.style.height = c + "px"),
															"0px" === n.style.bottom &&
																((t.scrollTop = f > 0 ? f : 0),
																(n.style.justifyContent = "flex-end"));
													}
												}
											}
											u.current = t.scrollTop;
										}),
									},
								),
							),
						}),
					],
				});
			});
		ap.displayName = ah;
		var av = "SelectGroup",
			am = eu(iq(av), 2),
			ag = am[0],
			ay = am[1];
		J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = eQ(e, ["__scopeSelect"]),
				o = tn();
			return (0, Z.jsx)(ag, {
				scope: n,
				id: o,
				children: (0, Z.jsx)(
					nT.div,
					eq(eR({ role: "group", "aria-labelledby": o }, r), { ref: t }),
				),
			});
		}).displayName = av;
		var ab = "SelectLabel";
		J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = eQ(e, ["__scopeSelect"]),
				o = ay(ab, n);
			return (0, Z.jsx)(nT.div, eq(eR({ id: o.id }, r), { ref: t }));
		}).displayName = ab;
		var aw = "SelectItem",
			ax = eu(iq(aw), 2),
			aE = ax[0],
			aS = ax[1],
			aC = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r = e.value,
					o = e.disabled,
					i = void 0 !== o && o,
					a = e.textValue,
					l = eQ(e, ["__scopeSelect", "value", "disabled", "textValue"]),
					u = i0(aw, n),
					s = ai(aw, n),
					c = u.value === r,
					f = eu(J.useState(null != a ? a : ""), 2),
					d = f[0],
					h = f[1],
					p = eu(J.useState(!1), 2),
					v = p[0],
					m = p[1],
					g = e3(t, function (e) {
						var t;
						return null == (t = s.itemRefCallback)
							? void 0
							: t.call(s, e, r, i);
					}),
					y = tn(),
					b = J.useRef("touch"),
					w = function () {
						i || (u.onValueChange(r), u.onOpenChange(!1));
					};
				if ("" === r)
					throw Error(
						"A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.",
					);
				return (0, Z.jsx)(aE, {
					scope: n,
					value: r,
					disabled: i,
					textId: y,
					isSelected: c,
					onItemTextChange: J.useCallback(function (e) {
						h(function (t) {
							var n;
							return (
								t ||
								(null != (n = null == e ? void 0 : e.textContent)
									? n
									: ""
								).trim()
							);
						});
					}, []),
					children: (0, Z.jsx)(iX.ItemSlot, {
						scope: n,
						value: r,
						disabled: i,
						textValue: d,
						children: (0, Z.jsx)(
							nT.div,
							eq(
								eR(
									{
										role: "option",
										"aria-labelledby": y,
										"data-highlighted": v ? "" : void 0,
										"aria-selected": c && v,
										"data-state": c ? "checked" : "unchecked",
										"aria-disabled": i || void 0,
										"data-disabled": i ? "" : void 0,
										tabIndex: i ? void 0 : -1,
									},
									l,
								),
								{
									ref: g,
									onFocus: e0(l.onFocus, function () {
										return m(!0);
									}),
									onBlur: e0(l.onBlur, function () {
										return m(!1);
									}),
									onClick: e0(l.onClick, function () {
										"mouse" !== b.current && w();
									}),
									onPointerUp: e0(l.onPointerUp, function () {
										"mouse" === b.current && w();
									}),
									onPointerDown: e0(l.onPointerDown, function (e) {
										b.current = e.pointerType;
									}),
									onPointerMove: e0(l.onPointerMove, function (e) {
										if (((b.current = e.pointerType), i)) {
											var t;
											null == (t = s.onItemLeave) || t.call(s);
										} else
											"mouse" === b.current &&
												e.currentTarget.focus({ preventScroll: !0 });
									}),
									onPointerLeave: e0(l.onPointerLeave, function (e) {
										if (e.currentTarget === document.activeElement) {
											var t;
											null == (t = s.onItemLeave) || t.call(s);
										}
									}),
									onKeyDown: e0(l.onKeyDown, function (e) {
										var t;
										((null == (t = s.searchRef) ? void 0 : t.current) === "" ||
											" " !== e.key) &&
											(iz.includes(e.key) && w(),
											" " === e.key && e.preventDefault());
									}),
								},
							),
						),
					}),
				});
			});
		aC.displayName = aw;
		var aP = "SelectItemText",
			aA = J.forwardRef(function (e, t) {
				var n = e.__scopeSelect,
					r =
						(e.className,
						e.style,
						eQ(e, ["__scopeSelect", "className", "style"])),
					o = i0(aP, n),
					i = ai(aP, n),
					a = aS(aP, n),
					l = i3(aP, n),
					u = eu(J.useState(null), 2),
					s = u[0],
					c = u[1],
					f = e3(
						t,
						function (e) {
							return c(e);
						},
						a.onItemTextChange,
						function (e) {
							var t;
							return null == (t = i.itemTextRefCallback)
								? void 0
								: t.call(i, e, a.value, a.disabled);
						},
					),
					d = null == s ? void 0 : s.textContent,
					h = J.useMemo(
						function () {
							return (0, Z.jsx)(
								"option",
								{ value: a.value, disabled: a.disabled, children: d },
								a.value,
							);
						},
						[a.disabled, a.value, d],
					),
					p = l.onNativeOptionAdd,
					v = l.onNativeOptionRemove;
				return (
					e7(
						function () {
							return (
								p(h),
								function () {
									return v(h);
								}
							);
						},
						[p, v, h],
					),
					(0, Z.jsxs)(Z.Fragment, {
						children: [
							(0, Z.jsx)(nT.span, eq(eR({ id: a.textId }, r), { ref: f })),
							a.isSelected && o.valueNode && !o.valueNodeHasChildren
								? ez.createPortal(r.children, o.valueNode)
								: null,
						],
					})
				);
			});
		aA.displayName = aP;
		var a_ = "SelectItemIndicator";
		J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = eQ(e, ["__scopeSelect"]);
			return aS(a_, n).isSelected
				? (0, Z.jsx)(nT.span, eq(eR({ "aria-hidden": !0 }, r), { ref: t }))
				: null;
		}).displayName = a_;
		var aT = "SelectScrollUpButton";
		J.forwardRef(function (e, t) {
			var n = ai(aT, e.__scopeSelect),
				r = ad(aT, e.__scopeSelect),
				o = eu(J.useState(!1), 2),
				i = o[0],
				a = o[1],
				l = e3(t, r.onScrollButtonChange);
			return (
				e7(
					function () {
						if (n.viewport && n.isPositioned) {
							var e = function () {
									a(t.scrollTop > 0);
								},
								t = n.viewport;
							return (
								e(),
								t.addEventListener("scroll", e),
								function () {
									return t.removeEventListener("scroll", e);
								}
							);
						}
					},
					[n.viewport, n.isPositioned],
				),
				i
					? (0, Z.jsx)(
							aN,
							eq(eR({}, e), {
								ref: l,
								onAutoScroll: function () {
									var e = n.viewport,
										t = n.selectedItem;
									e && t && (e.scrollTop = e.scrollTop - t.offsetHeight);
								},
							}),
						)
					: null
			);
		}).displayName = aT;
		var aR = "SelectScrollDownButton";
		J.forwardRef(function (e, t) {
			var n = ai(aR, e.__scopeSelect),
				r = ad(aR, e.__scopeSelect),
				o = eu(J.useState(!1), 2),
				i = o[0],
				a = o[1],
				l = e3(t, r.onScrollButtonChange);
			return (
				e7(
					function () {
						if (n.viewport && n.isPositioned) {
							var e = function () {
									var e = t.scrollHeight - t.clientHeight;
									a(Math.ceil(t.scrollTop) < e);
								},
								t = n.viewport;
							return (
								e(),
								t.addEventListener("scroll", e),
								function () {
									return t.removeEventListener("scroll", e);
								}
							);
						}
					},
					[n.viewport, n.isPositioned],
				),
				i
					? (0, Z.jsx)(
							aN,
							eq(eR({}, e), {
								ref: l,
								onAutoScroll: function () {
									var e = n.viewport,
										t = n.selectedItem;
									e && t && (e.scrollTop = e.scrollTop + t.offsetHeight);
								},
							}),
						)
					: null
			);
		}).displayName = aR;
		var aN = J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = e.onAutoScroll,
				o = eQ(e, ["__scopeSelect", "onAutoScroll"]),
				i = ai("SelectScrollButton", n),
				a = J.useRef(null),
				l = iY(n),
				u = J.useCallback(function () {
					null !== a.current &&
						(window.clearInterval(a.current), (a.current = null));
				}, []);
			return (
				J.useEffect(
					function () {
						return function () {
							return u();
						};
					},
					[u],
				),
				e7(
					function () {
						var e,
							t = l().find(function (e) {
								return e.ref.current === document.activeElement;
							});
						null == t ||
							null == (e = t.ref.current) ||
							e.scrollIntoView({ block: "nearest" });
					},
					[l],
				),
				(0, Z.jsx)(
					nT.div,
					eq(eR({ "aria-hidden": !0 }, o), {
						ref: t,
						style: eR({ flexShrink: 0 }, o.style),
						onPointerDown: e0(o.onPointerDown, function () {
							null === a.current && (a.current = window.setInterval(r, 50));
						}),
						onPointerMove: e0(o.onPointerMove, function () {
							var e;
							null == (e = i.onItemLeave) || e.call(i),
								null === a.current && (a.current = window.setInterval(r, 50));
						}),
						onPointerLeave: e0(o.onPointerLeave, function () {
							u();
						}),
					}),
				)
			);
		});
		J.forwardRef(function (e, t) {
			e.__scopeSelect;
			var n = eQ(e, ["__scopeSelect"]);
			return (0, Z.jsx)(nT.div, eq(eR({ "aria-hidden": !0 }, n), { ref: t }));
		}).displayName = "SelectSeparator";
		var aO = "SelectArrow";
		function aI(e) {
			return "" === e || void 0 === e;
		}
		J.forwardRef(function (e, t) {
			var n = e.__scopeSelect,
				r = eQ(e, ["__scopeSelect"]),
				o = iQ(n),
				i = i0(aO, n),
				a = ai(aO, n);
			return i.open && "popper" === a.position
				? (0, Z.jsx)(nY, eq(eR({}, o, r), { ref: t }))
				: null;
		}).displayName = aO;
		var aB = J.forwardRef(function (e, t) {
			var n,
				r = e.value,
				o = eQ(e, ["value"]),
				i = J.useRef(null),
				a = e3(t, i),
				l =
					((n = J.useRef({ value: r, previous: r })),
					J.useMemo(
						function () {
							return (
								n.current.value !== r &&
									((n.current.previous = n.current.value),
									(n.current.value = r)),
								n.current.previous
							);
						},
						[r],
					));
			return (
				J.useEffect(
					function () {
						var e = i.current,
							t = Object.getOwnPropertyDescriptor(
								window.HTMLSelectElement.prototype,
								"value",
							).set;
						if (l !== r && t) {
							var n = new Event("change", { bubbles: !0 });
							t.call(e, r), e.dispatchEvent(n);
						}
					},
					[l, r],
				),
				(0, Z.jsx)(iG, {
					asChild: !0,
					children: (0, Z.jsx)(
						"select",
						eq(eR({}, o), { ref: a, defaultValue: r }),
					),
				})
			);
		});
		function aM(e) {
			var t = nN(e),
				n = J.useRef(""),
				r = J.useRef(0),
				o = J.useCallback(
					function (e) {
						var o = n.current + e;
						t(o),
							(function e(t) {
								(n.current = t),
									window.clearTimeout(r.current),
									"" !== t &&
										(r.current = window.setTimeout(function () {
											return e("");
										}, 1e3));
							})(o);
					},
					[t],
				),
				i = J.useCallback(function () {
					(n.current = ""), window.clearTimeout(r.current);
				}, []);
			return (
				J.useEffect(function () {
					return function () {
						return window.clearTimeout(r.current);
					};
				}, []),
				[n, o, i]
			);
		}
		function aH(e, t, n) {
			var r,
				o,
				i =
					t.length > 1 &&
					Array.from(t).every(function (e) {
						return e === t[0];
					})
						? t[0]
						: t,
				a = n ? e.indexOf(n) : -1,
				l =
					((r = e),
					(o = Math.max(a, 0)),
					r.map(function (e, t) {
						return r[(o + t) % r.length];
					}));
			1 === i.length &&
				(l = l.filter(function (e) {
					return e !== n;
				}));
			var u = l.find(function (e) {
				return e.textValue.toLowerCase().startsWith(i.toLowerCase());
			});
			return u !== n ? u : void 0;
		}
		aB.displayName = "BubbleSelect";
		var ak = (0, J.createContext)(null),
			aD = {
				XSmall: "size-300",
				Small: "size-400",
				Medium: "size-500",
				Large: "size-600",
			},
			aL = {
				XSmall: "padding-x-medium",
				Small: "padding-x-medium",
				Medium: "padding-x-medium",
				Large: "padding-x-large",
			},
			aj = {
				XSmall: "text-title-small",
				Small: "text-title-small",
				Medium: "text-title-medium",
				Large: "text-title-large",
			},
			aF = {
				XSmall: "text-body-small",
				Small: "text-body-small",
				Medium: "text-body-medium",
				Large: "text-body-large",
			},
			aU = {
				XSmall: "gap-xsmall",
				Small: "gap-small",
				Medium: "gap-small",
				Large: "gap-small",
			},
			aG = {
				XSmall: "radius-small",
				Small: "radius-medium",
				Medium: "radius-medium",
				Large: "radius-medium",
			},
			aV = {
				XSmall: "height-600",
				Small: "height-800",
				Medium: "height-1000",
				Large: "height-1200",
			};
		function az(e, t) {
			var n =
					arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
				r = n.checkForDefaultPrevented,
				o = void 0 === r || r;
			return function (n) {
				if ((null == e || e(n), !1 === o || !n.defaultPrevented))
					return null == t ? void 0 : t(n);
			};
		}
		function aW(e) {
			return (aW = Object.setPrototypeOf
				? Object.getPrototypeOf
				: function (e) {
						return e.__proto__ || Object.getPrototypeOf(e);
					})(e);
		}
		function aK() {
			try {
				var e = !Boolean.prototype.valueOf.call(
					Reflect.construct(Boolean, [], function () {}),
				);
			} catch (e) {}
			return (aK = function () {
				return !!e;
			})();
		}
		function aX(e, t, n) {
			t = aW(t);
			var r = aK()
				? Reflect.construct(t, n || [], aW(e).constructor)
				: t.apply(e, n);
			if (r && ("object" === e$(r) || "function" == typeof r)) return r;
			if (void 0 === e)
				throw ReferenceError(
					"this hasn't been initialised - super() hasn't been called",
				);
			return e;
		}
		function aY(e, t) {
			if (!tO(e, t)) throw TypeError("Cannot call a class as a function");
		}
		((0, J.forwardRef)(function (e, t) {
			var n = e.label,
				r = e.labelTooltip,
				o = e.ariaLabelledBy,
				i = e.ariaLabel,
				a = e.className,
				l = e.size,
				u = e.variant,
				s = void 0 === u ? "Standard" : u,
				c = e.value,
				f = e.placeholder,
				d = e.isDisabled,
				h = e.hasError,
				p = e.hint,
				v = e.onValueChange,
				m = e.onOpenChange,
				g = e.children,
				y = ox(),
				b = (0, J.useMemo)(
					function () {
						return { size: l };
					},
					[l],
				),
				w = n
					? ee().createElement(
							"span",
							{ id: y, className: eJ(aj[l], "content-emphasis") },
							n,
						)
					: null;
			return ee().createElement(
				ak.Provider,
				{ value: b },
				ee().createElement(
					"div",
					{
						className: eJ(
							"flex flex-col",
							d && ["opacity-[0.5]", "pointer-events-none"],
							aU[l],
							a,
						),
					},
					w &&
						(r
							? ee().createElement(
									"div",
									{ className: "flex items-center gap-xsmall" },
									w,
									ee().createElement(ik, r),
								)
							: w),
					ee().createElement(
						i5,
						{ value: c, disabled: d, onValueChange: v, onOpenChange: m },
						ee().createElement(
							i6,
							{
								className: eJ(
									"relative clip group/interactable outline-none",
									"foundation-web-input flex items-center justify-between width-full cursor-pointer",
									iD[s],
									iL[s],
									aG[l],
									aV[l],
									aL[l],
									aF[l],
									h
										? "stroke-system-alert focus-within:stroke-system-alert"
										: "stroke-contrast-alpha focus-within:stroke-system-emphasis",
									void 0 === c ? "content-muted" : "content-default",
								),
								ref: t,
								"aria-labelledby": n ? y : o,
								"aria-label": i,
							},
							ee().createElement(oo, null),
							ee().createElement(
								"div",
								{ className: "grow-1 text-truncate-split text-align-x-left" },
								ee().createElement(i9, { placeholder: f }),
							),
							ee().createElement(i7, {
								className: eJ(
									aD[l],
									"icon icon-regular-chevron-large-down content-default",
								),
							}),
						),
						ee().createElement(
							ae,
							null,
							ee().createElement(
								an,
								{
									position: "popper",
									className: "padding-y-small foundation-web-portal-zindex",
									style: {
										maxHeight: "var(--radix-select-content-available-height)",
									},
								},
								g,
							),
						),
					),
					p &&
						ee().createElement(
							"span",
							{
								className: eJ("text-caption-small", {
									"content-system-alert": h,
									"content-default": !h,
								}),
							},
							p,
						),
				),
			);
		}).displayName = "Dropdown"),
			"u" > typeof window && window.document && window.document.createElement;
		function aZ(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				(r.enumerable = r.enumerable || !1),
					(r.configurable = !0),
					"value" in r && (r.writable = !0),
					Object.defineProperty(e, r.key, r);
			}
		}
		function aq(e, t, n) {
			return t && aZ(e.prototype, t), n && aZ(e, n), e;
		}
		function aQ(e, t) {
			return (aQ =
				Object.setPrototypeOf ||
				function (e, t) {
					return (e.__proto__ = t), e;
				})(e, t);
		}
		function a$(e, t) {
			if ("function" != typeof t && null !== t)
				throw TypeError("Super expression must either be null or a function");
			(e.prototype = Object.create(t && t.prototype, {
				constructor: { value: e, writable: !0, configurable: !0 },
			})),
				t && aQ(e, t);
		}
		function aJ(e, t, n) {
			return (aJ = aK()
				? Reflect.construct
				: function (e, t, n) {
						var r = [null];
						r.push.apply(r, t);
						var o = new (Function.bind.apply(e, r))();
						return n && aQ(o, n.prototype), o;
					}).apply(null, arguments);
		}
		function a0(e) {
			var t = "function" == typeof Map ? new Map() : void 0;
			return (a0 = function (e) {
				if (
					null === e ||
					-1 === Function.toString.call(e).indexOf("[native code]")
				)
					return e;
				if ("function" != typeof e)
					throw TypeError("Super expression must either be null or a function");
				if (void 0 !== t) {
					if (t.has(e)) return t.get(e);
					t.set(e, n);
				}
				function n() {
					return aJ(e, arguments, aW(this).constructor);
				}
				return (
					(n.prototype = Object.create(e.prototype, {
						constructor: {
							value: n,
							enumerable: !1,
							writable: !0,
							configurable: !0,
						},
					})),
					aQ(n, e)
				);
			})(e);
		}
		function a1(e) {
			var t,
				n,
				r =
					((t = e),
					((n = J.forwardRef(function (e, t) {
						var n = e.children,
							r = eQ(e, ["children"]);
						if (J.isValidElement(n)) {
							var o,
								i,
								a,
								l,
								u,
								s = (u =
									(l =
										null ==
										(i = Object.getOwnPropertyDescriptor((o = n).props, "ref"))
											? void 0
											: i.get) &&
									"isReactWarning" in l &&
									l.isReactWarning)
									? o.ref
									: (u =
												(l =
													null ==
													(a = Object.getOwnPropertyDescriptor(o, "ref"))
														? void 0
														: a.get) &&
												"isReactWarning" in l &&
												l.isReactWarning)
										? o.props.ref
										: o.props.ref || o.ref,
								c = (function (e, t) {
									var n = eR({}, t);
									for (var r in t)
										!(function (r) {
											var o = e[r],
												i = t[r];
											/^on[A-Z]/.test(r)
												? o && i
													? (n[r] = function () {
															for (
																var e = arguments.length, t = Array(e), n = 0;
																n < e;
																n++
															)
																t[n] = arguments[n];
															var r = i.apply(void 0, ec(t));
															return o.apply(void 0, ec(t)), r;
														})
													: o && (n[r] = o)
												: "style" === r
													? (n[r] = eR({}, o, i))
													: "className" === r &&
														(n[r] = [o, i].filter(Boolean).join(" "));
										})(r);
									return eR({}, e, n);
								})(r, n.props);
							return (
								n.type !== J.Fragment && (c.ref = t ? e2(t, s) : s),
								J.cloneElement(n, c)
							);
						}
						return J.Children.count(n) > 1 ? J.Children.only(null) : null;
					})).displayName = "".concat(t, ".SlotClone")),
					n),
				o = J.forwardRef(function (e, t) {
					var n = e.children,
						o = eQ(e, ["children"]),
						i = J.Children.toArray(n),
						a = i.find(a3);
					if (a) {
						var l = a.props.children,
							u = i.map(function (e) {
								return e !== a
									? e
									: J.Children.count(l) > 1
										? J.Children.only(null)
										: J.isValidElement(l)
											? l.props.children
											: null;
							});
						return (0, Z.jsx)(
							r,
							eq(eR({}, o), {
								ref: t,
								children: J.isValidElement(l)
									? J.cloneElement(l, void 0, u)
									: null,
							}),
						);
					}
					return (0, Z.jsx)(r, eq(eR({}, o), { ref: t, children: n }));
				});
			return (o.displayName = "".concat(e, ".Slot")), o;
		}
		var a2 = Symbol("radix.slottable");
		function a3(e) {
			return (
				J.isValidElement(e) &&
				"function" == typeof e.type &&
				"__radixId" in e.type &&
				e.type.__radixId === a2
			);
		}
		a0(Map);
		var a5 = [
				"a",
				"button",
				"div",
				"form",
				"h2",
				"h3",
				"img",
				"input",
				"label",
				"li",
				"nav",
				"ol",
				"p",
				"select",
				"span",
				"svg",
				"ul",
			].reduce(function (e, t) {
				var n = a1("Primitive.".concat(t)),
					r = J.forwardRef(function (e, r) {
						var o = e.asChild,
							i = eQ(e, ["asChild"]),
							a = o ? n : t;
						return (
							"u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
							(0, Z.jsx)(a, eq(eR({}, i), { ref: r }))
						);
					});
				return (
					(r.displayName = "Primitive.".concat(t)), eq(eR({}, e), eT({}, t, r))
				);
			}, {}),
			a4 = J[" useInsertionEffect ".trim().toString()] || e7;
		Symbol("RADIX:SYNC_STATE");
		var a6 = "rovingFocusGroup.onEntryFocus",
			a8 = { bubbles: !1, cancelable: !0 },
			a9 = "RovingFocusGroup",
			a7 = eu(
				((A = (P = eu(e5((C = a9 + "CollectionProvider")), 2))[0]),
				(_ = P[1]),
				(R = (T = eu(
					A(C, { collectionRef: { current: null }, itemMap: new Map() }),
					2,
				))[0]),
				(N = T[1]),
				((O = function (e) {
					var t = e.scope,
						n = e.children,
						r = ee().useRef(null),
						o = ee().useRef(new Map()).current;
					return (0, Z.jsx)(R, {
						scope: t,
						itemMap: o,
						collectionRef: r,
						children: n,
					});
				}).displayName = C),
				(B = a1((I = a9 + "CollectionSlot"))),
				((M = ee().forwardRef(function (e, t) {
					var n = e.scope,
						r = e.children,
						o = e3(t, N(I, n).collectionRef);
					return (0, Z.jsx)(B, { ref: o, children: r });
				})).displayName = I),
				(k = "data-radix-collection-item"),
				(D = a1((H = a9 + "CollectionItemSlot"))),
				((L = ee().forwardRef(function (e, t) {
					var n = e.scope,
						r = e.children,
						o = eQ(e, ["scope", "children"]),
						i = ee().useRef(null),
						a = e3(t, i),
						l = N(H, n);
					return (
						ee().useEffect(function () {
							return (
								l.itemMap.set(i, eR({ ref: i }, o)),
								function () {
									l.itemMap.delete(i);
								}
							);
						}),
						(0, Z.jsx)(D, eq(eR({}, eT({}, k, "")), { ref: a, children: r }))
					);
				})).displayName = H),
				[
					{ Provider: O, Slot: M, ItemSlot: L },
					function (e) {
						var t = N(a9 + "CollectionConsumer", e);
						return ee().useCallback(
							function () {
								var e = t.collectionRef.current;
								if (!e) return [];
								var n = Array.from(e.querySelectorAll("[".concat(k, "]")));
								return Array.from(t.itemMap.values()).sort(function (e, t) {
									return n.indexOf(e.ref.current) - n.indexOf(t.ref.current);
								});
							},
							[t.collectionRef, t.itemMap],
						);
					},
					_,
				]),
				3,
			),
			le = a7[0],
			lt = a7[1],
			ln = eu(e5(a9, [a7[2]]), 2),
			lr = ln[0];
		ln[1];
		var lo = eu(lr(a9), 2),
			li = lo[0],
			la = lo[1],
			ll = J.forwardRef(function (e, t) {
				return (0, Z.jsx)(le.Provider, {
					scope: e.__scopeRovingFocusGroup,
					children: (0, Z.jsx)(le.Slot, {
						scope: e.__scopeRovingFocusGroup,
						children: (0, Z.jsx)(lu, eq(eR({}, e), { ref: t })),
					}),
				});
			});
		ll.displayName = a9;
		var lu = J.forwardRef(function (e, t) {
				var n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h,
					p,
					v,
					m,
					g,
					y,
					b,
					w,
					x,
					E = e.__scopeRovingFocusGroup,
					S = e.orientation,
					C = e.loop,
					P = e.dir,
					A = e.currentTabStopId,
					_ = e.defaultCurrentTabStopId,
					T = e.onCurrentTabStopIdChange,
					R = e.onEntryFocus,
					N = e.preventScrollOnEntryFocus,
					O = void 0 !== N && N,
					I = eQ(e, [
						"__scopeRovingFocusGroup",
						"orientation",
						"loop",
						"dir",
						"currentTabStopId",
						"defaultCurrentTabStopId",
						"onCurrentTabStopIdChange",
						"onEntryFocus",
						"preventScrollOnEntryFocus",
					]),
					B = J.useRef(null),
					M = e3(t, B),
					H = iU(P),
					k = eu(
						((f = (c = {
							prop: A,
							defaultProp: null != _ ? _ : null,
							onChange: T,
							caller: a9,
						}).prop),
						(d = c.defaultProp),
						(h = c.onChange),
						(p = c.caller),
						(m = (v = eu(
							((r = (n = {
								defaultProp: d,
								onChange: void 0 === h ? function () {} : h,
							}).defaultProp),
							(o = n.onChange),
							(a = (i = eu(J.useState(r), 2))[0]),
							(l = i[1]),
							(u = J.useRef(a)),
							(s = J.useRef(o)),
							a4(
								function () {
									s.current = o;
								},
								[o],
							),
							J.useEffect(
								function () {
									if (u.current !== a) {
										var e;
										null == (e = s.current) || e.call(s, a), (u.current = a);
									}
								},
								[a, u],
							),
							[a, l, s]),
							3,
						))[0]),
						(g = v[1]),
						(y = v[2]),
						(w = (b = void 0 !== f) ? f : m),
						(x = J.useRef(void 0 !== f)),
						J.useEffect(
							function () {
								var e = x.current;
								if (e !== b) {
									var t = b ? "controlled" : "uncontrolled";
									console.warn(
										""
											.concat(p, " is changing from ")
											.concat(e ? "controlled" : "uncontrolled", " to ")
											.concat(
												t,
												". Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.",
											),
									);
								}
								x.current = b;
							},
							[b, p],
						),
						[
							w,
							J.useCallback(
								function (e) {
									if (b) {
										var t,
											n = "function" == typeof e ? e(f) : e;
										n !== f && (null == (t = y.current) || t.call(y, n));
									} else g(e);
								},
								[b, f, g, y],
							),
						]),
						2,
					),
					D = k[0],
					L = k[1],
					j = eu(J.useState(!1), 2),
					F = j[0],
					U = j[1],
					G = nN(R),
					V = lt(E),
					z = J.useRef(!1),
					W = eu(J.useState(0), 2),
					K = W[0],
					X = W[1];
				return (
					J.useEffect(
						function () {
							var e = B.current;
							if (e)
								return (
									e.addEventListener(a6, G),
									function () {
										return e.removeEventListener(a6, G);
									}
								);
						},
						[G],
					),
					(0, Z.jsx)(li, {
						scope: E,
						orientation: S,
						dir: H,
						loop: void 0 !== C && C,
						currentTabStopId: D,
						onItemFocus: J.useCallback(
							function (e) {
								return L(e);
							},
							[L],
						),
						onItemShiftTab: J.useCallback(function () {
							return U(!0);
						}, []),
						onFocusableItemAdd: J.useCallback(function () {
							return X(function (e) {
								return e + 1;
							});
						}, []),
						onFocusableItemRemove: J.useCallback(function () {
							return X(function (e) {
								return e - 1;
							});
						}, []),
						children: (0, Z.jsx)(
							a5.div,
							eq(
								eR(
									{ tabIndex: F || 0 === K ? -1 : 0, "data-orientation": S },
									I,
								),
								{
									ref: M,
									style: eR({ outline: "none" }, e.style),
									onMouseDown: az(e.onMouseDown, function () {
										z.current = !0;
									}),
									onFocus: az(e.onFocus, function (e) {
										var t = !z.current;
										if (e.target === e.currentTarget && t && !F) {
											var n = new CustomEvent(a6, a8);
											if (
												(e.currentTarget.dispatchEvent(n), !n.defaultPrevented)
											) {
												var r = V().filter(function (e) {
													return e.focusable;
												});
												ld(
													[
														r.find(function (e) {
															return e.active;
														}),
														r.find(function (e) {
															return e.id === D;
														}),
													]
														.concat(ec(r))
														.filter(Boolean)
														.map(function (e) {
															return e.ref.current;
														}),
													O,
												);
											}
										}
										z.current = !1;
									}),
									onBlur: az(e.onBlur, function () {
										return U(!1);
									}),
								},
							),
						),
					})
				);
			}),
			ls = "RovingFocusGroupItem",
			lc = J.forwardRef(function (e, t) {
				var n = e.__scopeRovingFocusGroup,
					r = e.focusable,
					o = void 0 === r || r,
					i = e.active,
					a = e.tabStopId,
					l = e.children,
					u = eQ(e, [
						"__scopeRovingFocusGroup",
						"focusable",
						"active",
						"tabStopId",
						"children",
					]),
					s = tn(),
					c = a || s,
					f = la(ls, n),
					d = f.currentTabStopId === c,
					h = lt(n),
					p = f.onFocusableItemAdd,
					v = f.onFocusableItemRemove,
					m = f.currentTabStopId;
				return (
					J.useEffect(
						function () {
							if (o)
								return (
									p(),
									function () {
										return v();
									}
								);
						},
						[o, p, v],
					),
					(0, Z.jsx)(le.ItemSlot, {
						scope: n,
						id: c,
						focusable: o,
						active: void 0 !== i && i,
						children: (0, Z.jsx)(
							a5.span,
							eq(
								eR(
									{ tabIndex: d ? 0 : -1, "data-orientation": f.orientation },
									u,
								),
								{
									ref: t,
									onMouseDown: az(e.onMouseDown, function (e) {
										o ? f.onItemFocus(c) : e.preventDefault();
									}),
									onFocus: az(e.onFocus, function () {
										return f.onItemFocus(c);
									}),
									onKeyDown: az(e.onKeyDown, function (e) {
										if ("Tab" === e.key && e.shiftKey)
											return void f.onItemShiftTab();
										if (e.target === e.currentTarget) {
											var t = (function (e, t, n) {
												var r,
													o =
														((r = e.key),
														"rtl" !== n
															? r
															: "ArrowLeft" === r
																? "ArrowRight"
																: "ArrowRight" === r
																	? "ArrowLeft"
																	: r);
												if (
													!(
														"vertical" === t &&
														["ArrowLeft", "ArrowRight"].includes(o)
													) &&
													!(
														"horizontal" === t &&
														["ArrowUp", "ArrowDown"].includes(o)
													)
												)
													return lf[o];
											})(e, f.orientation, f.dir);
											if (void 0 !== t) {
												if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
													return;
												e.preventDefault();
												var n = h()
													.filter(function (e) {
														return e.focusable;
													})
													.map(function (e) {
														return e.ref.current;
													});
												if ("last" === t) n.reverse();
												else if ("prev" === t || "next" === t) {
													"prev" === t && n.reverse();
													var r,
														o,
														i = n.indexOf(e.currentTarget);
													n = f.loop
														? ((r = n),
															(o = i + 1),
															r.map(function (e, t) {
																return r[(o + t) % r.length];
															}))
														: n.slice(i + 1);
												}
												setTimeout(function () {
													return ld(n);
												});
											}
										}
									}),
									children:
										"function" == typeof l
											? l({ isCurrentTabStop: d, hasTabStop: null != m })
											: l,
								},
							),
						),
					})
				);
			});
		lc.displayName = ls;
		var lf = {
			ArrowLeft: "prev",
			ArrowUp: "prev",
			ArrowRight: "next",
			ArrowDown: "next",
			PageUp: "first",
			Home: "first",
			PageDown: "last",
			End: "last",
		};
		function ld(e) {
			var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
				n = document.activeElement,
				r = !0,
				o = !1,
				i = void 0;
			try {
				for (
					var a, l = e[Symbol.iterator]();
					!(r = (a = l.next()).done);
					r = !0
				) {
					var u = a.value;
					if (
						u === n ||
						(u.focus({ preventScroll: t }), document.activeElement !== n)
					)
						return;
				}
			} catch (e) {
				(o = !0), (i = e);
			} finally {
				try {
					r || null == l.return || l.return();
				} finally {
					if (o) throw i;
				}
			}
		}
		var lh = {
				XSmall: "radius-medium",
				Small: "radius-large",
				Medium: "radius-large",
				Large: "radius-large",
			},
			lp = {
				XSmall: "padding-x-medium",
				Small: "padding-x-medium",
				Medium: "padding-x-medium",
				Large: "padding-x-large",
			},
			lv = {
				XSmall: "padding-y-xsmall",
				Small: "padding-y-small",
				Medium: "padding-y-small",
				Large: "padding-y-medium",
			},
			lm = {
				XSmall: "gap-x-medium",
				Small: "gap-x-medium",
				Medium: "gap-x-medium",
				Large: "gap-x-large",
			},
			lg = {
				XSmall: "gap-y-xxsmall",
				Small: "gap-y-xxsmall",
				Medium: "gap-y-xsmall",
				Large: "gap-y-xsmall",
			},
			ly = {
				XSmall: "text-body-small",
				Small: "text-body-small",
				Medium: "text-body-medium",
				Large: "text-body-large",
			},
			lb = {
				XSmall: "radius-small",
				Small: "radius-medium",
				Medium: "radius-medium",
				Large: "radius-medium",
			},
			lw = (0, J.createContext)(null),
			lx = function () {
				var e = (0, J.useContext)(lw);
				if (!e) throw Error("Menu components must be used within a Menu");
				return e;
			},
			lE = function (e) {
				var t,
					n = e.children,
					r = e.className,
					o = e.size,
					i = (0, J.useContext)(ak),
					a = i ? "dropdown" : "standalone",
					l =
						null != (t = null != o ? o : null == i ? void 0 : i.size)
							? t
							: "Medium",
					u = (0, J.useMemo)(
						function () {
							return { size: l, mode: a };
						},
						[l, a],
					),
					s = eJ(
						"foundation-web-menu bg-surface-100 stroke-standard stroke-default shadow-transient-high",
						lh[l],
						r,
					),
					c =
						"standalone" === a
							? ee().createElement(
									ll,
									{ asChild: !0, orientation: "vertical", loop: !0 },
									ee().createElement(
										"div",
										{ role: "menu", tabIndex: -1, className: s },
										n,
									),
								)
							: ee().createElement("div", { className: s }, n);
				return ee().createElement(
					lw.Provider,
					{ value: u },
					"dropdown" === a
						? ee().createElement(
								ap,
								{
									asChild: !0,
									style: { width: "var(--radix-popper-anchor-width)" },
								},
								c,
							)
						: c,
				);
			},
			lS = function (e) {
				var t,
					n = e.value,
					r = e.leading,
					o = e.title,
					i = e.description,
					a = e.trailing,
					l = e.disabled,
					u = e.className,
					s = e.onSelect,
					c = e.asChild,
					f = e.children,
					d = eQ(e, [
						"value",
						"leading",
						"title",
						"description",
						"trailing",
						"disabled",
						"className",
						"onSelect",
						"asChild",
						"children",
					]),
					h = lx(),
					p = h.size,
					v = h.mode,
					m = eJ(
						or,
						"foundation-web-menu-item flex items-center content-default text-truncate-split focus-visible:hover:outline-none cursor-pointer stroke-none bg-none text-align-x-left width-full",
						ly[p],
						lp[p],
						lv[p],
						lm[p],
						lb[p],
						l && "opacity-[0.5]",
						l && "pointer-events-none",
						u,
					),
					g = ee().createElement(
						"span",
						{
							className:
								"foundation-web-menu-item-title text-no-wrap text-truncate-split content-emphasis",
						},
						o,
					);
				switch (v) {
					case "dropdown":
						g = ee().createElement(aA, { asChild: !0 }, g);
						break;
					case "standalone":
						break;
					default:
						console.error("Invalid menu mode:", v);
				}
				var y = ee().createElement(
					ee().Fragment,
					null,
					!l && ee().createElement(oo, null),
					r,
					ee().createElement(
						"div",
						{
							className: eJ("grow-1 text-truncate-split flex flex-col", lg[p]),
						},
						g,
						i &&
							ee().createElement(
								"div",
								{
									className:
										"foundation-web-menu-item-description content-muted",
								},
								i,
							),
					),
					a,
				);
				if (c) {
					d.as;
					var b = eQ(d, ["as"]),
						w = ee().Children.only(f),
						x = void 0 === o && w.props.children;
					t = ee().createElement(
						ou,
						eq(eR({}, b), {
							role: "standalone" === v ? "menuitem" : void 0,
							"aria-disabled": l || void 0,
							className: m,
							style: { outlineOffset: 0 },
							onClick: l ? void 0 : s,
						}),
						x
							? ee().cloneElement(
									w,
									{},
									ee().createElement(
										ee().Fragment,
										null,
										!l && ee().createElement(oo, null),
										w.props.children,
									),
								)
							: ee().cloneElement(w, {}, y),
					);
				} else if ("a" === d.as) {
					d.as;
					var E = d.href,
						S = eQ(d, ["as", "href"]);
					t = ee().createElement(
						"a",
						eq(eR({}, S), {
							role: "standalone" === v ? "menuitem" : void 0,
							"aria-disabled": l,
							href: l ? void 0 : E,
							className: m,
							style: { outlineOffset: 0, textDecoration: "none" },
							onClick: l ? void 0 : s,
						}),
						y,
					);
				} else {
					d.as;
					var C = eQ(d, ["as"]);
					t = ee().createElement(
						"button",
						eq(eR({ type: "button" }, C), {
							role: "standalone" === v ? "menuitem" : void 0,
							"aria-disabled": l,
							className: m,
							style: { outlineOffset: 0 },
							onClick: l ? void 0 : s,
						}),
						y,
					);
				}
				return "dropdown" === v
					? ee().createElement(aC, { value: n, disabled: l, asChild: !0 }, t)
					: ee().createElement(
							lc,
							{ asChild: !0, focusable: !0, tabStopId: n },
							t,
						);
			},
			lC = function (e) {
				null == eY ||
					eY.location.assign("/my/account#!/personalized-recommendations");
			};
		function lP(e, t) {
			var n = t && t.cache ? t.cache : lN,
				r = t && t.serializer ? t.serializer : lT;
			return (
				t && t.strategy
					? t.strategy
					: function (e, t) {
							var n,
								r,
								o = 1 === e.length ? lA : l_;
							return (
								(n = t.cache.create()),
								(r = t.serializer),
								o.bind(this, e, n, r)
							);
						}
			)(e, { cache: n, serializer: r });
		}
		function lA(e, t, n, r) {
			var o =
					null == r || "number" == typeof r || "boolean" == typeof r ? r : n(r),
				i = t.get(o);
			return void 0 === i && ((i = e.call(this, r)), t.set(o, i)), i;
		}
		function l_(e, t, n) {
			var r = Array.prototype.slice.call(arguments, 3),
				o = n(r),
				i = t.get(o);
			return void 0 === i && ((i = e.apply(this, r)), t.set(o, i)), i;
		}
		var lT = function () {
				return JSON.stringify(arguments);
			},
			lR = (function () {
				function e() {
					aY(this, e), (this.cache = Object.create(null));
				}
				return (
					aq(e, [
						{
							key: "get",
							value: function (e) {
								return this.cache[e];
							},
						},
						{
							key: "set",
							value: function (e, t) {
								this.cache[e] = t;
							},
						},
					]),
					e
				);
			})(),
			lN = {
				create: function () {
					return new lR();
				},
			},
			lO = {
				variadic: function (e, t) {
					var n, r;
					return (
						(n = t.cache.create()), (r = t.serializer), l_.bind(this, e, n, r)
					);
				},
				monadic: function (e, t) {
					var n, r;
					return (
						(n = t.cache.create()), (r = t.serializer), lA.bind(this, e, n, r)
					);
				},
			},
			lI = (function (e) {
				function t(e, n) {
					aY(this, t);
					var r,
						o = e;
					return (
						n && (o += ": " + n),
						((r = aX(this, t, [o])).code = e),
						n && (r.originalMessage = n),
						r
					);
				}
				return a$(t, e), t;
			})(a0(Error)),
			lB =
				(((j = lB || {}).MISSING_MESSAGE = "MISSING_MESSAGE"),
				(j.MISSING_FORMAT = "MISSING_FORMAT"),
				(j.ENVIRONMENT_FALLBACK = "ENVIRONMENT_FALLBACK"),
				(j.INSUFFICIENT_PATH = "INSUFFICIENT_PATH"),
				(j.INVALID_MESSAGE = "INVALID_MESSAGE"),
				(j.INVALID_KEY = "INVALID_KEY"),
				(j.FORMATTING_ERROR = "FORMATTING_ERROR"),
				j);
		function lM(e, t) {
			return lP(e, {
				cache: {
					create: function () {
						return {
							get: function (e) {
								return t[e];
							},
							set: function (e, n) {
								t[e] = n;
							},
						};
					},
				},
				strategy: lO.variadic,
			});
		}
		function lH(e, t) {
			return lM(function () {
				for (var t = arguments.length, n = Array(t), r = 0; r < t; r++)
					n[r] = arguments[r];
				return aJ(e, ec(n));
			}, t);
		}
		function lk() {
			return (lk =
				Object.assign ||
				function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n)
							Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}).apply(this, arguments);
		}
		var lD =
				/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g,
			lL = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i,
			lj = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,
			lF = /^(@+)?(\+|#+)?[rs]?$/g,
			lU = /(\*)(0+)|(#+)(0+)|(0+)/g,
			lG = /^(0+)$/;
		function lV(e) {
			var t = {};
			return (
				"r" === e[e.length - 1]
					? (t.roundingPriority = "morePrecision")
					: "s" === e[e.length - 1] && (t.roundingPriority = "lessPrecision"),
				e.replace(lF, function (e, n, r) {
					return (
						"string" != typeof r
							? ((t.minimumSignificantDigits = n.length),
								(t.maximumSignificantDigits = n.length))
							: "+" === r
								? (t.minimumSignificantDigits = n.length)
								: "#" === n[0]
									? (t.maximumSignificantDigits = n.length)
									: ((t.minimumSignificantDigits = n.length),
										(t.maximumSignificantDigits =
											n.length + ("string" == typeof r ? r.length : 0))),
						""
					);
				}),
				t
			);
		}
		function lz(e) {
			switch (e) {
				case "sign-auto":
					return { signDisplay: "auto" };
				case "sign-accounting":
				case "()":
					return { currencySign: "accounting" };
				case "sign-always":
				case "+!":
					return { signDisplay: "always" };
				case "sign-accounting-always":
				case "()!":
					return { signDisplay: "always", currencySign: "accounting" };
				case "sign-except-zero":
				case "+?":
					return { signDisplay: "exceptZero" };
				case "sign-accounting-except-zero":
				case "()?":
					return { signDisplay: "exceptZero", currencySign: "accounting" };
				case "sign-never":
				case "+_":
					return { signDisplay: "never" };
			}
		}
		function lW(e) {
			var t = lz(e);
			return t || {};
		}
		var lK =
			(((F = {})[(F.EXPECT_ARGUMENT_CLOSING_BRACE = 1)] =
				"EXPECT_ARGUMENT_CLOSING_BRACE"),
			(F[(F.EMPTY_ARGUMENT = 2)] = "EMPTY_ARGUMENT"),
			(F[(F.MALFORMED_ARGUMENT = 3)] = "MALFORMED_ARGUMENT"),
			(F[(F.EXPECT_ARGUMENT_TYPE = 4)] = "EXPECT_ARGUMENT_TYPE"),
			(F[(F.INVALID_ARGUMENT_TYPE = 5)] = "INVALID_ARGUMENT_TYPE"),
			(F[(F.EXPECT_ARGUMENT_STYLE = 6)] = "EXPECT_ARGUMENT_STYLE"),
			(F[(F.INVALID_NUMBER_SKELETON = 7)] = "INVALID_NUMBER_SKELETON"),
			(F[(F.INVALID_DATE_TIME_SKELETON = 8)] = "INVALID_DATE_TIME_SKELETON"),
			(F[(F.EXPECT_NUMBER_SKELETON = 9)] = "EXPECT_NUMBER_SKELETON"),
			(F[(F.EXPECT_DATE_TIME_SKELETON = 10)] = "EXPECT_DATE_TIME_SKELETON"),
			(F[(F.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11)] =
				"UNCLOSED_QUOTE_IN_ARGUMENT_STYLE"),
			(F[(F.EXPECT_SELECT_ARGUMENT_OPTIONS = 12)] =
				"EXPECT_SELECT_ARGUMENT_OPTIONS"),
			(F[(F.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13)] =
				"EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE"),
			(F[(F.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14)] =
				"INVALID_PLURAL_ARGUMENT_OFFSET_VALUE"),
			(F[(F.EXPECT_SELECT_ARGUMENT_SELECTOR = 15)] =
				"EXPECT_SELECT_ARGUMENT_SELECTOR"),
			(F[(F.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16)] =
				"EXPECT_PLURAL_ARGUMENT_SELECTOR"),
			(F[(F.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17)] =
				"EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT"),
			(F[(F.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18)] =
				"EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT"),
			(F[(F.INVALID_PLURAL_ARGUMENT_SELECTOR = 19)] =
				"INVALID_PLURAL_ARGUMENT_SELECTOR"),
			(F[(F.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20)] =
				"DUPLICATE_PLURAL_ARGUMENT_SELECTOR"),
			(F[(F.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21)] =
				"DUPLICATE_SELECT_ARGUMENT_SELECTOR"),
			(F[(F.MISSING_OTHER_CLAUSE = 22)] = "MISSING_OTHER_CLAUSE"),
			(F[(F.INVALID_TAG = 23)] = "INVALID_TAG"),
			(F[(F.INVALID_TAG_NAME = 25)] = "INVALID_TAG_NAME"),
			(F[(F.UNMATCHED_CLOSING_TAG = 26)] = "UNMATCHED_CLOSING_TAG"),
			(F[(F.UNCLOSED_TAG = 27)] = "UNCLOSED_TAG"),
			F);
		function lX(e) {
			return !!(
				e &&
				(void 0 === e ? "undefined" : e$(e)) === "object" &&
				0 === e.type
			);
		}
		function lY(e) {
			return !!(
				e &&
				(void 0 === e ? "undefined" : e$(e)) === "object" &&
				1 === e.type
			);
		}
		var lZ = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
			lq = {
				"001": ["H", "h"],
				419: ["h", "H", "hB", "hb"],
				AC: ["H", "h", "hb", "hB"],
				AD: ["H", "hB"],
				AE: ["h", "hB", "hb", "H"],
				AF: ["H", "hb", "hB", "h"],
				AG: ["h", "hb", "H", "hB"],
				AI: ["H", "h", "hb", "hB"],
				AL: ["h", "H", "hB"],
				AM: ["H", "hB"],
				AO: ["H", "hB"],
				AR: ["h", "H", "hB", "hb"],
				AS: ["h", "H"],
				AT: ["H", "hB"],
				AU: ["h", "hb", "H", "hB"],
				AW: ["H", "hB"],
				AX: ["H"],
				AZ: ["H", "hB", "h"],
				BA: ["H", "hB", "h"],
				BB: ["h", "hb", "H", "hB"],
				BD: ["h", "hB", "H"],
				BE: ["H", "hB"],
				BF: ["H", "hB"],
				BG: ["H", "hB", "h"],
				BH: ["h", "hB", "hb", "H"],
				BI: ["H", "h"],
				BJ: ["H", "hB"],
				BL: ["H", "hB"],
				BM: ["h", "hb", "H", "hB"],
				BN: ["hb", "hB", "h", "H"],
				BO: ["h", "H", "hB", "hb"],
				BQ: ["H"],
				BR: ["H", "hB"],
				BS: ["h", "hb", "H", "hB"],
				BT: ["h", "H"],
				BW: ["H", "h", "hb", "hB"],
				BY: ["H", "h"],
				BZ: ["H", "h", "hb", "hB"],
				CA: ["h", "hb", "H", "hB"],
				CC: ["H", "h", "hb", "hB"],
				CD: ["hB", "H"],
				CF: ["H", "h", "hB"],
				CG: ["H", "hB"],
				CH: ["H", "hB", "h"],
				CI: ["H", "hB"],
				CK: ["H", "h", "hb", "hB"],
				CL: ["h", "H", "hB", "hb"],
				CM: ["H", "h", "hB"],
				CN: ["H", "hB", "hb", "h"],
				CO: ["h", "H", "hB", "hb"],
				CP: ["H"],
				CR: ["h", "H", "hB", "hb"],
				CU: ["h", "H", "hB", "hb"],
				CV: ["H", "hB"],
				CW: ["H", "hB"],
				CX: ["H", "h", "hb", "hB"],
				CY: ["h", "H", "hb", "hB"],
				CZ: ["H"],
				DE: ["H", "hB"],
				DG: ["H", "h", "hb", "hB"],
				DJ: ["h", "H"],
				DK: ["H"],
				DM: ["h", "hb", "H", "hB"],
				DO: ["h", "H", "hB", "hb"],
				DZ: ["h", "hB", "hb", "H"],
				EA: ["H", "h", "hB", "hb"],
				EC: ["h", "H", "hB", "hb"],
				EE: ["H", "hB"],
				EG: ["h", "hB", "hb", "H"],
				EH: ["h", "hB", "hb", "H"],
				ER: ["h", "H"],
				ES: ["H", "hB", "h", "hb"],
				ET: ["hB", "hb", "h", "H"],
				FI: ["H"],
				FJ: ["h", "hb", "H", "hB"],
				FK: ["H", "h", "hb", "hB"],
				FM: ["h", "hb", "H", "hB"],
				FO: ["H", "h"],
				FR: ["H", "hB"],
				GA: ["H", "hB"],
				GB: ["H", "h", "hb", "hB"],
				GD: ["h", "hb", "H", "hB"],
				GE: ["H", "hB", "h"],
				GF: ["H", "hB"],
				GG: ["H", "h", "hb", "hB"],
				GH: ["h", "H"],
				GI: ["H", "h", "hb", "hB"],
				GL: ["H", "h"],
				GM: ["h", "hb", "H", "hB"],
				GN: ["H", "hB"],
				GP: ["H", "hB"],
				GQ: ["H", "hB", "h", "hb"],
				GR: ["h", "H", "hb", "hB"],
				GS: ["H", "h", "hb", "hB"],
				GT: ["h", "H", "hB", "hb"],
				GU: ["h", "hb", "H", "hB"],
				GW: ["H", "hB"],
				GY: ["h", "hb", "H", "hB"],
				HK: ["h", "hB", "hb", "H"],
				HN: ["h", "H", "hB", "hb"],
				HR: ["H", "hB"],
				HU: ["H", "h"],
				IC: ["H", "h", "hB", "hb"],
				ID: ["H"],
				IE: ["H", "h", "hb", "hB"],
				IL: ["H", "hB"],
				IM: ["H", "h", "hb", "hB"],
				IN: ["h", "H"],
				IO: ["H", "h", "hb", "hB"],
				IQ: ["h", "hB", "hb", "H"],
				IR: ["hB", "H"],
				IS: ["H"],
				IT: ["H", "hB"],
				JE: ["H", "h", "hb", "hB"],
				JM: ["h", "hb", "H", "hB"],
				JO: ["h", "hB", "hb", "H"],
				JP: ["H", "K", "h"],
				KE: ["hB", "hb", "H", "h"],
				KG: ["H", "h", "hB", "hb"],
				KH: ["hB", "h", "H", "hb"],
				KI: ["h", "hb", "H", "hB"],
				KM: ["H", "h", "hB", "hb"],
				KN: ["h", "hb", "H", "hB"],
				KP: ["h", "H", "hB", "hb"],
				KR: ["h", "H", "hB", "hb"],
				KW: ["h", "hB", "hb", "H"],
				KY: ["h", "hb", "H", "hB"],
				KZ: ["H", "hB"],
				LA: ["H", "hb", "hB", "h"],
				LB: ["h", "hB", "hb", "H"],
				LC: ["h", "hb", "H", "hB"],
				LI: ["H", "hB", "h"],
				LK: ["H", "h", "hB", "hb"],
				LR: ["h", "hb", "H", "hB"],
				LS: ["h", "H"],
				LT: ["H", "h", "hb", "hB"],
				LU: ["H", "h", "hB"],
				LV: ["H", "hB", "hb", "h"],
				LY: ["h", "hB", "hb", "H"],
				MA: ["H", "h", "hB", "hb"],
				MC: ["H", "hB"],
				MD: ["H", "hB"],
				ME: ["H", "hB", "h"],
				MF: ["H", "hB"],
				MG: ["H", "h"],
				MH: ["h", "hb", "H", "hB"],
				MK: ["H", "h", "hb", "hB"],
				ML: ["H"],
				MM: ["hB", "hb", "H", "h"],
				MN: ["H", "h", "hb", "hB"],
				MO: ["h", "hB", "hb", "H"],
				MP: ["h", "hb", "H", "hB"],
				MQ: ["H", "hB"],
				MR: ["h", "hB", "hb", "H"],
				MS: ["H", "h", "hb", "hB"],
				MT: ["H", "h"],
				MU: ["H", "h"],
				MV: ["H", "h"],
				MW: ["h", "hb", "H", "hB"],
				MX: ["h", "H", "hB", "hb"],
				MY: ["hb", "hB", "h", "H"],
				MZ: ["H", "hB"],
				NA: ["h", "H", "hB", "hb"],
				NC: ["H", "hB"],
				NE: ["H"],
				NF: ["H", "h", "hb", "hB"],
				NG: ["H", "h", "hb", "hB"],
				NI: ["h", "H", "hB", "hb"],
				NL: ["H", "hB"],
				NO: ["H", "h"],
				NP: ["H", "h", "hB"],
				NR: ["H", "h", "hb", "hB"],
				NU: ["H", "h", "hb", "hB"],
				NZ: ["h", "hb", "H", "hB"],
				OM: ["h", "hB", "hb", "H"],
				PA: ["h", "H", "hB", "hb"],
				PE: ["h", "H", "hB", "hb"],
				PF: ["H", "h", "hB"],
				PG: ["h", "H"],
				PH: ["h", "hB", "hb", "H"],
				PK: ["h", "hB", "H"],
				PL: ["H", "h"],
				PM: ["H", "hB"],
				PN: ["H", "h", "hb", "hB"],
				PR: ["h", "H", "hB", "hb"],
				PS: ["h", "hB", "hb", "H"],
				PT: ["H", "hB"],
				PW: ["h", "H"],
				PY: ["h", "H", "hB", "hb"],
				QA: ["h", "hB", "hb", "H"],
				RE: ["H", "hB"],
				RO: ["H", "hB"],
				RS: ["H", "hB", "h"],
				RU: ["H"],
				RW: ["H", "h"],
				SA: ["h", "hB", "hb", "H"],
				SB: ["h", "hb", "H", "hB"],
				SC: ["H", "h", "hB"],
				SD: ["h", "hB", "hb", "H"],
				SE: ["H"],
				SG: ["h", "hb", "H", "hB"],
				SH: ["H", "h", "hb", "hB"],
				SI: ["H", "hB"],
				SJ: ["H"],
				SK: ["H"],
				SL: ["h", "hb", "H", "hB"],
				SM: ["H", "h", "hB"],
				SN: ["H", "h", "hB"],
				SO: ["h", "H"],
				SR: ["H", "hB"],
				SS: ["h", "hb", "H", "hB"],
				ST: ["H", "hB"],
				SV: ["h", "H", "hB", "hb"],
				SX: ["H", "h", "hb", "hB"],
				SY: ["h", "hB", "hb", "H"],
				SZ: ["h", "hb", "H", "hB"],
				TA: ["H", "h", "hb", "hB"],
				TC: ["h", "hb", "H", "hB"],
				TD: ["h", "H", "hB"],
				TF: ["H", "h", "hB"],
				TG: ["H", "hB"],
				TH: ["H", "h"],
				TJ: ["H", "h"],
				TL: ["H", "hB", "hb", "h"],
				TM: ["H", "h"],
				TN: ["h", "hB", "hb", "H"],
				TO: ["h", "H"],
				TR: ["H", "hB"],
				TT: ["h", "hb", "H", "hB"],
				TW: ["hB", "hb", "h", "H"],
				TZ: ["hB", "hb", "H", "h"],
				UA: ["H", "hB", "h"],
				UG: ["hB", "hb", "H", "h"],
				UM: ["h", "hb", "H", "hB"],
				US: ["h", "hb", "H", "hB"],
				UY: ["h", "H", "hB", "hb"],
				UZ: ["H", "hB", "h"],
				VA: ["H", "h", "hB"],
				VC: ["h", "hb", "H", "hB"],
				VE: ["h", "H", "hB", "hb"],
				VG: ["h", "hb", "H", "hB"],
				VI: ["h", "hb", "H", "hB"],
				VN: ["H", "h"],
				VU: ["h", "H"],
				WF: ["H", "hB"],
				WS: ["h", "H"],
				XK: ["H", "hB", "h"],
				YE: ["h", "hB", "hb", "H"],
				YT: ["H", "hB"],
				ZA: ["H", "h", "hb", "hB"],
				ZM: ["h", "hb", "H", "hB"],
				ZW: ["H", "h"],
				"af-ZA": ["H", "h", "hB", "hb"],
				"ar-001": ["h", "hB", "hb", "H"],
				"ca-ES": ["H", "h", "hB"],
				"en-001": ["h", "hb", "H", "hB"],
				"en-HK": ["h", "hb", "H", "hB"],
				"en-IL": ["H", "h", "hb", "hB"],
				"en-MY": ["h", "hb", "H", "hB"],
				"es-BR": ["H", "h", "hB", "hb"],
				"es-ES": ["H", "h", "hB", "hb"],
				"es-GQ": ["H", "h", "hB", "hb"],
				"fr-CA": ["H", "h", "hB"],
				"gl-ES": ["H", "h", "hB"],
				"gu-IN": ["hB", "hb", "h", "H"],
				"hi-IN": ["hB", "h", "H"],
				"it-CH": ["H", "h", "hB"],
				"it-IT": ["H", "h", "hB"],
				"kn-IN": ["hB", "h", "H"],
				"ku-SY": ["H", "hB"],
				"ml-IN": ["hB", "h", "H"],
				"mr-IN": ["hB", "hb", "h", "H"],
				"pa-IN": ["hB", "hb", "h", "H"],
				"ta-IN": ["hB", "h", "hb", "H"],
				"te-IN": ["hB", "h", "H"],
				"zu-ZA": ["H", "hB", "hb", "h"],
			},
			lQ = new RegExp("^".concat(lZ.source, "*")),
			l$ = new RegExp("".concat(lZ.source, "*$"));
		function lJ(e, t) {
			return { start: e, end: t };
		}
		var l0 = !!Object.fromEntries,
			l1 = !!String.prototype.trimStart,
			l2 = !!String.prototype.trimEnd,
			l3 = l0
				? Object.fromEntries
				: function (e) {
						var t = {},
							n = !0,
							r = !1,
							o = void 0;
						try {
							for (
								var i, a = e[Symbol.iterator]();
								!(n = (i = a.next()).done);
								n = !0
							) {
								var l = eu(i.value, 2),
									u = l[0],
									s = l[1];
								t[u] = s;
							}
						} catch (e) {
							(r = !0), (o = e);
						} finally {
							try {
								n || null == a.return || a.return();
							} finally {
								if (r) throw o;
							}
						}
						return t;
					},
			l5 = l1
				? function (e) {
						return e.trimStart();
					}
				: function (e) {
						return e.replace(lQ, "");
					},
			l4 = l2
				? function (e) {
						return e.trimEnd();
					}
				: function (e) {
						return e.replace(l$, "");
					},
			l6 = RegExp(
				"([^\\u0009-\\u000D\\u0020\\u0085\\u00A0\\u1680\\u2000-\\u200A\\u2028-\\u2029\\u202F\\u205F\\u3000\\u0021-\\u002F\\u003A-\\u0040\\u005B-\\u005E\\u0060\\u007B-\\u007E\\u00A1-\\u00A7\\u00A9\\u00AB-\\u00AC\\u00AE\\u00B0-\\u00B1\\u00B6\\u00BB\\u00BF\\u00D7\\u00F7\\u2010-\\u2027\\u2030-\\u203E\\u2041-\\u2053\\u2055-\\u205E\\u2190-\\u245F\\u2500-\\u2775\\u2794-\\u2BFF\\u2E00-\\u2E7F\\u3001-\\u3003\\u3008-\\u3020\\u3030\\uFD3E-\\uFD3F\\uFE45-\\uFE46]*)",
				"yu",
			),
			l8 = (function () {
				function e(t) {
					var n =
						arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
					aY(this, e),
						(this.message = t),
						(this.position = { offset: 0, line: 1, column: 1 }),
						(this.ignoreTag = !!n.ignoreTag),
						(this.locale = n.locale),
						(this.requiresOtherClause = !!n.requiresOtherClause),
						(this.shouldParseSkeletons = !!n.shouldParseSkeletons);
				}
				return (
					aq(e, [
						{
							key: "parse",
							value: function () {
								if (0 !== this.offset())
									throw Error("parser can only be used once");
								if (this.message.length > 0) {
									var e = this.message.charCodeAt(0);
									if (
										35 !== e &&
										39 !== e &&
										60 !== e &&
										123 !== e &&
										125 !== e
									) {
										var t = (function (e) {
											if (0 === e.length) return null;
											for (var t = 1, n = 1, r = 0; r < e.length; ) {
												var o = e.charCodeAt(r);
												switch (o) {
													case 35:
													case 39:
													case 60:
													case 123:
													case 125:
														return null;
												}
												if (10 === o) t++, (n = 1), r++;
												else if (
													(n++, o >= 55296 && o <= 56319 && r + 1 < e.length)
												) {
													var i = e.charCodeAt(r + 1);
													r += i >= 56320 && i <= 57343 ? 2 : 1;
												} else r++;
											}
											return { offset: e.length, line: t, column: n };
										})(this.message);
										if (t) {
											var n = this.clonePosition();
											return (
												(this.position = t),
												{
													val: [
														{
															type: 0,
															value: this.message,
															location: lJ(n, this.clonePosition()),
														},
													],
													err: null,
												}
											);
										}
									}
								}
								return this.parseMessage(0, "", !1);
							},
						},
						{
							key: "parseMessage",
							value: function (e, t, n) {
								for (var r = []; !this.isEOF(); ) {
									var o = this.char();
									if (123 === o) {
										var i = this.parseArgument(e, n);
										if (i.err) return i;
										r.push(i.val);
									} else if (125 === o && e > 0) break;
									else if (
										35 === o &&
										("plural" === t || "selectordinal" === t)
									) {
										var a = this.clonePosition();
										this.bump(),
											r.push({
												type: 7,
												location: lJ(a, this.clonePosition()),
											});
									} else if (60 !== o || this.ignoreTag || 47 !== this.peek())
										if (60 === o && !this.ignoreTag && l9(this.peek() || 0)) {
											var l = this.parseTag(e, t);
											if (l.err) return l;
											r.push(l.val);
										} else {
											var u = this.parseLiteral(e, t);
											if (u.err) return u;
											r.push(u.val);
										}
									else if (!n)
										return this.error(
											26,
											lJ(this.clonePosition(), this.clonePosition()),
										);
									else break;
								}
								return { val: r, err: null };
							},
						},
						{
							key: "parseTag",
							value: function (e, t) {
								var n = this.clonePosition();
								this.bump();
								var r = this.parseTagName();
								if ((this.bumpSpace(), this.bumpIf("/>")))
									return {
										val: {
											type: 0,
											value: "<".concat(r, "/>"),
											location: lJ(n, this.clonePosition()),
										},
										err: null,
									};
								if (!this.bumpIf(">"))
									return this.error(23, lJ(n, this.clonePosition()));
								var o = this.parseMessage(e + 1, t, !0);
								if (o.err) return o;
								var i = o.val,
									a = this.clonePosition();
								if (!this.bumpIf("</"))
									return this.error(27, lJ(n, this.clonePosition()));
								if (this.isEOF() || !l9(this.char()))
									return this.error(23, lJ(a, this.clonePosition()));
								var l = this.clonePosition();
								return r !== this.parseTagName()
									? this.error(26, lJ(l, this.clonePosition()))
									: (this.bumpSpace(), this.bumpIf(">"))
										? {
												val: {
													type: 8,
													value: r,
													children: i,
													location: lJ(n, this.clonePosition()),
												},
												err: null,
											}
										: this.error(23, lJ(a, this.clonePosition()));
							},
						},
						{
							key: "parseTagName",
							value: function () {
								var e,
									t = this.offset();
								for (
									this.bump();
									!this.isEOF() &&
									(45 === (e = this.char()) ||
										46 === e ||
										(e >= 48 && e <= 57) ||
										95 === e ||
										(e >= 97 && e <= 122) ||
										(e >= 65 && e <= 90) ||
										183 == e ||
										(e >= 192 && e <= 214) ||
										(e >= 216 && e <= 246) ||
										(e >= 248 && e <= 893) ||
										(e >= 895 && e <= 8191) ||
										(e >= 8204 && e <= 8205) ||
										(e >= 8255 && e <= 8256) ||
										(e >= 8304 && e <= 8591) ||
										(e >= 11264 && e <= 12271) ||
										(e >= 12289 && e <= 55295) ||
										(e >= 63744 && e <= 64975) ||
										(e >= 65008 && e <= 65533) ||
										(e >= 65536 && e <= 983039));
								)
									this.bump();
								return this.message.slice(t, this.offset());
							},
						},
						{
							key: "parseLiteral",
							value: function (e, t) {
								for (var n = this.clonePosition(), r = ""; ; ) {
									var o = this.tryParseQuote(t);
									if (o) {
										r += o;
										continue;
									}
									var i = this.tryParseUnquoted(e, t);
									if (i) {
										r += i;
										continue;
									}
									var a = this.tryParseLeftAngleBracket();
									if (a) {
										r += a;
										continue;
									}
									break;
								}
								return {
									val: {
										type: 0,
										value: r,
										location: lJ(n, this.clonePosition()),
									},
									err: null,
								};
							},
						},
						{
							key: "tryParseLeftAngleBracket",
							value: function () {
								var e;
								return this.isEOF() ||
									60 !== this.char() ||
									(!this.ignoreTag && (l9((e = this.peek() || 0)) || 47 === e))
									? null
									: (this.bump(), "<");
							},
						},
						{
							key: "tryParseQuote",
							value: function (e) {
								if (this.isEOF() || 39 !== this.char()) return null;
								switch (this.peek()) {
									case 39:
										return this.bump(), this.bump(), "'";
									case 123:
									case 60:
									case 62:
									case 125:
										break;
									case 35:
										if ("plural" === e || "selectordinal" === e) break;
										return null;
									default:
										return null;
								}
								this.bump();
								var t,
									n = [this.char()];
								for (this.bump(); !this.isEOF(); ) {
									var r = this.char();
									if (39 === r)
										if (39 === this.peek()) n.push(39), this.bump();
										else {
											this.bump();
											break;
										}
									else n.push(r);
									this.bump();
								}
								return (t = String).fromCodePoint.apply(t, ec(n));
							},
						},
						{
							key: "tryParseUnquoted",
							value: function (e, t) {
								if (this.isEOF()) return null;
								var n = this.char();
								return 60 === n ||
									123 === n ||
									(35 === n && ("plural" === t || "selectordinal" === t)) ||
									(125 === n && e > 0)
									? null
									: (this.bump(), String.fromCodePoint(n));
							},
						},
						{
							key: "parseArgument",
							value: function (e, t) {
								var n = this.clonePosition();
								if ((this.bump(), this.bumpSpace(), this.isEOF()))
									return this.error(1, lJ(n, this.clonePosition()));
								if (125 === this.char())
									return (
										this.bump(), this.error(2, lJ(n, this.clonePosition()))
									);
								var r = this.parseIdentifierIfPossible().value;
								if (!r) return this.error(3, lJ(n, this.clonePosition()));
								if ((this.bumpSpace(), this.isEOF()))
									return this.error(1, lJ(n, this.clonePosition()));
								switch (this.char()) {
									case 125:
										return (
											this.bump(),
											{
												val: {
													type: 1,
													value: r,
													location: lJ(n, this.clonePosition()),
												},
												err: null,
											}
										);
									case 44:
										if ((this.bump(), this.bumpSpace(), this.isEOF()))
											return this.error(1, lJ(n, this.clonePosition()));
										return this.parseArgumentOptions(e, t, r, n);
									default:
										return this.error(3, lJ(n, this.clonePosition()));
								}
							},
						},
						{
							key: "parseIdentifierIfPossible",
							value: function () {
								var e,
									t,
									n = this.clonePosition(),
									r = this.offset(),
									o =
										((e = this.message),
										(l6.lastIndex = r),
										null != (t = l6.exec(e)[1]) ? t : ""),
									i = r + o.length;
								return (
									this.bumpTo(i),
									{ value: o, location: lJ(n, this.clonePosition()) }
								);
							},
						},
						{
							key: "parseArgumentOptions",
							value: function (e, t, n, r) {
								var o = this.clonePosition(),
									i = this.parseIdentifierIfPossible().value,
									a = this.clonePosition();
								switch (i) {
									case "":
										return this.error(4, lJ(o, a));
									case "number":
									case "date":
									case "time":
										this.bumpSpace();
										var l,
											u = null;
										if (this.bumpIf(",")) {
											this.bumpSpace();
											var s = this.clonePosition(),
												c = this.parseSimpleArgStyleIfPossible();
											if (c.err) return c;
											var f = l4(c.val);
											if (0 === f.length)
												return this.error(
													6,
													lJ(this.clonePosition(), this.clonePosition()),
												);
											u = {
												style: f,
												styleLocation: lJ(s, this.clonePosition()),
											};
										}
										var d = this.tryParseArgumentClose(r);
										if (d.err) return d;
										var h = lJ(r, this.clonePosition());
										if (u && u.style.startsWith("::")) {
											var p = l5(u.style.slice(2));
											if ("number" === i) {
												var v = this.parseNumberSkeletonFromString(
													p,
													u.styleLocation,
												);
												if (v.err) return v;
												return {
													val: { type: 2, value: n, location: h, style: v.val },
													err: null,
												};
											}
											if (0 === p.length) return this.error(10, h);
											var m,
												g = p;
											return (
												this.locale &&
													(g = (function (e, t) {
														for (var n = "", r = 0; r < e.length; r++) {
															var o = e.charAt(r);
															if ("j" === o) {
																for (
																	var i = 0;
																	r + 1 < e.length && e.charAt(r + 1) === o;
																)
																	i++, r++;
																var a = 1 + (1 & i),
																	l = i < 2 ? 1 : 3 + (i >> 1),
																	u = (function (e) {
																		var t,
																			n = e.hourCycle;
																		if (
																			(void 0 === n &&
																				e.hourCycles &&
																				e.hourCycles.length &&
																				(n = e.hourCycles[0]),
																			n)
																		)
																			switch (n) {
																				case "h24":
																					return "k";
																				case "h23":
																					return "H";
																				case "h12":
																					return "h";
																				case "h11":
																					return "K";
																				default:
																					throw Error("Invalid hourCycle");
																			}
																		var r = e.language;
																		return (
																			"root" !== r && (t = e.maximize().region),
																			(lq[t || ""] ||
																				lq[r || ""] ||
																				lq["".concat(r, "-001")] ||
																				lq["001"])[0]
																		);
																	})(t);
																for (
																	("H" == u || "k" == u) && (l = 0);
																	l-- > 0;
																)
																	n += "a";
																for (; a-- > 0; ) n = u + n;
															} else "J" === o ? (n += "H") : (n += o);
														}
														return n;
													})(p, this.locale)),
												{
													val: {
														type: "date" === i ? 3 : 4,
														value: n,
														location: h,
														style: {
															type: 1,
															pattern: g,
															location: u.styleLocation,
															parsedOptions: this.shouldParseSkeletons
																? ((m = {}),
																	g.replace(lD, function (e) {
																		var t = e.length;
																		switch (e[0]) {
																			case "G":
																				m.era =
																					4 === t
																						? "long"
																						: 5 === t
																							? "narrow"
																							: "short";
																				break;
																			case "y":
																				m.year =
																					2 === t ? "2-digit" : "numeric";
																				break;
																			case "Y":
																			case "u":
																			case "U":
																			case "r":
																				throw RangeError(
																					"`Y/u/U/r` (year) patterns are not supported, use `y` instead",
																				);
																			case "q":
																			case "Q":
																				throw RangeError(
																					"`q/Q` (quarter) patterns are not supported",
																				);
																			case "M":
																			case "L":
																				m.month = [
																					"numeric",
																					"2-digit",
																					"short",
																					"long",
																					"narrow",
																				][t - 1];
																				break;
																			case "w":
																			case "W":
																				throw RangeError(
																					"`w/W` (week) patterns are not supported",
																				);
																			case "d":
																				m.day = ["numeric", "2-digit"][t - 1];
																				break;
																			case "D":
																			case "F":
																			case "g":
																				throw RangeError(
																					"`D/F/g` (day) patterns are not supported, use `d` instead",
																				);
																			case "E":
																				m.weekday =
																					4 === t
																						? "long"
																						: 5 === t
																							? "narrow"
																							: "short";
																				break;
																			case "e":
																				if (t < 4)
																					throw RangeError(
																						"`e..eee` (weekday) patterns are not supported",
																					);
																				m.weekday = [
																					"short",
																					"long",
																					"narrow",
																					"short",
																				][t - 4];
																				break;
																			case "c":
																				if (t < 4)
																					throw RangeError(
																						"`c..ccc` (weekday) patterns are not supported",
																					);
																				m.weekday = [
																					"short",
																					"long",
																					"narrow",
																					"short",
																				][t - 4];
																				break;
																			case "a":
																				m.hour12 = !0;
																				break;
																			case "b":
																			case "B":
																				throw RangeError(
																					"`b/B` (period) patterns are not supported, use `a` instead",
																				);
																			case "h":
																				(m.hourCycle = "h12"),
																					(m.hour = ["numeric", "2-digit"][
																						t - 1
																					]);
																				break;
																			case "H":
																				(m.hourCycle = "h23"),
																					(m.hour = ["numeric", "2-digit"][
																						t - 1
																					]);
																				break;
																			case "K":
																				(m.hourCycle = "h11"),
																					(m.hour = ["numeric", "2-digit"][
																						t - 1
																					]);
																				break;
																			case "k":
																				(m.hourCycle = "h24"),
																					(m.hour = ["numeric", "2-digit"][
																						t - 1
																					]);
																				break;
																			case "j":
																			case "J":
																			case "C":
																				throw RangeError(
																					"`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead",
																				);
																			case "m":
																				m.minute = ["numeric", "2-digit"][
																					t - 1
																				];
																				break;
																			case "s":
																				m.second = ["numeric", "2-digit"][
																					t - 1
																				];
																				break;
																			case "S":
																			case "A":
																				throw RangeError(
																					"`S/A` (second) patterns are not supported, use `s` instead",
																				);
																			case "z":
																				m.timeZoneName =
																					t < 4 ? "short" : "long";
																				break;
																			case "Z":
																			case "O":
																			case "v":
																			case "V":
																			case "X":
																			case "x":
																				throw RangeError(
																					"`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead",
																				);
																		}
																		return "";
																	}),
																	m)
																: {},
														},
													},
													err: null,
												}
											);
										}
										return {
											val: {
												type: "number" === i ? 2 : "date" === i ? 3 : 4,
												value: n,
												location: h,
												style:
													null != (l = null == u ? void 0 : u.style) ? l : null,
											},
											err: null,
										};
									case "plural":
									case "selectordinal":
									case "select":
										var y = this.clonePosition();
										if ((this.bumpSpace(), !this.bumpIf(",")))
											return this.error(12, lJ(y, eR({}, y)));
										this.bumpSpace();
										var b = this.parseIdentifierIfPossible(),
											w = 0;
										if ("select" !== i && "offset" === b.value) {
											if (!this.bumpIf(":"))
												return this.error(
													13,
													lJ(this.clonePosition(), this.clonePosition()),
												);
											this.bumpSpace();
											var x = this.tryParseDecimalInteger(13, 14);
											if (x.err) return x;
											this.bumpSpace(),
												(b = this.parseIdentifierIfPossible()),
												(w = x.val);
										}
										var E = this.tryParsePluralOrSelectOptions(e, i, t, b);
										if (E.err) return E;
										var S = this.tryParseArgumentClose(r);
										if (S.err) return S;
										var C = lJ(r, this.clonePosition());
										if ("select" === i)
											return {
												val: {
													type: 5,
													value: n,
													options: l3(E.val),
													location: C,
												},
												err: null,
											};
										return {
											val: {
												type: 6,
												value: n,
												options: l3(E.val),
												offset: w,
												pluralType: "plural" === i ? "cardinal" : "ordinal",
												location: C,
											},
											err: null,
										};
									default:
										return this.error(5, lJ(o, a));
								}
							},
						},
						{
							key: "tryParseArgumentClose",
							value: function (e) {
								return this.isEOF() || 125 !== this.char()
									? this.error(1, lJ(e, this.clonePosition()))
									: (this.bump(), { val: !0, err: null });
							},
						},
						{
							key: "parseSimpleArgStyleIfPossible",
							value: function () {
								for (var e = 0, t = this.clonePosition(); !this.isEOF(); )
									switch (this.char()) {
										case 39:
											this.bump();
											var n = this.clonePosition();
											if (!this.bumpUntil("'"))
												return this.error(11, lJ(n, this.clonePosition()));
											this.bump();
											break;
										case 123:
											(e += 1), this.bump();
											break;
										case 125:
											if (!(e > 0))
												return {
													val: this.message.slice(t.offset, this.offset()),
													err: null,
												};
											e -= 1;
											break;
										default:
											this.bump();
									}
								return {
									val: this.message.slice(t.offset, this.offset()),
									err: null,
								};
							},
						},
						{
							key: "parseNumberSkeletonFromString",
							value: function (e, t) {
								var n = [];
								try {
									n = (function (e) {
										if (0 === e.length)
											throw Error("Number skeleton cannot be empty");
										var t = e.split(lL).filter(function (e) {
												return e.length > 0;
											}),
											n = [],
											r = !0,
											o = !1,
											i = void 0;
										try {
											for (
												var a, l = t[Symbol.iterator]();
												!(r = (a = l.next()).done);
												r = !0
											) {
												var u = a.value.split("/");
												if (0 === u.length)
													throw Error("Invalid number skeleton");
												var s = on(u),
													c = s[0],
													f = s.slice(1),
													d = !0,
													h = !1,
													p = void 0;
												try {
													for (
														var v, m = f[Symbol.iterator]();
														!(d = (v = m.next()).done);
														d = !0
													) {
														var g = v.value;
														if (0 === g.length)
															throw Error("Invalid number skeleton");
													}
												} catch (e) {
													(h = !0), (p = e);
												} finally {
													try {
														d || null == m.return || m.return();
													} finally {
														if (h) throw p;
													}
												}
												n.push({ stem: c, options: f });
											}
										} catch (e) {
											(o = !0), (i = e);
										} finally {
											try {
												r || null == l.return || l.return();
											} finally {
												if (o) throw i;
											}
										}
										return n;
									})(e);
								} catch (e) {
									return this.error(7, t);
								}
								return {
									val: {
										type: 0,
										tokens: n,
										location: t,
										parsedOptions: this.shouldParseSkeletons
											? (function (e) {
													var t = {},
														n = !0,
														r = !1,
														o = void 0;
													try {
														for (
															var i, a = e[Symbol.iterator]();
															!(n = (i = a.next()).done);
															n = !0
														) {
															var l = i.value;
															switch (l.stem) {
																case "percent":
																case "%":
																	t.style = "percent";
																	continue;
																case "%x100":
																	(t.style = "percent"), (t.scale = 100);
																	continue;
																case "currency":
																	(t.style = "currency"),
																		(t.currency = l.options[0]);
																	continue;
																case "group-off":
																case ",_":
																	t.useGrouping = !1;
																	continue;
																case "precision-integer":
																case ".":
																	t.maximumFractionDigits = 0;
																	continue;
																case "measure-unit":
																case "unit":
																	(t.style = "unit"),
																		(t.unit = l.options[0].replace(
																			/^(.*?)-/,
																			"",
																		));
																	continue;
																case "compact-short":
																case "K":
																	(t.notation = "compact"),
																		(t.compactDisplay = "short");
																	continue;
																case "compact-long":
																case "KK":
																	(t.notation = "compact"),
																		(t.compactDisplay = "long");
																	continue;
																case "scientific":
																	t = eR(
																		eq(eR({}, t), { notation: "scientific" }),
																		l.options.reduce(function (e, t) {
																			return eR({}, e, lW(t));
																		}, {}),
																	);
																	continue;
																case "engineering":
																	t = eR(
																		eq(eR({}, t), { notation: "engineering" }),
																		l.options.reduce(function (e, t) {
																			return eR({}, e, lW(t));
																		}, {}),
																	);
																	continue;
																case "notation-simple":
																	t.notation = "standard";
																	continue;
																case "unit-width-narrow":
																	(t.currencyDisplay = "narrowSymbol"),
																		(t.unitDisplay = "narrow");
																	continue;
																case "unit-width-short":
																	(t.currencyDisplay = "code"),
																		(t.unitDisplay = "short");
																	continue;
																case "unit-width-full-name":
																	(t.currencyDisplay = "name"),
																		(t.unitDisplay = "long");
																	continue;
																case "unit-width-iso-code":
																	t.currencyDisplay = "symbol";
																	continue;
																case "scale":
																	t.scale = parseFloat(l.options[0]);
																	continue;
																case "rounding-mode-floor":
																	t.roundingMode = "floor";
																	continue;
																case "rounding-mode-ceiling":
																	t.roundingMode = "ceil";
																	continue;
																case "rounding-mode-down":
																	t.roundingMode = "trunc";
																	continue;
																case "rounding-mode-up":
																	t.roundingMode = "expand";
																	continue;
																case "rounding-mode-half-even":
																	t.roundingMode = "halfEven";
																	continue;
																case "rounding-mode-half-down":
																	t.roundingMode = "halfTrunc";
																	continue;
																case "rounding-mode-half-up":
																	t.roundingMode = "halfExpand";
																	continue;
																case "integer-width":
																	if (l.options.length > 1)
																		throw RangeError(
																			"integer-width stems only accept a single optional option",
																		);
																	l.options[0].replace(
																		lU,
																		function (e, n, r, o, i, a) {
																			if (n) t.minimumIntegerDigits = r.length;
																			else if (o && i)
																				throw Error(
																					"We currently do not support maximum integer digits",
																				);
																			else if (a)
																				throw Error(
																					"We currently do not support exact integer digits",
																				);
																			return "";
																		},
																	);
																	continue;
															}
															if (lG.test(l.stem)) {
																t.minimumIntegerDigits = l.stem.length;
																continue;
															}
															if (lj.test(l.stem)) {
																if (l.options.length > 1)
																	throw RangeError(
																		"Fraction-precision stems only accept a single optional option",
																	);
																l.stem.replace(lj, function (e, n, r, o, i, a) {
																	return (
																		"*" === r
																			? (t.minimumFractionDigits = n.length)
																			: o && "#" === o[0]
																				? (t.maximumFractionDigits = o.length)
																				: i && a
																					? ((t.minimumFractionDigits =
																							i.length),
																						(t.maximumFractionDigits =
																							i.length + a.length))
																					: ((t.minimumFractionDigits =
																							n.length),
																						(t.maximumFractionDigits =
																							n.length)),
																		""
																	);
																});
																var u = l.options[0];
																"w" === u
																	? (t = eq(eR({}, t), {
																			trailingZeroDisplay: "stripIfInteger",
																		}))
																	: u && (t = eR({}, t, lV(u)));
																continue;
															}
															if (lF.test(l.stem)) {
																t = eR({}, t, lV(l.stem));
																continue;
															}
															var s = lz(l.stem);
															s && (t = eR({}, t, s));
															var c = (function (e) {
																var t;
																if (
																	("E" === e[0] && "E" === e[1]
																		? ((t = { notation: "engineering" }),
																			(e = e.slice(2)))
																		: "E" === e[0] &&
																			((t = { notation: "scientific" }),
																			(e = e.slice(1))),
																	t)
																) {
																	var n = e.slice(0, 2);
																	if (
																		("+!" === n
																			? ((t.signDisplay = "always"),
																				(e = e.slice(2)))
																			: "+?" === n &&
																				((t.signDisplay = "exceptZero"),
																				(e = e.slice(2))),
																		!lG.test(e))
																	)
																		throw Error(
																			"Malformed concise eng/scientific notation",
																		);
																	t.minimumIntegerDigits = e.length;
																}
																return t;
															})(l.stem);
															c && (t = eR({}, t, c));
														}
													} catch (e) {
														(r = !0), (o = e);
													} finally {
														try {
															n || null == a.return || a.return();
														} finally {
															if (r) throw o;
														}
													}
													return t;
												})(n)
											: {},
									},
									err: null,
								};
							},
						},
						{
							key: "tryParsePluralOrSelectOptions",
							value: function (e, t, n, r) {
								for (
									var o = !1,
										i = [],
										a = new Set(),
										l = r.value,
										u = r.location;
									;
								) {
									if (0 === l.length) {
										var s,
											c = this.clonePosition();
										if ("select" !== t && this.bumpIf("=")) {
											var f = this.tryParseDecimalInteger(16, 19);
											if (f.err) return f;
											(u = lJ(c, this.clonePosition())),
												(l = this.message.slice(c.offset, this.offset()));
										} else break;
									}
									if (a.has(l)) return this.error("select" === t ? 21 : 20, u);
									"other" === l && (o = !0), this.bumpSpace();
									var d = this.clonePosition();
									if (!this.bumpIf("{"))
										return this.error(
											"select" === t ? 17 : 18,
											lJ(this.clonePosition(), this.clonePosition()),
										);
									var h = this.parseMessage(e + 1, t, n);
									if (h.err) return h;
									var p = this.tryParseArgumentClose(d);
									if (p.err) return p;
									i.push([
										l,
										{ value: h.val, location: lJ(d, this.clonePosition()) },
									]),
										a.add(l),
										this.bumpSpace(),
										(l = (s = this.parseIdentifierIfPossible()).value),
										(u = s.location);
								}
								return 0 === i.length
									? this.error(
											"select" === t ? 15 : 16,
											lJ(this.clonePosition(), this.clonePosition()),
										)
									: this.requiresOtherClause && !o
										? this.error(
												22,
												lJ(this.clonePosition(), this.clonePosition()),
											)
										: { val: i, err: null };
							},
						},
						{
							key: "tryParseDecimalInteger",
							value: function (e, t) {
								var n = 1,
									r = this.clonePosition();
								this.bumpIf("+") || (this.bumpIf("-") && (n = -1));
								for (var o = !1, i = 0; !this.isEOF(); ) {
									var a = this.char();
									if (a >= 48 && a <= 57)
										(o = !0), (i = 10 * i + (a - 48)), this.bump();
									else break;
								}
								var l = lJ(r, this.clonePosition());
								return o
									? Number.isSafeInteger((i *= n))
										? { val: i, err: null }
										: this.error(t, l)
									: this.error(e, l);
							},
						},
						{
							key: "offset",
							value: function () {
								return this.position.offset;
							},
						},
						{
							key: "isEOF",
							value: function () {
								return this.offset() === this.message.length;
							},
						},
						{
							key: "clonePosition",
							value: function () {
								return {
									offset: this.position.offset,
									line: this.position.line,
									column: this.position.column,
								};
							},
						},
						{
							key: "char",
							value: function () {
								var e = this.position.offset;
								if (e >= this.message.length) throw Error("out of bound");
								var t = this.message.codePointAt(e);
								if (void 0 === t)
									throw Error(
										"Offset ".concat(
											e,
											" is at invalid UTF-16 code unit boundary",
										),
									);
								return t;
							},
						},
						{
							key: "error",
							value: function (e, t) {
								return {
									val: null,
									err: { kind: e, message: this.message, location: t },
								};
							},
						},
						{
							key: "bump",
							value: function () {
								if (!this.isEOF()) {
									var e = this.char();
									10 === e
										? ((this.position.line += 1),
											(this.position.column = 1),
											(this.position.offset += 1))
										: ((this.position.column += 1),
											(this.position.offset += e < 65536 ? 1 : 2));
								}
							},
						},
						{
							key: "bumpIf",
							value: function (e) {
								if (this.message.startsWith(e, this.offset())) {
									for (var t = 0; t < e.length; t++) this.bump();
									return !0;
								}
								return !1;
							},
						},
						{
							key: "bumpUntil",
							value: function (e) {
								var t = this.offset(),
									n = this.message.indexOf(e, t);
								return n >= 0
									? (this.bumpTo(n), !0)
									: (this.bumpTo(this.message.length), !1);
							},
						},
						{
							key: "bumpTo",
							value: function (e) {
								if (this.offset() > e)
									throw Error(
										"targetOffset "
											.concat(
												e,
												" must be greater than or equal to the current offset ",
											)
											.concat(this.offset()),
									);
								for (e = Math.min(e, this.message.length); ; ) {
									var t = this.offset();
									if (t === e) break;
									if (t > e)
										throw Error(
											"targetOffset ".concat(
												e,
												" is at invalid UTF-16 code unit boundary",
											),
										);
									if ((this.bump(), this.isEOF())) break;
								}
							},
						},
						{
							key: "bumpSpace",
							value: function () {
								for (
									var e;
									!this.isEOF() &&
									(((e = this.char()) >= 9 && e <= 13) ||
										32 === e ||
										133 === e ||
										(e >= 8206 && e <= 8207) ||
										8232 === e ||
										8233 === e);
								)
									this.bump();
							},
						},
						{
							key: "peek",
							value: function () {
								if (this.isEOF()) return null;
								var e,
									t = this.char(),
									n = this.offset();
								return null !=
									(e = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1)))
									? e
									: null;
							},
						},
					]),
					e
				);
			})();
		function l9(e) {
			return (e >= 97 && e <= 122) || (e >= 65 && e <= 90);
		}
		var l7 = (function (e) {
				function t(e, n, r) {
					var o;
					return (
						aY(this, t),
						((o = aX(this, t, [e])).code = n),
						(o.originalMessage = r),
						o
					);
				}
				return (
					a$(t, e),
					aq(t, [
						{
							key: "toString",
							value: function () {
								return "[formatjs Error: "
									.concat(this.code, "] ")
									.concat(this.message);
							},
						},
					]),
					t
				);
			})(a0(Error)),
			ue = (function (e) {
				function t(e, n, r, o) {
					return (
						aY(this, t),
						aX(this, t, [
							'Invalid values for "'
								.concat(e, '": "')
								.concat(n, '". Options are "')
								.concat(Object.keys(r).join('", "'), '"'),
							"INVALID_VALUE",
							o,
						])
					);
				}
				return a$(t, e), t;
			})(l7),
			ut = (function (e) {
				function t(e, n, r) {
					return (
						aY(this, t),
						aX(this, t, [
							'Value for "'.concat(e, '" must be of type ').concat(n),
							"INVALID_VALUE",
							r,
						])
					);
				}
				return a$(t, e), t;
			})(l7),
			un = (function (e) {
				function t(e, n) {
					return (
						aY(this, t),
						aX(this, t, [
							'The intl string context variable "'
								.concat(e, '" was not provided to the string "')
								.concat(n, '"'),
							"MISSING_VALUE",
							n,
						])
					);
				}
				return a$(t, e), t;
			})(l7);
		function ur(e) {
			return {
				create: function () {
					return {
						get: function (t) {
							return e[t];
						},
						set: function (t, n) {
							e[t] = n;
						},
					};
				},
			};
		}
		var uo =
			(((z = (function () {
				function e(t) {
					var n,
						r = this,
						o =
							arguments.length > 1 && void 0 !== arguments[1]
								? arguments[1]
								: e.defaultLocale,
						i = arguments.length > 2 ? arguments[2] : void 0,
						a = arguments.length > 3 ? arguments[3] : void 0;
					if (
						(aY(this, e),
						(this.formatterCache = {
							number: {},
							dateTime: {},
							pluralRules: {},
						}),
						(this.format = function (e) {
							var t = r.formatToParts(e);
							if (1 === t.length) return t[0].value;
							var n = t.reduce(function (e, t) {
								return (
									e.length && 0 === t.type && "string" == typeof e[e.length - 1]
										? (e[e.length - 1] += t.value)
										: e.push(t.value),
									e
								);
							}, []);
							return n.length <= 1 ? n[0] || "" : n;
						}),
						(this.formatToParts = function (e) {
							return (function e(t, n, r, o, i, a, l) {
								if (1 === t.length && 0 === t[0].type)
									return [{ type: 0, value: t[0].value }];
								var u = [],
									s = !0,
									c = !1,
									f = void 0;
								try {
									for (
										var d, h = t[Symbol.iterator]();
										!(s = (d = h.next()).done);
										s = !0
									) {
										var p = d.value;
										if (0 === p.type) {
											u.push({ type: 0, value: p.value });
											continue;
										}
										if (7 === p.type) {
											"number" == typeof a &&
												u.push({
													type: 0,
													value: r.getNumberFormat(n).format(a),
												});
											continue;
										}
										var v = p.value;
										if (!(i && v in i)) throw new un(v, l);
										var m = i[v];
										if (1 === p.type) {
											(m &&
												"string" != typeof m &&
												"number" != typeof m &&
												(void 0 === m ? "undefined" : e$(m)) !== "bigint") ||
												(m =
													"string" == typeof m ||
													"number" == typeof m ||
													(void 0 === m ? "undefined" : e$(m)) === "bigint"
														? String(m)
														: ""),
												u.push({ type: +("string" != typeof m), value: m });
											continue;
										}
										if (3 === p.type) {
											var g =
												"string" == typeof p.style
													? o.date[p.style]
													: lY(p.style)
														? p.style.parsedOptions
														: void 0;
											u.push({
												type: 0,
												value: r.getDateTimeFormat(n, g).format(m),
											});
											continue;
										}
										if (4 === p.type) {
											var y =
												"string" == typeof p.style
													? o.time[p.style]
													: lY(p.style)
														? p.style.parsedOptions
														: o.time.medium;
											u.push({
												type: 0,
												value: r.getDateTimeFormat(n, y).format(m),
											});
											continue;
										}
										if (2 === p.type) {
											var b =
												"string" == typeof p.style
													? o.number[p.style]
													: lX(p.style)
														? p.style.parsedOptions
														: void 0;
											if (b && b.scale) {
												var w = b.scale || 1;
												if ((void 0 === m ? "undefined" : e$(m)) === "bigint") {
													if (!Number.isInteger(w))
														throw TypeError(
															"Cannot apply fractional scale ".concat(
																w,
																" to bigint value. Scale must be an integer when formatting bigint.",
															),
														);
													m *= BigInt(w);
												} else m *= w;
											}
											u.push({
												type: 0,
												value: r.getNumberFormat(n, b).format(m),
											});
											continue;
										}
										if (8 === p.type) {
											var x = p.children,
												E = p.value,
												S = i[E];
											if ("function" != typeof S)
												throw new ut(E, "function", l);
											var C = S(
												e(x, n, r, o, i, a).map(function (e) {
													return e.value;
												}),
											);
											Array.isArray(C) || (C = [C]),
												u.push.apply(
													u,
													ec(
														C.map(function (e) {
															return {
																type: +("string" != typeof e),
																value: e,
															};
														}),
													),
												);
										}
										if (5 === p.type) {
											var P = m,
												A =
													(Object.prototype.hasOwnProperty.call(p.options, P)
														? p.options[P]
														: void 0) || p.options.other;
											if (!A)
												throw new ue(p.value, m, Object.keys(p.options), l);
											u.push.apply(u, ec(e(A.value, n, r, o, i)));
											continue;
										}
										if (6 === p.type) {
											var _ = "=".concat(m),
												T = Object.prototype.hasOwnProperty.call(p.options, _)
													? p.options[_]
													: void 0;
											if (!T) {
												if (!Intl.PluralRules)
													throw new l7(
														'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
														"MISSING_INTL_API",
														l,
													);
												var R =
														(void 0 === m ? "undefined" : e$(m)) === "bigint"
															? Number(m)
															: m,
													N = r
														.getPluralRules(n, { type: p.pluralType })
														.select(R - (p.offset || 0));
												T =
													(Object.prototype.hasOwnProperty.call(p.options, N)
														? p.options[N]
														: void 0) || p.options.other;
											}
											if (!T)
												throw new ue(p.value, m, Object.keys(p.options), l);
											var O =
												(void 0 === m ? "undefined" : e$(m)) === "bigint"
													? Number(m)
													: m;
											u.push.apply(
												u,
												ec(e(T.value, n, r, o, i, O - (p.offset || 0))),
											);
											continue;
										}
									}
								} catch (e) {
									(c = !0), (f = e);
								} finally {
									try {
										s || null == h.return || h.return();
									} finally {
										if (c) throw f;
									}
								}
								return u.length < 2
									? u
									: u.reduce(function (e, t) {
											var n = e[e.length - 1];
											return (
												n && 0 === n.type && 0 === t.type
													? (n.value += t.value)
													: e.push(t),
												e
											);
										}, []);
							})(
								r.ast,
								r.locales,
								r.formatters,
								r.formats,
								e,
								void 0,
								r.message,
							);
						}),
						(this.resolvedOptions = function () {
							var e;
							return {
								locale:
									(null == (e = r.resolvedLocale) ? void 0 : e.toString()) ||
									Intl.NumberFormat.supportedLocalesOf(r.locales)[0],
							};
						}),
						(this.getAst = function () {
							return r.ast;
						}),
						(this.locales = o),
						(this.resolvedLocale = e.resolveLocale(o)),
						"string" == typeof t)
					) {
						if (((this.message = t), !e.__parse))
							throw TypeError(
								"IntlMessageFormat.__parse must be set to process `message` of type `string`",
							);
						var l = a || {},
							u =
								((function (e) {
									if (null == e) throw TypeError("Cannot destructure " + e);
								})(l),
								lk({}, l));
						this.ast = e.__parse(
							t,
							eq(eR({}, u), { locale: this.resolvedLocale }),
						);
					} else this.ast = t;
					if (!Array.isArray(this.ast))
						throw TypeError("A message must be provided as a String or AST.");
					(this.formats =
						((n = e.formats),
						i
							? Object.keys(n).reduce(
									function (e, t) {
										var r, o;
										return (
											(e[t] =
												((r = n[t]),
												(o = i[t])
													? eR(
															{},
															r,
															o,
															Object.keys(r).reduce(function (e, t) {
																return (e[t] = eR({}, r[t], o[t])), e;
															}, {}),
														)
													: r)),
											e
										);
									},
									eR({}, n),
								)
							: n)),
						(this.formatters =
							(a && a.formatters) ||
							(function () {
								var e =
									arguments.length > 0 && void 0 !== arguments[0]
										? arguments[0]
										: { number: {}, dateTime: {}, pluralRules: {} };
								return {
									getNumberFormat: lP(
										function () {
											for (
												var e = arguments.length, t = Array(e), n = 0;
												n < e;
												n++
											)
												t[n] = arguments[n];
											return aJ(Intl.NumberFormat, ec(t));
										},
										{ cache: ur(e.number), strategy: lO.variadic },
									),
									getDateTimeFormat: lP(
										function () {
											for (
												var e = arguments.length, t = Array(e), n = 0;
												n < e;
												n++
											)
												t[n] = arguments[n];
											return aJ(Intl.DateTimeFormat, ec(t));
										},
										{ cache: ur(e.dateTime), strategy: lO.variadic },
									),
									getPluralRules: lP(
										function () {
											for (
												var e = arguments.length, t = Array(e), n = 0;
												n < e;
												n++
											)
												t[n] = arguments[n];
											return aJ(Intl.PluralRules, ec(t));
										},
										{ cache: ur(e.pluralRules), strategy: lO.variadic },
									),
								};
							})(this.formatterCache));
				}
				return (
					aq(e, null, [
						{
							key: "defaultLocale",
							get: function () {
								return (
									e.memoizedDefaultLocale ||
										(e.memoizedDefaultLocale =
											new Intl.NumberFormat().resolvedOptions().locale),
									e.memoizedDefaultLocale
								);
							},
						},
					]),
					e
				);
			})()).memoizedDefaultLocale = null),
			(z.resolveLocale = function (e) {
				if (void 0 !== Intl.Locale) {
					var t = Intl.NumberFormat.supportedLocalesOf(e);
					return new Intl.Locale(
						t.length > 0 ? t[0] : "string" == typeof e ? e : e[0],
					);
				}
			}),
			(z.__parse = function (e) {
				var t =
						arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
					n = new l8(
						e,
						(t = eR({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t)),
					).parse();
				if (n.err) {
					var r = SyntaxError(lK[n.err.kind]);
					throw (
						((r.location = n.err.location),
						(r.originalMessage = n.err.message),
						r)
					);
				}
				return (
					(null == t ? void 0 : t.captureLocation) ||
						(function e(t) {
							t.forEach(function (t) {
								if ((delete t.location, 5 === t.type || 6 === t.type))
									for (var n in t.options)
										delete t.options[n].location, e(t.options[n].value);
								else
									(2 === t.type && lX(t.style)) ||
									((3 === t.type || 4 === t.type) && lY(t.style))
										? delete t.style.location
										: 8 === t.type && e(t.children);
							});
						})(n.val),
					n.val
				);
			}),
			(z.formats = {
				number: {
					integer: { maximumFractionDigits: 0 },
					currency: { style: "currency" },
					percent: { style: "percent" },
				},
				date: {
					short: { month: "numeric", day: "numeric", year: "2-digit" },
					medium: { month: "short", day: "numeric", year: "numeric" },
					long: { month: "long", day: "numeric", year: "numeric" },
					full: {
						weekday: "long",
						month: "long",
						day: "numeric",
						year: "numeric",
					},
				},
				time: {
					short: { hour: "numeric", minute: "numeric" },
					medium: { hour: "numeric", minute: "numeric", second: "numeric" },
					long: {
						hour: "numeric",
						minute: "numeric",
						second: "numeric",
						timeZoneName: "short",
					},
					full: {
						hour: "numeric",
						minute: "numeric",
						second: "numeric",
						timeZoneName: "short",
					},
				},
			}),
			z);
		function ui() {
			for (
				var e, t, n, r, o, i = arguments.length, a = Array(i), l = 0;
				l < i;
				l++
			)
				a[l] = arguments[l];
			var u = eu(a, 4),
				s = (u[0], u[1]),
				c = u[2],
				f = u[3];
			if (Array.isArray(s)) throw new lI(lB.INVALID_MESSAGE, void 0);
			if ("object" == (void 0 === s ? "undefined" : e$(s)))
				throw new lI(lB.INSUFFICIENT_PATH, void 0);
			if ("string" == typeof s) {
				var d = c || /'[{}<#|']/.test(s) ? void 0 : s;
				if (d) return d;
			}
			var h = f.cache,
				p = f.formats,
				v = f.formatters,
				m = f.globalFormats,
				g = f.locale,
				y = f.timeZone;
			v.getMessageFormat ||
				(v.getMessageFormat = lM(function () {
					for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
						t[n] = arguments[n];
					return new uo(t[0], t[1], t[2], eR({ formatters: v }, t[3]));
				}, h.message));
			try {
				o = v.getMessageFormat(
					s,
					g,
					((e = uo.formats.date),
					(t = uo.formats.time),
					(n = eR(
						{},
						null == m ? void 0 : m.dateTime,
						null == p ? void 0 : p.dateTime,
					)),
					(r = {
						date: eR({}, e, n),
						time: eR({}, t, n),
						number: eR(
							{},
							null == m ? void 0 : m.number,
							null == p ? void 0 : p.number,
						),
					}),
					y &&
						["date", "time"].forEach(function (e) {
							var t = r[e],
								n = !0,
								o = !1,
								i = void 0;
							try {
								for (
									var a, l = Object.entries(t)[Symbol.iterator]();
									!(n = (a = l.next()).done);
									n = !0
								) {
									var u = eu(a.value, 2),
										s = u[0],
										c = u[1];
									t[s] = eR({ timeZone: y }, c);
								}
							} catch (e) {
								(o = !0), (i = e);
							} finally {
								try {
									n || null == l.return || l.return();
								} finally {
									if (o) throw i;
								}
							}
						}),
					r),
					{
						formatters: eq(eR({}, v), {
							getDateTimeFormat: function (e, t) {
								var n;
								return v.getDateTimeFormat(
									e,
									eq(eR({}, t), {
										timeZone:
											null != (n = null == t ? void 0 : t.timeZone) ? n : y,
									}),
								);
							},
						}),
					},
				);
			} catch (e) {
				throw new lI(lB.INVALID_MESSAGE, void 0);
			}
			var b = o.format(c);
			return (0, J.isValidElement)(b) ||
				Array.isArray(b) ||
				"string" == typeof b
				? b
				: String(b);
		}
		function ua() {
			for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
				t[n] = arguments[n];
			return t.filter(Boolean).join(".");
		}
		function ul(e) {
			return ua(e.namespace, e.key);
		}
		function uu(e) {
			console.error(e);
		}
		function us(e, t, n, r) {
			var o = ua(r, n);
			if (!t) throw Error(o);
			var i = t;
			return (
				n.split(".").forEach(function (t) {
					var n = i[t];
					if (null == t || null == n) throw Error(o + " (".concat(e, ")"));
					i = n;
				}),
				i
			);
		}
		ui.raw = !0;
		var uc = (0, J.createContext)(void 0);
		function uf(e) {
			var t = e.children,
				n = e.formats,
				r = e.getMessageFallback,
				o = e.locale,
				i = e.messages,
				a = e.now,
				l = e.onError,
				u = e.timeZone,
				s = (0, J.useContext)(uc),
				c = (0, J.useMemo)(
					function () {
						return (
							(null == s ? void 0 : s.cache) || {
								dateTime: {},
								number: {},
								message: {},
								relativeTime: {},
								pluralRules: {},
								list: {},
								displayNames: {},
							}
						);
					},
					[o, null == s ? void 0 : s.cache],
				),
				f = (0, J.useMemo)(
					function () {
						return (
							(null == s ? void 0 : s.formatters) || {
								getDateTimeFormat: lH(Intl.DateTimeFormat, c.dateTime),
								getNumberFormat: lH(Intl.NumberFormat, c.number),
								getPluralRules: lH(Intl.PluralRules, c.pluralRules),
								getRelativeTimeFormat: lH(
									Intl.RelativeTimeFormat,
									c.relativeTime,
								),
								getListFormat: lH(Intl.ListFormat, c.list),
								getDisplayNames: lH(Intl.DisplayNames, c.displayNames),
							}
						);
					},
					[c, null == s ? void 0 : s.formatters],
				),
				d = (0, J.useMemo)(
					function () {
						var e, t, d, h, p;
						return eq(
							eR(
								{},
								((t = (e = {
									locale: o,
									formats: void 0 === n ? (null == s ? void 0 : s.formats) : n,
									getMessageFallback:
										r || (null == s ? void 0 : s.getMessageFallback),
									messages:
										void 0 === i ? (null == s ? void 0 : s.messages) : i,
									now: a || (null == s ? void 0 : s.now),
									onError: l || (null == s ? void 0 : s.onError),
									timeZone: u || (null == s ? void 0 : s.timeZone),
								}).formats),
								(d = e.getMessageFallback),
								(h = e.messages),
								(p = e.onError),
								eq(
									eR(
										{},
										eQ(e, [
											"formats",
											"getMessageFallback",
											"messages",
											"onError",
										]),
									),
									{
										formats: t || void 0,
										messages: h || void 0,
										onError: p || uu,
										getMessageFallback: d || ul,
									},
								)),
							),
							{ formatters: f, cache: c },
						);
					},
					[c, n, f, r, o, i, a, l, s, u],
				);
			return (0, Z.jsx)(uc.Provider, { value: d, children: t });
		}
		function ud() {
			var e = (0, J.useContext)(uc);
			if (!e) throw Error(void 0);
			return e;
		}
		var uh = !1,
			up = "u" < typeof window,
			uv = "__FN_nvfToKPAOuiV__",
			um = "__FN_END_nvfToKPAOuiV__",
			ug = new RegExp("".concat(uv, "(\\d+)\\|")),
			uy = new RegExp("".concat(um, "(\\d+)\\|")),
			ub = function (e, t, n) {
				var r = eR({}, n),
					o = {};
				t.forEach(function (e, t) {
					var n = t.toString(),
						i = "".concat(uv).concat(n, "|"),
						a = "".concat(um).concat(n, "|");
					(r[e.opening] = i),
						(r[e.closing] = a),
						(o[n] = { start: i, end: a, render: e.render });
				});
				var i = function (e) {
						var t = [],
							n = ug.exec(e),
							r = uy.exec(e);
						if (r && (!n || r.index < n.index)) return null;
						if (!n) return [e];
						n.index > 0 && t.push(e.slice(0, n.index));
						var a = null == n[1] ? void 0 : o[n[1]];
						if (null == a) return null;
						var l = e.indexOf(a.end);
						if (l < n.index + n[0].length) return null;
						var u = i(e.slice(n.index + n[0].length, l));
						if (null == u) return null;
						t.push(a.render(u));
						var s = e.slice(l + a.end.length);
						if (s.length > 0) {
							var c = i(s);
							if (null == c) return null;
							t.push.apply(t, ec(c));
						}
						return t;
					},
					a = i(e(r));
				return null == a
					? null
					: a
							.filter(function (e) {
								return "" !== e;
							})
							.map(function (e, t) {
								return (0, Z.jsx)(J.Fragment, { children: e }, t);
							});
			},
			uw = function (e) {
				return e.replaceAll(".", ":");
			};
		function ux(e, t) {
			try {
				t();
			} catch (t) {
				try {
					console.error(
						"@rbx/observability-framework: ".concat(e, " threw"),
						t,
					);
				} catch (e) {}
			}
		}
		function uE() {
			return (
				null != W ||
					(W = "".concat(
						eg().apiGatewayUrl.replace(/\/$/, ""),
						"/experience-signals-ingest/public",
					)),
				W
			);
		}
		var uS = function () {},
			uC = function (e, t) {
				return (e << 3) | t;
			},
			uP = uC(1, 2),
			uA = uC(2, 2),
			u_ = uC(5, 2),
			uT = uC(6, 2),
			uR = uC(8, 2),
			uN = uC(1, 2),
			uO = uC(2, 1),
			uI = uC(3, 0),
			uB = uC(5, 2);
		uC(1, 2), uC(2, 1), uC(3, 0), uC(4, 2), uC(5, 2), uC(6, 0), uC(8, 2);
		var uM = uC(4, 0),
			uH = uC(6, 2),
			uk = uC(7, 2);
		uC(1, 0), uC(2, 2);
		var uD = uC(1, 2),
			uL = uC(2, 2),
			uj = uC(1, 2);
		uC(1, 2), uC(2, 2), uC(1, 2);
		var uF = new TextEncoder(),
			uU = (function () {
				function e() {
					aY(this, e), eT(this, "buf", []);
				}
				return (
					aq(e, [
						{
							key: "writeVarint",
							value: function (e) {
								var t =
									(void 0 === e ? "undefined" : e$(e)) === "bigint"
										? e
										: BigInt(Math.trunc(e));
								for (
									t < BigInt(0) && (t += BigInt(1) << BigInt(64));
									t > BigInt(127);
								)
									this.buf.push(128 | Number(t & BigInt(127))),
										(t >>= BigInt(7));
								this.buf.push(Number(t));
							},
						},
						{
							key: "writeString",
							value: function (e) {
								var t = uF.encode(e);
								this.writeVarint(t.length);
								var n = !0,
									r = !1,
									o = void 0;
								try {
									for (
										var i, a = t[Symbol.iterator]();
										!(n = (i = a.next()).done);
										n = !0
									) {
										var l = i.value;
										this.buf.push(l);
									}
								} catch (e) {
									(r = !0), (o = e);
								} finally {
									try {
										n || null == a.return || a.return();
									} finally {
										if (r) throw o;
									}
								}
							},
						},
						{
							key: "writeBytes",
							value: function (e) {
								this.writeVarint(e.length);
								var t = !0,
									n = !1,
									r = void 0;
								try {
									for (
										var o, i = e[Symbol.iterator]();
										!(t = (o = i.next()).done);
										t = !0
									) {
										var a = o.value;
										this.buf.push(a);
									}
								} catch (e) {
									(n = !0), (r = e);
								} finally {
									try {
										t || null == i.return || i.return();
									} finally {
										if (n) throw r;
									}
								}
							},
						},
						{
							key: "writeDouble",
							value: function (e) {
								var t = new DataView(new ArrayBuffer(8));
								t.setFloat64(0, e, !0);
								for (var n = 0; n < 8; n += 1) this.buf.push(t.getUint8(n));
							},
						},
						{
							key: "toBytes",
							value: function () {
								return new Uint8Array(this.buf);
							},
						},
					]),
					e
				);
			})();
		function uG(e, t, n) {
			var r = new uU();
			return (
				r.writeVarint(uC(1, 2)),
				r.writeString(e),
				r.writeVarint(t),
				n(r),
				r.toBytes()
			);
		}
		function uV(e) {
			var t = new uU();
			if (
				(t.writeVarint(uN),
				t.writeString(e.name),
				t.writeVarint(uO),
				t.writeDouble(e.value),
				t.writeVarint(uI),
				t.writeVarint(e.timestampMs),
				e.attributes && Object.keys(e.attributes).length > 0)
			) {
				var n = (function (e) {
					var t = new uU(),
						n = !0,
						r = !1,
						o = void 0;
					try {
						for (
							var i, a = Object.entries(e)[Symbol.iterator]();
							!(n = (i = a.next()).done);
							n = !0
						)
							!(function () {
								var e = eu(i.value, 2),
									n = e[0],
									r = e[1];
								if ("string" == typeof r) {
									var o = uG(n, uC(2, 2), function (e) {
										e.writeString(r);
									});
									t.writeVarint(u_), t.writeBytes(o);
								} else if ("boolean" == typeof r) {
									var a = uG(n, uC(2, 0), function (e) {
										e.writeVarint(+!!r);
									});
									t.writeVarint(uT), t.writeBytes(a);
								} else if ((void 0 === r ? "undefined" : e$(r)) === "bigint") {
									var l = uG(n, uC(2, 0), function (e) {
										e.writeVarint(r);
									});
									t.writeVarint(uA), t.writeBytes(l);
								} else if ("number" == typeof r)
									if (Number.isFinite(r))
										if (
											Number.isInteger(r) &&
											r >= -0x80000000 &&
											r <= 0x7fffffff
										) {
											var u = uG(n, uC(2, 0), function (e) {
												e.writeVarint(r);
											});
											t.writeVarint(uP), t.writeBytes(u);
										} else if (Number.isInteger(r)) {
											var s = uG(n, uC(2, 0), function (e) {
												e.writeVarint(BigInt(r));
											});
											t.writeVarint(uA), t.writeBytes(s);
										} else {
											var c = uG(n, uC(2, 1), function (e) {
												e.writeDouble(r);
											});
											t.writeVarint(uR), t.writeBytes(c);
										}
									else {
										var f = uG(n, uC(2, 2), function (e) {
											e.writeString(String(r));
										});
										t.writeVarint(u_), t.writeBytes(f);
									}
							})();
					} catch (e) {
						(r = !0), (o = e);
					} finally {
						try {
							n || null == a.return || a.return();
						} finally {
							if (r) throw o;
						}
					}
					return t.toBytes();
				})(e.attributes);
				t.writeVarint(uB), t.writeBytes(n);
			}
			return t.toBytes();
		}
		function uz(e, t, n) {
			var r = new uU();
			r.writeVarint(uM), r.writeVarint(n);
			var o = !0,
				i = !1,
				a = void 0;
			try {
				for (
					var l, u = e[Symbol.iterator]();
					!(o = (l = u.next()).done);
					o = !0
				) {
					var s = l.value;
					r.writeVarint(uH), r.writeBytes(s);
				}
			} catch (e) {
				(i = !0), (a = e);
			} finally {
				try {
					o || null == u.return || u.return();
				} finally {
					if (i) throw a;
				}
			}
			var c = !0,
				f = !1,
				d = void 0;
			try {
				for (
					var h, p = t[Symbol.iterator]();
					!(c = (h = p.next()).done);
					c = !0
				) {
					var v = h.value;
					r.writeVarint(uk), r.writeBytes(v);
				}
			} catch (e) {
				(f = !0), (d = e);
			} finally {
				try {
					c || null == p.return || p.return();
				} finally {
					if (f) throw d;
				}
			}
			return r.toBytes();
		}
		function uW(e) {
			var t = new uU();
			t.writeVarint(uD),
				t.writeString("eventstream.enginetelemetry.EngineTelemetryBatchEvent"),
				t.writeVarint(uL),
				t.writeBytes(e);
			var n = t.toBytes(),
				r = new uU();
			return r.writeVarint(uj), r.writeBytes(n), r.toBytes();
		}
		var uK = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
		function uX(e) {
			return uK.test(e);
		}
		var uY = [],
			uZ = !1,
			uq = !1;
		function uQ(e, t, n) {
			try {
				!(function (e, t) {
					var n,
						r,
						o = e.map(function (e) {
							return {
								name: e.name,
								value: e.value,
								timestampMs: e.timestampMs,
								attributes: e.attributes,
							};
						}),
						i = BigInt(Date.now());
					!0 === t ||
					uq ||
					("u" > typeof document && "hidden" === document.visibilityState)
						? ((n = uW(uz(o.map(uV), [], i)).buffer),
							fetch("".concat(uE()).concat("/v1/events/single"), {
								method: "POST",
								headers: { "Content-Type": "application/x-protobuf" },
								body: n,
								credentials: "include",
								keepalive: !0,
							}).catch(uS))
						: ((r = uW(uz(o.map(uV), [], i))),
							er(function () {
								var e, t, n, o, i, a, l, u, s, c, f, d, h;
								return ef(this, function (p) {
									switch (p.label) {
										case 0:
											if ("u" < typeof CompressionStream)
												return [2, { body: r.buffer, compressed: !1 }];
											return (
												(t = (e = new CompressionStream(
													"gzip",
												)).writable.getWriter())
													.write(r)
													.catch(uS),
												t.close().catch(uS),
												(n = []),
												[4, (o = e.readable.getReader()).read()]
											);
										case 1:
											(i = p.sent()), (p.label = 2);
										case 2:
											if (i.done) return [3, 4];
											return n.push(i.value), [4, o.read()];
										case 3:
											return (i = p.sent()), [3, 2];
										case 4:
											(a = new Uint8Array(
												n.reduce(function (e, t) {
													return e + t.length;
												}, 0),
											)),
												(l = 0),
												(u = !0),
												(s = !1),
												(c = void 0);
											try {
												for (
													f = n[Symbol.iterator]();
													!(u = (d = f.next()).done);
													u = !0
												)
													(h = d.value), a.set(h, l), (l += h.length);
											} catch (e) {
												(s = !0), (c = e);
											} finally {
												try {
													u || null == f.return || f.return();
												} finally {
													if (s) throw c;
												}
											}
											return [2, { body: a.buffer, compressed: !0 }];
									}
								});
							})())
								.then(function (e) {
									var t = e.body,
										n = e.compressed,
										r = { "Content-Type": "application/x-protobuf" };
									return (
										n && (r["Content-Encoding"] = "gzip"),
										fetch("".concat(uE()).concat("/v1/events/single"), {
											method: "POST",
											headers: r,
											body: t,
											credentials: "include",
											keepalive: !0,
										})
									);
								})
								.catch(uS);
				})(e, n);
			} catch (e) {
				t(e);
			}
		}
		function u$() {
			var e = !0,
				t = !1,
				n = void 0;
			try {
				for (
					var r, o = uY[Symbol.iterator]();
					!(e = (r = o.next()).done);
					e = !0
				) {
					var i = r.value,
						a = i.items,
						l = i.onFlushError,
						u = a.splice(0);
					0 !== u.length && uQ(u, l, !0);
				}
			} catch (e) {
				(t = !0), (n = e);
			} finally {
				try {
					e || null == o.return || o.return();
				} finally {
					if (t) throw n;
				}
			}
		}
		var uJ = "WwwCommon",
			u0 = (function (e) {
				var t = e.publish,
					n = e.captureException,
					r = e.featureName;
				function o(e, t, o) {
					if (null != o) {
						var i = tO(o, Error) ? o.name || "Error" : "UnknownError",
							a = r ? "".concat(r, "_").concat(e) : e;
						return (
							ux("captureException", function () {
								null == n || n(o, { error_counter: a });
							}),
							eq(eR({}, t), { errorType: i })
						);
					}
					return t;
				}
				return {
					trackCounter: function () {
						for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
							n[r] = arguments[r];
						var o = eu(n, 2),
							i = o[0],
							a = o[1];
						ux("publish", function () {
							t(i, a);
						});
					},
					trackError: function () {
						for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
							n[r] = arguments[r];
						var i = eu(n, 3),
							a = i[0],
							l = i[1],
							u = i[2],
							s = o(
								a,
								eq(eR({}, null != l ? l : {}), { severity: "error" }),
								u,
							);
						ux("publish", function () {
							t(a, s);
						});
					},
					trackCriticalError: function () {
						for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
							n[r] = arguments[r];
						var i = eu(n, 3),
							a = i[0],
							l = i[1],
							u = i[2],
							s = o(
								a,
								eq(eR({}, null != l ? l : {}), { severity: "critical" }),
								u,
							);
						ux("publish", function () {
							t(a, s);
						});
					},
				};
			})({
				publish: (function (e) {
					var t,
						n = Math.max(1, 10),
						r = 250;
					function o(e, t) {
						console.error(e, t);
					}
					if (!uX(e))
						return (
							o('@rbx/web-telemetry: invalid featureName "'.concat(e, '"'), {
								name: e,
							}),
							function () {}
						);
					if ("function" != typeof BigInt) return function () {};
					function i(t) {
						o(
							"@rbx/web-telemetry: failed to send counters: ".concat(String(t)),
							{ name: e },
						);
					}
					var a = [];
					return (
						uY.push({ items: a, onFlushError: i }),
						uZ ||
							("u" > typeof document &&
								document.addEventListener("visibilitychange", function () {
									"hidden" === document.visibilityState && u$();
								}),
							"u" > typeof window &&
								window.addEventListener("beforeunload", function () {
									(uq = !0), u$();
								}),
							(uZ = !0)),
						function (l, u, s) {
							var c = "".concat(e, "_").concat(l);
							if (
								!(function (e, t) {
									if (!uX(e)) return !1;
									if (t) {
										var n = !0,
											r = !1,
											o = void 0;
										try {
											for (
												var i, a = Object.keys(t)[Symbol.iterator]();
												!(n = (i = a.next()).done);
												n = !0
											) {
												var l = i.value;
												if (!uX(l)) return !1;
											}
										} catch (e) {
											(r = !0), (o = e);
										} finally {
											try {
												n || null == a.return || a.return();
											} finally {
												if (r) throw o;
											}
										}
									}
									return !0;
								})(c, u)
							)
								return void o(
									"@rbx/web-telemetry: invalid event name or attribute key",
									{ name: l, attributes: u },
								);
							var f = null != s ? s : 1;
							if (!Number.isFinite(f))
								return void o(
									"@rbx/web-telemetry: value must be a finite number",
									{ name: l, attributes: u },
								);
							var d = u && Object.keys(u).length > 0 ? u : void 0;
							a.push({
								name: c,
								attributes: d,
								value: f,
								timestampMs: BigInt(Date.now()),
							}),
								a.length >= n
									? (void 0 !== t && (clearTimeout(t), (t = void 0)),
										uQ(a.splice(0, n), i))
									: void 0 === t &&
										(t = setTimeout(function () {
											for (t = void 0; a.length > 0; ) uQ(a.splice(0, n), i);
										}, r));
						}
					);
				})(uJ),
			});
		u0.trackCounter;
		var u1 = u0.trackError;
		u0.trackCriticalError;
		var u2 = function () {
				if ("u" > typeof document) {
					var e = document.querySelector('meta[name="page-meta"]');
					return null == e ? void 0 : e.dataset.internalPageName;
				}
			},
			u3 = function (e) {
				return "string" == typeof e && e.length > 0;
			},
			u5 = function (e, t, n) {
				var r;
				"u" > typeof window &&
					u1(e, {
						key: n,
						namespace: t,
						internalPageName: null != (r = u2()) ? r : "unknown",
					});
			},
			u4 = function (e) {
				var t,
					n,
					r,
					o,
					i,
					a,
					l,
					u,
					s,
					c,
					f,
					d,
					h,
					p =
						((t = uw(e)),
						(n = { "!": ud().messages }),
						(r = t ? "!.".concat(t) : "!"),
						(i = (o = ud()).cache),
						(a = o.formats),
						(l = o.formatters),
						(u = o.getMessageFallback),
						(s = o.locale),
						(c = o.onError),
						(f = o.timeZone),
						(d = n["!"]),
						(h = "!" === r ? void 0 : r.slice(2)),
						f ||
							uh ||
							!up ||
							((uh = !0), c(new lI(lB.ENVIRONMENT_FALLBACK, void 0))),
						(0, J.useMemo)(
							function () {
								var e, t;
								return (
									(t = (function (e, t, n) {
										try {
											if (!t) throw Error(void 0);
											var r = n ? us(e, t, n) : t;
											if (!r) throw Error(n);
											return r;
										} catch (e) {
											return new lI(lB.MISSING_MESSAGE, e.message);
										}
									})(
										(e = {
											cache: i,
											formatters: l,
											getMessageFallback: u,
											messages: d,
											namespace: h,
											onError: c,
											formats: a,
											locale: s,
											timeZone: f,
										}).locale,
										e.messages,
										e.namespace,
									)),
									(function (e) {
										var t = e.cache,
											n = e.formats,
											r = e.formatters,
											o = e.getMessageFallback,
											i = void 0 === o ? ul : o,
											a = e.locale,
											l = e.messagesOrError,
											u = e.namespace,
											s = e.onError,
											c = e.timeZone,
											f = tO(l, lI);
										function d(e, t, n, r) {
											var o = new lI(t, n);
											return (
												s(o),
												null != r ? r : i({ error: o, key: e, namespace: u })
											);
										}
										function h(e, o, h, p) {
											var v, m, g;
											if (f) {
												if (!p)
													return s(l), i({ error: l, key: e, namespace: u });
												v = p;
											} else
												try {
													v = us(a, l, e, u);
												} catch (t) {
													if (!p) return d(e, lB.MISSING_MESSAGE, t.message, p);
													v = p;
												}
											try {
												var y,
													b = ua(u, e);
												return ui(
													b,
													v,
													o
														? ((y = {}),
															Object.keys(o).forEach(function (e) {
																var t,
																	n = 0,
																	r = o[e];
																(t =
																	"function" == typeof r
																		? function (t) {
																				var o = r(t);
																				return (0, J.isValidElement)(o)
																					? (0, J.cloneElement)(o, {
																							key: e + n++,
																						})
																					: o;
																			}
																		: r),
																	(y[e] = t);
															}),
															y)
														: o,
													{
														cache: t,
														formatters: r,
														globalFormats: n,
														formats: h,
														locale: a,
														timeZone: c,
													},
												);
											} catch (t) {
												return (
													tO(t, lI)
														? ((m = t.code), (g = t.originalMessage))
														: ((m = lB.FORMATTING_ERROR), (g = t.message)),
													d(e, m, g, p)
												);
											}
										}
										function p(e, t, n, r) {
											var o = h(e, t, n, r);
											return "string" != typeof o
												? d(e, lB.INVALID_MESSAGE, void 0)
												: o;
										}
										return (
											(p.rich = h),
											(p.markup = function (e, t, n, r) {
												return h(e, t, n, r);
											}),
											(p.raw = function (e) {
												if (f)
													return s(l), i({ error: l, key: e, namespace: u });
												try {
													return us(a, l, e, u);
												} catch (t) {
													return d(e, lB.MISSING_MESSAGE, t.message);
												}
											}),
											(p.has = function (e) {
												if (f) return !1;
												try {
													return us(a, l, e, u), !0;
												} catch (e) {
													return !1;
												}
											}),
											p
										);
									})(eq(eR({}, e), { messagesOrError: t }))
								);
							},
							[i, l, u, d, h, c, a, s, f],
						));
				return (0, J.useMemo)(
					function () {
						return Object.assign(
							function (t, n, r) {
								var o = uw(t);
								return void 0 === r || p.has(o)
									? p(o, n)
									: (u5("TranslationKeyNotFound", e, o), r);
							},
							{
								rich: function (e, t) {
									return p.rich(uw(e), t);
								},
								has: function (e) {
									return u3(e) && p.has(uw(e));
								},
								dynamic: function (t, n) {
									var r =
										arguments.length > 2 && void 0 !== arguments[2]
											? arguments[2]
											: "";
									if (!u3(t))
										return u5("TranslationKeyNotFound", e, String(t)), r;
									var o = uw(t),
										i = p.has(o);
									return (
										i || u5("TranslationKeyNotFound", e, o), i ? p(o, n) : r
									);
								},
								html: function (t, n, r) {
									if (!u3(t))
										return u5("TranslationKeyNotFound", e, String(t)), null;
									var o = uw(t);
									if (!p.has(o))
										return u5("TranslationKeyNotFound", e, o), null;
									var i = ub(
										function (e) {
											return p(o, e);
										},
										n,
										r,
									);
									return null == i && u5("TranslationMalformed", e, o), i;
								},
							},
						);
					},
					[p, e],
				);
			},
			u6 = function () {
				var e = eu((0, J.useState)(!1), 2),
					t = e[0],
					n = e[1],
					r = u4("Feature.AccountSettings")(
						"Heading.Tab.PersonalizedRecommendations",
						void 0,
						"Personalized recommendations",
					),
					o = function () {
						n(!1), lC({ surfaceKey: "ExperienceDetails_Store" });
					};
				return (0, Z.jsxs)(r7, {
					open: t,
					onOpenChange: n,
					children: [
						(0, Z.jsx)(oe, {
							asChild: !0,
							children: (0, Z.jsx)(ob, {
								className: "bg-none shrink-0 margin-y-[-4px]",
								icon: "icon-regular-three-dots-horizontal",
								ariaLabel: r,
								variant: "Utility",
								size: "Small",
							}),
						}),
						(0, Z.jsx)(ot, {
							side: "bottom",
							align: "end",
							ariaLabel: r,
							children: (0, Z.jsx)(lE, {
								size: "Medium",
								className:
									"max-width-[calc(var(--radix-popover-content-available-width)-2rem)]",
								children: (0, Z.jsx)(lS, {
									asChild: !0,
									value: "personalized-recommendations",
									title: r,
									leading: (0, Z.jsx)(oS, { name: "icon-regular-gear" }),
									children: (0, Z.jsx)("a", {
										href: "/my/account#!/personalized-recommendations",
										"aria-label": r,
										className: "no-underline",
										onClick: function (e) {
											e.metaKey ||
												e.ctrlKey ||
												e.shiftKey ||
												e.altKey ||
												(e.preventDefault(), o());
										},
										onKeyDown: function (e) {
											" " === e.key && (e.preventDefault(), o());
										},
									}),
								}),
							}),
						}),
					],
				});
			},
			u8 = window.Roblox["core-scripts"].guac,
			u9 = function (e) {
				return (
					(null == e
						? void 0
						: e.showInContextPersonalizedRecommendationsSettings) === !0 &&
					!0 ===
						e.showInContextPersonalizedRecommendationsExperienceDetailsStore
				);
			},
			u7 = function () {
				var e = (0, et.useQuery)({
					queryKey: ["discovery-common/game-store/app-policy"],
					queryFn: function () {
						return (0, u8.callBehaviour)("app-policy");
					},
					select: u9,
					staleTime: 1 / 0,
					retry: !1,
				}).data;
				return null != e && e;
			},
			se = function () {
				var e = u7(),
					t = eu((0, J.useState)(null), 2),
					n = t[0],
					r = t[1];
				return ((0, J.useEffect)(
					function () {
						if (e && null != eZ) {
							var t = eZ.querySelector("#rbx-game-passes > .container-header");
							if (null != t) {
								var n = eZ.createElement("div");
								return (
									(n.className = "pull-right flex"),
									t.appendChild(n),
									r(n),
									function () {
										n.remove(), r(null);
									}
								);
							}
						}
					},
					[e],
				),
				null == n)
					? null
					: (0, ez.createPortal)((0, Z.jsx)(u6, {}), n);
			},
			st = function () {
				return (0, Z.jsxs)(et.QueryClientProvider, {
					client: $.queryClient,
					children: [
						(0, Z.jsx)("div", {
							id: "rbx-developer-products",
							className: "container-list game-dev-store game-passes",
							children: (0, Z.jsx)(eV, {}),
						}),
						(0, Z.jsx)(se, {}),
					],
				});
			},
			sn = window.Roblox["core-lib"].index;
		ec([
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
			ec([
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
		var sr = ec([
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
				ec([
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
			so = ec([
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
				ec([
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
		ec([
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
			ec([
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
		var si = new Map([["zh_cjv", "zh_cn"]]),
			sa = function (e) {
				var t =
						arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
					n = Number.parseInt(e, t);
				return Number.isNaN(n) ? null : n;
			},
			sl = function (e) {
				var t = e.charCodeAt(0);
				return "" !== e && t > 31 && 127 !== t && !" {}\\".includes(e);
			},
			su = function (e) {
				return e >= "0" && e <= "9";
			},
			ss = /^[0-9a-f]{4}$/i,
			sc = ["number", "date", "time"],
			sf = ["plural", "selectordinal"],
			sd = (function () {
				function e(t) {
					aY(this, e),
						eT(this, "source", void 0),
						eT(this, "position", void 0),
						(this.source = t),
						(this.position = 0);
				}
				return (
					aq(e, [
						{
							key: "parse",
							value: function () {
								var e = this.pattern();
								return null != e && this.position === this.source.length
									? e
									: null;
							},
						},
						{
							key: "peek",
							value: function () {
								return this.source.charAt(this.position);
							},
						},
						{
							key: "consume",
							value: function (e) {
								return (
									!!this.source.startsWith(e, this.position) &&
									((this.position += e.length), !0)
								);
							},
						},
						{
							key: "whitespace",
							value: function () {
								for (
									var e, t = this.position;
									(e = this.peek()), " 	\n\r".includes(e) && "" !== e;
								)
									this.position += 1;
								return this.source.slice(t, this.position);
							},
						},
						{
							key: "textChar",
							value: function () {
								var e = this.peek();
								if ("\\" === e) {
									var t = this.source.charAt(this.position + 1);
									if ("\\" === t || "{" === t || "}" === t)
										return (this.position += 2), t;
									if ("#" === t) return (this.position += 2), "\\#";
									var n =
											"u" === t
												? this.source.slice(
														this.position + 2,
														this.position + 6,
													)
												: "",
										r = ss.test(n) ? sa(n, 16) : null;
									return null != r
										? ((this.position += 6), String.fromCharCode(r))
										: null;
								}
								return sl(e) ? ((this.position += 1), e) : null;
							},
						},
						{
							key: "chars",
							value: function () {
								for (
									var e = "", t = this.textChar();
									null != t;
									t = this.textChar()
								)
									e += t;
								return e;
							},
						},
						{
							key: "number",
							value: function () {
								var e = this.position;
								if ("0" === this.peek()) this.position += 1;
								else for (; su(this.peek()); ) this.position += 1;
								return this.position === e
									? null
									: this.source.slice(e, this.position);
							},
						},
						{
							key: "options",
							value: function () {
								for (var e = []; ; ) {
									var t = this.position;
									this.whitespace();
									var n = this.position,
										r = "";
									if (this.consume("=")) {
										var o = this.number();
										null == o ? (this.position = n) : (r = "=".concat(o));
									}
									if (("" === r && (r = this.chars()), "" === r))
										return (this.position = t), 0 === e.length ? null : e;
									if ((this.whitespace(), !this.consume("{"))) return null;
									this.whitespace();
									var i = this.pattern();
									if ((this.whitespace(), null == i || !this.consume("}")))
										return null;
									e.push({ selector: r, elements: i });
								}
							},
						},
						{
							key: "format",
							value: function (e) {
								var t,
									n = this,
									r = sc.find(function (e) {
										return n.consume(e);
									});
								if (null != r) {
									if ((this.whitespace(), !this.consume(",")))
										return { type: "argument", id: e, format: r };
									this.whitespace();
									var o = this.chars();
									return "" === o
										? null
										: {
												type: "argument",
												id: e,
												format: "".concat(r, ", ").concat(o),
											};
								}
								var i = sf.find(function (e) {
										return n.consume(e);
									}),
									a = null != i ? i : this.consume("select") ? "select" : null;
								if (null == a || (this.whitespace(), !this.consume(",")))
									return null;
								if (
									(this.whitespace(), "select" !== a && this.consume("offset:"))
								) {
									this.whitespace();
									var l = this.number();
									if (null == l) return null;
									t = l;
								}
								var u = this.options();
								return null == u
									? null
									: {
											type: "argument",
											id: e,
											format: a,
											offset: t,
											options: u,
										};
							},
						},
						{
							key: "argument",
							value: function () {
								if ((this.consume("{"), this.whitespace(), su(this.peek())))
									t = this.number();
								else {
									for (
										var e, t, n = this.position;
										"" !== (e = this.peek()) && !" 	\n\r,.+={}#".includes(e);
									)
										this.position += 1;
									t = this.source.slice(n, this.position);
								}
								if (null == t || "" === t) return null;
								this.whitespace();
								var r = { type: "argument", id: t };
								return (
									this.consume(",") &&
										(this.whitespace(), (r = this.format(t))),
									this.whitespace(),
									null != r && this.consume("}") ? r : null
								);
							},
						},
						{
							key: "pattern",
							value: function () {
								for (var e = []; ; ) {
									if ("{" === this.peek()) {
										var t = this.argument();
										if (null == t) return null;
										e.push(t);
										continue;
									}
									for (var n = ""; ; ) {
										var r = this.position,
											o = this.whitespace(),
											i = this.chars();
										if ("" === i) {
											this.position = r;
											break;
										}
										n += o + i + this.whitespace();
									}
									if (("" === n && (n = this.whitespace()), "" === n)) return e;
									e.push({ type: "text", value: n });
								}
							},
						},
					]),
					e
				);
			})(),
			sh = function (e, t) {
				var n = "",
					r = !1,
					o = !0,
					i = !1,
					a = void 0;
				try {
					for (
						var l, u = e[Symbol.iterator]();
						!(o = (l = u.next()).done);
						o = !0
					) {
						var s = l.value;
						"'" === s
							? (n += "''")
							: (("{}<".includes(s) || (t && "#" === s)) &&
									(r || ((n += "'"), (r = !0))),
								(n += s));
					}
				} catch (e) {
					(i = !0), (a = e);
				} finally {
					try {
						o || null == u.return || u.return();
					} finally {
						if (i) throw a;
					}
				}
				return r ? "".concat(n, "'") : n;
			},
			sp = function (e, t) {
				return (
					t
						? e.flatMap(function (e) {
								if ("text" !== e.type) return [e];
								for (
									var t = [], n = "", r = -2, o = 0;
									o < e.value.length;
									o += 1
								) {
									var i = e.value.charAt(o);
									"#" === i &&
									(0 === o || ("\\" !== e.value[o - 1] && r !== o - 1))
										? ((r = o),
											"" !== n && t.push({ type: "text", value: n }),
											t.push({ type: "pound" }),
											(n = ""))
										: (n += i);
								}
								return "" !== n && t.push({ type: "text", value: n }), t;
							})
						: e
				)
					.map(function (e) {
						if ("text" === e.type) return sh(e.value.replaceAll("\\#", "#"), t);
						if ("pound" === e.type) return "#";
						if (null == e.format) return "{".concat(e.id, "}");
						if (null == e.options)
							return "{".concat(e.id, ", ").concat(e.format, "}");
						var n = "select" !== e.format,
							r = Array.from(
								new Map(
									e.options.map(function (e) {
										return [e.selector, e.elements];
									}),
								),
								function (e) {
									var t = eu(e, 2),
										r = t[0],
										o = t[1];
									return "".concat(r, " {").concat(sp(o, n), "}");
								},
							).join(" "),
							o = null == e.offset ? "" : "offset:".concat(e.offset, " ");
						return "{"
							.concat(e.id, ", ")
							.concat(e.format, ", ")
							.concat(o)
							.concat(r, "}");
					})
					.join("");
			},
			sv = function (e) {
				var t = new sd(e).parse();
				return null == t ||
					t.every(function (e) {
						return "text" === e.type;
					})
					? sh(e, !1)
					: sp(t, !1);
			},
			sm = function () {
				if ("u" < typeof window) return {};
				var e = window.Roblox;
				return null != e ? e : {};
			},
			sg = function (e) {
				return Object.fromEntries(
					Object.entries(null != e ? e : {}).flatMap(function (e) {
						var t = eu(e, 2),
							n = t[0],
							r = t[1];
						return null == r ? [] : [[uw(n), sv(r)]];
					}),
				);
			},
			sy = function (e) {
				var t = sm(),
					n = t.Lang,
					r = t.LangDynamic,
					o = t.LangDynamicDefault;
				return Object.fromEntries(
					e.map(function (e) {
						return [
							uw(e),
							eR(
								{},
								sg(null == o ? void 0 : o[e]),
								sg(null == n ? void 0 : n[e]),
								sg(null == r ? void 0 : r[e]),
							),
						];
					}),
				);
			},
			sb = function (e) {
				var t,
					n,
					r = e.namespaces,
					o = e.locale,
					i = e.children,
					a = r.join(","),
					l = (0, J.useMemo)(
						function () {
							return sy(r);
						},
						[a],
					);
				return (0, Z.jsx)(uf, {
					locale:
						null != o
							? o
							: null !=
									(t =
										null !=
										(n = (function () {
											if (!("u" < typeof document)) {
												var e = document.documentElement.lang;
												if (e)
													return (0, sn.arrayIncludes)(so, e)
														? e.toLowerCase()
														: void 0;
											}
										})())
											? n
											: (function () {
													if ("u" < typeof document) return;
													var e,
														t = document.querySelector(
															'meta[name="locale-data"]',
														);
													if (tO(t, HTMLMetaElement)) {
														var n = t.dataset.languageCode;
														if (n) {
															var r = null != (e = si.get(n)) ? e : n;
															if ((0, sn.arrayIncludes)(sr, r))
																return r.replace("_", "-");
														}
													}
												})())
								? t
								: "en-us",
					messages: l,
					children: i,
				});
			},
			sw = JSON.parse(
				'{"P":["Feature.GamePass","Feature.DeveloperProducts","CommonUI.Controls","Feature.AccountSettings"]}',
			),
			sx = ["Feature.AccountSettings"];
		Q()(function () {
			var e = document.getElementById("game-store-container");
			e &&
				(0, $.renderWithErrorBoundary)(
					(0, Z.jsx)($.TranslationProvider, {
						config: sw.P,
						children: (0, Z.jsx)(sb, {
							namespaces: sx,
							children: (0, Z.jsx)(st, {}),
						}),
					}),
					e,
				);
		});
	})(),
	window.Roblox &&
		window.Roblox.BundleDetector &&
		window.Roblox.BundleDetector.bundleDetected(
			(document.currentScript &&
				document.currentScript.getAttribute("data-bundlename")) ||
				"GameStore",
		);
//# sourceMappingURL=https://sourcemaps.rbxcdn.com/gameStore-2b0ad85f9612e42a.js.map
