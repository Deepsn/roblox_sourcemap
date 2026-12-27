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
		e.SENTRY_RELEASE = { id: "8c5cf2be87170425ab242a38f9b8cff6db4aabf0" };
		var t = new e.Error().stack;
		t &&
			((e._sentryDebugIds = e._sentryDebugIds || {}),
			(e._sentryDebugIds[t] = "c6438dc6-d144-472e-8704-f3fb59fb8082"),
			(e._sentryDebugIdIdentifier =
				"sentry-dbid-c6438dc6-d144-472e-8704-f3fb59fb8082"));
	} catch (e) {}
})(),
	(function () {
		var e = {
				784: function (e, t, r) {
					"use strict";
					function n(e, t) {
						return null != t && "u" > typeof Symbol && t[Symbol.hasInstance]
							? !!t[Symbol.hasInstance](e)
							: e instanceof t;
					}
					r.r(t),
						r.d(t, {
							_: function () {
								return n;
							},
						});
				},
				844: function (e, t, r) {
					"use strict";
					function n(e) {
						return e && "u" > typeof Symbol && e.constructor === Symbol
							? "symbol"
							: typeof e;
					}
					r.r(t),
						r.d(t, {
							_: function () {
								return n;
							},
						});
				},
				742: function (e, t) {
					"use strict";
					(t.byteLength = function (e) {
						var t = u(e),
							r = t[0],
							n = t[1];
						return ((r + n) * 3) / 4 - n;
					}),
						(t.toByteArray = function (e) {
							var t,
								r,
								a = u(e),
								o = a[0],
								s = a[1],
								l = new i(((o + s) * 3) / 4 - s),
								c = 0,
								d = s > 0 ? o - 4 : o;
							for (r = 0; r < d; r += 4)
								(t =
									(n[e.charCodeAt(r)] << 18) |
									(n[e.charCodeAt(r + 1)] << 12) |
									(n[e.charCodeAt(r + 2)] << 6) |
									n[e.charCodeAt(r + 3)]),
									(l[c++] = (t >> 16) & 255),
									(l[c++] = (t >> 8) & 255),
									(l[c++] = 255 & t);
							return (
								2 === s &&
									((t =
										(n[e.charCodeAt(r)] << 2) | (n[e.charCodeAt(r + 1)] >> 4)),
									(l[c++] = 255 & t)),
								1 === s &&
									((t =
										(n[e.charCodeAt(r)] << 10) |
										(n[e.charCodeAt(r + 1)] << 4) |
										(n[e.charCodeAt(r + 2)] >> 2)),
									(l[c++] = (t >> 8) & 255),
									(l[c++] = 255 & t)),
								l
							);
						}),
						(t.fromByteArray = function (e) {
							for (
								var t, n = e.length, i = n % 3, a = [], o = 0, s = n - i;
								o < s;
								o += 16383
							)
								a.push(
									(function (e, t, n) {
										for (var i, a = [], o = t; o < n; o += 3)
											(i =
												((e[o] << 16) & 0xff0000) +
												((e[o + 1] << 8) & 65280) +
												(255 & e[o + 2])),
												a.push(
													r[(i >> 18) & 63] +
														r[(i >> 12) & 63] +
														r[(i >> 6) & 63] +
														r[63 & i],
												);
										return a.join("");
									})(e, o, o + 16383 > s ? s : o + 16383),
								);
							return (
								1 === i
									? a.push(r[(t = e[n - 1]) >> 2] + r[(t << 4) & 63] + "==")
									: 2 === i &&
										a.push(
											r[(t = (e[n - 2] << 8) + e[n - 1]) >> 10] +
												r[(t >> 4) & 63] +
												r[(t << 2) & 63] +
												"=",
										),
								a.join("")
							);
						});
					for (
						var r = [],
							n = [],
							i = "u" > typeof Uint8Array ? Uint8Array : Array,
							a =
								"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
							o = 0,
							s = a.length;
						o < s;
						++o
					)
						(r[o] = a[o]), (n[a.charCodeAt(o)] = o);
					function u(e) {
						var t = e.length;
						if (t % 4 > 0)
							throw Error("Invalid string. Length must be a multiple of 4");
						var r = e.indexOf("=");
						-1 === r && (r = t);
						var n = r === t ? 0 : 4 - (r % 4);
						return [r, n];
					}
					(n[45] = 62), (n[95] = 63);
				},
				564: function (e, t, r) {
					"use strict"; /*!
					 * The buffer module from node.js, for the browser.
					 *
					 * @author   Feross Aboukhadijeh <https://feross.org>
					 * @license  MIT
					 */
					var n = r(784),
						i = r(844),
						a = r(742),
						o = r(619),
						s =
							"function" == typeof Symbol && "function" == typeof Symbol.for
								? Symbol.for("nodejs.util.inspect.custom")
								: null;
					function u(e) {
						if (e > 0x7fffffff)
							throw RangeError(
								'The value "' + e + '" is invalid for option "size"',
							);
						var t = new Uint8Array(e);
						return Object.setPrototypeOf(t, l.prototype), t;
					}
					function l(e, t, r) {
						if ("number" == typeof e) {
							if ("string" == typeof t)
								throw TypeError(
									'The "string" argument must be of type string. Received type number',
								);
							return p(e);
						}
						return c(e, t, r);
					}
					function c(e, t, r) {
						if ("string" == typeof e) {
							var n = e,
								a = t;
							if (
								(("string" != typeof a || "" === a) && (a = "utf8"),
								!l.isEncoding(a))
							)
								throw TypeError("Unknown encoding: " + a);
							var o = 0 | m(n, a),
								s = u(o),
								c = s.write(n, a);
							return c !== o && (s = s.slice(0, c)), s;
						}
						if (ArrayBuffer.isView(e)) {
							var d = e;
							if (N(d, Uint8Array)) {
								var p = new Uint8Array(d);
								return v(p.buffer, p.byteOffset, p.byteLength);
							}
							return f(d);
						}
						if (null == e)
							throw TypeError(
								"The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
									(void 0 === e ? "undefined" : i._(e)),
							);
						if (
							N(e, ArrayBuffer) ||
							(e && N(e.buffer, ArrayBuffer)) ||
							("u" > typeof SharedArrayBuffer &&
								(N(e, SharedArrayBuffer) ||
									(e && N(e.buffer, SharedArrayBuffer))))
						)
							return v(e, t, r);
						if ("number" == typeof e)
							throw TypeError(
								'The "value" argument must not be of type number. Received type number',
							);
						var y = e.valueOf && e.valueOf();
						if (null != y && y !== e) return l.from(y, t, r);
						var b = (function (e) {
							if (l.isBuffer(e)) {
								var t = 0 | h(e.length),
									r = u(t);
								return 0 === r.length || e.copy(r, 0, 0, t), r;
							}
							return void 0 !== e.length
								? "number" != typeof e.length ||
									(function (e) {
										return e != e;
									})(e.length)
									? u(0)
									: f(e)
								: "Buffer" === e.type && Array.isArray(e.data)
									? f(e.data)
									: void 0;
						})(e);
						if (b) return b;
						if (
							"u" > typeof Symbol &&
							null != Symbol.toPrimitive &&
							"function" == typeof e[Symbol.toPrimitive]
						)
							return l.from(e[Symbol.toPrimitive]("string"), t, r);
						throw TypeError(
							"The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
								(void 0 === e ? "undefined" : i._(e)),
						);
					}
					function d(e) {
						if ("number" != typeof e)
							throw TypeError('"size" argument must be of type number');
						if (e < 0)
							throw RangeError(
								'The value "' + e + '" is invalid for option "size"',
							);
					}
					function p(e) {
						return d(e), u(e < 0 ? 0 : 0 | h(e));
					}
					function f(e) {
						for (
							var t = e.length < 0 ? 0 : 0 | h(e.length), r = u(t), n = 0;
							n < t;
							n += 1
						)
							r[n] = 255 & e[n];
						return r;
					}
					function v(e, t, r) {
						var n;
						if (t < 0 || e.byteLength < t)
							throw RangeError('"offset" is outside of buffer bounds');
						if (e.byteLength < t + (r || 0))
							throw RangeError('"length" is outside of buffer bounds');
						return (
							Object.setPrototypeOf(
								(n =
									void 0 === t && void 0 === r
										? new Uint8Array(e)
										: void 0 === r
											? new Uint8Array(e, t)
											: new Uint8Array(e, t, r)),
								l.prototype,
							),
							n
						);
					}
					function h(e) {
						if (e >= 0x7fffffff)
							throw RangeError(
								"Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes",
							);
						return 0 | e;
					}
					function m(e, t) {
						if (l.isBuffer(e)) return e.length;
						if (ArrayBuffer.isView(e) || N(e, ArrayBuffer)) return e.byteLength;
						if ("string" != typeof e)
							throw TypeError(
								'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' +
									(void 0 === e ? "undefined" : i._(e)),
							);
						var r = e.length,
							n = arguments.length > 2 && !0 === arguments[2];
						if (!n && 0 === r) return 0;
						for (var a = !1; ; )
							switch (t) {
								case "ascii":
								case "latin1":
								case "binary":
									return r;
								case "utf8":
								case "utf-8":
									return C(e).length;
								case "ucs2":
								case "ucs-2":
								case "utf16le":
								case "utf-16le":
									return 2 * r;
								case "hex":
									return r >>> 1;
								case "base64":
									return R(e).length;
								default:
									if (a) return n ? -1 : C(e).length;
									(t = ("" + t).toLowerCase()), (a = !0);
							}
					}
					function y(e, t, r) {
						var n,
							i,
							o,
							s = !1;
						if (
							((void 0 === t || t < 0) && (t = 0),
							t > this.length ||
								((void 0 === r || r > this.length) && (r = this.length),
								r <= 0 || (r >>>= 0) <= (t >>>= 0)))
						)
							return "";
						for (e || (e = "utf8"); ; )
							switch (e) {
								case "hex":
									return (function (e, t, r) {
										var n = e.length;
										(!t || t < 0) && (t = 0), (!r || r < 0 || r > n) && (r = n);
										for (var i = "", a = t; a < r; ++a) i += U[e[a]];
										return i;
									})(this, t, r);
								case "utf8":
								case "utf-8":
									return S(this, t, r);
								case "ascii":
									return (function (e, t, r) {
										var n = "";
										r = Math.min(e.length, r);
										for (var i = t; i < r; ++i)
											n += String.fromCharCode(127 & e[i]);
										return n;
									})(this, t, r);
								case "latin1":
								case "binary":
									return (function (e, t, r) {
										var n = "";
										r = Math.min(e.length, r);
										for (var i = t; i < r; ++i) n += String.fromCharCode(e[i]);
										return n;
									})(this, t, r);
								case "base64":
									return (
										(n = this),
										(i = t),
										(o = r),
										0 === i && o === n.length
											? a.fromByteArray(n)
											: a.fromByteArray(n.slice(i, o))
									);
								case "ucs2":
								case "ucs-2":
								case "utf16le":
								case "utf-16le":
									return (function (e, t, r) {
										for (
											var n = e.slice(t, r), i = "", a = 0;
											a < n.length - 1;
											a += 2
										)
											i += String.fromCharCode(n[a] + 256 * n[a + 1]);
										return i;
									})(this, t, r);
								default:
									if (s) throw TypeError("Unknown encoding: " + e);
									(e = (e + "").toLowerCase()), (s = !0);
							}
					}
					function b(e, t, r) {
						var n = e[t];
						(e[t] = e[r]), (e[r] = n);
					}
					function g(e, t, r, n, i) {
						var a;
						if (0 === e.length) return -1;
						if (
							("string" == typeof r
								? ((n = r), (r = 0))
								: r > 0x7fffffff
									? (r = 0x7fffffff)
									: r < -0x80000000 && (r = -0x80000000),
							(a = r *= 1) != a && (r = i ? 0 : e.length - 1),
							r < 0 && (r = e.length + r),
							r >= e.length)
						)
							if (i) return -1;
							else r = e.length - 1;
						else if (r < 0)
							if (!i) return -1;
							else r = 0;
						if (("string" == typeof t && (t = l.from(t, n)), l.isBuffer(t)))
							return 0 === t.length ? -1 : E(e, t, r, n, i);
						if ("number" == typeof t) {
							if (
								((t &= 255), "function" == typeof Uint8Array.prototype.indexOf)
							)
								if (i) return Uint8Array.prototype.indexOf.call(e, t, r);
								else return Uint8Array.prototype.lastIndexOf.call(e, t, r);
							return E(e, [t], r, n, i);
						}
						throw TypeError("val must be string, number or Buffer");
					}
					function E(e, t, r, n, i) {
						var a,
							o = 1,
							s = e.length,
							u = t.length;
						if (
							void 0 !== n &&
							("ucs2" === (n = String(n).toLowerCase()) ||
								"ucs-2" === n ||
								"utf16le" === n ||
								"utf-16le" === n)
						) {
							if (e.length < 2 || t.length < 2) return -1;
							(o = 2), (s /= 2), (u /= 2), (r /= 2);
						}
						function l(e, t) {
							return 1 === o ? e[t] : e.readUInt16BE(t * o);
						}
						if (i) {
							var c = -1;
							for (a = r; a < s; a++)
								if (l(e, a) === l(t, -1 === c ? 0 : a - c)) {
									if ((-1 === c && (c = a), a - c + 1 === u)) return c * o;
								} else -1 !== c && (a -= a - c), (c = -1);
						} else
							for (r + u > s && (r = s - u), a = r; a >= 0; a--) {
								for (var d = !0, p = 0; p < u; p++)
									if (l(e, a + p) !== l(t, p)) {
										d = !1;
										break;
									}
								if (d) return a;
							}
						return -1;
					}
					function S(e, t, r) {
						r = Math.min(e.length, r);
						for (var n = [], i = t; i < r; ) {
							var a,
								o,
								s,
								u,
								l = e[i],
								c = null,
								d = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
							if (i + d <= r)
								switch (d) {
									case 1:
										l < 128 && (c = l);
										break;
									case 2:
										(192 & (a = e[i + 1])) == 128 &&
											(u = ((31 & l) << 6) | (63 & a)) > 127 &&
											(c = u);
										break;
									case 3:
										(a = e[i + 1]),
											(o = e[i + 2]),
											(192 & a) == 128 &&
												(192 & o) == 128 &&
												(u = ((15 & l) << 12) | ((63 & a) << 6) | (63 & o)) >
													2047 &&
												(u < 55296 || u > 57343) &&
												(c = u);
										break;
									case 4:
										(a = e[i + 1]),
											(o = e[i + 2]),
											(s = e[i + 3]),
											(192 & a) == 128 &&
												(192 & o) == 128 &&
												(192 & s) == 128 &&
												(u =
													((15 & l) << 18) |
													((63 & a) << 12) |
													((63 & o) << 6) |
													(63 & s)) > 65535 &&
												u < 1114112 &&
												(c = u);
								}
							null === c
								? ((c = 65533), (d = 1))
								: c > 65535 &&
									((c -= 65536),
									n.push(((c >>> 10) & 1023) | 55296),
									(c = 56320 | (1023 & c))),
								n.push(c),
								(i += d);
						}
						var p = n,
							f = p.length;
						if (f <= 4096) return String.fromCharCode.apply(String, p);
						for (var v = "", h = 0; h < f; )
							v += String.fromCharCode.apply(String, p.slice(h, (h += 4096)));
						return v;
					}
					function P(e, t, r) {
						if (e % 1 != 0 || e < 0) throw RangeError("offset is not uint");
						if (e + t > r)
							throw RangeError("Trying to access beyond buffer length");
					}
					function w(e, t, r, n, i, a) {
						if (!l.isBuffer(e))
							throw TypeError('"buffer" argument must be a Buffer instance');
						if (t > i || t < a)
							throw RangeError('"value" argument is out of bounds');
						if (r + n > e.length) throw RangeError("Index out of range");
					}
					function x(e, t, r, n, i, a) {
						if (r + n > e.length || r < 0)
							throw RangeError("Index out of range");
					}
					function T(e, t, r, n, i) {
						return (
							(t *= 1),
							(r >>>= 0),
							i || x(e, t, r, 4, 34028234663852886e22, -34028234663852886e22),
							o.write(e, t, r, n, 23, 4),
							r + 4
						);
					}
					function _(e, t, r, n, i) {
						return (
							(t *= 1),
							(r >>>= 0),
							i || x(e, t, r, 8, 17976931348623157e292, -17976931348623157e292),
							o.write(e, t, r, n, 52, 8),
							r + 8
						);
					}
					(t.Buffer = l),
						(t.SlowBuffer = function (e) {
							return +e != e && (e = 0), l.alloc(+e);
						}),
						(t.INSPECT_MAX_BYTES = 50),
						(t.kMaxLength = 0x7fffffff),
						(l.TYPED_ARRAY_SUPPORT = (function () {
							try {
								var e = new Uint8Array(1),
									t = {
										foo: function () {
											return 42;
										},
									};
								return (
									Object.setPrototypeOf(t, Uint8Array.prototype),
									Object.setPrototypeOf(e, t),
									42 === e.foo()
								);
							} catch (e) {
								return !1;
							}
						})()),
						!l.TYPED_ARRAY_SUPPORT &&
							"u" > typeof console &&
							"function" == typeof console.error &&
							console.error(
								"This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.",
							),
						Object.defineProperty(l.prototype, "parent", {
							enumerable: !0,
							get: function () {
								if (l.isBuffer(this)) return this.buffer;
							},
						}),
						Object.defineProperty(l.prototype, "offset", {
							enumerable: !0,
							get: function () {
								if (l.isBuffer(this)) return this.byteOffset;
							},
						}),
						(l.poolSize = 8192),
						(l.from = function (e, t, r) {
							return c(e, t, r);
						}),
						Object.setPrototypeOf(l.prototype, Uint8Array.prototype),
						Object.setPrototypeOf(l, Uint8Array),
						(l.alloc = function (e, t, r) {
							return (d(e), e <= 0)
								? u(e)
								: void 0 !== t
									? "string" == typeof r
										? u(e).fill(t, r)
										: u(e).fill(t)
									: u(e);
						}),
						(l.allocUnsafe = function (e) {
							return p(e);
						}),
						(l.allocUnsafeSlow = function (e) {
							return p(e);
						}),
						(l.isBuffer = function (e) {
							return null != e && !0 === e._isBuffer && e !== l.prototype;
						}),
						(l.compare = function (e, t) {
							if (
								(N(e, Uint8Array) && (e = l.from(e, e.offset, e.byteLength)),
								N(t, Uint8Array) && (t = l.from(t, t.offset, t.byteLength)),
								!l.isBuffer(e) || !l.isBuffer(t))
							)
								throw TypeError(
									'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array',
								);
							if (e === t) return 0;
							for (
								var r = e.length, n = t.length, i = 0, a = Math.min(r, n);
								i < a;
								++i
							)
								if (e[i] !== t[i]) {
									(r = e[i]), (n = t[i]);
									break;
								}
							return r < n ? -1 : +(n < r);
						}),
						(l.isEncoding = function (e) {
							switch (String(e).toLowerCase()) {
								case "hex":
								case "utf8":
								case "utf-8":
								case "ascii":
								case "latin1":
								case "binary":
								case "base64":
								case "ucs2":
								case "ucs-2":
								case "utf16le":
								case "utf-16le":
									return !0;
								default:
									return !1;
							}
						}),
						(l.concat = function (e, t) {
							if (!Array.isArray(e))
								throw TypeError('"list" argument must be an Array of Buffers');
							if (0 === e.length) return l.alloc(0);
							if (void 0 === t)
								for (r = 0, t = 0; r < e.length; ++r) t += e[r].length;
							var r,
								n = l.allocUnsafe(t),
								i = 0;
							for (r = 0; r < e.length; ++r) {
								var a = e[r];
								if (N(a, Uint8Array))
									i + a.length > n.length
										? l.from(a).copy(n, i)
										: Uint8Array.prototype.set.call(n, a, i);
								else if (l.isBuffer(a)) a.copy(n, i);
								else
									throw TypeError(
										'"list" argument must be an Array of Buffers',
									);
								i += a.length;
							}
							return n;
						}),
						(l.byteLength = m),
						(l.prototype._isBuffer = !0),
						(l.prototype.swap16 = function () {
							var e = this.length;
							if (e % 2 != 0)
								throw RangeError("Buffer size must be a multiple of 16-bits");
							for (var t = 0; t < e; t += 2) b(this, t, t + 1);
							return this;
						}),
						(l.prototype.swap32 = function () {
							var e = this.length;
							if (e % 4 != 0)
								throw RangeError("Buffer size must be a multiple of 32-bits");
							for (var t = 0; t < e; t += 4)
								b(this, t, t + 3), b(this, t + 1, t + 2);
							return this;
						}),
						(l.prototype.swap64 = function () {
							var e = this.length;
							if (e % 8 != 0)
								throw RangeError("Buffer size must be a multiple of 64-bits");
							for (var t = 0; t < e; t += 8)
								b(this, t, t + 7),
									b(this, t + 1, t + 6),
									b(this, t + 2, t + 5),
									b(this, t + 3, t + 4);
							return this;
						}),
						(l.prototype.toString = function () {
							var e = this.length;
							return 0 === e
								? ""
								: 0 == arguments.length
									? S(this, 0, e)
									: y.apply(this, arguments);
						}),
						(l.prototype.toLocaleString = l.prototype.toString),
						(l.prototype.equals = function (e) {
							if (!l.isBuffer(e)) throw TypeError("Argument must be a Buffer");
							return this === e || 0 === l.compare(this, e);
						}),
						(l.prototype.inspect = function () {
							var e = "",
								r = t.INSPECT_MAX_BYTES;
							return (
								(e = this.toString("hex", 0, r)
									.replace(/(.{2})/g, "$1 ")
									.trim()),
								this.length > r && (e += " ... "),
								"<Buffer " + e + ">"
							);
						}),
						s && (l.prototype[s] = l.prototype.inspect),
						(l.prototype.compare = function (e, t, r, n, a) {
							if (
								(N(e, Uint8Array) && (e = l.from(e, e.offset, e.byteLength)),
								!l.isBuffer(e))
							)
								throw TypeError(
									'The "target" argument must be one of type Buffer or Uint8Array. Received type ' +
										(void 0 === e ? "undefined" : i._(e)),
								);
							if (
								(void 0 === t && (t = 0),
								void 0 === r && (r = e ? e.length : 0),
								void 0 === n && (n = 0),
								void 0 === a && (a = this.length),
								t < 0 || r > e.length || n < 0 || a > this.length)
							)
								throw RangeError("out of range index");
							if (n >= a && t >= r) return 0;
							if (n >= a) return -1;
							if (t >= r) return 1;
							if (((t >>>= 0), (r >>>= 0), (n >>>= 0), (a >>>= 0), this === e))
								return 0;
							for (
								var o = a - n,
									s = r - t,
									u = Math.min(o, s),
									c = this.slice(n, a),
									d = e.slice(t, r),
									p = 0;
								p < u;
								++p
							)
								if (c[p] !== d[p]) {
									(o = c[p]), (s = d[p]);
									break;
								}
							return o < s ? -1 : +(s < o);
						}),
						(l.prototype.includes = function (e, t, r) {
							return -1 !== this.indexOf(e, t, r);
						}),
						(l.prototype.indexOf = function (e, t, r) {
							return g(this, e, t, r, !0);
						}),
						(l.prototype.lastIndexOf = function (e, t, r) {
							return g(this, e, t, r, !1);
						}),
						(l.prototype.write = function (e, t, r, n) {
							if (void 0 === t) (n = "utf8"), (r = this.length), (t = 0);
							else if (void 0 === r && "string" == typeof t)
								(n = t), (r = this.length), (t = 0);
							else if (isFinite(t))
								(t >>>= 0),
									isFinite(r)
										? ((r >>>= 0), void 0 === n && (n = "utf8"))
										: ((n = r), (r = void 0));
							else
								throw Error(
									"Buffer.write(string, encoding, offset[, length]) is no longer supported",
								);
							var i,
								a,
								o,
								s,
								u,
								l,
								c,
								d,
								p = this.length - t;
							if (
								((void 0 === r || r > p) && (r = p),
								(e.length > 0 && (r < 0 || t < 0)) || t > this.length)
							)
								throw RangeError("Attempt to write outside buffer bounds");
							n || (n = "utf8");
							for (var f = !1; ; )
								switch (n) {
									case "hex":
										return (function (e, t, r, n) {
											r = Number(r) || 0;
											var i = e.length - r;
											n ? (n = Number(n)) > i && (n = i) : (n = i);
											var a = t.length;
											n > a / 2 && (n = a / 2);
											for (var o = 0; o < n; ++o) {
												var s,
													u = parseInt(t.substr(2 * o, 2), 16);
												if ((s = u) != s) break;
												e[r + o] = u;
											}
											return o;
										})(this, e, t, r);
									case "utf8":
									case "utf-8":
										return (
											(i = t), (a = r), A(C(e, this.length - i), this, i, a)
										);
									case "ascii":
									case "latin1":
									case "binary":
										return (
											(o = t),
											(s = r),
											A(
												(function (e) {
													for (var t = [], r = 0; r < e.length; ++r)
														t.push(255 & e.charCodeAt(r));
													return t;
												})(e),
												this,
												o,
												s,
											)
										);
									case "base64":
										return (u = t), (l = r), A(R(e), this, u, l);
									case "ucs2":
									case "ucs-2":
									case "utf16le":
									case "utf-16le":
										return (
											(c = t),
											(d = r),
											A(
												(function (e, t) {
													for (
														var r, n, i = [], a = 0;
														a < e.length && !((t -= 2) < 0);
														++a
													)
														(n = (r = e.charCodeAt(a)) >> 8),
															i.push(r % 256),
															i.push(n);
													return i;
												})(e, this.length - c),
												this,
												c,
												d,
											)
										);
									default:
										if (f) throw TypeError("Unknown encoding: " + n);
										(n = ("" + n).toLowerCase()), (f = !0);
								}
						}),
						(l.prototype.toJSON = function () {
							return {
								type: "Buffer",
								data: Array.prototype.slice.call(this._arr || this, 0),
							};
						}),
						(l.prototype.slice = function (e, t) {
							var r = this.length;
							(e = ~~e),
								(t = void 0 === t ? r : ~~t),
								e < 0 ? (e += r) < 0 && (e = 0) : e > r && (e = r),
								t < 0 ? (t += r) < 0 && (t = 0) : t > r && (t = r),
								t < e && (t = e);
							var n = this.subarray(e, t);
							return Object.setPrototypeOf(n, l.prototype), n;
						}),
						(l.prototype.readUintLE = l.prototype.readUIntLE =
							function (e, t, r) {
								(e >>>= 0), (t >>>= 0), r || P(e, t, this.length);
								for (var n = this[e], i = 1, a = 0; ++a < t && (i *= 256); )
									n += this[e + a] * i;
								return n;
							}),
						(l.prototype.readUintBE = l.prototype.readUIntBE =
							function (e, t, r) {
								(e >>>= 0), (t >>>= 0), r || P(e, t, this.length);
								for (var n = this[e + --t], i = 1; t > 0 && (i *= 256); )
									n += this[e + --t] * i;
								return n;
							}),
						(l.prototype.readUint8 = l.prototype.readUInt8 =
							function (e, t) {
								return (e >>>= 0), t || P(e, 1, this.length), this[e];
							}),
						(l.prototype.readUint16LE = l.prototype.readUInt16LE =
							function (e, t) {
								return (
									(e >>>= 0),
									t || P(e, 2, this.length),
									this[e] | (this[e + 1] << 8)
								);
							}),
						(l.prototype.readUint16BE = l.prototype.readUInt16BE =
							function (e, t) {
								return (
									(e >>>= 0),
									t || P(e, 2, this.length),
									(this[e] << 8) | this[e + 1]
								);
							}),
						(l.prototype.readUint32LE = l.prototype.readUInt32LE =
							function (e, t) {
								return (
									(e >>>= 0),
									t || P(e, 4, this.length),
									(this[e] | (this[e + 1] << 8) | (this[e + 2] << 16)) +
										0x1000000 * this[e + 3]
								);
							}),
						(l.prototype.readUint32BE = l.prototype.readUInt32BE =
							function (e, t) {
								return (
									(e >>>= 0),
									t || P(e, 4, this.length),
									0x1000000 * this[e] +
										((this[e + 1] << 16) | (this[e + 2] << 8) | this[e + 3])
								);
							}),
						(l.prototype.readIntLE = function (e, t, r) {
							(e >>>= 0), (t >>>= 0), r || P(e, t, this.length);
							for (var n = this[e], i = 1, a = 0; ++a < t && (i *= 256); )
								n += this[e + a] * i;
							return n >= (i *= 128) && (n -= Math.pow(2, 8 * t)), n;
						}),
						(l.prototype.readIntBE = function (e, t, r) {
							(e >>>= 0), (t >>>= 0), r || P(e, t, this.length);
							for (var n = t, i = 1, a = this[e + --n]; n > 0 && (i *= 256); )
								a += this[e + --n] * i;
							return a >= (i *= 128) && (a -= Math.pow(2, 8 * t)), a;
						}),
						(l.prototype.readInt8 = function (e, t) {
							return ((e >>>= 0), t || P(e, 1, this.length), 128 & this[e])
								? -((255 - this[e] + 1) * 1)
								: this[e];
						}),
						(l.prototype.readInt16LE = function (e, t) {
							(e >>>= 0), t || P(e, 2, this.length);
							var r = this[e] | (this[e + 1] << 8);
							return 32768 & r ? 0xffff0000 | r : r;
						}),
						(l.prototype.readInt16BE = function (e, t) {
							(e >>>= 0), t || P(e, 2, this.length);
							var r = this[e + 1] | (this[e] << 8);
							return 32768 & r ? 0xffff0000 | r : r;
						}),
						(l.prototype.readInt32LE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 4, this.length),
								this[e] |
									(this[e + 1] << 8) |
									(this[e + 2] << 16) |
									(this[e + 3] << 24)
							);
						}),
						(l.prototype.readInt32BE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 4, this.length),
								(this[e] << 24) |
									(this[e + 1] << 16) |
									(this[e + 2] << 8) |
									this[e + 3]
							);
						}),
						(l.prototype.readFloatLE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 4, this.length),
								o.read(this, e, !0, 23, 4)
							);
						}),
						(l.prototype.readFloatBE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 4, this.length),
								o.read(this, e, !1, 23, 4)
							);
						}),
						(l.prototype.readDoubleLE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 8, this.length),
								o.read(this, e, !0, 52, 8)
							);
						}),
						(l.prototype.readDoubleBE = function (e, t) {
							return (
								(e >>>= 0),
								t || P(e, 8, this.length),
								o.read(this, e, !1, 52, 8)
							);
						}),
						(l.prototype.writeUintLE = l.prototype.writeUIntLE =
							function (e, t, r, n) {
								if (((e *= 1), (t >>>= 0), (r >>>= 0), !n)) {
									var i = Math.pow(2, 8 * r) - 1;
									w(this, e, t, r, i, 0);
								}
								var a = 1,
									o = 0;
								for (this[t] = 255 & e; ++o < r && (a *= 256); )
									this[t + o] = (e / a) & 255;
								return t + r;
							}),
						(l.prototype.writeUintBE = l.prototype.writeUIntBE =
							function (e, t, r, n) {
								if (((e *= 1), (t >>>= 0), (r >>>= 0), !n)) {
									var i = Math.pow(2, 8 * r) - 1;
									w(this, e, t, r, i, 0);
								}
								var a = r - 1,
									o = 1;
								for (this[t + a] = 255 & e; --a >= 0 && (o *= 256); )
									this[t + a] = (e / o) & 255;
								return t + r;
							}),
						(l.prototype.writeUint8 = l.prototype.writeUInt8 =
							function (e, t, r) {
								return (
									(e *= 1),
									(t >>>= 0),
									r || w(this, e, t, 1, 255, 0),
									(this[t] = 255 & e),
									t + 1
								);
							}),
						(l.prototype.writeUint16LE = l.prototype.writeUInt16LE =
							function (e, t, r) {
								return (
									(e *= 1),
									(t >>>= 0),
									r || w(this, e, t, 2, 65535, 0),
									(this[t] = 255 & e),
									(this[t + 1] = e >>> 8),
									t + 2
								);
							}),
						(l.prototype.writeUint16BE = l.prototype.writeUInt16BE =
							function (e, t, r) {
								return (
									(e *= 1),
									(t >>>= 0),
									r || w(this, e, t, 2, 65535, 0),
									(this[t] = e >>> 8),
									(this[t + 1] = 255 & e),
									t + 2
								);
							}),
						(l.prototype.writeUint32LE = l.prototype.writeUInt32LE =
							function (e, t, r) {
								return (
									(e *= 1),
									(t >>>= 0),
									r || w(this, e, t, 4, 0xffffffff, 0),
									(this[t + 3] = e >>> 24),
									(this[t + 2] = e >>> 16),
									(this[t + 1] = e >>> 8),
									(this[t] = 255 & e),
									t + 4
								);
							}),
						(l.prototype.writeUint32BE = l.prototype.writeUInt32BE =
							function (e, t, r) {
								return (
									(e *= 1),
									(t >>>= 0),
									r || w(this, e, t, 4, 0xffffffff, 0),
									(this[t] = e >>> 24),
									(this[t + 1] = e >>> 16),
									(this[t + 2] = e >>> 8),
									(this[t + 3] = 255 & e),
									t + 4
								);
							}),
						(l.prototype.writeIntLE = function (e, t, r, n) {
							if (((e *= 1), (t >>>= 0), !n)) {
								var i = Math.pow(2, 8 * r - 1);
								w(this, e, t, r, i - 1, -i);
							}
							var a = 0,
								o = 1,
								s = 0;
							for (this[t] = 255 & e; ++a < r && (o *= 256); )
								e < 0 && 0 === s && 0 !== this[t + a - 1] && (s = 1),
									(this[t + a] = (((e / o) | 0) - s) & 255);
							return t + r;
						}),
						(l.prototype.writeIntBE = function (e, t, r, n) {
							if (((e *= 1), (t >>>= 0), !n)) {
								var i = Math.pow(2, 8 * r - 1);
								w(this, e, t, r, i - 1, -i);
							}
							var a = r - 1,
								o = 1,
								s = 0;
							for (this[t + a] = 255 & e; --a >= 0 && (o *= 256); )
								e < 0 && 0 === s && 0 !== this[t + a + 1] && (s = 1),
									(this[t + a] = (((e / o) | 0) - s) & 255);
							return t + r;
						}),
						(l.prototype.writeInt8 = function (e, t, r) {
							return (
								(e *= 1),
								(t >>>= 0),
								r || w(this, e, t, 1, 127, -128),
								e < 0 && (e = 255 + e + 1),
								(this[t] = 255 & e),
								t + 1
							);
						}),
						(l.prototype.writeInt16LE = function (e, t, r) {
							return (
								(e *= 1),
								(t >>>= 0),
								r || w(this, e, t, 2, 32767, -32768),
								(this[t] = 255 & e),
								(this[t + 1] = e >>> 8),
								t + 2
							);
						}),
						(l.prototype.writeInt16BE = function (e, t, r) {
							return (
								(e *= 1),
								(t >>>= 0),
								r || w(this, e, t, 2, 32767, -32768),
								(this[t] = e >>> 8),
								(this[t + 1] = 255 & e),
								t + 2
							);
						}),
						(l.prototype.writeInt32LE = function (e, t, r) {
							return (
								(e *= 1),
								(t >>>= 0),
								r || w(this, e, t, 4, 0x7fffffff, -0x80000000),
								(this[t] = 255 & e),
								(this[t + 1] = e >>> 8),
								(this[t + 2] = e >>> 16),
								(this[t + 3] = e >>> 24),
								t + 4
							);
						}),
						(l.prototype.writeInt32BE = function (e, t, r) {
							return (
								(e *= 1),
								(t >>>= 0),
								r || w(this, e, t, 4, 0x7fffffff, -0x80000000),
								e < 0 && (e = 0xffffffff + e + 1),
								(this[t] = e >>> 24),
								(this[t + 1] = e >>> 16),
								(this[t + 2] = e >>> 8),
								(this[t + 3] = 255 & e),
								t + 4
							);
						}),
						(l.prototype.writeFloatLE = function (e, t, r) {
							return T(this, e, t, !0, r);
						}),
						(l.prototype.writeFloatBE = function (e, t, r) {
							return T(this, e, t, !1, r);
						}),
						(l.prototype.writeDoubleLE = function (e, t, r) {
							return _(this, e, t, !0, r);
						}),
						(l.prototype.writeDoubleBE = function (e, t, r) {
							return _(this, e, t, !1, r);
						}),
						(l.prototype.copy = function (e, t, r, n) {
							if (!l.isBuffer(e))
								throw TypeError("argument should be a Buffer");
							if (
								(r || (r = 0),
								n || 0 === n || (n = this.length),
								t >= e.length && (t = e.length),
								t || (t = 0),
								n > 0 && n < r && (n = r),
								n === r || 0 === e.length || 0 === this.length)
							)
								return 0;
							if (t < 0) throw RangeError("targetStart out of bounds");
							if (r < 0 || r >= this.length)
								throw RangeError("Index out of range");
							if (n < 0) throw RangeError("sourceEnd out of bounds");
							n > this.length && (n = this.length),
								e.length - t < n - r && (n = e.length - t + r);
							var i = n - r;
							return (
								this === e &&
								"function" == typeof Uint8Array.prototype.copyWithin
									? this.copyWithin(t, r, n)
									: Uint8Array.prototype.set.call(e, this.subarray(r, n), t),
								i
							);
						}),
						(l.prototype.fill = function (e, t, r, n) {
							if ("string" == typeof e) {
								if (
									("string" == typeof t
										? ((n = t), (t = 0), (r = this.length))
										: "string" == typeof r && ((n = r), (r = this.length)),
									void 0 !== n && "string" != typeof n)
								)
									throw TypeError("encoding must be a string");
								if ("string" == typeof n && !l.isEncoding(n))
									throw TypeError("Unknown encoding: " + n);
								if (1 === e.length) {
									var i,
										a = e.charCodeAt(0);
									(("utf8" === n && a < 128) || "latin1" === n) && (e = a);
								}
							} else
								"number" == typeof e
									? (e &= 255)
									: "boolean" == typeof e && (e = Number(e));
							if (t < 0 || this.length < t || this.length < r)
								throw RangeError("Out of range index");
							if (r <= t) return this;
							if (
								((t >>>= 0),
								(r = void 0 === r ? this.length : r >>> 0),
								e || (e = 0),
								"number" == typeof e)
							)
								for (i = t; i < r; ++i) this[i] = e;
							else {
								var o = l.isBuffer(e) ? e : l.from(e, n),
									s = o.length;
								if (0 === s)
									throw TypeError(
										'The value "' + e + '" is invalid for argument "value"',
									);
								for (i = 0; i < r - t; ++i) this[i + t] = o[i % s];
							}
							return this;
						});
					var I = /[^+/0-9A-Za-z-_]/g;
					function C(e, t) {
						t = t || 1 / 0;
						for (var r, n = e.length, i = null, a = [], o = 0; o < n; ++o) {
							if ((r = e.charCodeAt(o)) > 55295 && r < 57344) {
								if (!i) {
									if (r > 56319 || o + 1 === n) {
										(t -= 3) > -1 && a.push(239, 191, 189);
										continue;
									}
									i = r;
									continue;
								}
								if (r < 56320) {
									(t -= 3) > -1 && a.push(239, 191, 189), (i = r);
									continue;
								}
								r = (((i - 55296) << 10) | (r - 56320)) + 65536;
							} else i && (t -= 3) > -1 && a.push(239, 191, 189);
							if (((i = null), r < 128)) {
								if ((t -= 1) < 0) break;
								a.push(r);
							} else if (r < 2048) {
								if ((t -= 2) < 0) break;
								a.push((r >> 6) | 192, (63 & r) | 128);
							} else if (r < 65536) {
								if ((t -= 3) < 0) break;
								a.push((r >> 12) | 224, ((r >> 6) & 63) | 128, (63 & r) | 128);
							} else if (r < 1114112) {
								if ((t -= 4) < 0) break;
								a.push(
									(r >> 18) | 240,
									((r >> 12) & 63) | 128,
									((r >> 6) & 63) | 128,
									(63 & r) | 128,
								);
							} else throw Error("Invalid code point");
						}
						return a;
					}
					function R(e) {
						return a.toByteArray(
							(function (e) {
								if (
									(e = (e = e.split("=")[0]).trim().replace(I, "")).length < 2
								)
									return "";
								for (; e.length % 4 != 0; ) e += "=";
								return e;
							})(e),
						);
					}
					function A(e, t, r, n) {
						for (
							var i = 0;
							i < n && !(i + r >= t.length) && !(i >= e.length);
							++i
						)
							t[i + r] = e[i];
						return i;
					}
					function N(e, t) {
						return (
							n._(e, t) ||
							(null != e &&
								null != e.constructor &&
								null != e.constructor.name &&
								e.constructor.name === t.name)
						);
					}
					var U = (function () {
						for (var e = "0123456789abcdef", t = Array(256), r = 0; r < 16; ++r)
							for (var n = 16 * r, i = 0; i < 16; ++i) t[n + i] = e[r] + e[i];
						return t;
					})();
				},
				611: function (e, t, r) {
					var n = r(844);
					!(
						/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ (function () {
							"use strict";
							var t = {}.hasOwnProperty;
							function r() {
								for (var e = "", a = 0; a < arguments.length; a++) {
									var o = arguments[a];
									o &&
										(e = i(
											e,
											(function (e) {
												if ("string" == typeof e || "number" == typeof e)
													return e;
												if ((void 0 === e ? "undefined" : n._(e)) !== "object")
													return "";
												if (Array.isArray(e)) return r.apply(null, e);
												if (
													e.toString !== Object.prototype.toString &&
													!e.toString.toString().includes("[native code]")
												)
													return e.toString();
												var a = "";
												for (var o in e) t.call(e, o) && e[o] && (a = i(a, o));
												return a;
											})(o),
										));
								}
								return e;
							}
							function i(e, t) {
								return t ? (e ? e + " " + t : e + t) : e;
							}
							e.exports
								? ((r.default = r), (e.exports = r))
								: "function" == typeof define &&
										"object" === n._(define.amd) &&
										define.amd
									? define("classnames", [], function () {
											return r;
										})
									: (window.classNames = r);
						})()
					);
				},
				619: function (e, t) {
					/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */ (t.read =
						function (e, t, r, n, i) {
							var a,
								o,
								s = 8 * i - n - 1,
								u = (1 << s) - 1,
								l = u >> 1,
								c = -7,
								d = r ? i - 1 : 0,
								p = r ? -1 : 1,
								f = e[t + d];
							for (
								d += p, a = f & ((1 << -c) - 1), f >>= -c, c += s;
								c > 0;
								a = 256 * a + e[t + d], d += p, c -= 8
							);
							for (
								o = a & ((1 << -c) - 1), a >>= -c, c += n;
								c > 0;
								o = 256 * o + e[t + d], d += p, c -= 8
							);
							if (0 === a) a = 1 - l;
							else {
								if (a === u) return o ? NaN : (1 / 0) * (f ? -1 : 1);
								(o += Math.pow(2, n)), (a -= l);
							}
							return (f ? -1 : 1) * o * Math.pow(2, a - n);
						}),
						(t.write = function (e, t, r, n, i, a) {
							var o,
								s,
								u,
								l = 8 * a - i - 1,
								c = (1 << l) - 1,
								d = c >> 1,
								p = 5960464477539062e-23 * (23 === i),
								f = n ? 0 : a - 1,
								v = n ? 1 : -1,
								h = +(t < 0 || (0 === t && 1 / t < 0));
							for (
								isNaN((t = Math.abs(t))) || t === 1 / 0
									? ((s = +!!isNaN(t)), (o = c))
									: ((o = Math.floor(Math.log(t) / Math.LN2)),
										t * (u = Math.pow(2, -o)) < 1 && (o--, (u *= 2)),
										o + d >= 1 ? (t += p / u) : (t += p * Math.pow(2, 1 - d)),
										t * u >= 2 && (o++, (u /= 2)),
										o + d >= c
											? ((s = 0), (o = c))
											: o + d >= 1
												? ((s = (t * u - 1) * Math.pow(2, i)), (o += d))
												: ((s = t * Math.pow(2, d - 1) * Math.pow(2, i)),
													(o = 0)));
								i >= 8;
								e[r + f] = 255 & s, f += v, s /= 256, i -= 8
							);
							for (
								o = (o << i) | s, l += i;
								l > 0;
								e[r + f] = 255 & o, f += v, o /= 256, l -= 8
							);
							e[r + f - v] |= 128 * h;
						});
				},
				977: function (e, t, r) {
					var n = r(844),
						i = 0 / 0,
						a = /^\s+|\s+$/g,
						o = /^[-+]0x[0-9a-f]+$/i,
						s = /^0b[01]+$/i,
						u = /^0o[0-7]+$/i,
						l = parseInt,
						c =
							(void 0 === r.g ? "undefined" : n._(r.g)) == "object" &&
							r.g &&
							r.g.Object === Object &&
							r.g,
						d =
							("u" < typeof self ? "undefined" : n._(self)) == "object" &&
							self &&
							self.Object === Object &&
							self,
						p = c || d || Function("return this")(),
						f = Object.prototype.toString,
						v = Math.max,
						h = Math.min,
						m = function () {
							return p.Date.now();
						};
					function y(e) {
						var t = void 0 === e ? "undefined" : n._(e);
						return !!e && ("object" == t || "function" == t);
					}
					function b(e) {
						if ("number" == typeof e) return e;
						if (
							(void 0 === (t = e) ? "undefined" : n._(t)) == "symbol" ||
							(t &&
								(void 0 === t ? "undefined" : n._(t)) == "object" &&
								"[object Symbol]" == f.call(t))
						)
							return i;
						if (y(e)) {
							var t,
								r = "function" == typeof e.valueOf ? e.valueOf() : e;
							e = y(r) ? r + "" : r;
						}
						if ("string" != typeof e) return 0 === e ? e : +e;
						e = e.replace(a, "");
						var c = s.test(e);
						return c || u.test(e)
							? l(e.slice(2), c ? 2 : 8)
							: o.test(e)
								? i
								: +e;
					}
					e.exports = function (e, t, r) {
						var n,
							i,
							a,
							o,
							s,
							u,
							l = 0,
							c = !1,
							d = !1,
							p = !0;
						if ("function" != typeof e) throw TypeError("Expected a function");
						function f(t) {
							var r = n,
								a = i;
							return (n = i = void 0), (l = t), (o = e.apply(a, r));
						}
						function g(e) {
							var r = e - u,
								n = e - l;
							return void 0 === u || r >= t || r < 0 || (d && n >= a);
						}
						function E() {
							var e,
								r,
								n,
								i = m();
							if (g(i)) return S(i);
							s = setTimeout(
								E,
								((e = i - u), (r = i - l), (n = t - e), d ? h(n, a - r) : n),
							);
						}
						function S(e) {
							return ((s = void 0), p && n) ? f(e) : ((n = i = void 0), o);
						}
						function P() {
							var e,
								r = m(),
								a = g(r);
							if (((n = arguments), (i = this), (u = r), a)) {
								if (void 0 === s)
									return (l = e = u), (s = setTimeout(E, t)), c ? f(e) : o;
								if (d) return (s = setTimeout(E, t)), f(u);
							}
							return void 0 === s && (s = setTimeout(E, t)), o;
						}
						return (
							(t = b(t) || 0),
							y(r) &&
								((c = !!r.leading),
								(a = (d = "maxWait" in r) ? v(b(r.maxWait) || 0, t) : a),
								(p = "trailing" in r ? !!r.trailing : p)),
							(P.cancel = function () {
								void 0 !== s && clearTimeout(s),
									(l = 0),
									(n = u = i = s = void 0);
							}),
							(P.flush = function () {
								return void 0 === s ? o : S(m());
							}),
							P
						);
					};
				},
				773: function (e, t) {
					"use strict";
					Object.defineProperty(t, "__esModule", { value: !0 });
					var r,
						n,
						i,
						a = { exports: {} },
						o = (a.exports = {});
					function s() {
						throw Error("setTimeout has not been defined");
					}
					function u() {
						throw Error("clearTimeout has not been defined");
					}
					try {
						r = "function" == typeof setTimeout ? setTimeout : s;
					} catch (e) {
						r = s;
					}
					try {
						n = "function" == typeof clearTimeout ? clearTimeout : u;
					} catch (e) {
						n = u;
					}
					function l(e) {
						if (r === setTimeout) return setTimeout(e, 0);
						if ((r === s || !r) && setTimeout)
							return (r = setTimeout), setTimeout(e, 0);
						try {
							return r(e, 0);
						} catch (t) {
							try {
								return r.call(null, e, 0);
							} catch (t) {
								return r.call(this, e, 0);
							}
						}
					}
					var c = [],
						d = !1,
						p = -1;
					function f() {
						d &&
							i &&
							((d = !1),
							i.length ? (c = i.concat(c)) : (p = -1),
							c.length && v());
					}
					function v() {
						if (!d) {
							var e = l(f);
							d = !0;
							for (var t = c.length; t; ) {
								for (i = c, c = []; ++p < t; ) i && i[p].run();
								(p = -1), (t = c.length);
							}
							(i = null),
								(d = !1),
								(function (e) {
									if (n === clearTimeout) return clearTimeout(e);
									if ((n === u || !n) && clearTimeout)
										return (n = clearTimeout), clearTimeout(e);
									try {
										n(e);
									} catch (t) {
										try {
											return n.call(null, e);
										} catch (t) {
											return n.call(this, e);
										}
									}
								})(e);
						}
					}
					function h(e, t) {
						(this.fun = e), (this.array = t);
					}
					function m() {}
					function y() {}
					(o.nextTick = function (e) {
						var t = Array(arguments.length - 1);
						if (arguments.length > 1)
							for (var r = 1; r < arguments.length; r++)
								t[r - 1] = arguments[r];
						c.push(new h(e, t)), 1 !== c.length || d || l(v);
					}),
						(h.prototype.run = function () {
							this.fun.apply(null, this.array);
						}),
						(o.title = "browser"),
						(o.browser = !0),
						(o.env = {}),
						(o.argv = []),
						(o.version = ""),
						(o.versions = {}),
						(o.on = m),
						(o.addListener = m),
						(o.once = m),
						(o.off = m),
						(o.removeListener = m),
						(o.removeAllListeners = m),
						(o.emit = m),
						(o.prependListener = m),
						(o.prependOnceListener = m),
						(o.listeners = function (e) {
							return [];
						}),
						(o.binding = function (e) {
							throw Error("process.binding is not supported");
						}),
						(o.cwd = function () {
							return "/";
						}),
						(o.chdir = function (e) {
							throw Error("process.chdir is not supported");
						}),
						(o.umask = function () {
							return 0;
						});
					var b = a.exports.browser,
						g = a.exports.binding,
						E = {},
						S = "browser",
						P = "browser",
						w = "browser",
						x = [],
						T = {
							nextTick: a.exports.nextTick,
							title: a.exports.title,
							browser: b,
							env: a.exports.env,
							argv: a.exports.argv,
							version: a.exports.version,
							versions: a.exports.versions,
							on: a.exports.on,
							addListener: a.exports.addListener,
							once: a.exports.once,
							off: a.exports.off,
							removeListener: a.exports.removeListener,
							removeAllListeners: a.exports.removeAllListeners,
							emit: a.exports.emit,
							emitWarning: y,
							prependListener: a.exports.prependListener,
							prependOnceListener: a.exports.prependOnceListener,
							listeners: a.exports.listeners,
							binding: g,
							cwd: a.exports.cwd,
							chdir: a.exports.chdir,
							umask: a.exports.umask,
							exit: y,
							pid: 1,
							features: E,
							kill: y,
							dlopen: y,
							uptime: y,
							memoryUsage: y,
							uvCounters: y,
							platform: S,
							arch: P,
							execPath: w,
							execArgv: x,
						};
					(t.addListener = a.exports.addListener),
						(t.arch = P),
						(t.argv = a.exports.argv),
						(t.binding = g),
						(t.browser = b),
						(t.chdir = a.exports.chdir),
						(t.cwd = a.exports.cwd),
						(t.default = T),
						(t.dlopen = y),
						(t.emit = a.exports.emit),
						(t.emitWarning = y),
						(t.env = a.exports.env),
						(t.execArgv = x),
						(t.execPath = w),
						(t.exit = y),
						(t.features = E),
						(t.kill = y),
						(t.listeners = a.exports.listeners),
						(t.memoryUsage = y),
						(t.nextTick = a.exports.nextTick),
						(t.off = a.exports.off),
						(t.on = a.exports.on),
						(t.once = a.exports.once),
						(t.pid = 1),
						(t.platform = S),
						(t.prependListener = a.exports.prependListener),
						(t.prependOnceListener = a.exports.prependOnceListener),
						(t.removeAllListeners = a.exports.removeAllListeners),
						(t.removeListener = a.exports.removeListener),
						(t.title = a.exports.title),
						(t.umask = a.exports.umask),
						(t.uptime = y),
						(t.uvCounters = y),
						(t.version = a.exports.version),
						(t.versions = a.exports.versions),
						(e.exports = T);
				},
				848: function (e, t, r) {
					"use strict";
					var n = r(564).Buffer,
						i = r(844),
						a = void 0 !== n,
						o =
							/"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
						s =
							/"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
					function u(e, t, r) {
						null == r &&
							null !== t &&
							(void 0 === t ? "undefined" : i._(t)) === "object" &&
							((r = t), (t = void 0)),
							a && n.isBuffer(e) && (e = e.toString()),
							e && 65279 === e.charCodeAt(0) && (e = e.slice(1));
						var u = JSON.parse(e, t);
						if (
							null === u ||
							(void 0 === u ? "undefined" : i._(u)) !== "object"
						)
							return u;
						var c = (r && r.protoAction) || "error",
							d = (r && r.constructorAction) || "error";
						if ("ignore" === c && "ignore" === d) return u;
						if ("ignore" !== c && "ignore" !== d) {
							if (!1 === o.test(e) && !1 === s.test(e)) return u;
						} else if ("ignore" !== c && "ignore" === d) {
							if (!1 === o.test(e)) return u;
						} else if (!1 === s.test(e)) return u;
						return l(u, {
							protoAction: c,
							constructorAction: d,
							safe: r && r.safe,
						});
					}
					function l(e) {
						for (
							var t =
									arguments.length > 1 && void 0 !== arguments[1]
										? arguments[1]
										: {},
								r = t.protoAction,
								n = void 0 === r ? "error" : r,
								a = t.constructorAction,
								o = void 0 === a ? "error" : a,
								s = t.safe,
								u = [e];
							u.length;
						) {
							var l = u;
							u = [];
							var c = !0,
								d = !1,
								p = void 0;
							try {
								for (
									var f, v = l[Symbol.iterator]();
									!(c = (f = v.next()).done);
									c = !0
								) {
									var h = f.value;
									if (
										"ignore" !== n &&
										Object.prototype.hasOwnProperty.call(h, "__proto__")
									) {
										if (!0 === s) return null;
										if ("error" === n)
											throw SyntaxError(
												"Object contains forbidden prototype property",
											);
										delete h.__proto__;
									}
									if (
										"ignore" !== o &&
										Object.prototype.hasOwnProperty.call(h, "constructor") &&
										null !== h.constructor &&
										"object" === i._(h.constructor) &&
										Object.prototype.hasOwnProperty.call(
											h.constructor,
											"prototype",
										)
									) {
										if (!0 === s) return null;
										if ("error" === o)
											throw SyntaxError(
												"Object contains forbidden prototype property",
											);
										delete h.constructor;
									}
									for (var m in h) {
										var y = h[m];
										y &&
											(void 0 === y ? "undefined" : i._(y)) === "object" &&
											u.push(y);
									}
								}
							} catch (e) {
								(d = !0), (p = e);
							} finally {
								try {
									c || null == v.return || v.return();
								} finally {
									if (d) throw p;
								}
							}
						}
						return e;
					}
					function c(e, t, r) {
						var n = Error.stackTraceLimit;
						Error.stackTraceLimit = 0;
						try {
							return u(e, t, r);
						} finally {
							Error.stackTraceLimit = n;
						}
					}
					(e.exports = c),
						(e.exports.default = c),
						(e.exports.parse = c),
						(e.exports.safeParse = function (e, t) {
							var r = Error.stackTraceLimit;
							Error.stackTraceLimit = 0;
							try {
								return u(e, t, { safe: !0 });
							} catch (e) {
								return;
							} finally {
								Error.stackTraceLimit = r;
							}
						}),
						(e.exports.scan = l);
				},
			},
			t = {};
		function r(n) {
			var i = t[n];
			if (void 0 !== i) return i.exports;
			var a = (t[n] = { exports: {} });
			return e[n](a, a.exports, r), a.exports;
		}
		(r.m = e),
			(r.n = function (e) {
				var t =
					e && e.__esModule
						? function () {
								return e.default;
							}
						: function () {
								return e;
							};
				return r.d(t, { a: t }), t;
			}),
			(r.d = function (e, t) {
				for (var n in t)
					r.o(t, n) &&
						!r.o(e, n) &&
						Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
			}),
			(r.g = (function () {
				if ("object" == typeof globalThis) return globalThis;
				try {
					return this || Function("return this")();
				} catch (e) {
					if ("object" == typeof window) return window;
				}
			})()),
			(r.o = function (e, t) {
				return Object.prototype.hasOwnProperty.call(e, t);
			}),
			(r.r = function (e) {
				"u" > typeof Symbol &&
					Symbol.toStringTag &&
					Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
					Object.defineProperty(e, "__esModule", { value: !0 });
			}),
			(r.nc = void 0),
			(r.rv = function () {
				return "1.7.12";
			}),
			(r.ruid = "bundler=rspack@1.7.12"),
			(function () {
				"use strict";
				var e,
					t,
					n,
					i,
					a,
					o,
					s,
					u,
					l,
					c,
					d,
					p,
					f,
					v,
					h,
					m,
					y,
					b,
					g,
					E,
					S,
					P,
					w,
					x,
					T,
					_,
					I,
					C,
					R,
					A,
					N,
					U,
					L,
					O,
					k,
					M,
					j,
					D,
					B,
					F,
					G,
					H,
					W,
					V,
					q,
					z,
					X,
					K,
					Y,
					J,
					Z,
					Q,
					$,
					ee,
					et = window.ReactJSX,
					er = window.TanstackQuery,
					en = window.Roblox["core-scripts"].util.ready,
					ei = r.n(en),
					ea = window.Roblox["core-scripts"].react;
				function eo(e) {
					if (Array.isArray(e)) return e;
				}
				function es() {
					throw TypeError(
						"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
					);
				}
				function eu(e, t) {
					(null == t || t > e.length) && (t = e.length);
					for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
					return n;
				}
				function el(e, t) {
					if (e) {
						if ("string" == typeof e) return eu(e, t);
						var r = Object.prototype.toString.call(e).slice(8, -1);
						if (
							("Object" === r && e.constructor && (r = e.constructor.name),
							"Map" === r || "Set" === r)
						)
							return Array.from(r);
						if (
							"Arguments" === r ||
							/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
						)
							return eu(e, t);
					}
				}
				function ec(e, t) {
					return (
						eo(e) ||
						(function (e, t) {
							var r,
								n,
								i =
									null == e
										? null
										: ("u" > typeof Symbol && e[Symbol.iterator]) ||
											e["@@iterator"];
							if (null != i) {
								var a = [],
									o = !0,
									s = !1;
								try {
									for (
										i = i.call(e);
										!(o = (r = i.next()).done) &&
										(a.push(r.value), !t || a.length !== t);
										o = !0
									);
								} catch (e) {
									(s = !0), (n = e);
								} finally {
									try {
										o || null == i.return || i.return();
									} finally {
										if (s) throw n;
									}
								}
								return a;
							}
						})(e, t) ||
						el(e, t) ||
						es()
					);
				}
				var ed = window.React,
					ep = r.n(ed),
					ef = {
						About: "tab-about",
						Store: "tab-store",
						GameInstances: "tab-game-instances",
					},
					ev = Object.values(ef),
					eh = {
						"#!/about": ef.About,
						"#!/store": ef.Store,
						"#!/game-instances": ef.GameInstances,
					},
					em = r(784),
					ey = function () {
						var e = document.getElementById("horizontal-tabs");
						if (e) {
							try {
								ev.forEach(function (t) {
									if (!e.querySelector("#".concat(t)))
										throw Error(
											"Unable to find horizontal tab with id ".concat(t),
										);
								});
							} catch (e) {
								return (
									console.log((0, em._)(e, Error) ? e.message : String(e)), !1
								);
							}
							return !0;
						}
						return !1;
					},
					eb = function () {
						var e;
						return ey()
							? null != (e = eh[window.location.hash])
								? e
								: ef.About
							: null;
					},
					eg = function () {
						var e = ec((0, ed.useState)(eb()), 2),
							t = e[0],
							r = e[1],
							n = function () {
								r(eb());
							};
						return (
							(0, ed.useEffect)(function () {
								return (
									window.addEventListener("hashchange", n),
									function () {
										window.removeEventListener("hashchange", n);
									}
								);
							}, []),
							t
						);
					};
				function eE(e, t, r) {
					return (
						t in e
							? Object.defineProperty(e, t, {
									value: r,
									enumerable: !0,
									configurable: !0,
									writable: !0,
								})
							: (e[t] = r),
						e
					);
				}
				function eS(e) {
					for (var t = 1; t < arguments.length; t++) {
						var r = null != arguments[t] ? arguments[t] : {},
							n = Object.keys(r);
						"function" == typeof Object.getOwnPropertySymbols &&
							(n = n.concat(
								Object.getOwnPropertySymbols(r).filter(function (e) {
									return Object.getOwnPropertyDescriptor(r, e).enumerable;
								}),
							)),
							n.forEach(function (t) {
								eE(e, t, r[t]);
							});
					}
					return e;
				}
				function eP(e, t) {
					return (
						(t = null != t ? t : {}),
						Object.getOwnPropertyDescriptors
							? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
							: (function (e) {
									var t = Object.keys(e);
									if (Object.getOwnPropertySymbols) {
										var r = Object.getOwnPropertySymbols(e);
										t.push.apply(t, r);
									}
									return t;
								})(Object(t)).forEach(function (r) {
									Object.defineProperty(
										e,
										r,
										Object.getOwnPropertyDescriptor(t, r),
									);
								}),
						e
					);
				}
				function ew(e, t) {
					if (null == e) return {};
					var r,
						n,
						i,
						a = {};
					if ("u" > typeof Reflect && Reflect.ownKeys) {
						for (i = 0, r = Reflect.ownKeys(Object(e)); i < r.length; i++)
							(n = r[i]),
								!(t.indexOf(n) >= 0) &&
									Object.prototype.propertyIsEnumerable.call(e, n) &&
									(a[n] = e[n]);
						return a;
					}
					if (
						((a = (function (e, t) {
							if (null == e) return {};
							var r,
								n,
								i = {},
								a = Object.getOwnPropertyNames(e);
							for (n = 0; n < a.length; n++)
								(r = a[n]),
									!(t.indexOf(r) >= 0) &&
										Object.prototype.propertyIsEnumerable.call(e, r) &&
										(i[r] = e[r]);
							return i;
						})(e, t)),
						Object.getOwnPropertySymbols)
					)
						for (i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
							(n = r[i]),
								!(t.indexOf(n) >= 0) &&
									Object.prototype.propertyIsEnumerable.call(e, n) &&
									(a[n] = e[n]);
					return a;
				}
				function ex(e) {
					if (
						("u" > typeof Symbol && null != e[Symbol.iterator]) ||
						null != e["@@iterator"]
					)
						return Array.from(e);
				}
				function eT(e) {
					return eo(e) || ex(e) || el(e) || es();
				}
				var e_ = r(844),
					eI = function () {
						for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++)
							(e = arguments[r]) &&
								(t = (function e(t) {
									var r,
										n,
										i = "";
									if ("string" == typeof t || "number" == typeof t) i += t;
									else if (
										"object" == (void 0 === t ? "undefined" : (0, e_._)(t))
									)
										if (Array.isArray(t)) {
											var a = t.length;
											for (r = 0; r < a; r++)
												t[r] && (n = e(t[r])) && (i && (i += " "), (i += n));
										} else for (n in t) t[n] && (i && (i += " "), (i += n));
									return i;
								})(e)) &&
								(n && (n += " "), (n += t));
						return n;
					},
					eC =
						"relative clip group/interactable focus-visible:outline-focus disabled:outline-none",
					eR = function (e) {
						var t = e.className;
						return ep().createElement("div", {
							"aria-hidden": !0,
							"data-testid": "foundation-web-state-layer",
							className: eI(
								"absolute inset-[0] transition-colors group-hover/interactable:bg-[var(--color-state-hover)] group-active/interactable:bg-[var(--color-state-press)] group-disabled/interactable:bg-none",
								t,
							),
						});
					},
					eA = "opacity-[0.5]",
					eN = function (e) {
						var t = e.width,
							r = e.height;
						return ep().createElement(
							"svg",
							{
								className: "foundation-web-loading-spinner",
								width: t,
								height: r,
								viewBox: "0 0 20 20",
								fill: "none",
								xmlns: "http://www.w3.org/2000/svg",
							},
							ep().createElement("path", {
								fillRule: "evenodd",
								clipRule: "evenodd",
								fill: "currentColor",
								d: "M10 2.75C8.56609 2.75 7.16438 3.1752 5.97212 3.97185C4.77986 4.76849 3.85061 5.90078 3.30188 7.22554C2.75314 8.55031 2.60957 10.008 2.88931 11.4144C3.16905 12.8208 3.85955 14.1126 4.87348 15.1265C5.88741 16.1405 7.17924 16.831 8.5856 17.1107C9.99196 17.3904 11.4497 17.2469 12.7745 16.6981C14.0992 16.1494 15.2315 15.2201 16.0282 14.0279C16.8248 12.8356 17.25 11.4339 17.25 10C17.25 9.58579 17.5858 9.25 18 9.25C18.4142 9.25 18.75 9.58579 18.75 10C18.75 11.7306 18.2368 13.4223 17.2754 14.8612C16.3139 16.3002 14.9473 17.4217 13.3485 18.0839C11.7496 18.7462 9.9903 18.9195 8.29296 18.5819C6.59563 18.2443 5.03653 17.4109 3.81282 16.1872C2.58911 14.9635 1.75575 13.4044 1.41813 11.707C1.08051 10.0097 1.25379 8.25037 1.91606 6.65152C2.57832 5.05267 3.69983 3.6861 5.13876 2.72464C6.57769 1.76318 8.26942 1.25 10 1.25C10.4142 1.25 10.75 1.58579 10.75 2C10.75 2.41421 10.4142 2.75 10 2.75Z",
							}),
						);
					},
					eU = {
						XSmall: "size-[var(--icon-size-xsmall)]",
						Small: "size-[var(--icon-size-small)]",
						Medium: "size-[var(--icon-size-medium)]",
						Large: "size-[var(--icon-size-large)]",
						XLarge: "size-[var(--icon-size-xlarge)]",
						XXLarge: "size-[var(--icon-size-xxlarge)]",
					},
					eL = ep().forwardRef(function (e, t) {
						var r = eT([e, t]),
							n = r[0],
							i = r.slice(1),
							a = n.name,
							o = n.size,
							s = n.className,
							u =
								(n.children, ew(n, ["name", "size", "className", "children"])),
							l = ec(i, 1)[0];
						return ep().createElement(
							"span",
							eS(
								{
									ref: l,
									"aria-hidden": "true",
									"data-testid": "foundation-web-icon",
									className: eI(
										"grow-0 shrink-0 basis-auto icon",
										a,
										eU[void 0 === o ? "Medium" : o],
										s,
									),
								},
								u,
							),
						);
					});
				eL.displayName = "Icon";
				var eO = (0, ed.createContext)(null);
				function ek(e) {
					return (
						(function (e) {
							if (Array.isArray(e)) return eu(e);
						})(e) ||
						ex(e) ||
						el(e) ||
						(function () {
							throw TypeError(
								"Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
							);
						})()
					);
				}
				function eM(e, t) {
					if ("function" == typeof e) return e(t);
					null != e && (e.current = t);
				}
				function ej() {
					for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
						t[r] = arguments[r];
					return function (e) {
						var r = !1,
							n = t.map(function (t) {
								var n = eM(t, e);
								return r || "function" != typeof n || (r = !0), n;
							});
						if (r)
							return function () {
								for (var e = 0; e < n.length; e++) {
									var r = n[e];
									"function" == typeof r ? r() : eM(t[e], null);
								}
							};
					};
				}
				function eD() {
					for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
						t[r] = arguments[r];
					return ed.useCallback(ej.apply(void 0, ek(t)), t);
				}
				(0, ed.forwardRef)(function (e, t) {
					var r = eT([e, t]),
						n = r[0],
						i = r.slice(1),
						a = n.size,
						o = void 0 === a ? "Medium" : a,
						s = n.orientation,
						u = n.fillBehavior,
						l = void 0 === u ? "Hug" : u,
						c = n.className,
						d = n.children,
						p = ew(n, [
							"size",
							"orientation",
							"fillBehavior",
							"className",
							"children",
						]),
						f = ec(i, 1)[0],
						v = "Vertical" === (void 0 === s ? "Horizontal" : s),
						h = !v && "Fill" === l,
						m = (0, ed.useMemo)(
							function () {
								return { size: o, fill: h };
							},
							[o, h],
						);
					return ep().createElement(
						"div",
						eP(eS({}, p), {
							ref: f,
							role: "group",
							className: eI(
								"foundation-web-button-group flex gap-small min-width-0 max-width-full",
								v || "Fill" === l ? "width-full" : null,
								v ? "flex-col items-stretch" : null,
								c,
							),
						}),
						ep().createElement(eO.Provider, { value: m }, d),
					);
				}).displayName = "ButtonGroup";
				var eB = Symbol.for("react.lazy"),
					eF = ed[" use ".trim().toString()];
				function eG(e) {
					var t;
					return (
						null != e &&
						(void 0 === e ? "undefined" : (0, e_._)(e)) === "object" &&
						"$$typeof" in e &&
						e.$$typeof === eB &&
						"_payload" in e &&
						(void 0 === (t = e._payload) ? "undefined" : (0, e_._)(t)) ===
							"object" &&
						null !== t &&
						"then" in t
					);
				}
				var eH =
						(((tZ = ed.forwardRef(function (e, t) {
							var r = e.children,
								n = ew(e, ["children"]);
							if (
								(eG(r) && "function" == typeof eF && (r = eF(r._payload)),
								ed.isValidElement(r))
							) {
								var i,
									a,
									o,
									s,
									u,
									l = (u =
										(s =
											null ==
											(a = Object.getOwnPropertyDescriptor(
												(i = r).props,
												"ref",
											))
												? void 0
												: a.get) &&
										"isReactWarning" in s &&
										s.isReactWarning)
										? i.ref
										: (u =
													(s =
														null ==
														(o = Object.getOwnPropertyDescriptor(i, "ref"))
															? void 0
															: o.get) &&
													"isReactWarning" in s &&
													s.isReactWarning)
											? i.props.ref
											: i.props.ref || i.ref,
									c = (function (e, t) {
										var r = eS({}, t);
										for (var n in t)
											!(function (n) {
												var i = e[n],
													a = t[n];
												/^on[A-Z]/.test(n)
													? i && a
														? (r[n] = function () {
																for (
																	var e = arguments.length, t = Array(e), r = 0;
																	r < e;
																	r++
																)
																	t[r] = arguments[r];
																var n = a.apply(void 0, ek(t));
																return i.apply(void 0, ek(t)), n;
															})
														: i && (r[n] = i)
													: "style" === n
														? (r[n] = eS({}, i, a))
														: "className" === n &&
															(r[n] = [i, a].filter(Boolean).join(" "));
											})(n);
										return eS({}, e, r);
									})(n, r.props);
								return (
									r.type !== ed.Fragment && (c.ref = t ? ej(t, l) : l),
									ed.cloneElement(r, c)
								);
							}
							return ed.Children.count(r) > 1 ? ed.Children.only(null) : null;
						})).displayName = "".concat("Slot", ".SlotClone")),
						(tQ = tZ),
						((t$ = ed.forwardRef(function (e, t) {
							var r = e.children,
								n = ew(e, ["children"]);
							eG(r) && "function" == typeof eF && (r = eF(r._payload));
							var i = ed.Children.toArray(r),
								a = i.find(eV);
							if (a) {
								var o = a.props.children,
									s = i.map(function (e) {
										return e !== a
											? e
											: ed.Children.count(o) > 1
												? ed.Children.only(null)
												: ed.isValidElement(o)
													? o.props.children
													: null;
									});
								return (0, et.jsx)(
									tQ,
									eP(eS({}, n), {
										ref: t,
										children: ed.isValidElement(o)
											? ed.cloneElement(o, void 0, s)
											: null,
									}),
								);
							}
							return (0, et.jsx)(tQ, eP(eS({}, n), { ref: t, children: r }));
						})).displayName = "".concat("Slot", ".Slot")),
						t$),
					eW = Symbol("radix.slottable");
				function eV(e) {
					return (
						ed.isValidElement(e) &&
						"function" == typeof e.type &&
						"__radixId" in e.type &&
						e.type.__radixId === eW
					);
				}
				var eq = { Large: 24, Medium: 20, Small: 16, XSmall: 12 },
					ez = {
						Large: [
							"radius-medium",
							"text-label-large",
							"height-1200",
							"padding-x-medium",
						],
						Medium: [
							"radius-medium",
							"text-label-medium",
							"height-1000",
							"padding-x-medium",
						],
						Small: [
							"radius-medium",
							"text-label-small",
							"height-800",
							"padding-x-small",
						],
						XSmall: [
							"radius-small",
							"text-label-small",
							"height-600",
							"padding-x-small",
						],
					},
					eX = {
						Emphasis: ["bg-action-emphasis", "content-action-emphasis"],
						Standard: ["bg-action-standard", "content-action-standard"],
						SoftEmphasis: [
							"bg-action-soft-emphasis",
							"content-action-soft-emphasis",
						],
						Utility: ["bg-action-subtle", "content-action-standard"],
						Link: ["bg-action-link", "content-system-emphasis"],
						Alert: ["bg-action-alert", "content-action-alert"],
						ActionUtility: ["bg-action-subtle", "content-action-standard"],
					},
					eK = {
						Emphasis: ["bg-action-standard", "content-action-standard"],
						Standard: ["bg-action-standard", "content-action-standard"],
						SoftEmphasis: ["bg-action-standard", "content-action-standard"],
						Utility: ["bg-action-subtle", "content-action-standard"],
						Link: ["bg-action-link", "content-system-emphasis"],
						Alert: ["bg-action-standard", "content-action-standard"],
						ActionUtility: ["bg-action-subtle", "content-action-standard"],
					},
					eY = (0, ed.forwardRef)(function (e, t) {
						var r,
							n,
							i = eT([e, t]),
							a = i[0],
							o = i.slice(1),
							s = a.children,
							u = a.className,
							l = a.style,
							c = a.isDisabled,
							d = void 0 !== c && c,
							p = a.isLoading,
							f = void 0 !== p && p,
							v = a.icon,
							h = a.size,
							m = a.variant,
							y = void 0 === m ? "Emphasis" : m,
							b = a.asChild,
							g = ew(a, [
								"children",
								"className",
								"style",
								"isDisabled",
								"isLoading",
								"icon",
								"size",
								"variant",
								"asChild",
							]),
							E = ec(o, 1)[0],
							S = (0, ed.useContext)(eO),
							P =
								null != (r = null != (n = null == S ? void 0 : S.size) ? n : h)
									? r
									: "Large",
							w = eI(
								"foundation-web-button",
								d ? eA : [eC, "cursor-pointer"],
								"relative clip flex items-center justify-center stroke-none padding-y-none select-none",
								ez[P],
								d ? eK[y] : eX[y],
								(null == S ? void 0 : S.fill) ? "fill basis-0" : null,
								u,
							),
							x = eS({ textDecoration: "none" }, l),
							T = function (e) {
								return ep().createElement(
									ep().Fragment,
									null,
									ep().createElement(eR, null),
									f &&
										ep().createElement(
											"div",
											{ "aria-hidden": "true", className: "absolute flex" },
											ep().createElement(eN, { width: eq[P], height: eq[P] }),
										),
									ep().createElement(
										"span",
										{
											className: eI(
												"flex items-center min-width-0",
												"Large" === P || "Medium" === P
													? "gap-small"
													: "gap-xsmall",
												f && "invisible",
											),
										},
										v && ep().createElement(eL, { name: v, size: P }),
										ep().createElement(
											"span",
											{
												className:
													"padding-y-xsmall text-truncate-end text-no-wrap",
											},
											e,
										),
									),
								);
							};
						if (b) {
							g.as;
							var _ = ew(g, ["as"]),
								I = ep().Children.only(s);
							return ep().createElement(
								eH,
								eP(eS({ ref: E }, _), {
									className: w,
									style: x,
									"aria-disabled": d || void 0,
								}),
								ep().cloneElement(I, {}, T(I.props.children)),
							);
						}
						if ("a" === g.as) {
							g.as;
							var C = g.href,
								R = ew(g, ["as", "href"]);
							return ep().createElement(
								"a",
								eP(eS({ ref: E }, R), {
									"aria-disabled": d,
									href: d ? void 0 : C,
									className: w,
									style: x,
								}),
								T(s),
							);
						}
						g.as;
						var A = ew(g, ["as"]);
						return ep().createElement(
							"button",
							eP(eS({ ref: E, type: "button" }, A), {
								disabled: d,
								className: w,
								style: x,
							}),
							T(s),
						);
					}),
					eJ = window.Roblox["core-scripts"].meta.device,
					eZ = window.HeaderScripts,
					eQ = window.Roblox.ExperimentationService,
					e$ = r.n(eQ),
					e0 = window.Roblox["core-scripts"].environmentUrls,
					e1 = r.n(e0),
					e2 = window.Roblox["core-lib"].http.index,
					e4 = window.Roblox["core-lib"].url.index,
					e3 = function () {
						return e4.Url.parse(e1().metricsApi)
							.getOrThrow()
							.withPath("/v1/games/report-event");
					},
					e5 = function () {
						return e4.Url.parse("https://assetgame.".concat(e1().domain))
							.getOrThrow()
							.withPath("/game/report-stats");
					},
					e6 = function (e, t, r) {
						try {
							e2.postUntyped(e().withSearchParams(eS({ name: t }, r)), "", {
								credentials: "include",
								keepalive: !0,
								signal:
									"u" > typeof AbortSignal &&
									"function" == typeof AbortSignal.timeout
										? AbortSignal.timeout(3e4)
										: void 0,
							});
						} catch (e) {}
					},
					e8 = function () {
						for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
							t[r] = arguments[r];
						t.forEach(function (e) {
							e6(e3, e);
						});
					},
					e7 = new Map(),
					e9 = function () {
						for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
							t[r] = arguments[r];
						var n = Date.now();
						t.forEach(function (e) {
							return e7.set(e, n);
						});
					},
					te = function (e, t) {
						var r = Date.now();
						t.forEach(function (t) {
							var n = e7.get(t);
							void 0 !== n &&
								(e7.delete(t),
								e6(e5, "".concat(t, "_").concat(e), { value: String(r - n) }));
						});
					},
					tt = function () {
						for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
							t[r] = arguments[r];
						te("Success", t);
					};
				function tr(e, t, r, n, i, a, o) {
					try {
						var s = e[a](o),
							u = s.value;
					} catch (e) {
						r(e);
						return;
					}
					s.done ? t(u) : Promise.resolve(u).then(n, i);
				}
				function tn(e) {
					return function () {
						var t = this,
							r = arguments;
						return new Promise(function (n, i) {
							var a = e.apply(t, r);
							function o(e) {
								tr(a, n, i, o, s, "next", e);
							}
							function s(e) {
								tr(a, n, i, o, s, "throw", e);
							}
							o(void 0);
						});
					};
				}
				function ti(e, t) {
					var r,
						n,
						i,
						a = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						o = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						),
						s = Object.defineProperty;
					return (
						s(o, "next", { value: u(0) }),
						s(o, "throw", { value: u(1) }),
						s(o, "return", { value: u(2) }),
						"function" == typeof Symbol &&
							s(o, Symbol.iterator, {
								value: function () {
									return this;
								},
							}),
						o
					);
					function u(s) {
						return function (u) {
							var l = [s, u];
							if (r) throw TypeError("Generator is already executing.");
							for (; o && ((o = 0), l[0] && (a = 0)), a; )
								try {
									if (
										((r = 1),
										n &&
											(i =
												2 & l[0]
													? n.return
													: l[0]
														? n.throw || ((i = n.return) && i.call(n), 0)
														: n.next) &&
											!(i = i.call(n, l[1])).done)
									)
										return i;
									switch (((n = 0), i && (l = [2 & l[0], i.value]), l[0])) {
										case 0:
										case 1:
											i = l;
											break;
										case 4:
											return a.label++, { value: l[1], done: !1 };
										case 5:
											a.label++, (n = l[1]), (l = [0]);
											continue;
										case 7:
											(l = a.ops.pop()), a.trys.pop();
											continue;
										default:
											if (
												!(i = (i = a.trys).length > 0 && i[i.length - 1]) &&
												(6 === l[0] || 2 === l[0])
											) {
												a = 0;
												continue;
											}
											if (3 === l[0] && (!i || (l[1] > i[0] && l[1] < i[3]))) {
												a.label = l[1];
												break;
											}
											if (6 === l[0] && a.label < i[1]) {
												(a.label = i[1]), (i = l);
												break;
											}
											if (i && a.label < i[2]) {
												(a.label = i[2]), a.ops.push(l);
												break;
											}
											i[2] && a.ops.pop(), a.trys.pop();
											continue;
									}
									l = t.call(e, a);
								} catch (e) {
									(l = [6, e]), (n = 0);
								} finally {
									r = i = 0;
								}
							if (5 & l[0]) throw l[1];
							return { value: l[0] ? l[1] : void 0, done: !0 };
						};
					}
				}
				var ta = window.Roblox["core-scripts"].meta.user,
					to = window.Roblox["core-scripts"].http.http,
					ts = window.Roblox["core-scripts"].dataStore,
					tu = r.n(ts),
					tl = e1().gamesApi,
					tc = {
						getGameRecommendations: function (e) {
							return {
								url: "".concat(tl, "/v1/games/recommendations/game/").concat(e),
								withCredentials: !0,
							};
						},
						getUniverseVoiceStatus: function (e) {
							return {
								withCredentials: !0,
								url: ""
									.concat(e1().voiceApi, "/v1/settings/universe/")
									.concat(e),
							};
						},
						getVoiceOptInStatus: {
							withCredentials: !0,
							url: "".concat(e1().voiceApi, "/v1/settings/user-opt-in"),
						},
						getAssetDataFromAssetId: function (e) {
							return {
								url: "".concat(e1().assetDeliveryApi, "/v2/assetId/").concat(e),
								withCredentials: !0,
							};
						},
					},
					td = { refreshCache: !1, expirationWindowMS: 3e4, useCache: !0 },
					tp = {},
					tf = function () {
						return tp;
					},
					tv = tu().gamesDataStore,
					th = tu().userDataStoreV2,
					tm = tu().localeDataStore,
					ty = tu().userDataStore.FriendsUserSortType,
					tb = window.Roblox["core-scripts"].guac,
					tg = e1().apiGatewayUrl,
					tE = e1().apiGatewayUrl,
					tS = {
						url: {
							getOmniRecommendations: {
								url: "".concat(tE, "/discovery-api/omni-recommendation"),
								withCredentials: !0,
							},
							getHomePage: function () {
								return {
									url: "".concat(tE, "/discovery-api/v2/home-page"),
									withCredentials: !0,
								};
							},
							getOmniRecommendationsMetadata: {
								url: "".concat(
									tE,
									"/discovery-api/omni-recommendation-metadata",
								),
								withCredentials: !0,
							},
							getOmniSearch: {
								url: "".concat(tE, "/search-api/omni-search"),
								withCredentials: !0,
							},
							getExploreSorts: {
								url: "".concat(tE, "/explore-api/v1/get-sorts"),
								withCredentials: !0,
							},
							getExploreSortContents: {
								url: "".concat(tE, "/explore-api/v1/get-sort-content"),
								withCredentials: !0,
							},
							getSearchLandingPage: {
								url: "".concat(tE, "/search-landing-page-api/v1"),
								withCredentials: !0,
							},
							getChartsPage: function () {
								return {
									url: "".concat(tE, "/charts-api/v1/charts-page"),
									withCredentials: !0,
								};
							},
							getChartsSortDetail: function () {
								return {
									url: "".concat(tE, "/charts-api/v1/charts-sort-detail"),
									withCredentials: !0,
								};
							},
							postUserSignal: function () {
								return {
									url: "".concat(
										tE,
										"/user-signal-http-gateway/v1/user-signal/ingest",
									),
									withCredentials: !0,
								};
							},
						},
					},
					tP =
						(((t0 = {}).Carousel = "Carousel"),
						(t0.AvatarCarousel = "AvatarCarousel"),
						(t0.SortlessGrid = "SortlessGrid"),
						(t0.FriendCarousel = "FriendCarousel"),
						(t0.InterestGrid = "InterestGrid"),
						(t0.Pills = "Pills"),
						(t0.Sdui = "sdui"),
						(t0.SongCarousel = "SongCarousel"),
						(t0.SearchPillCarousel = "SearchPillCarousel"),
						t0),
					tw = (((t1 = {}).Game = "Game"), (t1.Text = "Text"), t1),
					tx = window.Roblox["core-scripts"].intl.intl,
					tT = r.n(tx);
				window.Roblox["core-scripts"].format.number, window.RobloxPresence;
				var t_ = function (e) {
						var t = /\/games\/servers-section\/(\d+)/.exec(e);
						if (t) return parseInt(t[1], 10);
						var r = /\/games\/servers-section-preopen-create-vip\/(\d+)/.exec(
							e,
						);
						if (r) return parseInt(r[1], 10);
					},
					tI = function (e) {
						return ["serverListMetadata", e];
					},
					tC = function () {
						var e,
							t,
							r,
							n,
							i,
							a,
							o = document.getElementById("game-detail-meta-data");
						return o
							? {
									gameDetailUniverseId: parseInt(
										null != (e = o.getAttribute("data-universe-id")) ? e : "",
										10,
									),
									gameDetailPlaceName: o.getAttribute("data-place-name"),
									gameDetailPlaceId: parseInt(
										null != (t = o.getAttribute("data-place-id")) ? t : "",
										10,
									),
									gameDetailPageId: o.getAttribute("data-page-id"),
									gameDetailGameInstanceId: o.getAttribute(
										"data-game-instance-id",
									),
									gameDetailShowShutdownAllButton:
										"True" === o.getAttribute("data-show-shut-down-all-button"),
									gameDetailUserCanManagePlace:
										"True" === o.getAttribute("data-user-can-manage-place"),
									gameDetailPrivateServerPrice: parseInt(
										null != (r = o.getAttribute("data-private-server-price"))
											? r
											: "",
										10,
									),
									gameDetailCanCreateServer:
										"True" === o.getAttribute("data-can-create-server"),
									gameDetailPrivateServerLimit:
										parseInt(
											null != (n = o.getAttribute("data-private-server-limit"))
												? n
												: "",
											10,
										) || 0,
									gameDetailSellerName: o.getAttribute("data-seller-name"),
									gameDetailSellerId: parseInt(
										null != (i = o.getAttribute("data-seller-id")) ? i : "",
										10,
									),
									gameDetailPrivateServerProductId: parseInt(
										null !=
											(a = o.getAttribute("data-private-server-product-id"))
											? a
											: "",
										10,
									),
									gameDetailPreopenCreatePrivateServerModal:
										"True" ===
										o.getAttribute("data-preopen-create-private-server-modal"),
									gameDetailExperienceInviteLinkId: o.getAttribute(
										"data-experience-invite-link-id",
									),
									gameDetailExperienceInviteStatus: o.getAttribute(
										"data-experience-invite-status",
									),
								}
							: null;
					},
					tR = function () {
						var e = (0, ed.useMemo)(function () {
								var e,
									t = null == (e = tC()) ? void 0 : e.gameDetailUniverseId;
								if (t) return t;
								var r = t_(window.location.pathname);
								if (r) return r;
								e8("UseServerListMetadataNoUniverseId");
							}, []),
							t = (0, er.useQuery)({
								queryKey: tI(e),
								queryFn: function () {
									return tn(function () {
										var t, r, n, i, a, o, s, u, l, c;
										return ti(this, function (d) {
											var p, f, v, h, m;
											switch (d.label) {
												case 0:
													if (!e)
														return [
															2,
															Promise.reject(Error("Universe ID is required")),
														];
													d.label = 1;
												case 1:
													return (
														d.trys.push([1, 4, , 5]),
														(p = e.toString()),
														(r = tn(function () {
															var e;
															return ti(this, function (t) {
																switch (t.label) {
																	case 0:
																		return [4, tv.getPlayabilityStatus([p])];
																	case 1:
																		return [
																			2,
																			(void 0 === (e = t.sent().data)
																				? []
																				: e)[0],
																		];
																}
															});
														})()),
														[
															4,
															((f = e),
															tn(function () {
																var e;
																return ti(this, function (t) {
																	return (
																		(e = {
																			url: "".concat(
																				e1().apiGatewayUrl,
																				"/private-servers-api/Universe-Private-Server-Settings",
																			),
																			retryable: !0,
																			withCredentials: !0,
																		}),
																		[
																			2,
																			to
																				.get(e, { universeId: f })
																				.then(function (e) {
																					return e.data;
																				})
																				.catch(function () {
																					return Promise.reject();
																				}),
																		]
																	);
																});
															})()),
														]
													);
												case 2:
													if (!(n = d.sent()))
														return [
															2,
															Promise.reject(
																Error("Private server settings is undefined"),
															),
														];
													return (
														(v = (i = n.rootPlaceId).toString()),
														[
															4,
															Promise.all([
																tn(function () {
																	var e, t;
																	return ti(this, function (r) {
																		switch (r.label) {
																			case 0:
																				if ((e = tf().getPlaceDetails))
																					return [2, e(v)];
																				return [4, tv.getPlaceDetails([v])];
																			case 1:
																				return [
																					2,
																					(void 0 === (t = r.sent().data)
																						? []
																						: t)[0],
																				];
																		}
																	});
																})(),
																((h = i),
																(m = (0, ta.authenticatedUser)().id.toString()),
																tn(function () {
																	var e, t;
																	return ti(this, function (r) {
																		return (
																			(e = {
																				url: "".concat(
																					e1().apiGatewayUrl,
																					"/asset-permissions-api/v1/assets/check-permissions",
																				),
																				retryable: !0,
																				withCredentials: !0,
																			}),
																			(t = {
																				requests: [
																					{
																						subject: {
																							subjectType: "User",
																							subjectId: m,
																						},
																						action: "Edit",
																						assetId: h,
																					},
																				],
																			}),
																			[
																				2,
																				to.post(e, t).then(function (e) {
																					var t, r, n, i;
																					return (
																						(null == e ||
																						null == (i = e.data) ||
																						null == (n = i.results) ||
																						null == (r = n[0]) ||
																						null == (t = r.value)
																							? void 0
																							: t.status) === "HasPermission"
																					);
																				}),
																			]
																		);
																	});
																})()).catch(function () {
																	return !1;
																}),
																r,
															]),
														]
													);
												case 3:
													if (
														((o = (a = ec.apply(void 0, [d.sent(), 3]))[0]),
														(s = a[1]),
														(u = a[2]),
														!o || !u)
													)
														return [
															2,
															Promise.reject(
																Error(
																	"Place details or playability status is undefined",
																),
															),
														];
													return (
														(l =
															n.privateServerData.isAvailable && u.isPlayable),
														(c = window.location.pathname.includes(
															"servers-section-preopen-create-vip",
														)),
														[
															2,
															{
																canCreateServer: l,
																placeId: o.placeId,
																placeName: o.name,
																price: n.privateServerData.price,
																privateServerProductId:
																	n.privateServerData.privateServerProductId,
																privateServerLimit:
																	n.privateServerData.privateServerLimit,
																sellerId: o.builderId,
																sellerName: o.builder,
																universeId: e,
																userCanManagePlace: s,
																preopenCreatePrivateGame: c,
																discounts:
																	null != (t = n.privateServerData.discounts)
																		? t
																		: [],
															},
														]
													);
												case 4:
													return [2, Promise.reject(d.sent())];
												case 5:
													return [2];
											}
										});
									})();
								},
								enabled: !!e,
								onError: function () {
									e8("UseServerListMetadataFetchError");
								},
							}),
							r = t.data,
							n = t.isLoading,
							i = t.isError,
							a = t.refetch;
						return (0, ed.useMemo)(
							function () {
								return e
									? {
											serverListMetadata: r,
											isLoading: n,
											hasError: i,
											refetchServerListMetadata: a,
										}
									: {
											serverListMetadata: void 0,
											isLoading: !1,
											hasError: !0,
											refetchServerListMetadata: void 0,
										};
							},
							[e, r, n, i, a],
						);
					},
					tA = "FetchExperimentationLayerValuesError",
					tN = function (e, t, r) {
						var n = null != r ? r : {},
							i = n.inputs,
							a = n.enabled,
							o = void 0 === a || a,
							s = (0, er.useQuery)({
								queryKey: i ? ["ixp/".concat(e), i] : ["ixp/".concat(e)],
								queryFn: function () {
									return tn(function () {
										var t;
										return ti(this, function (r) {
											switch (r.label) {
												case 0:
													if ((r.trys.push([0, 5, , 6]), !i)) return [3, 2];
													return [4, e$().getAllValuesForLayer(e, void 0, i)];
												case 1:
													return (t = r.sent()), [3, 4];
												case 2:
													return [4, e$().getAllValuesForLayer(e)];
												case 3:
													(t = r.sent()), (r.label = 4);
												case 4:
													return [2, t];
												case 5:
													return r.sent(), e8(tA), [2, {}];
												case 6:
													return [2];
											}
										});
									})();
								},
								enabled: o,
								staleTime: 1 / 0,
							}),
							u = s.data,
							l = s.isLoading;
						return (0, ed.useMemo)(
							function () {
								return { ixpData: eS({}, t, u), isLoading: o && l };
							},
							[u, t, o, l],
						);
					},
					tU = function (e, t) {
						return (tU =
							Object.setPrototypeOf ||
							((0, em._)({ __proto__: [] }, Array) &&
								function (e, t) {
									e.__proto__ = t;
								}) ||
							function (e, t) {
								for (var r in t)
									Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
							})(e, t);
					};
				function tL(e, t) {
					if ("function" != typeof t && null !== t)
						throw TypeError(
							"Class extends value " +
								String(t) +
								" is not a constructor or null",
						);
					function r() {
						this.constructor = e;
					}
					tU(e, t),
						(e.prototype =
							null === t
								? Object.create(t)
								: ((r.prototype = t.prototype), new r()));
				}
				var tO = function () {
					return (tO =
						Object.assign ||
						function (e) {
							for (var t, r = 1, n = arguments.length; r < n; r++)
								for (var i in (t = arguments[r]))
									Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
							return e;
						}).apply(this, arguments);
				};
				function tk(e, t, r, n) {
					return new (r || (r = Promise))(function (i, a) {
						function o(e) {
							try {
								u(n.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								u(n.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function u(e) {
							var t;
							e.done
								? i(e.value)
								: ((t = e.value),
									(0, em._)(t, r)
										? t
										: new r(function (e) {
												e(t);
											})).then(o, s);
						}
						u((n = n.apply(e, t || [])).next());
					});
				}
				function tM(e, t) {
					var r,
						n,
						i,
						a = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						o = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						);
					return (
						(o.next = s(0)),
						(o.throw = s(1)),
						(o.return = s(2)),
						"function" == typeof Symbol &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(s) {
						return function (u) {
							var l = [s, u];
							if (r) throw TypeError("Generator is already executing.");
							for (; o && ((o = 0), l[0] && (a = 0)), a; )
								try {
									if (
										((r = 1),
										n &&
											(i =
												2 & l[0]
													? n.return
													: l[0]
														? n.throw || ((i = n.return) && i.call(n), 0)
														: n.next) &&
											!(i = i.call(n, l[1])).done)
									)
										return i;
									switch (((n = 0), i && (l = [2 & l[0], i.value]), l[0])) {
										case 0:
										case 1:
											i = l;
											break;
										case 4:
											return a.label++, { value: l[1], done: !1 };
										case 5:
											a.label++, (n = l[1]), (l = [0]);
											continue;
										case 7:
											(l = a.ops.pop()), a.trys.pop();
											continue;
										default:
											if (
												!(i = (i = a.trys).length > 0 && i[i.length - 1]) &&
												(6 === l[0] || 2 === l[0])
											) {
												a = 0;
												continue;
											}
											if (3 === l[0] && (!i || (l[1] > i[0] && l[1] < i[3]))) {
												a.label = l[1];
												break;
											}
											if (6 === l[0] && a.label < i[1]) {
												(a.label = i[1]), (i = l);
												break;
											}
											if (i && a.label < i[2]) {
												(a.label = i[2]), a.ops.push(l);
												break;
											}
											i[2] && a.ops.pop(), a.trys.pop();
											continue;
									}
									l = t.call(e, a);
								} catch (e) {
									(l = [6, e]), (n = 0);
								} finally {
									r = i = 0;
								}
							if (5 & l[0]) throw l[1];
							return { value: l[0] ? l[1] : void 0, done: !0 };
						};
					}
				}
				function tj(e, t, r) {
					if (r || 2 == arguments.length)
						for (var n, i = 0, a = t.length; i < a; i++)
							(!n && i in t) ||
								(n || (n = Array.prototype.slice.call(t, 0, i)), (n[i] = t[i]));
					return e.concat(n || Array.prototype.slice.call(t));
				}
				"function" == typeof SuppressedError && SuppressedError;
				var tD = { envName: "" },
					tB = !1,
					tF = function () {
						try {
							if ("u" < typeof window) return tO({}, tD);
							var e = localStorage.getItem("Roblox.MrRouterConfig");
							if (null == e) return tO({}, tD);
							var t = JSON.parse(e);
							if (
								"object" != (void 0 === t ? "undefined" : (0, e_._)(t)) ||
								null === t
							)
								return tO({}, tD);
							var r = tO(
								tO({}, tD),
								"envName" in t &&
									"string" == typeof t.envName && { envName: t.envName },
							);
							return (
								r.envName &&
									!tB &&
									((tB = !0),
									console.warn(
										'[MrRouter] Routing to non-production environment: "'.concat(
											r.envName,
											'"',
										),
									)),
								r
							);
						} catch (e) {
							return tO({}, tD);
						}
					},
					tG = "mrrouter-env",
					tH = "tracestate",
					tW = "traceparent",
					tV = function (e) {
						var t = e.indexOf("=");
						return (-1 === t ? e : e.slice(0, t)).trim();
					},
					tq = function (e, t) {
						var r = "".concat(tG, "=").concat(encodeURIComponent(t)),
							n = null == e ? void 0 : e.trim(),
							i = n ? n.split(",") : [],
							a = i.findIndex(function (e) {
								return tV(e) === tG;
							});
						if (-1 === a)
							return tj(
								tj(
									[],
									i.map(function (e) {
										return e.trim();
									}),
									!0,
								),
								[r],
								!1,
							).join(",");
						var o = i
							.filter(function (e) {
								return tV(e) !== tG;
							})
							.map(function (e) {
								return e.trim();
							});
						return o.splice(a, 0, r), o.join(",");
					},
					tz = function (e) {
						var t = new Uint8Array(e);
						return (
							crypto.getRandomValues(t),
							Array.from(t, function (e) {
								return e.toString(16).padStart(2, "0");
							}).join("")
						);
					},
					tX = "u" > typeof crypto && "function" == typeof crypto.randomUUID,
					tK = function () {
						return tX
							? crypto.randomUUID().replaceAll("-", "").slice(0, 32)
							: tz(16);
					},
					tY = function () {
						return tX
							? crypto.randomUUID().replaceAll("-", "").slice(0, 16)
							: tz(8);
					},
					tJ = function (e) {
						var t = tF().envName;
						if (t.length > 0 && ((e[tH] = tq(e[tH], t)), !e[tW])) {
							var r = tK(),
								n = tY();
							e[tW] = "00-".concat(r, "-").concat(n, "-01");
						}
					};
				r(773);
				var tZ,
					tQ,
					t$,
					t0,
					t1,
					t2,
					t4 = function (e) {
						return e
							.replace(/#.*$/, "")
							.replace(/\?.*$/, "")
							.replace(/\/\d+/, "/number");
					},
					t3 = function (e, t) {
						return (
							!1 === t.ok &&
								!1 === [401, 403, 404].includes(t.status) &&
								e(Error("Network error"), {
									tags: {
										apiUrl: t4(t.url),
										apiStatus: null == t ? void 0 : t.status,
										cors: !1,
									},
								}),
							t
						);
					},
					t5 = function (e, t) {
						e(Error("Network error"), { tags: { apiUrl: t4(t), cors: !0 } });
					},
					t6 = (function () {
						function e(e) {
							this.captureException = e;
						}
						return (
							(e.prototype.post = function (e) {
								return tk(this, void 0, void 0, function () {
									return tM(this, function (t) {
										return [2, t3(this.captureException, e.response)];
									});
								});
							}),
							(e.prototype.onError = function (e) {
								return tk(this, void 0, void 0, function () {
									return tM(this, function (t) {
										return t5(this.captureException, e.url), [2];
									});
								});
							}),
							e
						);
					})(),
					t8 = function (e) {
						if (document) {
							var t,
								r,
								n = document.getElementById("hba-frame");
							return (
								null === n &&
									(((t = document.createElement("iframe")).id = "hba-frame"),
									(t.style.cssText =
										"position: fixed; top: 0; left: 0; width: 0%; height: 0%; z-index: -1"),
									(t.src = "https://www.".concat(e, "/hba/iframe")),
									(r = t),
									(n = (null == document ? void 0 : document.body)
										? document.body.appendChild(r)
										: null)),
								n
							);
						}
						return null;
					},
					t7 = function () {
						var e = window.location.hostname.split(".").slice(0, -2).join(".");
						return e.includes("create")
							? "creator_hub"
							: e.includes("advertise")
								? "ads_manager"
								: "creator_hub";
					},
					t9 = function (e, t) {
						try {
							fetch(
								"https://apis.".concat(
									e,
									"/account-security-service/v1/metrics/record",
								),
								{
									method: "POST",
									body: JSON.stringify({
										name: "load_time_hba_frame",
										value: t,
										labelValues: { origin_site: t7() },
									}),
								},
							);
						} catch (e) {}
					},
					re = function (e, t) {
						try {
							fetch(
								"https://apis.".concat(
									e,
									"/account-security-service/v1/metrics/record",
								),
								{
									method: "POST",
									body: JSON.stringify({
										name: "response_time_hba_frame",
										value: t,
										labelValues: { origin_site: t7() },
									}),
								},
							);
						} catch (e) {}
					},
					rt = function (e, t, r) {
						return (
							void 0 === r && (r = 1500),
							new Promise(function (n, i) {
								var a,
									o,
									s = performance.now(),
									u = window.setTimeout(function () {
										t9(e, performance.now() - s),
											(function (e) {
												try {
													fetch(
														"https://apis.".concat(
															e,
															"/account-security-service/v1/metrics/record",
														),
														{
															method: "POST",
															body: JSON.stringify({
																name: "event_hba_frame",
																value: 1,
																labelValues: {
																	event_type: "FrameLoadTimedOut",
																	origin_site: t7(),
																},
															}),
														},
													);
												} catch (e) {}
											})(e),
											i(Error("Promise timed out after ".concat(r, " ms")));
									}, r),
									l = (a = function (t) {
										var r = t.data;
										t.origin === "https://www.".concat(e) &&
											"dataFromHbaFrame" === r.msg &&
											"loaded" === r.data.type &&
											(window.removeEventListener("message", a, !1),
											window.clearTimeout(u),
											t9(e, performance.now() - s),
											n());
									});
								window.addEventListener("message", l, !1),
									null == (o = t.contentWindow) ||
										o.postMessage(
											{ msg: "checkLoadedRequest" },
											"https://www.".concat(e),
										);
							})
						);
					},
					rr = function (e, t, r, n, i, a, o) {
						var s;
						if ((void 0 === o && (o = 100), window)) {
							var u,
								l = performance.now(),
								c = window.setTimeout(function () {
									re(r, performance.now() - l),
										(function (e) {
											try {
												fetch(
													"https://apis.".concat(
														e,
														"/account-security-service/v1/metrics/record",
													),
													{
														method: "POST",
														body: JSON.stringify({
															name: "event_hba_frame",
															value: 1,
															labelValues: {
																event_type: "FrameResponseTimedOut",
																origin_site: t7(),
															},
														}),
													},
												);
											} catch (e) {}
										})(r),
										e({ url: i.url, init: i.init });
								}, o),
								d = (u = function (t) {
									var n = t.data,
										o = i.url,
										s = i.init;
									if (
										t.origin === "https://www.".concat(r) &&
										"dataFromHbaFrame" === n.msg &&
										"batHeader" === n.data.type &&
										(!n.data.identifier || n.data.identifier === a)
									)
										if (!n.data.isError && n.data.batHeader) {
											window.clearTimeout(c),
												window.removeEventListener("message", u, !1),
												re(r, performance.now() - l);
											var d = n.data.batHeader;
											e({
												url: o,
												init: tO(tO({}, s), {
													headers: tO(tO({}, s.headers), {
														"x-bound-auth-token": d["x-bound-auth-token"],
													}),
												}),
											});
										} else
											window.clearTimeout(c),
												window.removeEventListener("message", u, !1),
												re(r, performance.now() - l),
												e({ url: o, init: s });
								});
							window.addEventListener("message", d, !1),
								null == (s = n.contentWindow) ||
									s.postMessage(
										{
											msg: "signSubdomainRequest",
											identifier: a,
											serializedSubdomainRequestData: JSON.stringify({
												url: i.url,
												requestInit: i.init,
											}),
										},
										"https://www.".concat(r),
									);
						}
					},
					rn = function () {
						return crypto.randomUUID();
					},
					ri = (function () {
						function e(e, t, r) {
							void 0 === t && (t = 1500),
								void 0 === r && (r = 100),
								(this.robloxSiteDomain = e),
								(this.hbaFrameAlreadyLoaded = !1),
								(this.hbaFrameLoadFailed = !1),
								(this.hbaFrame = null),
								(this.loadTimeOut = t),
								(this.dataTimeOut = r);
						}
						return (
							(e.prototype.getOrCreateHbaFrame = function () {
								return t8(this.robloxSiteDomain);
							}),
							(e.prototype.pre = function (e) {
								var t = this;
								return new Promise(function (r, n) {
									var i = e.url,
										a = e.init;
									if (
										((t.hbaFrame = t.getOrCreateHbaFrame()),
										null !== t.hbaFrame)
									) {
										var o = rn();
										t.hbaFrameAlreadyLoaded
											? rr(
													r,
													0,
													t.robloxSiteDomain,
													t.hbaFrame,
													e,
													o,
													t.dataTimeOut,
												)
											: t.hbaFrameLoadFailed
												? r({ url: i, init: a })
												: rt(t.robloxSiteDomain, t.hbaFrame, t.loadTimeOut)
														.then(function () {
															t.hbaFrame
																? ((t.hbaFrameAlreadyLoaded = !0),
																	rr(
																		r,
																		0,
																		t.robloxSiteDomain,
																		t.hbaFrame,
																		e,
																		o,
																		t.dataTimeOut,
																	))
																: r({ url: i, init: a });
														})
														.catch(function () {
															(t.hbaFrameLoadFailed = !0),
																r({ url: i, init: a });
														});
									} else r({ url: i, init: a });
								});
							}),
							e
						);
					})();
				((f = t2 || (t2 = {})).UNKNOWN = "unknown"),
					(f.INVALIDATED = "invalidated"),
					(f.ABANDONED = "abandoned"),
					(f.LOADFAILED = "loadfailed");
				var ra = (function (e) {
						function t(t) {
							var r =
								e.call(
									this,
									"challenge error for challenge kind ".concat(t.kind),
								) || this;
							return (r.parameters = t), r;
						}
						return (
							tL(t, e),
							(t.prototype.match = function (e) {
								return (
									this.parameters.kind === e.parameters.kind &&
									JSON.stringify(this.parameters.data) ===
										JSON.stringify(e.parameters.data)
								);
							}),
							(t.prototype.matchAbandoned = function (e) {
								return this.match(e) && e.parameters.kind === t2.ABANDONED;
							}),
							t
						);
					})(Error),
					ro = "rblx-challenge-id",
					rs = "rblx-challenge-type",
					ru = "rblx-challenge-metadata",
					rl = function (e, t) {
						return (
							403 === e.status &&
							e.headers.has(ro) &&
							e.headers.has(rs) &&
							e.headers.has(ru) &&
							"iframe" === t
						);
					},
					rc = function (e) {
						var t,
							r,
							n,
							i,
							a,
							o,
							s,
							u,
							l,
							c = e.url,
							d = e.request,
							p = e.response,
							f = e.robloxSiteDomain,
							v =
								((a = new URLSearchParams([
									["challenge-type", "generic"],
									["dark-mode", "true"],
									["barista-mode", "true"],
									[
										"generic-challenge-type",
										null != (t = p.headers.get(rs)) ? t : "",
									],
									[
										"generic-challenge-id",
										null != (r = p.headers.get(ro)) ? r : "",
									],
									[
										"challenge-metadata-json",
										null != (n = p.headers.get(ru)) ? n : "",
									],
									[
										"origin",
										null !=
										(i = window.location.hostname
											.split(".")
											.slice(0, -2)
											.join("."))
											? i
											: "",
									],
								])),
								(o = new URL(
									"https://www."
										.concat(f, "/challenge/cdn/hybrid?")
										.concat(a.toString()),
								)),
								((s = document.createElement("iframe")).id = "challenge-frame"),
								(s.allowFullscreen = !0),
								s.setAttribute("allowtransparency", "true"),
								s.setAttribute(
									"allow",
									"publickey-credentials-get;publickey-credentials-create",
								),
								(s.style.cssText =
									"position: fixed; top: 0; left: 0; width: 100%; height: 100%; visibility: hidden; color-scheme: normal; border: none; z-index: 2147483647;"),
								(s.src = o.toString()),
								(s.onload = function () {
									s.style.visibility = "visible";
								}),
								(u = s),
								document && document.body
									? document.body.appendChild(u)
									: null);
						return new Promise(function (e, t) {
							window &&
								v &&
								((l = function (r) {
									var n, i, a, o, s, u, l, f, v, h, m;
									if (r.data && r.data.genericChallengeResponse)
										switch (r.data.genericChallengeResponse.type) {
											case "challengeAbandoned":
												t(
													new ra({
														kind: t2.ABANDONED,
														data: {
															challengeType:
																null != (n = p.headers.get(rs)) ? n : "",
														},
													}),
												);
												break;
											case "challengeDisplayed":
												break;
											case "challengeCompleted":
												(l = r.data.genericChallengeResponse.data)
													.challengeType && l.metadata
													? e(
															((f = l.metadata),
															fetch(
																c,
																tO(tO({}, d), {
																	headers: tO(
																		tO({}, d.headers),
																		(((v = {})[ro] =
																			null != (h = p.headers.get(ro)) ? h : ""),
																		(v[ru] = btoa(JSON.stringify(f))),
																		(v[rs] =
																			null != (m = p.headers.get(rs)) ? m : ""),
																		v),
																	),
																}),
															)),
														)
													: t(
															new ra({
																kind: t2.UNKNOWN,
																data: {
																	challengeType:
																		null != (i = p.headers.get(rs)) ? i : "",
																},
															}),
														);
												break;
											case "challengeInvalidated":
												t(
													(l = r.data.genericChallengeResponse.data) &&
														l.challengeType &&
														l.metadata
														? new ra({ kind: t2.INVALIDATED, data: l })
														: new ra({
																kind: t2.INVALIDATED,
																data: {
																	challengeType:
																		null != (a = p.headers.get(rs)) ? a : "",
																},
															}),
												);
												break;
											case "challengeParsed":
												!1 ===
													(l = r.data.genericChallengeResponse.data).parsed &&
													t(
														new ra({
															kind: t2.UNKNOWN,
															data: {
																challengeType:
																	null != (o = p.headers.get(rs)) ? o : "",
															},
														}),
													);
												break;
											case "challengeInitialized":
												!1 ===
													(l = r.data.genericChallengeResponse.data)
														.initialized &&
													t(
														new ra({
															kind: t2.UNKNOWN,
															data: {
																challengeType:
																	null != (s = p.headers.get(rs)) ? s : "",
															},
														}),
													);
												break;
											case "challengePageLoaded":
												!1 ===
													(l = r.data.genericChallengeResponse.data)
														.pageLoaded &&
													t(
														new ra({
															kind: t2.LOADFAILED,
															data: {
																challengeType:
																	null != (u = p.headers.get(rs)) ? u : "",
															},
														}),
													);
										}
								}),
								window.addEventListener("message", l, !1));
						}).finally(function () {
							null == v || v.remove(),
								l && window.removeEventListener("message", l, !1);
						});
					},
					rd = (function () {
						function e(e, t) {
							void 0 === t && (t = "iframe"),
								(this.robloxSiteDomain = e),
								(this.genericChallengeMiddlewareType = t);
						}
						return (
							(e.prototype.post = function (e) {
								var t = e.url,
									r = e.init,
									n = e.response;
								return rl(n, this.genericChallengeMiddlewareType)
									? rc({
											url: t,
											request: r,
											response: n,
											robloxSiteDomain: this.robloxSiteDomain,
										})
									: Promise.resolve(n);
							}),
							e
						);
					})(),
					rp = "x-csrf-token",
					rf = ["POST", "PATCH", "DELETE", "PUT"],
					rv = function (e) {
						return 403 === e.status && null !== e.headers.get(rp);
					},
					rh = function () {
						var e,
							t = "";
						try {
							"u" > typeof window &&
								(t = null != (e = localStorage.getItem(rp)) ? e : "");
						} catch (e) {
							console.warn(
								"Error reading localStorage key “".concat(rp, "”:"),
								e,
							);
						}
						return t;
					},
					rm = rh(),
					ry = function (e) {
						try {
							(rm = e), "u" > typeof window && localStorage.setItem(rp, e);
						} catch (e) {
							console.warn(
								"Error setting localStorage key “".concat(rp, "”:"),
								e,
							);
						}
					},
					rb = function (e) {
						var t = e.elapsedTime,
							r = e.url,
							n = e.status,
							i = e.schemaPath,
							a = e.baseUrl;
						return {
							eventName: "apiVitals",
							parameters: tO(
								{ elapsedTime: String(t), apiUrl: r, statusCode: String(n) },
								void 0 === i
									? {}
									: {
											schemaPath: a
												? ""
														.concat(a.replace(/\/+$/, ""), "/")
														.concat(i.replace(/^\/+/, ""))
												: i,
										},
							),
						};
					},
					rg = (function () {
						function e(e, t) {
							(this.unifiedLogger = e), (this.baseUrl = t);
						}
						return (
							(e.prototype.post = function (e) {
								return (
									rv(e.response) ||
										this.unifiedLogger.logApiVitalsEvent(
											rb({
												elapsedTime: e.elapsedTime,
												url: e.url,
												status: e.response.status,
												schemaPath: e.schemaPath,
												baseUrl: this.baseUrl,
											}),
										),
									Promise.resolve(e.response)
								);
							}),
							e
						);
					})(),
					rE = (function () {
						function e() {
							this.currentToken = rh();
						}
						return (
							(e.prototype.pre = function (e) {
								var t = e.url,
									r = e.init,
									n = this.currentToken;
								return (
									r.headers &&
										"object" == (0, e_._)(r.headers) &&
										rp in r.headers &&
										(n = r.headers[rp]) &&
										((this.currentToken = n), ry(n)),
									r.method && rf.includes(r.method)
										? Promise.resolve({
												url: t,
												init: this.prepareRequestInit(r),
											})
										: Promise.resolve({ url: t, init: r })
								);
							}),
							(e.prototype.post = function (e) {
								var t = e.fetch,
									r = e.url,
									n = e.init,
									i = e.response;
								if (rv(i)) {
									var a = i.headers.get(rp);
									return (
										(this.currentToken = a),
										ry(a),
										t(r, this.prepareRequestInit(n))
									);
								}
								return Promise.resolve(i);
							}),
							(e.prototype.prepareRequestInit = function (e) {
								var t;
								return tO(tO({}, e), {
									headers: tO(
										tO({}, e.headers),
										(((t = {})[rp] = this.currentToken), t),
									),
								});
							}),
							e
						);
					})(),
					rS = [],
					rP = function (e) {
						rS = rS.filter(function (t) {
							return t !== e;
						});
					},
					rw = function (e) {
						var t = e.url;
						503 === e.status &&
							rS.forEach(function (e) {
								return e(t);
							});
					},
					rx = (function () {
						function e() {}
						return (
							(e.prototype.subscribe = function (e) {
								return (
									rS.push(e),
									function () {
										return rP(e);
									}
								);
							}),
							(e.prototype.unsubscribe = function (e) {
								return rP(e);
							}),
							(e.prototype.post = function (e) {
								var t = e.response;
								return rw(t), Promise.resolve(t);
							}),
							e
						);
					})(),
					rT = (function () {
						function e() {}
						return (
							(e.prototype.pre = function (e) {
								var t = e.url,
									r = e.init;
								if (!tF().envName) return Promise.resolve({ url: t, init: r });
								var n = tO({}, r.headers);
								return (
									tJ(n),
									Promise.resolve({
										url: t,
										init: tO(tO({}, r), { headers: n }),
									})
								);
							}),
							e
						);
					})(),
					r_ = new rE(),
					rI = new rx(),
					rC = [
						function (e) {
							return e.captureException ? new t6(e.captureException) : void 0;
						},
						function (e) {
							return e.robloxSiteDomain && e.enableBoundAuthToken
								? new ri(
										e.robloxSiteDomain,
										e.boundAuthTokenLoadTimeout,
										e.boundAuthTokenDataTimeout,
									)
								: void 0;
						},
						function (e) {
							return e.robloxSiteDomain
								? new rd(e.robloxSiteDomain, e.genericChallengeMiddlewareType)
								: void 0;
						},
						function (e) {
							return e.unifiedLogger
								? new rg(e.unifiedLogger, e.basePath)
								: void 0;
						},
						function () {
							return r_;
						},
						function () {
							return rI;
						},
						function (e) {
							return e.enableMrRouter ? new rT() : void 0;
						},
					],
					rR = (function () {
						function e(e) {
							void 0 === e && (e = {}), (this.configuration = e);
						}
						return (
							Object.defineProperty(e.prototype, "config", {
								set: function (e) {
									this.configuration = e;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "basePath", {
								get: function () {
									return this.configuration.basePath;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "fetchApi", {
								get: function () {
									return (
										this.configuration.fetchApi || window.fetch.bind(window)
									);
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "middleware", {
								get: function () {
									return this.configuration.middleware || [];
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "queryParamsStringify", {
								get: function () {
									return (
										this.configuration.queryParamsStringify ||
										function e(t, r) {
											return (
												void 0 === r && (r = ""),
												Object.keys(t)
													.map(function (n) {
														return (function t(r, n, i) {
															void 0 === i && (i = "");
															var a = i + (i.length ? "[".concat(r, "]") : r);
															if ((0, em._)(n, Array)) {
																var o = n
																	.map(function (e) {
																		return encodeURIComponent(String(e));
																	})
																	.join("&".concat(encodeURIComponent(a), "="));
																return ""
																	.concat(encodeURIComponent(a), "=")
																	.concat(o);
															}
															return (0, em._)(n, Set)
																? t(r, Array.from(n), i)
																: (0, em._)(n, Date)
																	? ""
																			.concat(encodeURIComponent(a), "=")
																			.concat(
																				encodeURIComponent(n.toISOString()),
																			)
																	: (0, em._)(n, Object)
																		? e(n, a)
																		: ""
																				.concat(encodeURIComponent(a), "=")
																				.concat(encodeURIComponent(String(n)));
														})(n, t[n], r);
													})
													.filter(function (e) {
														return e.length > 0;
													})
													.join("&")
											);
										}
									);
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "username", {
								get: function () {
									return this.configuration.username;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "password", {
								get: function () {
									return this.configuration.password;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "apiKey", {
								get: function () {
									var e = this.configuration.apiKey;
									if (e)
										return "function" == typeof e
											? e
											: function () {
													return e;
												};
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "accessToken", {
								get: function () {
									var e = this,
										t = this.configuration.accessToken;
									if (t)
										return "function" == typeof t
											? t
											: function () {
													return tk(e, void 0, void 0, function () {
														return tM(this, function (e) {
															return [2, t];
														});
													});
												};
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "headers", {
								get: function () {
									return this.configuration.headers;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "credentials", {
								get: function () {
									return this.configuration.credentials;
								},
								enumerable: !1,
								configurable: !0,
							}),
							e
						);
					})(),
					rA = new rR(),
					rN = (function () {
						function e(e) {
							void 0 === e && (e = rA);
							var t = this;
							(this.configuration = e),
								(this.fetchApi = function (e, r, n) {
									return tk(t, void 0, void 0, function () {
										var t,
											i,
											a,
											o,
											s,
											u,
											l,
											c,
											d,
											p,
											f,
											v,
											h,
											m = this;
										return tM(this, function (y) {
											switch (y.label) {
												case 0:
													(t = function (e, t) {
														return m.fetchApi(e, t, n);
													}),
														(i = { url: e, init: r }),
														(a = 0),
														(o = this.middleware),
														(y.label = 1);
												case 1:
													return a < o.length
														? (h = o[a]).pre
															? [4, h.pre(tO({ fetch: t }, i))]
															: [3, 3]
														: [3, 4];
												case 2:
													(i = y.sent() || i), (y.label = 3);
												case 3:
													return a++, [3, 1];
												case 4:
													(s = void 0), (u = performance.now()), (y.label = 5);
												case 5:
													return (
														y.trys.push([5, 7, , 12]),
														[
															4,
															(this.configuration.fetchApi || fetch)(
																i.url,
																i.init,
															),
														]
													);
												case 6:
													return (
														(s = y.sent()), (l = performance.now()), [3, 12]
													);
												case 7:
													(c = y.sent()),
														(l = performance.now()),
														(d = 0),
														(p = this.middleware),
														(y.label = 8);
												case 8:
													return d < p.length
														? (h = p[d]).onError
															? [
																	4,
																	h.onError({
																		fetch: t,
																		url: i.url,
																		init: i.init,
																		error: c,
																		response: s ? s.clone() : void 0,
																	}),
																]
															: [3, 10]
														: [3, 11];
												case 9:
													(s = y.sent() || s), (y.label = 10);
												case 10:
													return d++, [3, 8];
												case 11:
													if (void 0 === s)
														throw (0, em._)(c, Error)
															? new rL(
																	c,
																	"The request failed and the interceptors did not return an alternative response",
																)
															: c;
													return [3, 12];
												case 12:
													(f = 0), (v = this.middleware), (y.label = 13);
												case 13:
													return f < v.length
														? (h = v[f]).post
															? [
																	4,
																	h.post({
																		fetch: t,
																		url: i.url,
																		init: i.init,
																		response: s.clone(),
																		elapsedTime: l - u,
																		schemaPath: n,
																	}),
																]
															: [3, 15]
														: [3, 16];
												case 14:
													(s = y.sent() || s), (y.label = 15);
												case 15:
													return f++, [3, 13];
												case 16:
													return [2, s];
											}
										});
									});
								}),
								(this.middleware = e.middleware);
						}
						return (
							(e.prototype.withMiddleware = function () {
								for (var e, t = [], r = 0; r < arguments.length; r++)
									t[r] = arguments[r];
								var n = this.clone();
								return (
									(n.middleware = (e = n.middleware).concat.apply(e, t)), n
								);
							}),
							(e.prototype.withPreMiddleware = function () {
								for (var e = [], t = 0; t < arguments.length; t++)
									e[t] = arguments[t];
								var r = e.map(function (e) {
									return { pre: e };
								});
								return this.withMiddleware.apply(this, r);
							}),
							(e.prototype.withPostMiddleware = function () {
								for (var e = [], t = 0; t < arguments.length; t++)
									e[t] = arguments[t];
								var r = e.map(function (e) {
									return { post: e };
								});
								return this.withMiddleware.apply(this, r);
							}),
							(e.prototype.isJsonMime = function (t) {
								return !!t && e.jsonRegex.test(t);
							}),
							(e.prototype.request = function (e, t) {
								return tk(this, void 0, void 0, function () {
									var r, n, i, a;
									return tM(this, function (o) {
										switch (o.label) {
											case 0:
												return [4, this.createFetchParams(e, t)];
											case 1:
												return (
													(n = (r = o.sent()).url),
													(i = r.init),
													[4, this.fetchApi(n, i, e.schemaPath)]
												);
											case 2:
												if ((a = o.sent()) && a.status >= 200 && a.status < 300)
													return [2, a];
												throw new rU(
													a,
													"Response from "
														.concat(a.url, " returned an error code ")
														.concat(a.status),
												);
										}
									});
								});
							}),
							(e.prototype.createFetchParams = function (e, t) {
								return tk(this, void 0, void 0, function () {
									var r,
										n,
										i,
										a,
										o,
										s,
										u,
										l = this;
									return tM(this, function (c) {
										var d, p;
										switch (c.label) {
											case 0:
												return (
													(r = this.configuration.basePath + e.path),
													void 0 !== e.query &&
														0 !== Object.keys(e.query).length &&
														(r +=
															"?" +
															this.configuration.queryParamsStringify(e.query)),
													Object.keys(
														(n = Object.assign(
															{},
															this.configuration.headers,
															e.headers,
														)),
													).forEach(function (e) {
														return void 0 === n[e] ? delete n[e] : {};
													}),
													(i =
														"function" == typeof t
															? t
															: function () {
																	return tk(l, void 0, void 0, function () {
																		return tM(this, function (e) {
																			return [2, t];
																		});
																	});
																}),
													(a = {
														method: e.method,
														headers: n,
														body: e.body,
														credentials: this.configuration.credentials,
													}),
													(s = [tO({}, a)]),
													[4, i({ init: a, context: e })]
												);
											case 1:
												return (
													(o = tO.apply(void 0, s.concat([c.sent()]))),
													(u = tO(tO({}, o), {
														body:
															((d = o.body),
															("u" > typeof FormData &&
																(0, em._)(d, FormData)) ||
															(0, em._)(o.body, URLSearchParams) ||
															((p = o.body),
															"u" > typeof Blob && (0, em._)(p, Blob))
																? o.body
																: JSON.stringify(o.body)),
													})),
													[2, { url: r, init: u }]
												);
										}
									});
								});
							}),
							(e.prototype.clone = function () {
								var e = new (0, this.constructor)(this.configuration);
								return (e.middleware = this.middleware.slice()), e;
							}),
							(e.jsonRegex = RegExp(
								"^(:?application/json|[^;/ 	]+/[^;/ 	]+[+]json)[ 	]*(:?;.*)?$",
								"i",
							)),
							e
						);
					})(),
					rU = (function (e) {
						function t(t, r) {
							var n = e.call(this, r) || this;
							return (n.response = t), (n.name = "ResponseError"), n;
						}
						return tL(t, e), t;
					})(Error),
					rL = (function (e) {
						function t(t, r) {
							var n = e.call(this, r) || this;
							return (n.cause = t), (n.name = "FetchError"), n;
						}
						return tL(t, e), t;
					})(Error),
					rO = (function (e) {
						function t(t, r) {
							var n = e.call(this, r) || this;
							return (n.field = t), (n.name = "RequiredError"), n;
						}
						return tL(t, e), t;
					})(Error);
				function rk(e, t) {
					return null != e[t];
				}
				var rM = (function () {
						function e(e, t) {
							void 0 === t &&
								(t = function (e) {
									return e;
								}),
								(this.raw = e),
								(this.transformer = t);
						}
						return (
							(e.prototype.value = function () {
								return tk(this, void 0, void 0, function () {
									var e;
									return tM(this, function (t) {
										switch (t.label) {
											case 0:
												return (e = this.transformer), [4, this.raw.json()];
											case 1:
												return [2, e.apply(this, [t.sent()])];
										}
									});
								});
							}),
							e
						);
					})(),
					rj = (function () {
						function e(e) {
							this.raw = e;
						}
						return (
							(e.prototype.value = function () {
								return tk(this, void 0, void 0, function () {
									return tM(this, function (e) {
										return [2, void 0];
									});
								});
							}),
							e
						);
					})(),
					rD =
						((function (e) {
							this.raw = e;
						}.prototype.value = function () {
							return tk(this, void 0, void 0, function () {
								return tM(this, function (e) {
									switch (e.label) {
										case 0:
											return [4, this.raw.blob()];
										case 1:
											return [2, e.sent()];
									}
								});
							});
						}),
						(function (e) {
							this.raw = e;
						}.prototype.value = function () {
							return tk(this, void 0, void 0, function () {
								return tM(this, function (e) {
									switch (e.label) {
										case 0:
											return [4, this.raw.text()];
										case 1:
											return [2, e.sent()];
									}
								});
							});
						}),
						(function (e) {
							function t(t) {
								void 0 === t && (t = {});
								var r,
									n = tO({}, t),
									i = n.middleware || [];
								return (
									i.unshift.apply(
										i,
										((r = t),
										rC
											.map(function (e) {
												return e(r);
											})
											.filter(function (e) {
												return e;
											})),
									),
									(n.middleware = i),
									e.call(this, n) || this
								);
							}
							return tL(t, e), t;
						})(rR)),
					rB = function (e, t) {
						return (rB =
							Object.setPrototypeOf ||
							((0, em._)({ __proto__: [] }, Array) &&
								function (e, t) {
									e.__proto__ = t;
								}) ||
							function (e, t) {
								for (var r in t)
									Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
							})(e, t);
					};
				function rF(e, t, r, n) {
					return new (r || (r = Promise))(function (i, a) {
						function o(e) {
							try {
								u(n.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								u(n.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function u(e) {
							var t;
							e.done
								? i(e.value)
								: ((t = e.value),
									(0, em._)(t, r)
										? t
										: new r(function (e) {
												e(t);
											})).then(o, s);
						}
						u((n = n.apply(e, t || [])).next());
					});
				}
				function rG(e, t) {
					var r,
						n,
						i,
						a = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						o = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						);
					return (
						(o.next = s(0)),
						(o.throw = s(1)),
						(o.return = s(2)),
						"function" == typeof Symbol &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(s) {
						return function (u) {
							var l = [s, u];
							if (r) throw TypeError("Generator is already executing.");
							for (; o && ((o = 0), l[0] && (a = 0)), a; )
								try {
									if (
										((r = 1),
										n &&
											(i =
												2 & l[0]
													? n.return
													: l[0]
														? n.throw || ((i = n.return) && i.call(n), 0)
														: n.next) &&
											!(i = i.call(n, l[1])).done)
									)
										return i;
									switch (((n = 0), i && (l = [2 & l[0], i.value]), l[0])) {
										case 0:
										case 1:
											i = l;
											break;
										case 4:
											return a.label++, { value: l[1], done: !1 };
										case 5:
											a.label++, (n = l[1]), (l = [0]);
											continue;
										case 7:
											(l = a.ops.pop()), a.trys.pop();
											continue;
										default:
											if (
												!(i = (i = a.trys).length > 0 && i[i.length - 1]) &&
												(6 === l[0] || 2 === l[0])
											) {
												a = 0;
												continue;
											}
											if (3 === l[0] && (!i || (l[1] > i[0] && l[1] < i[3]))) {
												a.label = l[1];
												break;
											}
											if (6 === l[0] && a.label < i[1]) {
												(a.label = i[1]), (i = l);
												break;
											}
											if (i && a.label < i[2]) {
												(a.label = i[2]), a.ops.push(l);
												break;
											}
											i[2] && a.ops.pop(), a.trys.pop();
											continue;
									}
									l = t.call(e, a);
								} catch (e) {
									(l = [6, e]), (n = 0);
								} finally {
									r = i = 0;
								}
							if (5 & l[0]) throw l[1];
							return { value: l[0] ? l[1] : void 0, done: !0 };
						};
					}
				}
				function rH(e) {
					var t;
					return null == (t = e)
						? t
						: {
								id: rk(t, "id") ? t.id : void 0,
								playerHostedEventId: rk(t, "playerHostedEventId")
									? t.playerHostedEventId
									: void 0,
								userId: rk(t, "userId") ? t.userId : void 0,
								response: rk(t, "response") ? t.response : void 0,
								invitedUtcTime: rk(t, "invitedUtcTime")
									? t.invitedUtcTime
									: void 0,
								respondedUtcTime: rk(t, "respondedUtcTime")
									? t.respondedUtcTime
									: void 0,
							};
				}
				"function" == typeof SuppressedError && SuppressedError;
				function rW(e) {
					var t, r;
					return null == (t = e)
						? t
						: {
								id: rk(t, "id") ? t.id : void 0,
								templateType: rk(t, "templateType") ? t.templateType : void 0,
								universeId: rk(t, "universeId") ? t.universeId : void 0,
								hostUserId: rk(t, "hostUserId") ? t.hostUserId : void 0,
								timing: rk(t, "timing")
									? null == (r = t.timing)
										? r
										: {
												startUtcTime: rk(r, "startUtcTime")
													? r.startUtcTime
													: void 0,
												endUtcTime: rk(r, "endUtcTime") ? r.endUtcTime : void 0,
											}
									: void 0,
								price: rk(t, "price") ? t.price : void 0,
								createdUtcTime: rk(t, "createdUtcTime")
									? t.createdUtcTime
									: void 0,
								updatedUtcTime: rk(t, "updatedUtcTime")
									? t.updatedUtcTime
									: void 0,
								iconAssetId: rk(t, "iconAssetId") ? t.iconAssetId : void 0,
								title: rk(t, "title") ? t.title : void 0,
								subtitle: rk(t, "subtitle") ? t.subtitle : void 0,
								description: rk(t, "description") ? t.description : void 0,
							};
				}
				function rV(e) {
					var t;
					return null == (t = e)
						? t
						: {
								templateType: rk(t, "templateType") ? t.templateType : void 0,
								iconAssetId: rk(t, "iconAssetId") ? t.iconAssetId : void 0,
								title: rk(t, "title") ? t.title : void 0,
								subtitle: rk(t, "subtitle") ? t.subtitle : void 0,
								description: rk(t, "description") ? t.description : void 0,
							};
				}
				function rq(e, t) {
					return null == e
						? e
						: {
								universeId: rk(e, "universeId") ? e.universeId : void 0,
								status: rk(e, "status") ? e.status : void 0,
								createdUtcTime: rk(e, "createdUtcTime")
									? e.createdUtcTime
									: void 0,
								updatedUtcTime: rk(e, "updatedUtcTime")
									? e.updatedUtcTime
									: void 0,
							};
				}
				var rz = new ((function (e) {
						function t() {
							return (null !== e && e.apply(this, arguments)) || this;
						}
						return (
							(function (e, t) {
								if ("function" != typeof t && null !== t)
									throw TypeError(
										"Class extends value " +
											String(t) +
											" is not a constructor or null",
									);
								function r() {
									this.constructor = e;
								}
								rB(e, t),
									(e.prototype =
										null === t
											? Object.create(t)
											: ((r.prototype = t.prototype), new r()));
							})(t, e),
							(t.prototype.v1beta1PlayerHostedEventsApiAddPlayerHostedEventInviteesPostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/add_player_hosted_event_invitees",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/add_player_hosted_event_invitees",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						playerHostedEventId:
																							e.playerHostedEventId,
																						inviteeUserIds: e.inviteeUserIds,
																					};
																	})(e.addPlayerHostedEventInviteesRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		participants: rk(e, "participants")
																			? e.participants.map(rH)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiAddPlayerHostedEventInviteesPost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiAddPlayerHostedEventInviteesPostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiCancelPlayerHostedEventPostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/cancel_player_hosted_event",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/cancel_player_hosted_event",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						playerHostedEventId:
																							e.playerHostedEventId,
																					};
																	})(e.cancelPlayerHostedEventRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		isCancelled: rk(e, "isCancelled")
																			? e.isCancelled
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiCancelPlayerHostedEventPost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiCancelPlayerHostedEventPostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiEventTemplateCatalogGetRaw =
								function (e) {
									return rF(this, void 0, void 0, function () {
										var t, r;
										return rG(this, function (n) {
											switch (n.label) {
												case 0:
													return (
														(t = {}),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/event_template_catalog",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/event_template_catalog",
																	method: "GET",
																	headers: r,
																	query: t,
																},
																e,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(n.sent(), function (e) {
															return null == e
																? e
																: {
																		templates: rk(e, "templates")
																			? e.templates.map(rV)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiEventTemplateCatalogGet =
								function (e) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiEventTemplateCatalogGetRaw(
															e,
														),
													];
												case 1:
													return [4, t.sent().value()];
												case 2:
													return [2, t.sent()];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiParticipantResponsePostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/participant_response",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/participant_response",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						playerHostedEventId:
																							e.playerHostedEventId,
																						response: e.response,
																					};
																	})(e.updateParticipantResponseRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		playerParticipation: rk(
																			e,
																			"playerParticipation",
																		)
																			? rH(e.playerParticipation)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiParticipantResponsePost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiParticipantResponsePostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventByHostGetRaw =
								function (e) {
									return rF(this, void 0, void 0, function () {
										var t, r;
										return rG(this, function (n) {
											switch (n.label) {
												case 0:
													return (
														(t = {}),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/player_hosted_event_by_host",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/player_hosted_event_by_host",
																	method: "GET",
																	headers: r,
																	query: t,
																},
																e,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(n.sent(), function (e) {
															return null == e
																? e
																: {
																		events: rk(e, "events")
																			? e.events.map(rW)
																			: void 0,
																		nextCursor: rk(e, "nextCursor")
																			? e.nextCursor
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventByHostGet =
								function (e) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiPlayerHostedEventByHostGetRaw(
															e,
														),
													];
												case 1:
													return [4, t.sent().value()];
												case 2:
													return [2, t.sent()];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventForParticipantGetRaw =
								function (e) {
									return rF(this, void 0, void 0, function () {
										var t, r;
										return rG(this, function (n) {
											switch (n.label) {
												case 0:
													return (
														(t = {}),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/player_hosted_event_for_participant",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/player_hosted_event_for_participant",
																	method: "GET",
																	headers: r,
																	query: t,
																},
																e,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(n.sent(), function (e) {
															return null == e
																? e
																: {
																		events: rk(e, "events")
																			? e.events.map(rW)
																			: void 0,
																		nextCursor: rk(e, "nextCursor")
																			? e.nextCursor
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventForParticipantGet =
								function (e) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiPlayerHostedEventForParticipantGetRaw(
															e,
														),
													];
												case 1:
													return [4, t.sent().value()];
												case 2:
													return [2, t.sent()];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdGetRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.playerHostedEventId ||
														void 0 === e.playerHostedEventId
													)
														throw new rO(
															"playerHostedEventId",
															"Required parameter requestParameters.playerHostedEventId was null or undefined when calling v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdGet.",
														);
													return (
														(r = {}),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/player_hosted_event/{player_hosted_event_id}".replace(
																		"{".concat("player_hosted_event_id", "}"),
																		encodeURIComponent(
																			String(e.playerHostedEventId),
																		),
																	),
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/player_hosted_event/{player_hosted_event_id}",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		event: rk(e, "event")
																			? rW(e.event)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdGet =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdGetRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdParticipantsGetRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.playerHostedEventId ||
														void 0 === e.playerHostedEventId
													)
														throw new rO(
															"playerHostedEventId",
															"Required parameter requestParameters.playerHostedEventId was null or undefined when calling v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdParticipantsGet.",
														);
													return (
														(r = {}),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/player_hosted_event/{player_hosted_event_id}/participants".replace(
																		"{".concat("player_hosted_event_id", "}"),
																		encodeURIComponent(
																			String(e.playerHostedEventId),
																		),
																	),
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/player_hosted_event/{player_hosted_event_id}/participants",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		participants: rk(e, "participants")
																			? e.participants.map(rH)
																			: void 0,
																		nextCursor: rk(e, "nextCursor")
																			? e.nextCursor
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdParticipantsGet =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiPlayerHostedEventPlayerHostedEventIdParticipantsGetRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/player_hosted_event",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/player_hosted_event",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						universeId: e.universeId,
																						templateType: e.templateType,
																						startUtcTime: e.startUtcTime,
																						endUtcTime: e.endUtcTime,
																					};
																	})(
																		e.createPlayerHostedEventFromTemplateRequest,
																	),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		event: rk(e, "event")
																			? rW(e.event)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiPlayerHostedEventPost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiPlayerHostedEventPostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiRemovePlayerHostedEventInviteesPostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/remove_player_hosted_event_invitees",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/remove_player_hosted_event_invitees",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						playerHostedEventId:
																							e.playerHostedEventId,
																						inviteeUserIds: e.inviteeUserIds,
																					};
																	})(e.removePlayerHostedEventInviteesRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		succeeded: rk(e, "succeeded")
																			? e.succeeded
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiRemovePlayerHostedEventInviteesPost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiRemovePlayerHostedEventInviteesPostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyPostRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														((n = {})["Content-Type"] = "application/json"),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/universe_player_hosting_policy",
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/universe_player_hosting_policy",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						universeId: e.universeId,
																						status: e.status,
																					};
																	})(
																		e.updateUniversePlayerHostingPolicyRequest,
																	),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		policy: rk(e, "policy")
																			? rq(e.policy)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyPost =
								function () {
									return rF(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											rG(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyPostRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyUniverseIdGetRaw =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										var r, n;
										return rG(this, function (i) {
											switch (i.label) {
												case 0:
													if (null === e.universeId || void 0 === e.universeId)
														throw new rO(
															"universeId",
															"Required parameter requestParameters.universeId was null or undefined when calling v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyUniverseIdGet.",
														);
													return (
														(r = {}),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v1beta1/player_hosted_events_api/universe_player_hosting_policy/{universe_id}".replace(
																		"{".concat("universe_id", "}"),
																		encodeURIComponent(String(e.universeId)),
																	),
																	schemaPath:
																		"/v1beta1/player_hosted_events_api/universe_player_hosting_policy/{universe_id}",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		policy: rk(e, "policy")
																			? rq(e.policy)
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyUniverseIdGet =
								function (e, t) {
									return rF(this, void 0, void 0, function () {
										return rG(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyUniverseIdGetRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							t
						);
					})(rN))(
						new rD({
							basePath: "".concat(e1().apiGatewayUrl, "/player-hosted-events"),
							credentials: "include",
						}),
					),
					rX = function (e) {
						var t,
							r = (0, er.useQuery)({
								queryKey: ["universePlayerHostingPolicy", e],
								queryFn: function () {
									return rz.v1beta1PlayerHostedEventsApiUniversePlayerHostingPolicyUniverseIdGet(
										{ universeId: null != e ? e : 0 },
									);
								},
								enabled: !!e,
								staleTime: 36e5,
							}).data;
						return {
							isHostingEnabled:
								(null == r || null == (t = r.policy) ? void 0 : t.status) ===
								"UNIVERSE_PLAYER_HOSTING_STATUS_ENABLED",
						};
					},
					rK = "Discovery.EDP.PlayerHostedEvents",
					rY = "IsPlayerHostedEventsEnabled",
					rJ = "Discovery.EDP.ServerCardMeta",
					rZ = "IsServerCardPingIconEnabled",
					rQ = "IsServerCardLanguageIconEnabled",
					r$ = "IsServerCardFriendsIconEnabled",
					r0 = "IsFriendsServerListV2Enabled",
					r1 = eE({}, rY, !1),
					r2 = function (e) {
						var t = rX(e).isHostingEnabled,
							r = tN(rK, r1),
							n = r.ixpData,
							i = r.isLoading,
							a = (0, ed.useRef)(!1);
						return (
							(0, ed.useEffect)(
								function () {
									if (t && !i && !a.current) {
										a.current = !0;
										try {
											e$().logLayerExposure(rK);
										} catch (e) {}
									}
								},
								[t, i],
							),
							{ isPlayerHostedEventsEnabled: t && n[rY] }
						);
					},
					r4 =
						(eE((U = {}), rZ, !1),
						eE(U, rQ, !1),
						eE(U, r$, !1),
						eE(U, r0, !1),
						U),
					r3 = function () {
						var e = tN(rJ, r4),
							t = e.ixpData,
							r = e.isLoading;
						return {
							isServerCardPingIconEnabled: t[rZ],
							isServerCardLanguageIconEnabled: t[rQ],
							isServerCardFriendsIconEnabled: t[r$],
							isFriendsServerListV2Enabled: t[r0],
							isLoading: r,
						};
					},
					r5 = window.Roblox["core-scripts"].util.url,
					r6 = e1().gamesApi,
					r8 = e1().apiGatewayUrl,
					r7 = e1().matchmakingApi,
					r9 = e1().economyApi,
					ne = function (e) {
						return (0, r5.getAbsoluteUrl)("/users/".concat(e, "/profile"));
					},
					nt = function (e, t) {
						return (0, r5.getUrlWithQueries)("/private-server/configure", {
							privateServerId: e,
							serverListId: t,
						});
					},
					nr = {
						friend: { key: "friends", value: "Friend" },
						public: { key: "public", value: "Public" },
						Vip: { key: "private", value: "VIP" },
					},
					nn = {
						occupancyDesc: "OccupancyDesc",
						occupancyAsc: "OccupancyAsc",
						recommended: "Recommended",
						bestLatency: "BestLatency",
					},
					ni = { sortOrder: "Desc", excludeFullGames: !1 },
					na = {
						ascending: "Action.Ascending",
						atCapacityError: "Message.PrivateServersAtCapacity",
						buyNowText: "Action.BuyNow",
						cancelAction: "Action.Cancel",
						cancelPrivateServerText: "Action.CancelPrivateServer",
						cancelServerText: "Message.CancelServerConfirmation",
						cancelText: "Label.Cancel",
						cantJoinPrivacySettingText:
							"Label.NoOneCanJoinServerDueToPrivacySettings",
						configureServerText: "Action.ConfigureServer",
						confirmCancelText: "Action.ConfirmCancel",
						confirmEnableFuturePaymentsText:
							"Label.ConfirmEnableFuturePayments",
						createPrivateServerPriceText: "Label.CreatePrivateServerFor",
						createPrivateServerText: "Action.CreatePrivateServer",
						createPrivateServerTitle: "Action.CreatePrivateServer",
						createServerFooterDescription:
							"Description.RecurringSubscriptionRenewal",
						createServerFooterText: "Label.FooterText",
						descending: "Action.Descending",
						doNotCancelText: "Action.DoNotCancel",
						freeGameText: "Label.Free",
						friendInServerLabel: "Label.FriendInServer",
						friendsServersTitle: "Heading.ServersMyFriendsAreIn",
						gameNameText: "Label.GameName",
						hideFullServers: "Label.ExcludeFullServers",
						inactiveServerText: "Label.Inactive",
						insufficientFunds: "Label.InsufficientFunds",
						joinServerText: "Label.ServerListJoin",
						loadMoreButtonText: "Action.LoadMore",
						loadServersError: "Message.LoadServersFailure",
						manyFriendsInServerLabel: "Label.ManyFriendsInServer",
						maxFreePrivateServersText: "Description.MaxFreePrivateServers",
						noServersFoundText: "Label.NoServersFound",
						numberOfPlayers: "Label.NumberOfPlayers",
						perMonthText: "Label.PerMonth",
						pricePerMonthText: "Label.PricePerMonth",
						playerCountText: "Label.CurrentPlayerCount",
						privacySettingsText: "Label.PrivacySettings",
						privateServerHeader: "Heading.PrivateServers",
						privateServerLabel: "Label.PrivateServer",
						privateServerPlayWithOthers: "Label.PlayWithOthers",
						privateServerPrice: "Label.Price",
						privateServerRefreshText: "Action.Refresh",
						privateServersNotSupported: "Label.VipServersNotSupported",
						privateServerTooltip: "Label.PrivateServersAbout",
						publicServersTitle: "Heading.OtherServers",
						purchaseError: "Message.InternalErrorPurchaseError",
						renewalCanceledText: "Label.RenewalCanceled",
						renewPrivateServerTitle: "Label.RenewPrivateServer",
						renewServerListText: "Label.Renew",
						renewsMonthlyText: "Label.RenewsMonthlyCancelAnytime",
						renewSubscriptionError: "Message.RenewSubscriptionError",
						renewSubscriptionSuccess: "Message.RenewSubscriptionSuccess",
						serverCancellationSuccess: "Message.ServerCancellationSuccess",
						serverNameText: "Label.ServerName",
						serverIdText: "Label.ServerId",
						sortByLabel: "Label.SortBy",
						recommendedForYou: "Label.RecommendedForYou",
						bestLatency: "Label.BestLatency",
						occupancyDescending: "Label.OccupancyDescending",
						occupancyAscending: "Label.OccupancyAscending",
						serversFailedToLoadText: "Message.LoadServersFailure",
						shutdownServerError: "Message.ShutdownServerError",
						shutdownServerSuccess: "Message.ShutdownServerSuccess",
						shutdownServerText: "Label.ShutDownServer",
						startRenewingPrivateServerPrice:
							"Label.StartRenewingPrivateServerPrice",
						closeText: "Action.Close",
						subscribeText: "Action.Subscribe",
						yourPrivateServersTitle: "Heading.YourPrivateServers",
						privateServersSubtitle: "Description.PrivateServersSubtitle",
						placeNamePrivateServer: "Label.PlaceNamePrivateServer",
						requiresSubscriptionText: "Label.RequiresSubscription",
						freeWithBlackbirdText: "Action.FreeWithBlackbird",
						limitedToServersText: "Label.LimitedToServers",
						createOneForFreeText: "Action.CreateOneForFree",
						createAPrivateServerText: "Label.CreateAPrivateServer",
						includedWithBlackbirdText: "Label.IncludedWithBlackbird",
						savingWithPlusText: "Description.SavingWithPlus",
						createText: "Action.Create",
						createPrivateServerSheetTitle: "Title.CreatePrivateServer",
						subscribeToServerSheetTitle: "Title.SubscribeToServer",
						subscriptionLegalText:
							"Description.PrivateServerSheetSubscriptionLegal",
						freeServerLimitReachedText: "Label.FreePrivateServerLimitReached",
						unlimitedIncludedWithBlackbirdText:
							"Label.UnlimitedIncludedWithBlackbird",
						getUnlimitedWithBlackbirdText:
							"Label.GetUnlimitedFreeServersWithBlackbird",
						blackbirdLabel: "Label.Blackbird",
						getBlackbirdTitle: "Title.GetBlackbird",
						blackbirdPriceTag: "Label.BlackbirdPriceTag",
						blackbirdPSDiscount: "Label.BlackbirdPSDiscount",
						blackbirdDiscountBase: "Description.Benefit.DiscountBase",
						blackbirdRobuxTransfers: "Description.Benefit.RobuxTransfers",
						freeTrialPrice: "Description.FreeTrialPrice",
						blackbirdVTDiscountSecond: "Label.BlackbirdVTDiscountSecond",
						subscriptionLegal: "Description.SubscriptionLegal",
						ownersServerText: "Label.OwnersServer",
						privateServerCreatedText: "Label.PrivateServerCreated",
						joinText: "Action.Join",
						createPlayerHostedEventText: "Label.CreatePlayerHostedEvent",
						playerHostedEventSubtitle: "Label.PlayerHostedEventSubtitle",
						createPlayerHostedEventCardTitle: "Label.CreateAPlayerHostedEvent",
						createPlayerHostedEventCardSubtitle:
							"Label.HostAScheduledEventForYourFriends",
						pingSignalLowTooltip: "Label.PingSignalLow",
						pingSignalMediumTooltip: "Label.PingSignalMedium",
						pingSignalHighTooltip: "Label.PingSignalHigh",
						languageMatchTooltip: "Label.PlayersWithLanguageMatch",
						friendsInServerTooltip: "Label.FriendsInGame",
						joinYourFriendsTitle: "Heading.JoinYourFriends",
						joinFriendsSubtitle: "Description.JoinFriendsSubtitle",
						otherServersSubtitle: "Description.OtherServersSubtitle",
						loadingText: "Label.Loading",
						transactionFailedHeading: "Heading.TransactionFailed",
						twoFriendsInServerLabel: "Label.TwoFriendsInServer",
						headingInsufficientFunds: "Heading.InsufficientFunds",
						economicRestrictionsErrorHeading:
							"Heading.EconomicRestrictionsError",
					},
					no = function (e, t) {
						var r,
							n =
								arguments.length > 2 && void 0 !== arguments[2]
									? arguments[2]
									: {},
							i = {
								url:
									((r = e),
									(0, r5.getAbsoluteUrl)(
										"".concat(r6, "/v2/games/").concat(r, "/servers/Public"),
									)),
								retryable: !0,
								withCredentials: !0,
							},
							a = eS({ cursor: t }, n);
						return to.get(i, a);
					},
					ns = function (e, t) {
						var r,
							n,
							i =
								arguments.length > 2 && void 0 !== arguments[2]
									? arguments[2]
									: {},
							a = {
								url:
									((r = e),
									(n = nr.friend.value),
									(0, r5.getAbsoluteUrl)(
										""
											.concat(r6, "/v1/games/")
											.concat(r, "/servers/")
											.concat(n),
									)),
								retryable: !1,
								withCredentials: !0,
							},
							o = eS({ cursor: t }, i);
						return to.get(a, o);
					},
					nu = function (e, t) {
						var r,
							n =
								arguments.length > 2 && void 0 !== arguments[2]
									? arguments[2]
									: {},
							i = {
								url:
									((r = e),
									(0, r5.getAbsoluteUrl)(
										"".concat(r6, "/v2/games/").concat(r, "/servers/Friend"),
									)),
								retryable: !1,
								withCredentials: !0,
							},
							a = eS({ cursor: t }, n);
						return to.get(i, a);
					},
					nl = function (e, t) {
						var r,
							n =
								arguments.length > 2 && void 0 !== arguments[2]
									? arguments[2]
									: {},
							i = {
								url:
									((r = e),
									(0, r5.getAbsoluteUrl)(
										"".concat(r6, "/v1/games/").concat(r, "/private-servers"),
									)),
								retryable: !1,
								withCredentials: !0,
							},
							a = eS({ cursor: t }, n);
						return to.get(i, a);
					},
					nc = function (e, t, r) {
						var n,
							i =
								null ==
								(n = document.querySelector(
									"input[name='__RequestVerificationToken']",
								))
									? void 0
									: n.value,
							a = {
								url: (0, r5.getAbsoluteUrl)(
									"".concat(r7, "/v1/game-instances/shutdown"),
								),
								retryable: !0,
								withCredentials: !0,
							},
							o = eS(
								{ __RequestVerificationToken: i, placeId: e, gameId: t },
								r ? { privateServerId: r } : {},
							);
						return to.post(a, o);
					},
					nd = function (e, t, r, n) {
						var i,
							a = {
								url:
									((i = e), "".concat(r6, "/v1/games/vip-servers/").concat(i)),
								retryable: !0,
								withCredentials: !0,
							};
						return to.post(a, { name: t, expectedPrice: r, idempotencyKey: n });
					},
					np = function (e) {
						var t,
							r = {
								url: ((t = e), "".concat(r6, "/v1/vip-servers/").concat(t)),
								retryable: !0,
								withCredentials: !0,
							};
						return to.get(r);
					},
					nf = function (e, t, r) {
						var n,
							i = {
								url:
									((n = e),
									"".concat(r6, "/v1/vip-servers/").concat(n, "/subscription")),
								retryable: !0,
								withCredentials: !0,
							};
						return to.patch(i, { active: t, price: r });
					},
					nv = function (e) {
						var t,
							r = {
								url:
									((t = e), "".concat(r9, "/v1/users/").concat(t, "/currency")),
								retryable: !0,
								withCredentials: !0,
							};
						return to.get(r).then(function (e) {
							return e.data;
						});
					},
					nh = window.PropTypes,
					nm = r.n(nh),
					ny =
						(((v = {}).PRIVATE_SERVER_JOIN = "privateServerJoin"),
						(v.PRIVATE_SERVER_LOAD = "privateServerLoad"),
						(v.PRIVATE_SERVER_PLUS_UPSELL = "privateServerPlusUpsell"),
						(v.PRIVATE_SERVER_CONFIG = "privateServerConfig"),
						v),
					nb =
						(((h = {}).GAME_TAB = "gameTab"),
						(h.PLUS_UPSELL_FREE_WITH_PLUS_CLICK =
							"plusUpsellFreeWithPlusClick"),
						(h.PLUS_UPSELL_SUBSCRIBE_BANNER_CLICK =
							"plusUpsellSubscribeBannerClick"),
						(h.PLUS_UPSELL_SUBSCRIBE_SHEET_CLICK =
							"plusUpsellSubscribeSheetClick"),
						(h.PLUS_UPSELL_SHEET_DISMISS = "plusUpsellSheetDismiss"),
						h);
				function ng(e, t) {
					if (!(0, em._)(e, t))
						throw TypeError("Cannot call a class as a function");
				}
				function nE(e, t) {
					for (var r = 0; r < t.length; r++) {
						var n = t[r];
						(n.enumerable = n.enumerable || !1),
							(n.configurable = !0),
							"value" in n && (n.writable = !0),
							Object.defineProperty(e, n.key, n);
					}
				}
				function nS(e, t, r) {
					return t && nE(e.prototype, t), r && nE(e, r), e;
				}
				var nP = function e() {
						var t =
							arguments.length > 0 && void 0 !== arguments[0]
								? arguments[0]
								: { baseUrl: "" };
						ng(this, e),
							eE(this, "configuration", void 0),
							eE(this, "baseUrl", void 0),
							(this.configuration = t),
							(this.baseUrl = t.baseUrl);
					},
					nw = (function () {
						function e() {
							var t =
								arguments.length > 0 && void 0 !== arguments[0]
									? arguments[0]
									: new nP();
							ng(this, e),
								eE(this, "configuration", void 0),
								eE(this, "baseUrl", void 0),
								(this.configuration = t),
								(this.baseUrl = t.baseUrl);
						}
						return (
							nS(e, [
								{
									key: "sendEvent",
									value: function (e) {
										var t = e.localTime,
											r = e.target,
											n = e.eventType,
											i = e.context,
											a = e.additionalProperties,
											o = e.currentUrl,
											s = e.guestId,
											u = e.sessionId,
											l = t.toISOString(),
											c = new URL("".concat(this.baseUrl, "/pe"));
										return (
											c.searchParams.append("t", r),
											c.searchParams.append("evt", n),
											c.searchParams.append("ctx", i),
											c.searchParams.append("lt", l),
											c.searchParams.append("url", o || window.location.href),
											void 0 !== s && c.searchParams.append("gid", s),
											void 0 !== u && c.searchParams.append("sid", u),
											void 0 !== a &&
												Object.keys(a).forEach(function (e) {
													var t;
													c.searchParams.append(
														e,
														(null != (t = a[e]) ? t : "").toString(),
													);
												}),
											fetch(c.href, { credentials: "same-origin" })
										);
									},
								},
								{
									key: "sendEventViaImg",
									value: function (e, t) {
										var r = this.buildEventUrl(e),
											n = new Image();
										return (
											(n.src = r.href),
											(n.onload = function () {
												void 0 !== t && t(!0);
											}),
											(n.onerror = function () {
												void 0 !== t && t(!1);
											}),
											n
										);
									},
								},
								{
									key: "sendEventViaFetch",
									value: function (e, t) {
										return tn(function () {
											var r;
											return ti(this, function (n) {
												switch (n.label) {
													case 0:
														return [
															4,
															fetch(this.buildEventUrl(e).href, {
																mode: "cors",
																credentials: "include",
																keepalive: !0,
															}).then(
																function (e) {
																	return e.ok;
																},
																function () {
																	return !1;
																},
															),
														];
													case 1:
														return (r = n.sent()), null == t || t(r), [2];
												}
											});
										}).call(this);
									},
								},
								{
									key: "buildEventUrl",
									value: function (e) {
										var t = e.localTime,
											r = e.target,
											n = e.eventType,
											i = e.context,
											a = e.additionalProperties,
											o = e.currentUrl,
											s = e.guestId,
											u = e.sessionId,
											l = t.toISOString(),
											c = new URL("".concat(this.baseUrl, "/e.png"));
										return (
											c.searchParams.append("t", r),
											c.searchParams.append("evt", n),
											c.searchParams.append("ctx", i),
											c.searchParams.append("lt", l),
											c.searchParams.append("url", o || window.location.href),
											void 0 !== s && c.searchParams.append("gid", s),
											void 0 !== u && c.searchParams.append("sid", u),
											void 0 !== a &&
												Object.keys(a).forEach(function (e) {
													var t;
													c.searchParams.append(
														e,
														(null != (t = a[e]) ? t : "").toString(),
													);
												}),
											c
										);
									},
								},
							]),
							e
						);
					})(),
					nx = e1().domain,
					nT = new nw(new nP({ baseUrl: "https://ecsv2.".concat(nx, "/www") })),
					n_ = function (e, t, r) {
						var n = {
							target: "www",
							localTime: new Date(),
							eventType: e,
							context: t,
							additionalProperties: { latency: r },
						};
						return nT.sendEventViaImg(n);
					};
				function nI(e) {
					return JSON.parse(JSON.stringify(e));
				}
				var nC = function (e) {
						var t =
								arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
							r = arguments.length > 2 ? arguments[2] : void 0,
							n = arguments.length > 3 ? arguments[3] : void 0,
							i = ec((0, ed.useState)(!1), 2),
							a = i[0],
							o = i[1],
							s = ec((0, ed.useState)(!1), 2),
							u = s[0],
							l = s[1],
							c = ec((0, ed.useState)([]), 2),
							d = c[0],
							p = c[1],
							f = ec((0, ed.useState)(null), 2),
							v = f[0],
							h = f[1],
							m = ec((0, ed.useState)(""), 2),
							y = m[0],
							b = m[1],
							g = ec((0, ed.useState)(!1), 2),
							E = g[0],
							S = g[1],
							P = function (e, t) {
								var r = nI(e),
									n = {};
								return (
									r.forEach(function (e) {
										e.id && (n[e.id] = e);
									}),
									t.forEach(function (e) {
										if (e.id) {
											var t = n[e.id];
											t ? Object.assign(t, e) : r.push(e);
										} else r.push(e);
									}),
									r
								);
							},
							w = (0, ed.useCallback)(
								function () {
									var n =
											arguments.length > 0 && void 0 !== arguments[0]
												? arguments[0]
												: {},
										i =
											arguments.length > 1 &&
											void 0 !== arguments[1] &&
											arguments[1];
									return tn(function () {
										var s, u, c, f, v, m;
										return ti(this, function (g) {
											switch (g.label) {
												case 0:
													if (a)
														throw Error(
															"Cannot load more servers while a request is in flight",
														);
													if (null == r)
														throw Error(
															"Cannot load servers without a placeId",
														);
													o(!0), l(!1), (g.label = 1);
												case 1:
													return (
														g.trys.push([1, 4, 5, 6]), [4, e(r, i ? "" : y, n)]
													);
												case 2:
													return (
														(u = (s = g.sent().data).data),
														(c = s.nextPageCursor),
														h(null != (f = s.gameJoinRestricted) ? f : null),
														[
															4,
															Promise.all(
																(v = u.map(function (e) {
																	var t, r;
																	return eP(eS({}, e), {
																		players: null != (t = e.players) ? t : [],
																		playerTokens:
																			null != (r = e.playerTokens) ? r : [],
																	});
																})).map(function (e) {
																	return tn(function () {
																		var r, n, i, a, o;
																		return ti(this, function (s) {
																			switch (s.label) {
																				case 0:
																					if (
																						((n = e.players),
																						(i = e.playerTokens),
																						(a = {}),
																						n.forEach(function (e) {
																							a[e.playerToken] = e;
																						}),
																						i.forEach(function (e) {
																							null == a[e] &&
																								n.push({
																									id: null,
																									name: null,
																									playerToken: e,
																									displayName: null,
																								});
																						}),
																						!(
																							t &&
																							e.vipServerId &&
																							(null == (r = e.owner)
																								? void 0
																								: r.id) ===
																								eZ.authenticatedUser.id
																						))
																					)
																						return [3, 4];
																					(o = e.vipServerId), (s.label = 1);
																				case 1:
																					return (
																						s.trys.push([1, 3, , 4]), [4, np(o)]
																					);
																				case 2:
																					return (
																						(e.vipServerSubscription =
																							s.sent().data.subscription),
																						[3, 4]
																					);
																				case 3:
																					return s.sent(), [3, 4];
																				case 4:
																					return [2];
																			}
																		});
																	})();
																}),
															),
														]
													);
												case 3:
													return (
														g.sent(), p(i ? v : P(d, v)), b(c), S(!0), [3, 6]
													);
												case 4:
													return g.sent(), p([]), b(""), l(!0), [3, 6];
												case 5:
													return (
														void 0 !== n.startTime &&
															((m = performance.now() - Number(n.startTime)),
															tt(ny.PRIVATE_SERVER_LOAD),
															n_(
																ny.PRIVATE_SERVER_LOAD,
																nb.GAME_TAB,
																String(m),
															)),
														o(!1),
														[7]
													);
												case 6:
													return [2];
											}
										});
									})();
								},
								[a, r, y, d, e, t],
							),
							x = (0, ed.useCallback)(
								function (e) {
									if (a)
										throw Error(
											"Cannot remove server from list while a request is in flight",
										);
									var t = nI(d);
									t.splice(e, 1), p(t);
								},
								[a, d],
							),
							T = (0, ed.useCallback)(
								function (e) {
									if (a)
										throw Error(
											"Cannot clear server while a request is in flight",
										);
									var t = nI(d),
										r = t[e];
									r &&
										((r.playerTokens = []),
										(r.players = []),
										(r.playing = 0),
										(r.id = null),
										p(t));
								},
								[a, d],
							),
							_ = (0, ed.useCallback)(
								function () {
									var e =
										arguments.length > 0 && void 0 !== arguments[0]
											? arguments[0]
											: {};
									if (a)
										throw Error(
											"Cannot refresh server list while a request is in flight",
										);
									w(e, !0);
								},
								[a, w],
							),
							I = (0, ed.useRef)(!1);
						return (
							(0, ed.useEffect)(function () {
								I.current || null == n || ((I.current = !0), _(n));
							}, []),
							{
								servers: d,
								loadMoreServers: w,
								removeServerAtIndex: x,
								clearServerAtIndex: T,
								refreshServers: _,
								hasNext: !!y,
								isBusy: a,
								setIsBusy: o,
								hasError: u,
								isReady: E,
								joinRestricted: v,
							}
						);
					},
					nR = {
						common: [
							"CommonUI.Controls",
							"Feature.PrivateServers",
							"CommonUI.Messages",
							"Purchasing.PurchaseDialog",
							"Feature.RobloxSubscription",
						],
						feature: "Feature.ServerList",
					},
					nA = { common: [], feature: "Feature.PrivateServers" },
					nN = window.ReactStyleGuide,
					nU = r(611),
					nL = r.n(nU),
					nO = window.RobloxThumbnails,
					nk = window.Roblox["core-scripts"].eventStream,
					nM = "function" == typeof crypto.randomUUID,
					nj = function () {
						var e = new Uint8Array(16);
						crypto.getRandomValues(e);
						var t = Array.from(e, function (e, t) {
							return (6 === t ? (15 & e) | 64 : 8 === t ? (63 & e) | 128 : e)
								.toString(16)
								.padStart(2, "0");
						});
						return (
							""
								.concat(t.slice(0, 4).join(""), "-")
								.concat(t.slice(4, 6).join(""), "-")
								.concat(t.slice(6, 8).join(""), "-") +
							""
								.concat(t.slice(8, 10).join(""), "-")
								.concat(t.slice(10, 16).join(""))
						);
					},
					nD = function () {
						return nM ? crypto.randomUUID() : nj();
					},
					nB = globalThis.window,
					nF = globalThis.document,
					nG = void 0 === nB ? void 0 : nB,
					nH = void 0 === nF ? void 0 : nF,
					nW = function () {
						return null;
					},
					nV = function (e) {
						return "string" == typeof e || "number" == typeof e ? e : void 0;
					},
					nq = function (e) {
						var t;
						return null != (t = nV(e)) ? t : String(e);
					},
					nz = function (e) {
						return "string" == typeof e ? e : void 0;
					},
					nX = function () {
						var e;
						return null == nG || null == (e = nG.Roblox)
							? void 0
							: e.GameLauncher;
					},
					nK = function () {
						var e = nW();
						if (null != e) return e;
						var t = nX();
						return null == t
							? null
							: {
									followPlayerIntoGame: function (e) {
										return tn(function () {
											return ti(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															t.followPlayerIntoGame(
																nq(e.userId),
																nz(e.joinAttemptId),
																nz(e.joinAttemptOrigin),
															),
														];
													case 1:
														return r.sent(), [2];
												}
											});
										})();
									},
									joinGameInstance: function (e, r, n) {
										return tn(function () {
											return ti(this, function (i) {
												switch (i.label) {
													case 0:
														return [
															4,
															t.joinGameInstance(
																nq(e.placeId),
																nq(e.gameId),
																!0,
																!0 === e.isPlayTogetherGame,
																nz(e.joinAttemptId),
																nz(e.joinAttemptOrigin),
																nV(e.referredByPlayerId),
																r,
																n,
															),
														];
													case 1:
														return i.sent(), [2];
												}
											});
										})();
									},
									joinPrivateGame: function (e, r, n) {
										return tn(function () {
											return ti(this, function (i) {
												switch (i.label) {
													case 0:
														return [
															4,
															t.joinPrivateGame(
																nq(e.placeId),
																nV(e.accessCode),
																nV(e.linkCode),
																nz(e.joinAttemptId),
																nz(e.joinAttemptOrigin),
																r,
																n,
															),
														];
													case 1:
														return i.sent(), [2];
												}
											});
										})();
									},
									joinMultiplayerGame: function (e, r, n) {
										return tn(function () {
											return ti(this, function (i) {
												switch (i.label) {
													case 0:
														return [
															4,
															t.joinMultiplayerGame(
																nq(e.placeId),
																!0,
																!0 === e.isPlayTogetherGame,
																nz(e.joinAttemptId),
																nz(e.joinAttemptOrigin),
																{
																	launchData: nz(e.launchData),
																	eventId: nz(e.eventId),
																	getPlayOnWeb: r,
																	offersDownload: n,
																},
																nV(e.referredByPlayerId),
																"true" === e.isEarlyTesting ||
																	!0 === e.isEarlyTesting,
																"true" === e.showedMaturityRating ||
																	!0 === e.showedMaturityRating,
															),
														];
													case 1:
														return i.sent(), [2];
												}
											});
										})();
									},
									editGameInStudio: function (e) {
										return tn(function () {
											return ti(this, function (r) {
												switch (r.label) {
													case 0:
														return (
															t.editGameInStudio(
																nq(e.placeId),
																nq(e.universeId),
																!0,
																!0,
																!1,
																e.startTeamTest,
																e.instanceId,
																e.annotationId,
															),
															[4, Promise.resolve()]
														);
													case 1:
														return r.sent(), [2];
												}
											});
										})();
									},
								};
					},
					nY = function () {
						var e, t;
						return (
							null != nW() ||
							(null !=
								(e =
									null == (t = nX()) ? void 0 : t.isJoinAttemptIdEnabled()) &&
								e)
						);
					},
					nJ = "robloxAttributionIds",
					nZ = (((m = {}).GameDetailReferral = "gameDetailReferral"), m),
					nQ = function (e) {
						var t = window,
							r = t[nJ];
						r || ((r = {}), (t[nJ] = r));
						var n = r[e];
						return n || ((n = nD()), (r[e] = n)), n;
					},
					n$ = eZ.jsClientDeviceIdentifier.isIE11,
					n0 = (0, eJ.getDeviceMeta)(),
					n1 = null == n0 ? void 0 : n0.deviceType,
					n2 = null != (L = null == n0 ? void 0 : n0.isUWPApp) && L,
					n4 = null != (O = null == n0 ? void 0 : n0.isInApp) && O,
					n3 = null != (k = null == n0 ? void 0 : n0.isChromeOs) && k,
					n5 = function () {
						var e = /\/games\/(\d+)\//g.exec(window.location.pathname);
						return (null == e ? void 0 : e[1]) ? +e[1] : null;
					},
					n6 = function (e) {
						var t = nK();
						null != t && e(t);
					},
					n8 = function (e, t, r, n, i, a, o) {
						var s = t.instanceId,
							u = t.accessCode,
							l = performance.now();
						e9(ny.PRIVATE_SERVER_JOIN);
						var c = "".concat(r, "ServerListJoin"),
							d = function () {
								return {
									universeId: a,
									placeId: e,
									pid: e,
									joinAttemptId: nY() ? nD() : void 0,
								};
							},
							p = function (e) {
								var t =
										r === nr.Vip.key
											? { isPrivateServerJoin: !0, isServerOwnedByPlayer: i }
											: {},
									n = eS({ attributionId: nQ(nZ.GameDetailReferral) }, e, t);
								(0, nk.sendEventWithTarget)(
									"playGameClicked",
									c,
									n,
									nk.targetTypes.WWW,
								),
									o &&
										(0, nk.sendEventWithTarget)(
											"serverListJoin",
											c,
											eS(
												eP(eS({}, e), {
													gameInstanceId: null != s ? s : void 0,
													serverListType: r,
												}),
												o,
											),
											nk.targetTypes.WWW,
										);
							};
						if (
							("computer" === n1 && !n2 && !n3) ||
							("tablet" === n1 && n$) ||
							n2
						)
							return function () {
								var t = d(),
									i = t.joinAttemptId;
								if (
									(p(t),
									(0, nk.sendEventWithTarget)(
										"gamePlayIntent",
										c,
										eS(
											{ lType: "protocol", refuid: void 0, pg: "gameDetail" },
											t,
										),
										nk.targetTypes.WWW,
									),
									r === nr.friend.key)
								) {
									n_(
										ny.PRIVATE_SERVER_JOIN,
										nb.GAME_TAB,
										String(performance.now() - l),
									),
										tt(ny.PRIVATE_SERVER_JOIN);
									var a = n.find(function (e) {
										return null !== e.id && e.id !== eZ.authenticatedUser.id;
									});
									if (!(null == a ? void 0 : a.id)) return;
									n6(function (e) {
										return e.followPlayerIntoGame({
											userId: a.id,
											joinAttemptId: i,
											joinAttemptOrigin: c,
										});
									});
									return;
								}
								if (u) {
									n_(
										ny.PRIVATE_SERVER_JOIN,
										nb.GAME_TAB,
										String(performance.now() - l),
									),
										tt(ny.PRIVATE_SERVER_JOIN),
										n6(function (t) {
											return t.joinPrivateGame({
												placeId: e,
												accessCode: u,
												linkCode: "",
												joinAttemptId: i,
												joinAttemptOrigin: null == i ? void 0 : c,
											});
										});
									return;
								}
								s &&
									(n_(
										ny.PRIVATE_SERVER_JOIN,
										nb.GAME_TAB,
										String(performance.now() - l),
									),
									tt(ny.PRIVATE_SERVER_JOIN),
									n6(function (t) {
										return t.joinGameInstance({
											placeId: e,
											gameId: s,
											isPlayTogetherGame: !1,
											joinAttemptId: i,
											joinAttemptOrigin: null == i ? void 0 : c,
										});
									}));
							};
						var f = "";
						return (
							(f = n4
								? (0, r5.getUrlWithQueries)("/games/start", { placeId: e })
								: "robloxmobile://placeID=".concat(e)),
							s && (f += "&gameInstanceId=".concat(s)),
							u && (f += "&accessCode=".concat(u)),
							function () {
								var e = d(),
									t = e.joinAttemptId;
								p(e),
									(window.location.href = t
										? ""
												.concat(f, "&joinAttemptId=")
												.concat(t, "&joinAttemptOrigin=")
												.concat(c)
										: f);
							}
						);
					},
					n7 = (0, ea.withTranslations)(function (e) {
						var t = e.translate,
							r = e.showModal,
							n = e.closeModal,
							i = e.expirationDate,
							a = e.cancelPrivateServer,
							o = e.systemFeedbackService,
							s = e.setSubscription,
							u = ec((0, ed.useState)(!1), 2),
							l = u[0],
							c = u[1],
							d = (0, et.jsx)("p", {
								children: t(na.cancelServerText, { date: i }),
							}),
							p = (0, ed.useCallback)(
								function () {
									c(!0),
										a()
											.then(function (e) {
												s(e.data),
													o.success(
														t(na.serverCancellationSuccess) ||
															"Server renewal successfully canceled",
													);
											})
											.catch(function (e) {
												var t = e.data;
												if ((null == (r = t.errors) ? void 0 : r.length) > 0) {
													var r,
														n,
														i = t.errors[0];
													o.warning(
														null != (n = i.userFacingMessage) ? n : i.message,
													);
												}
											})
											.finally(function () {
												c(!1), n(!0);
											});
								},
								[a, n, s, o, t],
							);
						return (0, et.jsx)(nN.SimpleModal, {
							show: r,
							title: t(na.cancelPrivateServerText),
							body: d,
							actionButtonText: t(na.confirmCancelText),
							neutralButtonText: t(na.doNotCancelText),
							onAction: p,
							onClose: n,
							onNeutral: n,
							actionButtonShow: !0,
							loading: l,
						});
					}, nA);
				function n9(e) {
					var t = e.className,
						r = e.translate,
						n = e.gameId,
						i = e.vipServerId,
						a = e.isOwner,
						o = e.canManagePlace,
						s = e.shutdownServer,
						u = e.subscription,
						l = e.setSubscription,
						c = e.isLoading,
						d = e.systemFeedbackService,
						p = e.universeId,
						f = ec((0, ed.useState)(!1), 2),
						v = f[0],
						h = f[1],
						m = i > 0,
						y = m && a,
						b = null == eg(),
						g = null !== n && ((!m && o) || y),
						E = y && u.active;
					return y || g
						? (0, et.jsxs)("div", {
								className: t,
								children: [
									(0, et.jsx)(nN.Popover, {
										id: "game-instance-dropdown-menu",
										button: (0, et.jsx)(nN.IconButton, {
											iconName: "more",
											size: nN.IconButton.sizes.small,
											isDisabled: c,
										}),
										trigger: "click",
										placement: "bottom",
										children: (0, et.jsxs)("ul", {
											className: "dropdown-menu",
											role: "menu",
											children: [
												y &&
													(0, et.jsx)("li", {
														children: (0, et.jsx)(nN.Link, {
															url: nt(i, b ? p : void 0),
															className: "rbx-private-server-configure",
															children: r(na.configureServerText),
														}),
													}),
												g &&
													(0, et.jsx)("li", {
														children: (0, et.jsx)("button", {
															type: "button",
															onClick: s,
															className:
																"rbx-private-server-shutdown rbx-private-server-shutdown",
															children: r(na.shutdownServerText),
														}),
													}),
												E &&
													(0, et.jsx)("li", {
														children: (0, et.jsx)(nN.Button, {
															className: "rbx-private-server-cancel",
															onClick: function () {
																return h(!0);
															},
															size: nN.Button.sizes.default,
															width: nN.Button.widths.full,
															variant: nN.Button.variants.default,
															isDisabled: c,
															children: r(na.cancelText),
														}),
													}),
											],
										}),
									}),
									E &&
										(0, et.jsx)(n7, {
											translate: r,
											showModal: v,
											closeModal: function () {
												return h(!1);
											},
											expirationDate: new Date(u.expirationDate).toLocaleString(
												"default",
												{ month: "long", day: "numeric", year: "numeric" },
											),
											cancelPrivateServer: function () {
												return nf(i, !1, u.price);
											},
											systemFeedbackService: d,
											setSubscription: l,
										}),
								],
							})
						: (0, et.jsx)(ed.Fragment, {});
				}
				(n9.defaultProps = {
					className: "",
					gameId: null,
					vipServerId: 0,
					isOwner: !1,
					canManagePlace: !1,
					subscription: {},
					universeId: void 0,
				}),
					(n9.propTypes = {
						className: nm().string,
						translate: nm().func.isRequired,
						gameId: nm().string,
						vipServerId: nm().number,
						isOwner: nm().bool,
						canManagePlace: nm().bool,
						shutdownServer: nm().func.isRequired,
						subscription: nm().shape({
							active: nm().bool,
							expired: nm().bool,
							expirationDate: nm().string,
							price: nm().number,
							canRenew: nm().bool,
							hasInsufficientFunds: nm().bool,
							hasRecurringProfile: nm().bool,
							hasPriceChanged: nm().bool,
						}),
						setSubscription: nm().func.isRequired,
						isLoading: nm().bool.isRequired,
						systemFeedbackService: nm().shape({
							success: nm().func.isRequired,
							warning: nm().func.isRequired,
						}).isRequired,
						universeId: nm().number,
					});
				var ie = window.ReactDOMServer,
					it = window.RobloxItemPurchase.PriceLabel;
				function ir(e) {
					var t = e.translate,
						r = e.placeName,
						n = e.creatorName,
						i = e.price,
						a = e.renewPrivateServer,
						o = e.isLoading,
						s = e.isDisabled,
						u = ec((0, ed.useState)(!1), 2),
						l = u[0],
						c = u[1],
						d = ec((0, ed.useState)(!1), 2),
						p = d[0],
						f = d[1],
						v = (0, et.jsxs)(ed.Fragment, {
							children: [
								(0, et.jsx)("p", {
									className: "renew-server-modal-body-text",
									children: t(na.confirmEnableFuturePaymentsText, {
										placeName: r,
										creatorName: n,
									}),
								}),
								(0, et.jsx)("p", {
									className: "renew-server-modal-body-text",
									dangerouslySetInnerHTML: {
										__html: t(na.startRenewingPrivateServerPrice, {
											price: (0, ie.renderToString)(
												(0, et.jsx)(it, { price: i }),
											),
										}),
									},
								}),
							],
						}),
						h = (0, ed.useCallback)(function () {
							c(!1);
						}, []),
						m = (0, ed.useCallback)(
							function () {
								h(),
									f(!0),
									a().finally(function () {
										f(!1);
									});
							},
							[a],
						);
					return (0, et.jsxs)(ed.Fragment, {
						children: [
							(0, et.jsx)(nN.Button, {
								className: "rbx-private-server-renew",
								onClick: function () {
									return c(!0);
								},
								size: nN.Button.sizes.extraSmall,
								width: nN.Button.widths.full,
								variant: nN.Button.variants.control,
								isDisabled: s || o || p,
								children: t(na.renewServerListText),
							}),
							(0, et.jsx)(nN.SimpleModal, {
								show: l,
								title: t(na.renewPrivateServerTitle),
								body: v,
								actionButtonText: t(na.renewServerListText),
								neutralButtonText: t(na.cancelText),
								onAction: m,
								onClose: h,
								onNeutral: h,
								actionButtonShow: !0,
							}),
						],
					});
				}
				(ir.propTypes = {
					translate: nm().func.isRequired,
					placeName: nm().string.isRequired,
					creatorName: nm().string.isRequired,
					price: nm().number.isRequired,
					renewPrivateServer: nm().func.isRequired,
					isLoading: nm().bool.isRequired,
					isDisabled: nm().bool,
				}),
					(ir.defaultProps = { isDisabled: !1 });
				var ii = (0, ea.withTranslations)(ir, nA);
				function ia(e) {
					var t = e.translate,
						r = e.privateServerId,
						n = e.isPaymentCancelled,
						i = e.isInsufficientFunds,
						a = e.isServerInactive,
						o = e.canRenew,
						s = e.setSubscription,
						u = e.isLoading,
						l = e.systemFeedbackService,
						c = e.placeName,
						d = e.price,
						p = e.creatorName,
						f = document.getElementById("ItemPurchaseAjaxData"),
						v = null == f ? void 0 : f.getAttribute("data-user-balance-robux"),
						h = ec((0, ed.useState)(null != v ? v : null), 2),
						m = h[0],
						y = h[1],
						b = ec((0, ed.useState)(!0), 2),
						g = b[0],
						E = b[1];
					(0, ed.useEffect)(function () {
						null === m &&
						(null === eZ.authenticatedUser || void 0 === eZ.authenticatedUser
							? void 0
							: eZ.authenticatedUser.id)
							? nv(eZ.authenticatedUser.id).then(
									function (e) {
										y(e.robux), E(!1);
									},
									function () {
										E(!1);
									},
								)
							: E(!1);
					}, []);
					var S = null !== m && m < d,
						P = (0, ed.useCallback)(
							function () {
								return new Promise(function (e) {
									nf(r, !0, d)
										.then(
											function (e) {
												s(e.data),
													l.success(
														t(na.renewSubscriptionSuccess) ||
															"Successfully renewed private server",
													);
											},
											function (e) {
												var r = e.data;
												if ((null == (n = r.errors) ? void 0 : n.length) > 0) {
													var n,
														i,
														a = r.errors[0];
													l.warning(
														null != (i = a.userFacingMessage) ? i : a.message,
													);
												} else
													l.warning(
														t(na.renewSubscriptionError) ||
															"Unable to renew subscription.",
													);
											},
										)
										.finally(function () {
											e();
										});
								});
							},
							[r, d, s, t, l],
						);
					return (0, et.jsxs)(ed.Fragment, {
						children: [
							n &&
								(0, et.jsx)("div", {
									className: "rbx-private-server-subscription-alert text-alert",
									children: (0, et.jsx)("span", {
										className: "rbx-private-server-subscription-alert-text",
										children: t(na.renewalCanceledText) || "Renewal Canceled",
									}),
								}),
							i &&
								(0, et.jsxs)("div", {
									className: "rbx-private-server-insufficient-funds text-alert",
									children: [
										(0, et.jsx)("span", { className: "icon-remove" }),
										t(na.insufficientFunds),
									],
								}),
							S &&
								!i &&
								(0, et.jsxs)("div", {
									className: "rbx-private-server-subscription-alert text-alert",
									children: [
										(0, et.jsx)("span", { className: "icon-remove" }),
										t(na.headingInsufficientFunds),
									],
								}),
							a &&
								(0, et.jsxs)("div", {
									className: "rbx-private-server-inactive",
									children: [
										(0, et.jsx)("span", { className: "icon-turn-off" }),
										t(na.inactiveServerText),
									],
								}),
							o &&
								(0, et.jsx)(ii, {
									placeName: c,
									creatorName: p,
									price: d,
									renewPrivateServer: P,
									isLoading: u,
									isDisabled: g || S,
								}),
						],
					});
				}
				ia.propTypes = {
					translate: nm().func.isRequired,
					privateServerId: nm().number.isRequired,
					isPaymentCancelled: nm().bool.isRequired,
					isInsufficientFunds: nm().bool.isRequired,
					isServerInactive: nm().bool.isRequired,
					canRenew: nm().bool.isRequired,
					setSubscription: nm().func.isRequired,
					isLoading: nm().bool.isRequired,
					systemFeedbackService: nm().shape({
						success: nm().func.isRequired,
						warning: nm().func.isRequired,
					}).isRequired,
					placeName: nm().string.isRequired,
					price: nm().number.isRequired,
					creatorName: nm().string.isRequired,
				};
				var io = (0, ea.withTranslations)(ia, nR),
					is = window.RobloxBadges,
					iu = function (e) {
						var t = e.ownerUserId,
							r = e.ownerName,
							n = e.ownerHasVerifiedBadge;
						return (0, et.jsxs)("div", {
							className: "rbx-private-owner",
							children: [
								(0, et.jsx)(nN.Link, {
									title: r,
									url: ne(t),
									className: "avatar avatar-card-fullbody owner-avatar",
									children: (0, et.jsx)(nO.Thumbnail2d, {
										type: nO.ThumbnailTypes.avatarHeadshot,
										size: nO.DefaultThumbnailSize,
										targetId: t,
										containerClass: "avatar-card-image",
									}),
								}),
								(0, et.jsx)(nN.Link, {
									url: ne(t),
									className: "text-name text-overflow",
									children: (0, et.jsx)(is.VerifiedBadgeStringContainer, {
										size: is.BadgeSizes.CAPTIONHEADER,
										showVerifiedBadge: n,
										text: r,
									}),
								}),
							],
						});
					},
					il = function (e) {
						var t = e.translate,
							r = e.players,
							n = (0, ed.useMemo)(
								function () {
									return r.filter(function (e) {
										return null !== e.id && e.id !== eZ.authenticatedUser.id;
									});
								},
								[r],
							),
							i = function (e) {
								return void 0 === e
									? (0, et.jsx)(ed.Fragment, {})
									: (0, et.jsx)(nN.Link, {
											href: ne(e.id),
											className: "text-name",
											children: e.displayName,
										});
							},
							a = (0, ed.useMemo)(
								function () {
									if (0 === n.length) return "";
									var e = (0, ie.renderToString)(i(n[0]));
									if (1 === n.length)
										return (
											t(na.friendInServerLabel, { friend: e }) ||
											"Friend in this server: ".concat(e)
										);
									var r = (0, ie.renderToString)(i(n[1]));
									if (2 === n.length)
										return (
											t(na.twoFriendsInServerLabel, {
												firstFriend: e,
												secondFriend: r,
											}) ||
											"Friends in this server: ".concat(e, " and ").concat(r)
										);
									var a = n.length - 2;
									return t(na.manyFriendsInServerLabel, {
										firstFriend: e,
										secondFriend: r,
										numOtherFriends: a,
									});
								},
								[n, t],
							);
						return 0 === n.length
							? (0, et.jsx)(ed.Fragment, {})
							: (0, et.jsx)("div", {
									className: "text friends-in-server-label",
									"aria-label": a.replace(/<[^>]*>/g, ""),
									dangerouslySetInnerHTML: { __html: a },
								});
					},
					ic = {
						Neutral: "bg-shift-200",
						Standard: "bg-shift-200",
						Contrast: "bg-system-contrast",
						Emphasis: "bg-system-emphasis",
						Success: "bg-[rgb(from_var(--color-system-success)_r_g_b_/_0.2)]",
						Warning: "bg-[rgb(from_var(--color-system-warning)_r_g_b_/_0.2)]",
						Alert: "bg-[rgb(from_var(--color-system-alert)_r_g_b_/_0.2)]",
						OverMediaLight: "bg-[var(--light-mode-over-media-0)]",
						OverMedia: "bg-over-media-0",
					},
					id = {
						Neutral: "content-emphasis",
						Standard: "content-emphasis",
						Contrast: "content-inverse-emphasis",
						Emphasis: "content-[var(--dark-mode-content-emphasis)]",
						Success: "content-emphasis",
						Warning: "content-emphasis",
						Alert: "content-emphasis",
						OverMediaLight: "content-[var(--light-mode-content-emphasis)]",
						OverMedia: "content-emphasis",
					},
					ip = {
						Neutral: "content-emphasis",
						Standard: "content-emphasis",
						Contrast: "content-inverse-emphasis",
						Emphasis: "content-[var(--dark-mode-content-emphasis)]",
						Success: "content-system-success",
						Warning: "content-system-warning",
						Alert: "content-system-alert",
						OverMediaLight: "content-[var(--light-mode-content-emphasis)]",
						OverMedia: "content-emphasis",
					},
					iv = {
						Neutral: "stroke-none",
						Standard: "stroke-none",
						Contrast: "stroke-none",
						Emphasis: "stroke-none",
						Success: "stroke-none",
						Warning: "stroke-none",
						Alert: "stroke-none",
						OverMediaLight: "stroke-none",
						OverMedia: "stroke-none",
					},
					ih = { Small: "height-600", XSmall: "height-400" },
					im = { Small: "padding-x-small", XSmall: "padding-x-xsmall" },
					iy = { Small: "width-600", XSmall: "width-400" },
					ib = { Small: "text-label-small", XSmall: "text-caption-small" },
					ig = { Small: "padding-y-xsmall", XSmall: "padding-y-none" },
					iE = { Small: "XSmall", XSmall: "XSmall" },
					iS = { Pill: "radius-circle", Box: "radius-small" },
					iP = ep().forwardRef(function (e, t) {
						var r = eT([e, t]),
							n = r[0],
							i = r.slice(1),
							a = n.className,
							o = n.label,
							s = n.variant,
							u = void 0 === s ? "Standard" : s,
							l = n.icon,
							c = n.iconPosition,
							d = void 0 === c ? "Leading" : c,
							p = n.size,
							f = void 0 === p ? "Small" : p,
							v = n.shape,
							h = ew(n, [
								"className",
								"label",
								"variant",
								"icon",
								"iconPosition",
								"size",
								"shape",
							]),
							m = ec(i, 1)[0],
							y = l && !o,
							b = "padding-x-xxsmall";
						l &&
							(b =
								"Leading" === d
									? "padding-right-xxsmall"
									: "padding-left-xxsmall");
						var g =
							l &&
							ep().createElement(eL, {
								name: l,
								size: iE[f],
								className: ip[u],
							});
						return ep().createElement(
							"div",
							eP(eS({ ref: m }, h), {
								className: eI(
									"foundation-web-badge flex items-center select-none gap-[var(--size-150)]",
									iS[void 0 === v ? "Pill" : v],
									ih[f],
									y
										? [iy[f], "justify-center"]
										: ["width-[fit-content]", im[f]],
									ic[u],
									id[u],
									iv[u],
									a,
								),
							}),
							"Leading" === d && g,
							o &&
								ep().createElement(
									"span",
									{
										className: eI(
											"text-no-wrap text-truncate-split",
											ib[f],
											ig[f],
											b,
											id[u],
										),
									},
									o,
								),
							"Trailing" === d && g,
						);
					});
				iP.displayName = "Badge";
				var iw = {
						Low: {
							icon: "icon-filled-wifi-signal-good",
							tooltipResource: na.pingSignalLowTooltip,
							defaultTooltip: "Connection (Ping) Strength",
						},
						Medium: {
							icon: "icon-filled-wifi-signal-fair",
							tooltipResource: na.pingSignalMediumTooltip,
							defaultTooltip: "Connection (Ping) Strength",
						},
						High: {
							icon: "icon-filled-wifi-signal-poor",
							tooltipResource: na.pingSignalHighTooltip,
							defaultTooltip: "Connection (Ping) Strength",
						},
					},
					ix = {
						icon: "icon-filled-language-characters",
						tooltipResource: na.languageMatchTooltip,
						defaultTooltip: "Players with Language Match",
					},
					iT = {
						icon: "icon-filled-two-people",
						tooltipResource: na.friendsInServerTooltip,
						defaultTooltip: "Friends in Game",
					},
					i_ = function (e) {
						var t = e.pingSignalLevel,
							r = e.languageMatchCount,
							n = e.friendCount,
							i = e.showPing,
							a = e.showLanguage,
							o = e.showFriends,
							s = [];
						return (
							i &&
								("Low" === t || "Medium" === t || "High" === t) &&
								s.push("Ping.".concat(t)),
							a && null != r && r > 0 && s.push("LanguageMatch"),
							o && null != n && n > 0 && s.push("Friends"),
							s
						);
					};
				function iI(e) {
					var t = e.badge,
						r = e.id,
						n = e.translate,
						i = e.label;
					return (0, et.jsx)(nN.Tooltip, {
						id: r,
						placement: "top",
						content: n(t.tooltipResource) || t.defaultTooltip,
						containerClassName: "server-meta-badge-tip",
						children: (0, et.jsx)(iP, {
							variant: "Neutral",
							size: "Small",
							icon: t.icon,
							label: i,
						}),
					});
				}
				var iC = function (e) {
						var t = e.idPrefix,
							r = e.icons,
							n = e.languageMatchCount,
							i = e.friendCount,
							a = e.translate;
						return (0, et.jsx)("div", {
							className: "server-meta-icons",
							children: r.map(function (e) {
								if (e.startsWith("Ping.")) {
									var r = e.split(".")[1];
									return (0, et.jsx)(
										iI,
										{
											badge: iw[r],
											id: "".concat(t, "-ping-tooltip"),
											translate: a,
										},
										e,
									);
								}
								return "LanguageMatch" === e
									? (0, et.jsx)(
											iI,
											{
												badge: ix,
												id: "".concat(t, "-language-tooltip"),
												translate: a,
												label: String(n),
											},
											e,
										)
									: (0, et.jsx)(
											iI,
											{
												badge: iT,
												id: "".concat(t, "-friends-tooltip"),
												translate: a,
												label: String(i),
											},
											e,
										);
							}),
						});
					},
					iR = function (e) {
						var t,
							r,
							n,
							i = e.position,
							a = e.sortOption,
							o = e.displayedIcons,
							s = void 0 === o ? [] : o,
							u = e.metadata,
							l = void 0 === u ? {} : u;
						return {
							position: i,
							sortOption: void 0 === a ? "NotDisplayed" : a,
							serverCardIconContext: s.length > 0 ? s.join("+") : "0",
							pingSignalLevel: null != (t = l.pingSignalLevel) ? t : void 0,
							languageMatchCount:
								null != (r = l.languageMatchCount) ? r : void 0,
							friendCount: null != (n = l.friendCount) ? n : void 0,
						};
					};
				function iA(e) {
					var t = e.maxPlayerCount,
						r = e.currentPlayerCount;
					if (!t) return (0, et.jsx)(ed.Fragment, {});
					var n = Math.round((r / t) * 100);
					return (0, et.jsx)("div", {
						className: "server-player-count-gauge border",
						children: (0, et.jsx)("div", {
							className: "gauge-inner-bar border",
							style: { width: "".concat(n, "%") },
						}),
					});
				}
				function iN(e) {
					var t = e.player;
					return (0, et.jsx)(
						"span",
						{
							className: "avatar avatar-headshot-md player-avatar",
							children:
								null == t.id
									? (0, et.jsx)(nO.Thumbnail2d, {
											type: nO.ThumbnailTypes.avatarHeadshot,
											token: t.playerToken,
											containerClass: "avatar-card-image",
										})
									: (0, et.jsx)(nN.Link, {
											className: "avatar-card-link",
											href: ne(t.id),
											children: (0, et.jsx)(nO.Thumbnail2d, {
												type: nO.ThumbnailTypes.avatarHeadshot,
												targetId: t.id,
												containerClass: "avatar-card-image",
												altName: t.displayName,
											}),
										}),
						},
						t.playerToken,
					);
				}
				function iU(e) {
					var t,
						r = e.id,
						n = e.translate,
						i = e.cssKey,
						a = e.serverListType,
						o = e.placeId,
						s = e.gameServerStatus,
						u = e.canManagePlace,
						l = e.name,
						c = e.vipServerId,
						d = e.vipServerSubscription,
						p = e.accessCode,
						f = e.owner,
						v = e.players,
						h = e.pingSignalLevel,
						m = e.languageMatchCount,
						y = e.friendCount,
						b = e.isServerCardPingIconEnabled,
						g = e.isServerCardLanguageIconEnabled,
						E = e.isServerCardFriendsIconEnabled,
						S = e.onShutdownServerSuccess,
						P = e.systemFeedbackService,
						w = e.isLoading,
						x = e.setIsLoading,
						T = e.maxPlayers,
						_ = e.currentPlayersCount,
						I = e.privateServerNewJoinsDisallowed,
						C = e.placeName,
						R = e.price,
						A = e.creatorName,
						N = e.universeId,
						U = e.position,
						L = void 0 === U ? -1 : U,
						O = e.sortOption,
						k = ec((0, ed.useState)(d), 2),
						M = k[0],
						j = k[1],
						D = (null == f ? void 0 : f.id) === eZ.authenticatedUser.id,
						B = !!c,
						F = a === nr.public.key || a === nr.friend.key,
						G = B && !p;
					(0, ed.useEffect)(
						function () {
							j(d);
						},
						[d],
					);
					var H = null == v ? void 0 : v.slice(0, 5),
						W = c > 0,
						V = W && D,
						q = null !== r,
						z = q && ((!W && u) || V),
						X = _ - H.length > 0 && "+".concat(_ - H.length),
						K = q ? r.substring(9, 18) : "",
						Y = n(na.serverIdText, { serverId: K }) || "ID: ".concat(K),
						J = B
							? []
							: i_({
									pingSignalLevel: h,
									languageMatchCount: m,
									friendCount: y,
									showPing: b,
									showLanguage: g,
									showFriends: E,
								}),
						Z = F
							? iR({
									position: L,
									sortOption: void 0 === O ? "NotDisplayed" : O,
									displayedIcons: J,
									metadata: {
										pingSignalLevel: h,
										languageMatchCount: m,
										friendCount: y,
									},
								})
							: void 0;
					return (0, et.jsx)("li", {
						className: "rbx-".concat(
							i,
							"game-server-item col-md-3 col-sm-4 col-xs-6",
						),
						children: (0, et.jsxs)("div", {
							className: "card-item card-item-".concat(i, "server"),
							children: [
								(0, et.jsxs)("div", {
									className: "player-thumbnails-container",
									children: [
										H.map(function (e) {
											return (0, et.jsx)(iN, { player: e }, e.playerToken);
										}),
										!!X &&
											(0, et.jsx)("span", {
												className:
													"avatar avatar-headshot-md player-avatar hidden-players-placeholder",
												children: X,
											}),
									],
								}),
								(0, et.jsxs)("div", {
									className: nL()(
										"rbx-".concat(i, "game-server-details"),
										"game-server-details",
										{ "border-right": a === nr.Vip.key },
									),
									children: [
										(!!l || !!(V || z)) &&
											(0, et.jsxs)("div", {
												className: "section-header",
												children: [
													l &&
														(0, et.jsx)("span", {
															className: "font-bold",
															children: l,
														}),
													(0, et.jsx)(n9, {
														className: "link-menu rbx-".concat(
															i,
															"game-server-menu",
														),
														translate: n,
														placeId: o,
														gameId: r,
														vipServerId: c,
														isOwner: D,
														canManagePlace: u,
														shutdownServer: function () {
															w && P.warning(n(na.shutdownServerError)),
																x(!0),
																nc(o, r, c)
																	.then(
																		function () {
																			P.success(n(na.shutdownServerSuccess)),
																				S();
																		},
																		function () {
																			P.warning(n(na.shutdownServerError));
																		},
																	)
																	.finally(function () {
																		x(!1);
																	});
														},
														subscription: M,
														setSubscription: j,
														isLoading: w,
														systemFeedbackService: P,
														universeId: N,
													}),
												],
											}),
										B &&
											(0, et.jsx)(iu, {
												ownerUserId: f.id,
												ownerName: f.displayName,
												ownerHasVerifiedBadge: f.hasVerifiedBadge,
											}),
										(0, et.jsx)("div", {
											className: "text-info rbx-game-status rbx-".concat(
												i,
												"game-server-status text-overflow",
											),
											children: s,
										}),
										(0, et.jsx)(iA, {
											maxPlayerCount: T,
											currentPlayerCount: _,
										}),
										J.length > 0 &&
											(0, et.jsx)(iC, {
												idPrefix: ""
													.concat(a, "-server-")
													.concat(null != (t = null != r ? r : c) ? t : L),
												icons: J,
												languageMatchCount: m,
												friendCount: y,
												translate: n,
											}),
										a === nr.friend.key &&
											(0, et.jsx)(il, { translate: n, players: v }),
										B &&
											(0, et.jsx)(io, {
												privateServerId: c,
												isPaymentCancelled:
													!(null == M ? void 0 : M.active) &&
													(null == M ? void 0 : M.price) > 0,
												isInsufficientFunds:
													null == M ? void 0 : M.hasInsufficientFunds,
												isServerInactive: G,
												canRenew:
													(null == M ? void 0 : M.canRenew) &&
													!(null == M ? void 0 : M.active),
												setSubscription: j,
												isLoading: w,
												systemFeedbackService: P,
												placeName: C,
												price: R,
												creatorName: A,
											}),
										!G &&
											!(null == M ? void 0 : M.isExpired) &&
											(0, et.jsx)("span", {
												"data-placeid": o,
												children: (0, et.jsx)(nN.Button, {
													className:
														"btn-full-width btn-control-xs rbx-".concat(
															i,
															"game-server-join game-server-join-btn",
														),
													onClick:
														I && 0 === _
															? function () {
																	P.warning(n(na.atCapacityError));
																}
															: n8(
																	o,
																	{ instanceId: r, accessCode: p },
																	a,
																	v,
																	D,
																	N,
																	Z,
																),
													isDisabled: w,
													children: n(na.joinServerText),
												}),
											}),
										a === nr.public.key &&
											(0, et.jsx)("div", {
												className: "server-id-text text-info xsmall",
												children: Y,
											}),
									],
								}),
							],
						}),
					});
				}
				(iU.defaultProps = {
					id: null,
					cssKey: "",
					canManagePlace: !1,
					name: "",
					vipServerId: 0,
					accessCode: "",
					owner: void 0,
					vipServerSubscription: void 0,
					players: [],
					pingSignalLevel: null,
					languageMatchCount: null,
					friendCount: null,
					isServerCardPingIconEnabled: !1,
					isServerCardLanguageIconEnabled: !1,
					isServerCardFriendsIconEnabled: !1,
					maxPlayers: 0,
					currentPlayersCount: 0,
					privateServerNewJoinsDisallowed: !1,
					position: -1,
					sortOption: "NotDisplayed",
				}),
					(iU.propTypes = {
						id: nm().string,
						translate: nm().func.isRequired,
						cssKey: nm().string,
						serverListType: nm().string.isRequired,
						placeId: nm().number.isRequired,
						name: nm().string,
						vipServerId: nm().number,
						maxPlayers: nm().number,
						currentPlayersCount: nm().number,
						vipServerSubscription: {
							canRenew: nm().bool.isRequired,
							active: nm().bool.isRequired,
							hasInsufficientFunds: nm().bool.isRequired,
							price: nm().number.isRequired,
							expired: nm().bool.isRequired,
						},
						accessCode: nm().string,
						gameServerStatus: nm().string.isRequired,
						canManagePlace: nm().bool,
						owner: {
							id: nm().number.isRequired,
							name: nm().string.isRequired,
							displayName: nm().string.isRequired,
							hasVerifiedBadge: nm().bool.isRequired,
						},
						players: nm().arrayOf(nm().any),
						pingSignalLevel: nm().oneOf(["Low", "Medium", "High", null]),
						languageMatchCount: nm().number,
						friendCount: nm().number,
						isServerCardPingIconEnabled: nm().bool,
						isServerCardLanguageIconEnabled: nm().bool,
						isServerCardFriendsIconEnabled: nm().bool,
						onShutdownServerSuccess: nm().func.isRequired,
						isLoading: nm().bool.isRequired,
						setIsLoading: nm().func.isRequired,
						systemFeedbackService: nm().shape({
							success: nm().func.isRequired,
							warning: nm().func.isRequired,
						}).isRequired,
						privateServerNewJoinsDisallowed: nm().bool,
						placeName: nm().string.isRequired,
						price: nm().number.isRequired,
						creatorName: nm().string.isRequired,
						universeId: nm().number.isRequired,
						position: nm().number,
						sortOption: nm().string,
					});
				var iL = "Desc",
					iO = "Asc",
					ik =
						(eE((M = {}), nn.occupancyDesc, iL),
						eE(M, nn.occupancyAsc, iO),
						eE(M, nn.recommended, iL),
						eE(M, nn.bestLatency, iL),
						M),
					iM = (0, ea.withTranslations)(function (e) {
						var t,
							r = e.translate,
							n = e.options,
							i = e.setOptions,
							a = e.isLoading,
							o = void 0 !== a && a,
							s = e.isAuthenticated,
							u = void 0 !== s && s,
							l = function (e) {
								var t;
								(0, nk.sendEventWithTarget)(
									"serverListOptionsInteraction",
									"sortSelect",
									{ pid: null != (t = n5()) ? t : void 0, sort: e },
									nk.targetTypes.WWW,
								);
							};
						return (0, et.jsxs)("div", {
							className: "server-list-options",
							children: [
								(0, et.jsxs)("div", {
									className: "select-group",
									children: [
										(0, et.jsx)("label", {
											className: "select-label text-label",
											htmlFor: "sort-select",
											children: r(na.sortByLabel) || "Sort by",
										}),
										(0, et.jsxs)("div", {
											className: "rbx-select-group select-group",
											children: [
												(0, et.jsxs)("select", {
													onChange: function (e) {
														var t = e.currentTarget.value;
														l(t),
															i(function (e) {
																var r;
																return eP(eS({}, e), {
																	orderBy: t,
																	sortOrder:
																		null != (r = ik[t]) ? r : e.sortOrder,
																});
															});
													},
													onFocus: function () {
														var e;
														(0, nk.sendEventWithTarget)(
															"serverListOptionsInteraction",
															"sortDropdown",
															{ pid: null != (e = n5()) ? e : void 0 },
															nk.targetTypes.WWW,
														);
													},
													disabled: o,
													value: null != (t = n.orderBy) ? t : nn.recommended,
													id: "sort-select",
													"data-testid": "sort-select",
													className: "input-field rbx-select select-option",
													children: [
														u &&
															(0, et.jsx)("option", {
																value: nn.recommended,
																children:
																	r(na.recommendedForYou) ||
																	"Recommended for you",
															}),
														u &&
															(0, et.jsx)("option", {
																value: nn.bestLatency,
																children: r(na.bestLatency) || "Best latency",
															}),
														(0, et.jsx)("option", {
															value: nn.occupancyDesc,
															children:
																r(na.occupancyDescending) ||
																"Occupancy descending",
														}),
														(0, et.jsx)("option", {
															value: nn.occupancyAsc,
															children:
																r(na.occupancyAscending) ||
																"Occupancy ascending",
														}),
													],
												}),
												(0, et.jsx)("span", {
													className: "icon-arrow icon-down-16x16",
												}),
											],
										}),
									],
								}),
								(0, et.jsxs)("div", {
									className: "checkbox",
									children: [
										(0, et.jsx)("input", {
											onChange: function (e) {
												var t;
												(0, nk.sendEventWithTarget)(
													"serverListOptionsInteraction",
													"filterSelect",
													{
														pid: null != (t = n5()) ? t : void 0,
														checked: e.currentTarget.checked,
													},
													nk.targetTypes.WWW,
												),
													i(function (t) {
														return eP(eS({}, t), {
															excludeFullGames: e.currentTarget.checked,
														});
													});
											},
											disabled: o,
											type: "checkbox",
											id: "filter-checkbox",
											"data-testid": "filter-checkbox",
											checked: n.excludeFullGames,
										}),
										(0, et.jsx)("label", {
											className: "checkbox-label text-label",
											htmlFor: "filter-checkbox",
											children: r(na.hideFullServers) || "Hide Full Servers",
										}),
									],
								}),
							],
						});
					}, nR),
					ij = ec((0, nN.createSystemFeedback)(), 2),
					iD = ij[0],
					iB = ij[1];
				function iF(e) {
					var t,
						r = e.gameInstances,
						n = e.handleGameInstanceShutdownAtIndex,
						i = e.headerTitle,
						a = e.isLoading,
						o = e.loadMoreGameInstances,
						s = e.loadingError,
						u = e.placeId,
						l = e.refreshGameInstances,
						c = e.setIsLoading,
						d = e.showLoadMoreButton,
						p = e.translate,
						f = e.type,
						v = e.userCanManagePlace,
						h = e.privateServerNewJoinsDisallowed,
						m = e.placeName,
						y = e.price,
						b = e.creatorName,
						g = e.universeId,
						E = e.isAuthenticated,
						S = void 0 !== E && E,
						P = e.isServerCardPingIconEnabled,
						w = void 0 !== P && P,
						x = e.isServerCardLanguageIconEnabled,
						T = void 0 !== x && x,
						_ = e.isServerCardFriendsIconEnabled,
						I = void 0 !== _ && _,
						C = e.deferFetch,
						R = void 0 !== C && C,
						A = "".concat(f, "-"),
						N = 0 === r.length,
						U = "card-list rbx-".concat(A, "game-server-item-container"),
						L = "rbx-".concat(A, "running-games-footer"),
						O = "rbx-".concat(A, "running-games"),
						k = "rbx-".concat(A, "game-server-item-container"),
						M = f === nr.public.key,
						j = (0, ed.useMemo)(
							function () {
								var e = r.length % 4;
								return e > 0 && d ? r.slice(0, -1 * e) : r;
							},
							[r, d],
						),
						D = ec(
							(0, ed.useState)(function () {
								return M
									? eP(eS({}, ni), {
											orderBy: S ? nn.recommended : nn.occupancyDesc,
											excludeFullGames: !0,
										})
									: ni;
							}),
							2,
						),
						B = D[0],
						F = D[1],
						G = M && null != (t = B.orderBy) ? t : "NotDisplayed";
					(0, ed.useEffect)(
						function () {
							R || null == l || l(B);
						},
						[B, R],
					);
					var H = a || R;
					return (0, et.jsxs)(ed.Fragment, {
						children: [
							(0, et.jsx)(iD, {}),
							(0, et.jsxs)("div", {
								id: O,
								className: "stack server-list-section",
								"data-placeid": u,
								"data-showshutdown": !0,
								children: [
									i &&
										(0, et.jsxs)("div", {
											className: "container-header",
											children: [
												(0, et.jsxs)("div", {
													className: "server-list-container-header",
													children: [
														(0, et.jsx)("h2", {
															className: "server-list-header",
															children: i,
														}),
														(0, et.jsx)(nN.Button, {
															className:
																"btn-more rbx-refresh refresh-link-icon",
															isDisabled: H,
															onClick: function () {
																return l(B);
															},
															size: nN.Button.sizes.extraSmall,
															variant: nN.Button.variants.control,
															children:
																p(na.privateServerRefreshText) || "Refresh",
														}),
													],
												}),
												M &&
													(0, et.jsx)(iM, {
														isLoading: a,
														options: B,
														setOptions: F,
														translate: p,
														isAuthenticated: S,
													}),
											],
										}),
									N
										? (0, et.jsx)("div", {
												className:
													"section-content-off empty-game-instances-container",
												children: H
													? (0, et.jsx)(nN.Loading, {})
													: (0, et.jsx)("p", {
															className: "no-servers-message",
															children: s
																? p(na.loadServersError) ||
																	"Unable to load servers."
																: p(na.noServersFoundText),
														}),
											})
										: (0, et.jsxs)(ed.Fragment, {
												children: [
													(0, et.jsx)("ul", {
														id: k,
														className: U,
														children: j.map(function (e, t) {
															var r = e.accessCode,
																i = e.id,
																o = e.maxPlayers,
																s = e.name,
																l = e.owner,
																d = e.players,
																E = e.playing,
																S = e.languageMatchCount,
																P = e.pingSignalLevel,
																x = e.friendCount,
																_ = e.vipServerId,
																C = e.vipServerSubscription,
																R = E || d.length;
															return (0, et.jsx)(
																iU,
																{
																	accessCode: r,
																	canManagePlace: v,
																	cssKey: A,
																	currentPlayersCount: R,
																	gameServerStatus: p(na.playerCountText, {
																		currentPlayers: R,
																		maximumAllowedPlayers: o,
																	}),
																	id: i,
																	isLoading: a,
																	maxPlayers: o,
																	name: s,
																	onShutdownServerSuccess: function () {
																		n(t);
																	},
																	owner: l,
																	placeId: u,
																	players: d,
																	languageMatchCount: S,
																	pingSignalLevel: P,
																	friendCount: x,
																	isServerCardPingIconEnabled: w,
																	isServerCardLanguageIconEnabled: T,
																	isServerCardFriendsIconEnabled: I,
																	serverListType: f,
																	setIsLoading: c,
																	systemFeedbackService: iB,
																	translate: p,
																	vipServerId: _,
																	vipServerSubscription: C,
																	privateServerNewJoinsDisallowed: h,
																	placeName: m,
																	price: y,
																	creatorName: b,
																	universeId: g,
																	position: t,
																	sortOption: G,
																},
																_,
															);
														}),
													}),
													(0, et.jsx)("div", {
														className: L,
														children:
															d &&
															(0, et.jsx)(nN.Button, {
																className: "rbx-running-games-load-more",
																isDisabled: H,
																onClick: function () {
																	return o(B);
																},
																type: "button",
																variant: nN.Button.variants.control,
																width: nN.Button.widths.full,
																children: p(na.loadMoreButtonText),
															}),
													}),
												],
											}),
								],
							}),
						],
					});
				}
				(iF.defaultProps = {
					showLoadMoreButton: !1,
					loadMoreButtonText: "",
					headerTitle: "",
					gameInstances: [],
					privateServerNewJoinsDisallowed: !1,
					isAuthenticated: !1,
					isServerCardPingIconEnabled: !1,
					isServerCardLanguageIconEnabled: !1,
					isServerCardFriendsIconEnabled: !1,
					deferFetch: !1,
				}),
					(iF.propTypes = {
						translate: nm().func.isRequired,
						type: nm().string.isRequired,
						placeId: nm().number.isRequired,
						headerTitle: nm().string,
						loadMoreGameInstances: nm().func.isRequired,
						showLoadMoreButton: nm().bool,
						loadMoreButtonText: nm().string,
						gameInstances: nm().arrayOf(nm().any),
						refreshGameInstances: nm().func.isRequired,
						handleGameInstanceShutdownAtIndex: nm().func.isRequired,
						userCanManagePlace: nm().bool.isRequired,
						isLoading: nm().bool.isRequired,
						setIsLoading: nm().func.isRequired,
						loadingError: nm().bool.isRequired,
						privateServerNewJoinsDisallowed: nm().bool,
						isAuthenticated: nm().bool,
						placeName: nm().string.isRequired,
						price: nm().number.isRequired,
						creatorName: nm().string.isRequired,
						universeId: nm().number.isRequired,
						isServerCardPingIconEnabled: nm().bool,
						isServerCardLanguageIconEnabled: nm().bool,
						isServerCardFriendsIconEnabled: nm().bool,
						deferFetch: nm().bool,
					});
				var iG = (0, ea.withTranslations)(iF, nR),
					iH = nm().shape({
						canCreateServer: nm().bool.isRequired,
						placeId: nm().number.isRequired,
						placeName: nm().string.isRequired,
						price: nm().number.isRequired,
						privateServerProductId: nm().number.isRequired,
						privateServerLimit: nm().number.isRequired,
						sellerId: nm().number.isRequired,
						sellerName: nm().string.isRequired,
						universeId: nm().number.isRequired,
						userCanManagePlace: nm().bool.isRequired,
						preopenCreatePrivateGame: nm().bool.isRequired,
					});
				function iW(e) {
					var t = e.type,
						r = e.translate,
						n = e.headerTitleResource,
						i = e.getGameServers,
						a = e.serverListMetadata,
						o = e.isAuthenticated,
						s = a.placeId,
						u = a.placeName,
						l = a.price,
						c = a.sellerName,
						d = a.universeId,
						p = a.userCanManagePlace,
						f = r3(),
						v = f.isServerCardPingIconEnabled,
						h = f.isServerCardLanguageIconEnabled,
						m = f.isServerCardFriendsIconEnabled,
						y = f.isFriendsServerListV2Enabled,
						b = f.isLoading,
						g = t === nr.friend.key,
						E = nC(g ? (y ? nu : ns) : i, !1, s),
						S = E.servers,
						P = E.loadMoreServers,
						w = E.refreshServers,
						x = E.removeServerAtIndex,
						T = E.hasNext,
						_ = E.isBusy,
						I = E.setIsBusy,
						C = E.hasError;
					return (0, et.jsx)(iG, {
						type: t,
						placeId: s,
						gameInstances: S,
						headerTitle: r(n),
						showLoadMoreButton: T,
						loadMoreGameInstances: P,
						refreshGameInstances: w,
						handleGameInstanceShutdownAtIndex: x,
						userCanManagePlace: p,
						isLoading: _,
						setIsLoading: I,
						loadingError: C,
						placeName: u,
						price: l,
						creatorName: c,
						universeId: d,
						isAuthenticated: void 0 !== o && o,
						isServerCardPingIconEnabled: v,
						isServerCardLanguageIconEnabled: h,
						isServerCardFriendsIconEnabled: m,
						deferFetch: g && b,
					});
				}
				iW.propTypes = {
					type: nm().string.isRequired,
					translate: nm().func.isRequired,
					headerTitleResource: nm().string.isRequired,
					getGameServers: nm().func.isRequired,
					serverListMetadata: iH.isRequired,
					isAuthenticated: nm().bool,
				};
				var iV = (0, ea.withTranslations)(iW, nR),
					iq = function (e) {
						var t = e.upsellText,
							r = e.subscribeText,
							n = e.onOpenSheet;
						return (0, et.jsxs)("div", {
							className:
								"gap-small stroke-standard stroke-default radius-medium padding-y-xsmall padding-x-medium text-body-medium width-full clip flex items-center justify-between",
							children: [
								(0, et.jsxs)("div", {
									className: "gap-small grow-1 min-width-0 flex items-center",
									children: [
										(0, et.jsx)(eL, {
											name: "icon-regular-roblox-plus",
											size: "Medium",
										}),
										(0, et.jsx)("span", {
											className: "content-default",
											children: t,
										}),
									],
								}),
								(0, et.jsx)(eY, {
									className: "shrink-0",
									size: "Small",
									variant: "Link",
									onClick: n,
									children: r,
								}),
							],
						});
					},
					iz = window.Roblox,
					iX = null,
					iK = "roblox_ps_upsell_checkout_pending";
				function iY() {
					return (
						null != j ||
							(j = "".concat(
								e1().apiGatewayUrl.replace(/\/$/, ""),
								"/experience-signals-ingest/public",
							)),
						j
					);
				}
				var iJ = function () {},
					iZ = function (e, t) {
						return (e << 3) | t;
					},
					iQ = iZ(1, 2),
					i$ = iZ(2, 2),
					i0 = iZ(5, 2),
					i1 = iZ(6, 2),
					i2 = iZ(8, 2),
					i4 = iZ(1, 2),
					i3 = iZ(2, 1),
					i5 = iZ(3, 0),
					i6 = iZ(5, 2);
				iZ(1, 2), iZ(2, 1), iZ(3, 0), iZ(4, 2), iZ(5, 2), iZ(6, 0), iZ(8, 2);
				var i8 = iZ(4, 0),
					i7 = iZ(6, 2),
					i9 = iZ(7, 2);
				iZ(1, 0), iZ(2, 2);
				var ae = iZ(1, 2),
					at = iZ(2, 2),
					ar = iZ(1, 2);
				iZ(1, 2), iZ(2, 2), iZ(1, 2);
				var an = new TextEncoder(),
					ai = (function () {
						function e() {
							ng(this, e), eE(this, "buf", []);
						}
						return (
							nS(e, [
								{
									key: "writeVarint",
									value: function (e) {
										if (
											"number" == typeof e &&
											Number.isInteger((t = Math.trunc(e))) &&
											t >= -0x8000000000000000 &&
											t < 0xffffffffffffffff
										)
											return void this.writeNumberVarint(Math.trunc(e));
										var t,
											r =
												(void 0 === e ? "undefined" : (0, e_._)(e)) === "bigint"
													? e
													: BigInt(Math.trunc(e));
										for (
											r < BigInt(0) && (r += BigInt(1) << BigInt(64));
											r > BigInt(127);
										)
											this.buf.push(128 | Number(r & BigInt(127))),
												(r >>= BigInt(7));
										this.buf.push(Number(r));
									},
								},
								{
									key: "writeNumberVarint",
									value: function (e) {
										for (
											var t = ((e % 0x100000000) + 0x100000000) % 0x100000000,
												r =
													(Math.floor(e / 0x100000000) + 0x100000000) %
													0x100000000;
											r > 0 || t > 127;
										)
											this.buf.push((127 & t) | 128),
												(t = ((t >>> 7) | (r << 25)) >>> 0),
												(r >>>= 7);
										this.buf.push(t);
									},
								},
								{
									key: "writeString",
									value: function (e) {
										var t = an.encode(e);
										this.writeVarint(t.length);
										var r = !0,
											n = !1,
											i = void 0;
										try {
											for (
												var a, o = t[Symbol.iterator]();
												!(r = (a = o.next()).done);
												r = !0
											) {
												var s = a.value;
												this.buf.push(s);
											}
										} catch (e) {
											(n = !0), (i = e);
										} finally {
											try {
												r || null == o.return || o.return();
											} finally {
												if (n) throw i;
											}
										}
									},
								},
								{
									key: "writeBytes",
									value: function (e) {
										this.writeVarint(e.length);
										var t = !0,
											r = !1,
											n = void 0;
										try {
											for (
												var i, a = e[Symbol.iterator]();
												!(t = (i = a.next()).done);
												t = !0
											) {
												var o = i.value;
												this.buf.push(o);
											}
										} catch (e) {
											(r = !0), (n = e);
										} finally {
											try {
												t || null == a.return || a.return();
											} finally {
												if (r) throw n;
											}
										}
									},
								},
								{
									key: "writeDouble",
									value: function (e) {
										var t = new DataView(new ArrayBuffer(8));
										t.setFloat64(0, e, !0);
										for (var r = 0; r < 8; r += 1) this.buf.push(t.getUint8(r));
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
				function aa(e, t, r) {
					var n = new ai();
					return (
						n.writeVarint(iZ(1, 2)),
						n.writeString(e),
						n.writeVarint(t),
						r(n),
						n.toBytes()
					);
				}
				function ao(e) {
					var t = new ai();
					if (
						(t.writeVarint(i4),
						t.writeString(e.name),
						t.writeVarint(i3),
						t.writeDouble(e.value),
						t.writeVarint(i5),
						t.writeVarint(e.timestampMs),
						e.attributes && Object.keys(e.attributes).length > 0)
					) {
						var r = (function (e) {
							var t = new ai(),
								r = !0,
								n = !1,
								i = void 0;
							try {
								for (
									var a, o = Object.entries(e)[Symbol.iterator]();
									!(r = (a = o.next()).done);
									r = !0
								)
									!(function () {
										var e = ec(a.value, 2),
											r = e[0],
											n = e[1];
										if ("string" == typeof n) {
											var i = aa(r, iZ(2, 2), function (e) {
												e.writeString(n);
											});
											t.writeVarint(i0), t.writeBytes(i);
										} else if ("boolean" == typeof n) {
											var o = aa(r, iZ(2, 0), function (e) {
												e.writeVarint(+!!n);
											});
											t.writeVarint(i1), t.writeBytes(o);
										} else if (
											(void 0 === n ? "undefined" : (0, e_._)(n)) === "bigint"
										) {
											var s = aa(r, iZ(2, 0), function (e) {
												e.writeVarint(n);
											});
											t.writeVarint(i$), t.writeBytes(s);
										} else if ("number" == typeof n)
											if (Number.isFinite(n))
												if (
													Number.isInteger(n) &&
													n >= -0x80000000 &&
													n <= 0x7fffffff
												) {
													var u = aa(r, iZ(2, 0), function (e) {
														e.writeVarint(n);
													});
													t.writeVarint(iQ), t.writeBytes(u);
												} else if (
													Number.isInteger(n) &&
													n >= -0x8000000000000000 &&
													n < 0x8000000000000000
												) {
													var l = aa(r, iZ(2, 0), function (e) {
														e.writeVarint(n);
													});
													t.writeVarint(i$), t.writeBytes(l);
												} else {
													var c = aa(r, iZ(2, 1), function (e) {
														e.writeDouble(n);
													});
													t.writeVarint(i2), t.writeBytes(c);
												}
											else {
												var d = aa(r, iZ(2, 2), function (e) {
													e.writeString(String(n));
												});
												t.writeVarint(i0), t.writeBytes(d);
											}
									})();
							} catch (e) {
								(n = !0), (i = e);
							} finally {
								try {
									r || null == o.return || o.return();
								} finally {
									if (n) throw i;
								}
							}
							return t.toBytes();
						})(e.attributes);
						t.writeVarint(i6), t.writeBytes(r);
					}
					return t.toBytes();
				}
				function as(e, t, r) {
					var n = new ai();
					n.writeVarint(i8), n.writeVarint(r);
					var i = !0,
						a = !1,
						o = void 0;
					try {
						for (
							var s, u = e[Symbol.iterator]();
							!(i = (s = u.next()).done);
							i = !0
						) {
							var l = s.value;
							n.writeVarint(i7), n.writeBytes(l);
						}
					} catch (e) {
						(a = !0), (o = e);
					} finally {
						try {
							i || null == u.return || u.return();
						} finally {
							if (a) throw o;
						}
					}
					var c = !0,
						d = !1,
						p = void 0;
					try {
						for (
							var f, v = t[Symbol.iterator]();
							!(c = (f = v.next()).done);
							c = !0
						) {
							var h = f.value;
							n.writeVarint(i9), n.writeBytes(h);
						}
					} catch (e) {
						(d = !0), (p = e);
					} finally {
						try {
							c || null == v.return || v.return();
						} finally {
							if (d) throw p;
						}
					}
					return n.toBytes();
				}
				function au(e) {
					var t = new ai();
					t.writeVarint(ae),
						t.writeString(
							"eventstream.enginetelemetry.EngineTelemetryBatchEvent",
						),
						t.writeVarint(at),
						t.writeBytes(e);
					var r = t.toBytes(),
						n = new ai();
					return n.writeVarint(ar), n.writeBytes(r), n.toBytes();
				}
				var al = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
				function ac(e) {
					return al.test(e);
				}
				var ad = [],
					ap = !1,
					af = !1;
				function av(e, t, r) {
					try {
						!(function (e, t) {
							var r,
								n,
								i = e.map(function (e) {
									return {
										name: e.name,
										value: e.value,
										timestampMs: e.timestampMs,
										attributes: e.attributes,
									};
								}),
								a = Date.now();
							!0 === t ||
							af ||
							("u" > typeof document && "hidden" === document.visibilityState)
								? ((r = au(as(i.map(ao), [], a)).buffer),
									fetch("".concat(iY()).concat("/v1/events/single"), {
										method: "POST",
										headers: { "Content-Type": "application/x-protobuf" },
										body: r,
										credentials: "include",
										keepalive: !0,
									}).catch(iJ))
								: ((n = au(as(i.map(ao), [], a))),
									tn(function () {
										var e, t, r, i, a, o, s, u, l, c, d, p, f;
										return ti(this, function (v) {
											switch (v.label) {
												case 0:
													if ("u" < typeof CompressionStream)
														return [2, { body: n.buffer, compressed: !1 }];
													return (
														(t = (e = new CompressionStream(
															"gzip",
														)).writable.getWriter())
															.write(n)
															.catch(iJ),
														t.close().catch(iJ),
														(r = []),
														[4, (i = e.readable.getReader()).read()]
													);
												case 1:
													(a = v.sent()), (v.label = 2);
												case 2:
													if (a.done) return [3, 4];
													return r.push(a.value), [4, i.read()];
												case 3:
													return (a = v.sent()), [3, 2];
												case 4:
													(o = new Uint8Array(
														r.reduce(function (e, t) {
															return e + t.length;
														}, 0),
													)),
														(s = 0),
														(u = !0),
														(l = !1),
														(c = void 0);
													try {
														for (
															d = r[Symbol.iterator]();
															!(u = (p = d.next()).done);
															u = !0
														)
															(f = p.value), o.set(f, s), (s += f.length);
													} catch (e) {
														(l = !0), (c = e);
													} finally {
														try {
															u || null == d.return || d.return();
														} finally {
															if (l) throw c;
														}
													}
													return [2, { body: o.buffer, compressed: !0 }];
											}
										});
									})())
										.then(function (e) {
											var t = e.body,
												r = e.compressed,
												n = { "Content-Type": "application/x-protobuf" };
											return (
												r && (n["Content-Encoding"] = "gzip"),
												fetch("".concat(iY()).concat("/v1/events/single"), {
													method: "POST",
													headers: n,
													body: t,
													credentials: "include",
													keepalive: !0,
												})
											);
										})
										.catch(iJ);
						})(e, r);
					} catch (e) {
						t(e);
					}
				}
				function ah() {
					var e = !0,
						t = !1,
						r = void 0;
					try {
						for (
							var n, i = ad[Symbol.iterator]();
							!(e = (n = i.next()).done);
							e = !0
						) {
							var a = n.value,
								o = a.items,
								s = a.onFlushError,
								u = o.splice(0);
							0 !== u.length && av(u, s, !0);
						}
					} catch (e) {
						(t = !0), (r = e);
					} finally {
						try {
							e || null == i.return || i.return();
						} finally {
							if (t) throw r;
						}
					}
				}
				function am(e, t) {
					var r,
						n,
						i,
						a = Math.max(
							1,
							null != (r = null == t ? void 0 : t.batchSize) ? r : 10,
						),
						o = null != (n = null == t ? void 0 : t.batchIntervalMs) ? n : 250;
					function s(e, r) {
						if (null == t ? void 0 : t.onError)
							try {
								t.onError(e, r);
							} catch (t) {
								console.error(e, r, t);
							}
						else console.error(e, r);
					}
					if (!ac(e))
						return (
							s('@rbx/web-telemetry: invalid featureName "'.concat(e, '"'), {
								name: e,
							}),
							function () {}
						);
					function u(t) {
						s(
							"@rbx/web-telemetry: failed to send counters: ".concat(String(t)),
							{ name: e },
						);
					}
					var l = [];
					return (
						ad.push({ items: l, onFlushError: u }),
						ap ||
							("u" > typeof document &&
								document.addEventListener("visibilitychange", function () {
									"hidden" === document.visibilityState && ah();
								}),
							"u" > typeof window &&
								window.addEventListener("beforeunload", function () {
									(af = !0), ah();
								}),
							(ap = !0)),
						function (t, r, n) {
							var c = "".concat(e, "_").concat(t);
							if (
								!(function (e, t) {
									if (!ac(e)) return !1;
									if (t) {
										var r = !0,
											n = !1,
											i = void 0;
										try {
											for (
												var a, o = Object.keys(t)[Symbol.iterator]();
												!(r = (a = o.next()).done);
												r = !0
											) {
												var s = a.value;
												if (!ac(s)) return !1;
											}
										} catch (e) {
											(n = !0), (i = e);
										} finally {
											try {
												r || null == o.return || o.return();
											} finally {
												if (n) throw i;
											}
										}
									}
									return !0;
								})(c, r)
							)
								return void s(
									"@rbx/web-telemetry: invalid event name or attribute key",
									{ name: t, attributes: r },
								);
							var d = null != n ? n : 1;
							if (!Number.isFinite(d))
								return void s(
									"@rbx/web-telemetry: value must be a finite number",
									{ name: t, attributes: r },
								);
							var p = r && Object.keys(r).length > 0 ? r : void 0;
							l.push({
								name: c,
								attributes: p,
								value: d,
								timestampMs: Date.now(),
							}),
								l.length >= a
									? (void 0 !== i && (clearTimeout(i), (i = void 0)),
										av(l.splice(0, a), u))
									: void 0 === i &&
										(i = setTimeout(function () {
											for (i = void 0; l.length > 0; ) av(l.splice(0, a), u);
										}, o));
						}
					);
				}
				var ay = am("SubscriptionsCommon"),
					ab = function (e, t) {
						return (ab =
							Object.setPrototypeOf ||
							((0, em._)({ __proto__: [] }, Array) &&
								function (e, t) {
									e.__proto__ = t;
								}) ||
							function (e, t) {
								for (var r in t)
									Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
							})(e, t);
					};
				function ag(e, t) {
					if ("function" != typeof t && null !== t)
						throw TypeError(
							"Class extends value " +
								String(t) +
								" is not a constructor or null",
						);
					function r() {
						this.constructor = e;
					}
					ab(e, t),
						(e.prototype =
							null === t
								? Object.create(t)
								: ((r.prototype = t.prototype), new r()));
				}
				function aE(e, t, r, n) {
					return new (r || (r = Promise))(function (i, a) {
						function o(e) {
							try {
								u(n.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								u(n.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function u(e) {
							var t;
							e.done
								? i(e.value)
								: ((t = e.value),
									(0, em._)(t, r)
										? t
										: new r(function (e) {
												e(t);
											})).then(o, s);
						}
						u((n = n.apply(e, t || [])).next());
					});
				}
				function aS(e, t) {
					var r,
						n,
						i,
						a = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						o = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						);
					return (
						(o.next = s(0)),
						(o.throw = s(1)),
						(o.return = s(2)),
						"function" == typeof Symbol &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(s) {
						return function (u) {
							var l = [s, u];
							if (r) throw TypeError("Generator is already executing.");
							for (; o && ((o = 0), l[0] && (a = 0)), a; )
								try {
									if (
										((r = 1),
										n &&
											(i =
												2 & l[0]
													? n.return
													: l[0]
														? n.throw || ((i = n.return) && i.call(n), 0)
														: n.next) &&
											!(i = i.call(n, l[1])).done)
									)
										return i;
									switch (((n = 0), i && (l = [2 & l[0], i.value]), l[0])) {
										case 0:
										case 1:
											i = l;
											break;
										case 4:
											return a.label++, { value: l[1], done: !1 };
										case 5:
											a.label++, (n = l[1]), (l = [0]);
											continue;
										case 7:
											(l = a.ops.pop()), a.trys.pop();
											continue;
										default:
											if (
												!(i = (i = a.trys).length > 0 && i[i.length - 1]) &&
												(6 === l[0] || 2 === l[0])
											) {
												a = 0;
												continue;
											}
											if (3 === l[0] && (!i || (l[1] > i[0] && l[1] < i[3]))) {
												a.label = l[1];
												break;
											}
											if (6 === l[0] && a.label < i[1]) {
												(a.label = i[1]), (i = l);
												break;
											}
											if (i && a.label < i[2]) {
												(a.label = i[2]), a.ops.push(l);
												break;
											}
											i[2] && a.ops.pop(), a.trys.pop();
											continue;
									}
									l = t.call(e, a);
								} catch (e) {
									(l = [6, e]), (n = 0);
								} finally {
									r = i = 0;
								}
							if (5 & l[0]) throw l[1];
							return { value: l[0] ? l[1] : void 0, done: !0 };
						};
					}
				}
				"function" == typeof SuppressedError && SuppressedError;
				var aP = "CreditAndDebitCard",
					aw = "Paypal",
					ax = "Venmo";
				function aT(e) {
					return e;
				}
				var a_ = "CurrencySubscription",
					aI = "Blackbird";
				function aC(e) {
					var t;
					return null == (t = e) ? t : { type: t.type, id: t.id };
				}
				function aR(e) {
					if (void 0 !== e)
						return null === e ? null : { type: e.type, id: e.id };
				}
				function aA(e) {
					var t;
					return null == (t = e)
						? t
						: {
								assetId: t.assetId,
								startTimestampMs: t.startTimestampMs,
								endTimestampMs: t.endTimestampMs,
							};
				}
				var aN = "Week",
					aU = "Month",
					aL = "Year";
				function aO(e, t) {
					return null == e
						? e
						: { currencyCode: e.currencyCode, units: e.units, nanos: e.nanos };
				}
				var ak = "Braintree";
				function aM(e) {
					return e;
				}
				function aj(e) {
					var t, r;
					return null == (t = e)
						? t
						: {
								offerType: rk(t, "offerType") ? t.offerType : void 0,
								freeTrialOffer: rk(t, "freeTrialOffer")
									? null == (r = t.freeTrialOffer)
										? r
										: {
												periodType: r.periodType,
												duration: r.duration,
												estimatedTrialEndDate: rk(r, "estimatedTrialEndDate")
													? null === r.estimatedTrialEndDate
														? null
														: new Date(r.estimatedTrialEndDate)
													: void 0,
											}
									: void 0,
							};
				}
				function aD(e) {
					var t;
					return null == (t = e)
						? t
						: {
								tierId: t.tierId,
								periodIndex: t.periodIndex,
								discountPercent: t.discountPercent,
							};
				}
				function aB(e) {
					var t, r, n, i, a, o, s, u, l;
					return null == (t = e)
						? t
						: {
								productKey: aC(t.productKey),
								periodType: t.periodType,
								periodCount: t.periodCount,
								localizedPrice: aO(t.localizedPrice),
								localizedPriceDisplayString: t.localizedPriceDisplayString,
								localizedStrikethroughPrice: aO(t.localizedStrikethroughPrice),
								localizedStrikethroughPriceDisplayString:
									t.localizedStrikethroughPriceDisplayString,
								productTypeDetails:
									null == (r = t.productTypeDetails)
										? r
										: {
												currencySubscriptionProductDetails: rk(
													r,
													"currencySubscriptionProductDetails",
												)
													? null == (n = r.currencySubscriptionProductDetails)
														? n
														: {
																currencyType: n.currencyType,
																entitledAmountMicros: n.entitledAmountMicros,
															}
													: void 0,
												developerSubscriptionProductDetails: rk(
													r,
													"developerSubscriptionProductDetails",
												)
													? null == (i = r.developerSubscriptionProductDetails)
														? i
														: {
																universeId: i.universeId,
																imageAssetId: i.imageAssetId,
																localizedName: i.localizedName,
																localizedDescription: i.localizedDescription,
															}
													: void 0,
												robloxSubscriptionProductDetails: rk(
													r,
													"robloxSubscriptionProductDetails",
												)
													? null == (a = r.robloxSubscriptionProductDetails)
														? a
														: {
																featureConfig:
																	null == (o = a.featureConfig)
																		? o
																		: {
																				virtualTransactionDiscounts:
																					null === o.virtualTransactionDiscounts
																						? null
																						: o.virtualTransactionDiscounts.map(
																								aD,
																							),
																				isRobuxTransferEnabled:
																					o.isRobuxTransferEnabled,
																				isTradingEnabled: o.isTradingEnabled,
																				isUgcPublishingEnabled:
																					o.isUgcPublishingEnabled,
																				privateServerDiscounts:
																					null === o.privateServerDiscounts
																						? null
																						: o.privateServerDiscounts.map(aD),
																				currencySubscriptionConfig:
																					null ==
																					(s = o.currencySubscriptionConfig)
																						? s
																						: {
																								currencyType: s.currencyType,
																								entitledAmountMicros:
																									s.entitledAmountMicros,
																							},
																				coreContentPublishingConfig:
																					null ==
																					(u = o.coreContentPublishingConfig)
																						? u
																						: {
																								minimumPeriodIndex:
																									u.minimumPeriodIndex,
																							},
																				isAppThemesEnabled:
																					o.isAppThemesEnabled,
																				isProfileFrameEnabled:
																					o.isProfileFrameEnabled,
																				isAiBackgroundEnabled:
																					o.isAiBackgroundEnabled,
																				robuxTransferConfig:
																					null == (l = o.robuxTransferConfig)
																						? l
																						: {
																								isElevatedLimitEnabled:
																									l.isElevatedLimitEnabled,
																							},
																				referralConfig: o.referralConfig,
																			},
															}
													: void 0,
											},
								eligibleOffers: t.eligibleOffers.map(aj),
							};
				}
				function aF(e) {
					var t;
					return null == (t = e)
						? t
						: {
								planChangeId: t.planChangeId,
								currentSubscriptionProductKey: aC(
									t.currentSubscriptionProductKey,
								),
								targetSubscriptionProductKey: aC(
									t.targetSubscriptionProductKey,
								),
								status: t.status,
								scheduledTimestampMs: t.scheduledTimestampMs,
								createdTimestampMs: t.createdTimestampMs,
								updatedTimestampMs: t.updatedTimestampMs,
							};
				}
				function aG(e) {
					var t;
					return null == (t = e)
						? t
						: {
								referralId: t.referralId,
								senderUserId: t.senderUserId,
								status: t.status,
								createdTimestampMs: t.createdTimestampMs,
							};
				}
				function aH(e) {
					var t, r, n, i, a, o, s;
					return null == (t = e)
						? t
						: {
								subscriptionId: t.subscriptionId,
								productKey: aC(t.productKey),
								periodType: t.periodType,
								displayPrice: aO(t.displayPrice),
								recurringDisplayPrice: rk(t, "recurringDisplayPrice")
									? aO(t.recurringDisplayPrice)
									: void 0,
								activationTimestampMs: t.activationTimestampMs,
								paidTenureStartTimestampMs: rk(t, "paidTenureStartTimestampMs")
									? t.paidTenureStartTimestampMs
									: void 0,
								expirationTimestampMs: t.expirationTimestampMs,
								nextRenewalTimestampMs: t.nextRenewalTimestampMs,
								paymentProvider: aM(t.paymentProvider),
								purchasePlatform: t.purchasePlatform,
								paymentProfile:
									null == (r = t.paymentProfile)
										? r
										: {
												id: r.id,
												cardInfo:
													null == (n = r.cardInfo)
														? n
														: {
																cardNetwork: n.cardNetwork,
																lastFourDigits: n.lastFourDigits,
																expirationMonth: n.expirationMonth,
																expirationYear: n.expirationYear,
															},
											},
								activeOffers: t.activeOffers.map(aj),
								productTypeMembershipDetails:
									null == (i = t.productTypeMembershipDetails)
										? i
										: {
												robloxSubscriptionMembershipDetails: rk(
													i,
													"robloxSubscriptionMembershipDetails",
												)
													? null == (a = i.robloxSubscriptionMembershipDetails)
														? a
														: {
																features:
																	null == (o = a.features)
																		? o
																		: {
																				productType: o.productType,
																				virtualTransactionDiscountTierId:
																					o.virtualTransactionDiscountTierId,
																				isRobuxTransferEnabled:
																					o.isRobuxTransferEnabled,
																				isTradingEnabled: o.isTradingEnabled,
																				isUgcPublishingEnabled:
																					o.isUgcPublishingEnabled,
																				privateServerDiscountTierId:
																					o.privateServerDiscountTierId,
																				isCoreContentPublishingEnabled:
																					o.isCoreContentPublishingEnabled,
																				isAppThemesEnabled:
																					o.isAppThemesEnabled,
																				isProfileFrameEnabled:
																					o.isProfileFrameEnabled,
																				isAiBackgroundEnabled:
																					o.isAiBackgroundEnabled,
																				isRobuxTransferElevatedLimitEnabled:
																					o.isRobuxTransferElevatedLimitEnabled,
																			},
																currencySubscriptionBenefit:
																	null == (s = a.currencySubscriptionBenefit)
																		? s
																		: {
																				currencyType: s.currencyType,
																				entitledAmountMicrosPerGrantingPeriod:
																					s.entitledAmountMicrosPerGrantingPeriod,
																				grantingPeriodType:
																					s.grantingPeriodType,
																			},
															}
													: void 0,
											},
								productInfo: aB(t.productInfo),
							};
				}
				var aW = rN;
				function aV() {
					return (null !== aW && aW.apply(this, arguments)) || this;
				}
				ag(aV, aW),
					(aV.prototype.subscriptionEventsClaimEventEasterEggRaw = function (
						e,
						t,
					) {
						return aE(this, void 0, void 0, function () {
							var r, n;
							return aS(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(r = {}),
											((n = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/easter-egg/claim",
														schemaPath: "/v2/events/easter-egg/claim",
														method: "POST",
														headers: n,
														query: r,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: aR(
																				e.subscriptionProductKey,
																			),
																		};
														})(e.claimEventEasterEggRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new rM(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: rk(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsClaimEventEasterEgg = function () {
						return aE(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								aS(this, function (r) {
									switch (r.label) {
										case 0:
											return [
												4,
												this.subscriptionEventsClaimEventEasterEggRaw(e, t),
											];
										case 1:
											return [4, r.sent().value()];
										case 2:
											return [2, r.sent()];
									}
								})
							);
						});
					}),
					(aV.prototype.subscriptionEventsClaimEventSubscriptionRaw = function (
						e,
						t,
					) {
						return aE(this, void 0, void 0, function () {
							var r, n;
							return aS(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(r = {}),
											((n = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/claim",
														schemaPath: "/v2/events/claim",
														method: "POST",
														headers: n,
														query: r,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: aR(
																				e.subscriptionProductKey,
																			),
																		};
														})(e.claimEventSubscriptionRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new rM(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: rk(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsClaimEventSubscription = function () {
						return aE(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								aS(this, function (r) {
									switch (r.label) {
										case 0:
											return [
												4,
												this.subscriptionEventsClaimEventSubscriptionRaw(e, t),
											];
										case 1:
											return [4, r.sent().value()];
										case 2:
											return [2, r.sent()];
									}
								})
							);
						});
					}),
					(aV.prototype.subscriptionEventsClaimItemRaw = function (e, t) {
						return aE(this, void 0, void 0, function () {
							var r, n;
							return aS(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(r = {}),
											((n = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/items/claim",
														schemaPath: "/v2/events/items/claim",
														method: "POST",
														headers: n,
														query: r,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: aR(
																				e.subscriptionProductKey,
																			),
																			assetId: e.assetId,
																		};
														})(e.claimItemRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new rM(i.sent(), function (e) {
												return null == e ? e : { status: e.status };
											}),
										];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsClaimItem = function () {
						return aE(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								aS(this, function (r) {
									switch (r.label) {
										case 0:
											return [4, this.subscriptionEventsClaimItemRaw(e, t)];
										case 1:
											return [4, r.sent().value()];
										case 2:
											return [2, r.sent()];
									}
								})
							);
						});
					}),
					(aV.prototype.subscriptionEventsGetEventEligibilityRaw = function (
						e,
						t,
					) {
						return aE(this, void 0, void 0, function () {
							var r, n;
							return aS(this, function (i) {
								switch (i.label) {
									case 0:
										if (null === e.eventType || void 0 === e.eventType)
											throw new rO(
												"eventType",
												"Required parameter requestParameters.eventType was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										if (
											null === e.subscriptionProductType ||
											void 0 === e.subscriptionProductType
										)
											throw new rO(
												"subscriptionProductType",
												"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										if (
											null === e.subscriptionProductId ||
											void 0 === e.subscriptionProductId
										)
											throw new rO(
												"subscriptionProductId",
												"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										return (
											(r = {}),
											(n = {}),
											[
												4,
												this.request(
													{
														path: "/v2/events/{eventType}/products/{subscriptionProductType}/{subscriptionProductId}/eligibility"
															.replace(
																"{".concat("eventType", "}"),
																encodeURIComponent(String(e.eventType)),
															)
															.replace(
																"{".concat("subscriptionProductType", "}"),
																encodeURIComponent(
																	String(e.subscriptionProductType),
																),
															)
															.replace(
																"{".concat("subscriptionProductId", "}"),
																encodeURIComponent(
																	String(e.subscriptionProductId),
																),
															),
														schemaPath:
															"/v2/events/{eventType}/products/{subscriptionProductType}/{subscriptionProductId}/eligibility",
														method: "GET",
														headers: n,
														query: r,
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new rM(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: rk(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsGetEventEligibility = function (
						e,
						t,
					) {
						return aE(this, void 0, void 0, function () {
							return aS(this, function (r) {
								switch (r.label) {
									case 0:
										return [
											4,
											this.subscriptionEventsGetEventEligibilityRaw(e, t),
										];
									case 1:
										return [4, r.sent().value()];
									case 2:
										return [2, r.sent()];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsListEventItemsRaw = function (e, t) {
						return aE(this, void 0, void 0, function () {
							var r, n;
							return aS(this, function (i) {
								switch (i.label) {
									case 0:
										if (null === e.eventType || void 0 === e.eventType)
											throw new rO(
												"eventType",
												"Required parameter requestParameters.eventType was null or undefined when calling subscriptionEventsListEventItems.",
											);
										return (
											(r = {}),
											(n = {}),
											[
												4,
												this.request(
													{
														path: "/v2/events/{eventType}/items".replace(
															"{".concat("eventType", "}"),
															encodeURIComponent(String(e.eventType)),
														),
														schemaPath: "/v2/events/{eventType}/items",
														method: "GET",
														headers: n,
														query: r,
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new rM(i.sent(), function (e) {
												return null == e ? e : { items: e.items.map(aA) };
											}),
										];
								}
							});
						});
					}),
					(aV.prototype.subscriptionEventsListEventItems = function (e, t) {
						return aE(this, void 0, void 0, function () {
							return aS(this, function (r) {
								switch (r.label) {
									case 0:
										return [4, this.subscriptionEventsListEventItemsRaw(e, t)];
									case 1:
										return [4, r.sent().value()];
									case 2:
										return [2, r.sent()];
								}
							});
						});
					});
				var aq = new ((function (e) {
						function t() {
							return (null !== e && e.apply(this, arguments)) || this;
						}
						return (
							ag(t, e),
							(t.prototype.subscriptionsV2CancelSubscriptionPlanChangeRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new rO(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2CancelSubscriptionPlanChange.",
														);
													return (
														(r = {}),
														((n = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/cancel-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/cancel-plan-change",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: { planChangeId: e.planChangeId };
																	})(e.cancelSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [2, new rj(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CancelSubscriptionPlanChange =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2CancelSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return r.sent(), [2];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CheckSubscriptionReferralEligibilityRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														void 0 !== e.referrerId &&
															(r.referrerId = e.referrerId),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referral-eligibility",
																	schemaPath: "/v2/referral-eligibility",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		eligibility: e.eligibility,
																		ineligibilityReason: rk(
																			e,
																			"ineligibilityReason",
																		)
																			? e.ineligibilityReason
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CheckSubscriptionReferralEligibility =
								function () {
									return aE(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											aS(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2CheckSubscriptionReferralEligibilityRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ClaimSubscriptionProductRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new rO(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2ClaimSubscriptionProduct.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new rO(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2ClaimSubscriptionProduct.",
														);
													return (
														(r = {}),
														void 0 !== e.grantType &&
															(r.grantType = e.grantType),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/claim"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}/claim",
																	method: "POST",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [2, new rM(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ClaimSubscriptionProduct = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									return aS(this, function (r) {
										switch (r.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2ClaimSubscriptionProductRaw(e, t),
												];
											case 1:
												return [4, r.sent().value()];
											case 2:
												return [2, r.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														void 0 !== e.referrerId &&
															(r.referrerId = e.referrerId),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referrals",
																	schemaPath: "/v2/referrals",
																	method: "POST",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: { referralId: e.referralId };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferral =
								function () {
									return aE(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											aS(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2CreateSubscriptionReferralRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralLinkRaw =
								function (e) {
									return aE(this, void 0, void 0, function () {
										var t, r;
										return aS(this, function (n) {
											switch (n.label) {
												case 0:
													return (
														(t = {}),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referral-links",
																	schemaPath: "/v2/referral-links",
																	method: "POST",
																	headers: r,
																	query: t,
																},
																e,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(n.sent(), function (e) {
															return null == e
																? e
																: { deepLinkUrl: e.deepLinkUrl };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralLink =
								function (e) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2CreateSubscriptionReferralLinkRaw(
															e,
														),
													];
												case 1:
													return [4, t.sent().value()];
												case 2:
													return [2, t.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetProductDisplayPriceRaw = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									var r, n;
									return aS(this, function (i) {
										switch (i.label) {
											case 0:
												if (
													null === e.subscriptionProductType ||
													void 0 === e.subscriptionProductType
												)
													throw new rO(
														"subscriptionProductType",
														"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetProductDisplayPrice.",
													);
												if (
													null === e.subscriptionProductId ||
													void 0 === e.subscriptionProductId
												)
													throw new rO(
														"subscriptionProductId",
														"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetProductDisplayPrice.",
													);
												return (
													(r = {}),
													(n = {}),
													void 0 !== e.robloxPlaceId &&
														null !== e.robloxPlaceId &&
														(n["Roblox-Place-Id"] = String(e.robloxPlaceId)),
													[
														4,
														this.request(
															{
																path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/display-price"
																	.replace(
																		"{".concat("subscriptionProductType", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductType),
																		),
																	)
																	.replace(
																		"{".concat("subscriptionProductId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductId),
																		),
																	),
																schemaPath:
																	"/v2/products/{subscriptionProductType}/{subscriptionProductId}/display-price",
																method: "GET",
																headers: n,
																query: r,
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new rM(i.sent(), function (e) {
														return null == e
															? e
															: { displayPrice: aO(e.displayPrice) };
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetProductDisplayPrice = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									return aS(this, function (r) {
										switch (r.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2GetProductDisplayPriceRaw(e, t),
												];
											case 1:
												return [4, r.sent().value()];
											case 2:
												return [2, r.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetProductPaymentMetadataRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new rO(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetProductPaymentMetadata.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new rO(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetProductPaymentMetadata.",
														);
													return (
														(r = {}),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/payment-metadata"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}/payment-metadata",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		paymentMethods: e.paymentMethods.map(aT),
																		paymentProviders:
																			e.paymentProviders.map(aM),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetProductPaymentMetadata = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									return aS(this, function (r) {
										switch (r.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2GetProductPaymentMetadataRaw(
														e,
														t,
													),
												];
											case 1:
												return [4, r.sent().value()];
											case 2:
												return [2, r.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetSubscriptionProductInfoRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new rO(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetSubscriptionProductInfo.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new rO(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetSubscriptionProductInfo.",
														);
													return (
														(r = {}),
														void 0 !== e.referrerId &&
															(r.referrerId = e.referrerId),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		subscriptionProductInfo: aB(
																			e.subscriptionProductInfo,
																		),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetSubscriptionProductInfo =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2GetSubscriptionProductInfoRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListAvailableSubscriptionProductsRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														void 0 !== e.productType &&
															(r.ProductType = e.productType),
														void 0 !== e.includePurchased &&
															(r.IncludePurchased = e.includePurchased),
														void 0 !== e.includeBundles &&
															(r.IncludeBundles = e.includeBundles),
														void 0 !== e.purchasePlatform &&
															(r.PurchasePlatform = e.purchasePlatform),
														void 0 !== e.skipEligibilityCheck &&
															(r.SkipEligibilityCheck = e.skipEligibilityCheck),
														void 0 !== e.grantType &&
															(r.GrantType = e.grantType),
														void 0 !== e.paymentProvider &&
															(r.PaymentProvider = e.paymentProvider),
														void 0 !== e.includeExtendedTermProducts &&
															(r.IncludeExtendedTermProducts =
																e.includeExtendedTermProducts),
														void 0 !== e.referrerId &&
															(r.ReferrerId = e.referrerId),
														void 0 !== e.includePlanChanges &&
															(r.IncludePlanChanges = e.includePlanChanges),
														void 0 !== e.includeUpgrades &&
															(r.IncludeUpgrades = e.includeUpgrades),
														void 0 !== e.subscriptionId &&
															(r.SubscriptionId = e.subscriptionId),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products",
																	schemaPath: "/v2/products",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		productKeys: e.productKeys.map(aC),
																		products: e.products.map(aB),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListAvailableSubscriptionProducts =
								function () {
									return aE(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											aS(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2ListAvailableSubscriptionProductsRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionPlanChangesRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new rO(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2ListSubscriptionPlanChanges.",
														);
													return (
														(r = {}),
														void 0 !== e.status && (r.status = e.status),
														void 0 !== e.pageSize && (r.pageSize = e.pageSize),
														void 0 !== e.cursor && (r.cursor = e.cursor),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/plan-changes".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/plan-changes",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		planChanges: e.planChanges.map(aF),
																		nextCursor: e.nextCursor,
																		hasMore: e.hasMore,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionPlanChanges =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ListSubscriptionPlanChangesRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionReferralsRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(r = {}),
														void 0 !== e.status && (r.Status = e.status),
														void 0 !== e.earliestCreatedTimestampMs &&
															(r.EarliestCreatedTimestampMs =
																e.earliestCreatedTimestampMs),
														void 0 !== e.pageSize && (r.PageSize = e.pageSize),
														void 0 !== e.cursor && (r.Cursor = e.cursor),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referrals",
																	schemaPath: "/v2/referrals",
																	method: "GET",
																	headers: n,
																	query: r,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: {
																		referrals: e.referrals.map(aG),
																		nextCursor: e.nextCursor,
																		hasMore: e.hasMore,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionReferrals =
								function () {
									return aE(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											aS(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2ListSubscriptionReferralsRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, r.sent().value()];
													case 2:
														return [2, r.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionsRaw = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									var r, n;
									return aS(this, function (i) {
										switch (i.label) {
											case 0:
												return (
													(r = {}),
													void 0 !== e.productType &&
														(r.ProductType = e.productType),
													void 0 !== e.expirationTimestampMsStart &&
														(r.ExpirationTimestampMsStart =
															e.expirationTimestampMsStart),
													void 0 !== e.expirationTimestampMsEnd &&
														(r.ExpirationTimestampMsEnd =
															e.expirationTimestampMsEnd),
													void 0 !== e.cursor && (r.Cursor = e.cursor),
													void 0 !== e.resultsPerPage &&
														(r.ResultsPerPage = e.resultsPerPage),
													void 0 !== e.descendingOrder &&
														(r.DescendingOrder = e.descendingOrder),
													(n = {}),
													[
														4,
														this.request(
															{
																path: "/v2/user/subscriptions",
																schemaPath: "/v2/user/subscriptions",
																method: "GET",
																headers: n,
																query: r,
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new rM(i.sent(), function (e) {
														return null == e
															? e
															: {
																	subscriptions: e.subscriptions.map(aH),
																	hasMore: e.hasMore,
																	cursor: e.cursor,
																};
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2ListSubscriptions = function () {
								return aE(this, arguments, void 0, function (e, t) {
									return (
										void 0 === e && (e = {}),
										aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ListSubscriptionsRaw(e, t),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										})
									);
								});
							}),
							(t.prototype.subscriptionsV2PreparePurchaseV2Raw = function (
								e,
								t,
							) {
								return aE(this, void 0, void 0, function () {
									var r, n;
									return aS(this, function (i) {
										switch (i.label) {
											case 0:
												if (
													null === e.subscriptionProductType ||
													void 0 === e.subscriptionProductType
												)
													throw new rO(
														"subscriptionProductType",
														"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2PreparePurchaseV2.",
													);
												if (
													null === e.subscriptionProductId ||
													void 0 === e.subscriptionProductId
												)
													throw new rO(
														"subscriptionProductId",
														"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2PreparePurchaseV2.",
													);
												return (
													(r = {}),
													((n = {})["Content-Type"] =
														"application/json-patch+json"),
													void 0 !== e.robloxUniverseId &&
														null !== e.robloxUniverseId &&
														(n["Roblox-Universe-Id"] = String(
															e.robloxUniverseId,
														)),
													[
														4,
														this.request(
															{
																path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/prepare-purchase"
																	.replace(
																		"{".concat("subscriptionProductType", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductType),
																		),
																	)
																	.replace(
																		"{".concat("subscriptionProductId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductId),
																		),
																	),
																schemaPath:
																	"/v2/products/{subscriptionProductType}/{subscriptionProductId}/prepare-purchase",
																method: "POST",
																headers: n,
																query: r,
																body: (function (e) {
																	if (void 0 !== e)
																		return null === e
																			? null
																			: {
																					paymentProvider: e.paymentProvider,
																					universeId: e.universeId,
																					paymentProviderPurchaseOptions:
																						(function (e) {
																							if (void 0 !== e)
																								return null === e
																									? null
																									: {
																											stripePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	cancelUrlPathName:
																																		e.cancelUrlPathName,
																																	successUrlPathName:
																																		e.successUrlPathName,
																																	uiMode:
																																		e.uiMode,
																																	returnUrlPathName:
																																		e.returnUrlPathName,
																																};
																												})(
																													e.stripePurchaseOptions,
																												),
																											appleAppStorePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	providerCountryCode:
																																		e.providerCountryCode,
																																};
																												})(
																													e.appleAppStorePurchaseOptions,
																												),
																											braintreePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	paymentMethod:
																																		e.paymentMethod,
																																};
																												})(
																													e.braintreePurchaseOptions,
																												),
																										};
																						})(
																							e.paymentProviderPurchaseOptions,
																						),
																					paymentSessionId: e.paymentSessionId,
																					referrerId: e.referrerId,
																				};
																})(e.preparePurchaseV2Request),
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new rM(i.sent(), function (e) {
														var t, r, n, i, a, o;
														return null == e
															? e
															: {
																	paymentProvider: aM(e.paymentProvider),
																	providerPurchasePayload:
																		null == (t = e.providerPurchasePayload)
																			? t
																			: {
																					stripePurchasePayload: rk(
																						t,
																						"stripePurchasePayload",
																					)
																						? null ==
																							(r = t.stripePurchasePayload)
																							? r
																							: {
																									checkoutUrl: rk(
																										r,
																										"checkoutUrl",
																									)
																										? r.checkoutUrl
																										: void 0,
																									clientSecret: rk(
																										r,
																										"clientSecret",
																									)
																										? r.clientSecret
																										: void 0,
																									allowSavePaymentMethod: rk(
																										r,
																										"allowSavePaymentMethod",
																									)
																										? r.allowSavePaymentMethod
																										: void 0,
																								}
																						: void 0,
																					appleAppStorePurchasePayload: rk(
																						t,
																						"appleAppStorePurchasePayload",
																					)
																						? null ==
																							(n =
																								t.appleAppStorePurchasePayload)
																							? n
																							: {
																									appAccountToken:
																										n.appAccountToken,
																									partnerBillingJwtToken:
																										n.partnerBillingJwtToken,
																									partnerBillingGenericProductId:
																										n.partnerBillingGenericProductId,
																								}
																						: void 0,
																					googlePlayStorePurchasePayload: rk(
																						t,
																						"googlePlayStorePurchasePayload",
																					)
																						? null ==
																							(i =
																								t.googlePlayStorePurchasePayload)
																							? i
																							: {
																									providerProductId:
																										i.providerProductId,
																									providerProductType:
																										i.providerProductType,
																									chargeRequestId:
																										i.chargeRequestId,
																									offerId: rk(i, "offerId")
																										? i.offerId
																										: void 0,
																								}
																						: void 0,
																					creditBalancePurchasePayload: rk(
																						t,
																						"creditBalancePurchasePayload",
																					)
																						? null ==
																							(a =
																								t.creditBalancePurchasePayload)
																							? a
																							: {
																									checkoutUrl: a.checkoutUrl,
																									checkoutToken: rk(
																										a,
																										"checkoutToken",
																									)
																										? a.checkoutToken
																										: void 0,
																									robloxManagedTax: rk(
																										a,
																										"robloxManagedTax",
																									)
																										? a.robloxManagedTax
																										: void 0,
																									requiresBillingAddress: rk(
																										a,
																										"requiresBillingAddress",
																									)
																										? a.requiresBillingAddress
																										: void 0,
																									chargeRequestId: rk(
																										a,
																										"chargeRequestId",
																									)
																										? a.chargeRequestId
																										: void 0,
																									baseAmount: rk(
																										a,
																										"baseAmount",
																									)
																										? a.baseAmount
																										: void 0,
																									taxAmount: rk(a, "taxAmount")
																										? a.taxAmount
																										: void 0,
																									totalAmount: rk(
																										a,
																										"totalAmount",
																									)
																										? a.totalAmount
																										: void 0,
																									currencyCode: rk(
																										a,
																										"currencyCode",
																									)
																										? a.currencyCode
																										: void 0,
																								}
																						: void 0,
																					braintreePurchasePayload: rk(
																						t,
																						"braintreePurchasePayload",
																					)
																						? null ==
																							(o = t.braintreePurchasePayload)
																							? o
																							: {
																									productToken: o.productToken,
																									price: o.price,
																									currencyCode: o.currencyCode,
																									clientAuthorizationToken:
																										o.clientAuthorizationToken,
																								}
																						: void 0,
																				},
																	nativeProviderPurchasePayloadString:
																		e.nativeProviderPurchasePayloadString,
																};
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2PreparePurchaseV2 = function (e, t) {
								return aE(this, void 0, void 0, function () {
									return aS(this, function (r) {
										switch (r.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2PreparePurchaseV2Raw(e, t),
												];
											case 1:
												return [4, r.sent().value()];
											case 2:
												return [2, r.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2PrepareSubscriptionPlanChangeRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new rO(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2PrepareSubscriptionPlanChange.",
														);
													return (
														(r = {}),
														((n = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/prepare-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/prepare-plan-change",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						targetSubscriptionProductKey: aR(
																							e.targetSubscriptionProductKey,
																						),
																					};
																	})(e.prepareSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new rM(i.sent(), function (e) {
															return null == e
																? e
																: { planChangeId: e.planChangeId };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2PrepareSubscriptionPlanChange =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2PrepareSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, r.sent().value()];
												case 2:
													return [2, r.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ReserveSubscriptionPlanChangeRaw =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										var r, n;
										return aS(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new rO(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2ReserveSubscriptionPlanChange.",
														);
													return (
														(r = {}),
														((n = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/reserve-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/reserve-plan-change",
																	method: "POST",
																	headers: n,
																	query: r,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: { planChangeId: e.planChangeId };
																	})(e.reserveSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [2, new rj(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ReserveSubscriptionPlanChange =
								function (e, t) {
									return aE(this, void 0, void 0, function () {
										return aS(this, function (r) {
											switch (r.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ReserveSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return r.sent(), [2];
											}
										});
									});
								}),
							t
						);
					})(rN))(
						new rD({
							basePath: "".concat(e1().apiGatewayUrl, "/subscriptions"),
							credentials: "include",
						}),
					),
					az = function () {
						var e =
								arguments.length > 0 && void 0 !== arguments[0]
									? arguments[0]
									: aI,
							t = arguments.length > 1 ? arguments[1] : void 0;
						return (0, er.useQuery)(
							eS(
								{
									queryKey: ["subscription-membership", e],
									queryFn: function () {
										return tn(function () {
											return ti(this, function (t) {
												switch (t.label) {
													case 0:
														return [
															4,
															aq.subscriptionsV2ListSubscriptions({
																productType: e,
																expirationTimestampMsStart: Date.now(),
																resultsPerPage: 1,
															}),
														];
													case 1:
														return [2, t.sent().subscriptions.length > 0];
												}
											});
										})();
									},
									retry: 2,
									retryDelay: 100,
								},
								t,
							),
						);
					},
					aX = function () {},
					aK = (0, ed.createContext)({
						trackFreeWithPlusClick: aX,
						trackSubscribeBannerClick: aX,
						trackSubscribeSheetClick: aX,
						trackSheetDismiss: aX,
						trackUpsellBannerShown: aX,
						trackUpsellShown: aX,
						trackSubscribePurchaseSucceeded: aX,
						trackSubscribePurchaseFailed: aX,
					});
				function aY(e, t) {
					var r, n, i;
					(0, nk.sendEventWithTarget)(
						ny.PRIVATE_SERVER_PLUS_UPSELL,
						e,
						eS(
							{ universeId: t },
							{
								deviceType:
									null !=
									(r =
										null == (i = (0, eJ.getDeviceMeta)())
											? void 0
											: i.deviceType)
										? r
										: "",
								appType: null != (n = null == i ? void 0 : i.appType) ? n : "",
							},
						),
						nk.targetTypes.WWW,
					);
				}
				function aJ(e) {
					var t = e.universeId,
						r = e.children,
						n = (0, ed.useMemo)(function () {
							var e;
							return (null == (e = (0, eJ.getDeviceMeta)())
								? void 0
								: e.isAndroidApp) || (null == e ? void 0 : e.isIosApp)
								? "mobileInApp"
								: (null == e ? void 0 : e.isPhone) ||
										(null == e ? void 0 : e.isTablet)
									? "mobileWeb"
									: "desktop";
						}, []),
						i = (0, ed.useMemo)(
							function () {
								return { platform: n };
							},
							[n],
						),
						a = (0, ed.useRef)();
					void 0 === a.current &&
						(a.current = (function () {
							try {
								var e = sessionStorage.getItem(iK);
								if (!e) return !1;
								sessionStorage.removeItem(iK);
								var t = JSON.parse(e);
								if (
									(void 0 === t ? "undefined" : (0, e_._)(t)) !== "object" ||
									null === t ||
									!("ts" in t)
								)
									return !1;
								var r = t.ts;
								if ("number" != typeof r) return !1;
								return Date.now() - r <= 18e5;
							} catch (e) {
								return !1;
							}
						})());
					var o = a.current,
						s = (0, ed.useRef)(!1),
						u = az(void 0, { enabled: o });
					(0, ed.useEffect)(
						function () {
							o &&
								!s.current &&
								(u.isLoading ||
									void 0 === u.data ||
									((s.current = !0),
									ay(
										u.data
											? "PrivateServerUpsellSubscribeSucceeded"
											: "PrivateServerUpsellCheckoutAbandoned",
										i,
									)));
						},
						[o, u.isLoading, u.data, i],
					);
					var l = (0, ed.useCallback)(
							function () {
								aY(nb.PLUS_UPSELL_FREE_WITH_PLUS_CLICK, t);
							},
							[t],
						),
						c = (0, ed.useCallback)(
							function () {
								aY(nb.PLUS_UPSELL_SUBSCRIBE_BANNER_CLICK, t);
							},
							[t],
						),
						d = (0, ed.useCallback)(
							function () {
								aY(nb.PLUS_UPSELL_SUBSCRIBE_SHEET_CLICK, t),
									ay("PrivateServerUpsellSubscribeAttempted", i),
									"mobileInApp" !== n &&
										(function () {
											try {
												sessionStorage.setItem(
													iK,
													JSON.stringify({ ts: Date.now() }),
												);
											} catch (e) {}
										})();
							},
							[t, i, n],
						),
						p = (0, ed.useCallback)(
							function () {
								aY(nb.PLUS_UPSELL_SHEET_DISMISS, t),
									ay("PrivateServerUpsellDismissed", i);
							},
							[t, i],
						),
						f = (0, ed.useCallback)(
							function () {
								ay("PrivateServerUpsellBannerShown", i);
							},
							[i],
						),
						v = (0, ed.useCallback)(
							function () {
								ay("PrivateServerUpsellShown", i);
							},
							[i],
						),
						h = (0, ed.useCallback)(
							function () {
								ay("PrivateServerUpsellSubscribeSucceeded", i);
							},
							[i],
						),
						m = (0, ed.useCallback)(
							function () {
								ay("PrivateServerUpsellSubscribeFailed", i);
							},
							[i],
						),
						y = (0, ed.useMemo)(
							function () {
								return {
									trackFreeWithPlusClick: l,
									trackSubscribeBannerClick: c,
									trackSubscribeSheetClick: d,
									trackSheetDismiss: p,
									trackUpsellBannerShown: f,
									trackUpsellShown: v,
									trackSubscribePurchaseSucceeded: h,
									trackSubscribePurchaseFailed: m,
								};
							},
							[l, c, d, p, f, v, h, m],
						);
					return ep().createElement(aK.Provider, { value: y }, r);
				}
				function aZ() {
					return (0, ed.useContext)(aK);
				}
				var aQ = function (e) {
						var t = e.title,
							r = e.subtitle;
						return (0, et.jsxs)("div", {
							className: "flex flex-col gap-xsmall",
							children: [
								(0, et.jsx)("h3", {
									className: "text-heading-small content-emphasis padding-none",
									children: t,
								}),
								r &&
									(0, et.jsx)("span", {
										className: "text-body-medium content-muted",
										children: r,
									}),
							],
						});
					},
					a$ = {
						Large: "size-1200",
						Medium: "size-1000",
						Small: "size-800",
						XSmall: "size-600",
					},
					a0 = {
						XSmall: "size-400",
						Small: "size-500",
						Medium: "size-600",
						Large: "size-700",
					},
					a1 = {
						Large: { circular: "radius-circle", square: "radius-medium" },
						Medium: { circular: "radius-circle", square: "radius-medium" },
						Small: { circular: "radius-circle", square: "radius-medium" },
						XSmall: { circular: "radius-circle", square: "radius-small" },
					},
					a2 = {
						Emphasis: "bg-action-emphasis",
						Standard: "bg-action-standard",
						Alert: "bg-action-alert",
						Utility: "bg-action-link",
						OverMedia: "bg-over-media-0",
					},
					a4 = {
						Emphasis: "bg-action-standard",
						Standard: "bg-action-standard",
						Alert: "bg-action-standard",
						Utility: "bg-action-link",
						OverMedia: "bg-over-media-0",
					},
					a3 = {
						Emphasis: "bg-action-emphasis",
						Standard: "bg-action-standard",
						Alert: "bg-action-standard",
						Utility: "bg-shift-300",
						OverMedia: "bg-over-media-0",
					},
					a5 = {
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
					a6 = {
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
					a8 = (0, ed.forwardRef)(function (e, t) {
						var r,
							n,
							i,
							a,
							o = eT([e, t]),
							s = o[0],
							u = o.slice(1),
							l = s.className,
							c = s.icon,
							d = s.ariaLabel,
							p = s.isDisabled,
							f = void 0 !== p && p,
							v = s.isCircular,
							h = s.isSelected,
							m = s.size,
							y = s.variant,
							b = void 0 === y ? "Emphasis" : y,
							g = s.iconColor,
							E = void 0 === g ? "Default" : g,
							S = s.asChild,
							P = s.children,
							w = ew(s, [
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
							x = ec(u, 1)[0],
							T =
								null !=
								(r =
									null !=
									(n = null == (i = (0, ed.useContext)(eO)) ? void 0 : i.size)
										? n
										: m)
									? r
									: "Large";
						a = f ? a4[b] : void 0 !== h && h ? a3[b] : a2[b];
						var _ = eI(
								"foundation-web-icon-button",
								f ? eA : [eC, "cursor-pointer"],
								"relative grow-0 shrink-0 basis-auto flex items-center justify-center padding-none stroke-none select-none",
								a$[T],
								a1[T][void 0 !== v && v ? "circular" : "square"],
								a,
								l,
							),
							I = ep().createElement(
								ep().Fragment,
								null,
								ep().createElement(eR, null),
								ep().createElement("span", {
									className: eI("icon", c, a0[T], f ? a6[E][b] : a5[E][b]),
								}),
							);
						if (S) {
							w.as;
							var C = ew(w, ["as"]),
								R = ep().Children.only(P);
							return ep().createElement(
								eH,
								eP(eS({ ref: x }, C), {
									className: _,
									"aria-label": d,
									"aria-disabled": f || void 0,
								}),
								ep().cloneElement(R, {}, I),
							);
						}
						if ("a" === w.as) {
							w.as;
							var A = w.href,
								N = ew(w, ["as", "href"]);
							return ep().createElement(
								"a",
								eP(eS({ ref: x }, N), {
									"aria-label": d,
									"aria-disabled": f,
									href: f ? void 0 : A,
									className: _,
								}),
								I,
							);
						}
						w.as;
						var U = ew(w, ["as"]);
						return ep().createElement(
							"button",
							eP(eS({ ref: x, type: "button" }, U), {
								"aria-label": d,
								disabled: f,
								className: _,
							}),
							I,
						);
					});
				function a7(e, t) {
					var r =
							arguments.length > 2 && void 0 !== arguments[2]
								? arguments[2]
								: {},
						n = r.checkForDefaultPrevented,
						i = void 0 === n || n;
					return function (r) {
						if ((null == e || e(r), !1 === i || !r.defaultPrevented))
							return null == t ? void 0 : t(r);
					};
				}
				function a9() {
					for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
						t[r] = arguments[r];
					var n = t[0];
					if (1 === t.length) return n;
					var i = function () {
						var e = t.map(function (e) {
							return { useScope: e(), scopeName: e.scopeName };
						});
						return function (t) {
							var r = e.reduce(function (e, r) {
								var n = r.useScope,
									i = r.scopeName;
								return eS({}, e, n(t)["__scope".concat(i)]);
							}, {});
							return ed.useMemo(
								function () {
									return eE({}, "__scope".concat(n.scopeName), r);
								},
								[r],
							);
						};
					};
					return (i.scopeName = n.scopeName), i;
				}
				var oe = (null == (D = globalThis) ? void 0 : D.document)
						? ed.useLayoutEffect
						: function () {},
					ot = ed[" useId ".trim().toString()] || function () {},
					or = 0;
				function on(e) {
					var t = ec(ed.useState(ot()), 2),
						r = t[0],
						n = t[1];
					return (
						oe(
							function () {
								e ||
									n(function (e) {
										return null != e ? e : String(or++);
									});
							},
							[e],
						),
						e || (r ? "radix-".concat(r) : "")
					);
				}
				function oi(e) {
					var t = ed.useRef(e);
					return (
						ed.useEffect(function () {
							t.current = e;
						}),
						ed.useMemo(function () {
							return function () {
								for (
									var e, r = arguments.length, n = Array(r), i = 0;
									i < r;
									i++
								)
									n[i] = arguments[i];
								return null == (e = t.current)
									? void 0
									: e.call.apply(e, [t].concat(ek(n)));
							};
						}, [])
					);
				}
				var oa = window.RadixUI["react-dismissable-layer"],
					oo = window.RadixUI["react-focus-scope"],
					os = window.ReactDOM,
					ou = r.n(os);
				function ol(e) {
					var t,
						r,
						n =
							((t = e),
							((r = ed.forwardRef(function (e, t) {
								var r = e.children,
									n = ew(e, ["children"]);
								if (ed.isValidElement(r)) {
									var i,
										a,
										o,
										s,
										u,
										l = (u =
											(s =
												null ==
												(a = Object.getOwnPropertyDescriptor(
													(i = r).props,
													"ref",
												))
													? void 0
													: a.get) &&
											"isReactWarning" in s &&
											s.isReactWarning)
											? i.ref
											: (u =
														(s =
															null ==
															(o = Object.getOwnPropertyDescriptor(i, "ref"))
																? void 0
																: o.get) &&
														"isReactWarning" in s &&
														s.isReactWarning)
												? i.props.ref
												: i.props.ref || i.ref,
										c = (function (e, t) {
											var r = eS({}, t);
											for (var n in t)
												!(function (n) {
													var i = e[n],
														a = t[n];
													/^on[A-Z]/.test(n)
														? i && a
															? (r[n] = function () {
																	for (
																		var e = arguments.length,
																			t = Array(e),
																			r = 0;
																		r < e;
																		r++
																	)
																		t[r] = arguments[r];
																	a.apply(void 0, ek(t)),
																		i.apply(void 0, ek(t));
																})
															: i && (r[n] = i)
														: "style" === n
															? (r[n] = eS({}, i, a))
															: "className" === n &&
																(r[n] = [i, a].filter(Boolean).join(" "));
												})(n);
											return eS({}, e, r);
										})(n, r.props);
									return (
										r.type !== ed.Fragment && (c.ref = t ? ej(t, l) : l),
										ed.cloneElement(r, c)
									);
								}
								return ed.Children.count(r) > 1 ? ed.Children.only(null) : null;
							})).displayName = "".concat(t, ".SlotClone")),
							r),
						i = ed.forwardRef(function (e, t) {
							var r = e.children,
								i = ew(e, ["children"]),
								a = ed.Children.toArray(r),
								o = a.find(od);
							if (o) {
								var s = o.props.children,
									u = a.map(function (e) {
										return e !== o
											? e
											: ed.Children.count(s) > 1
												? ed.Children.only(null)
												: ed.isValidElement(s)
													? s.props.children
													: null;
									});
								return (0, et.jsx)(
									n,
									eP(eS({}, i), {
										ref: t,
										children: ed.isValidElement(s)
											? ed.cloneElement(s, void 0, u)
											: null,
									}),
								);
							}
							return (0, et.jsx)(n, eP(eS({}, i), { ref: t, children: r }));
						});
					return (i.displayName = "".concat(e, ".Slot")), i;
				}
				var oc = Symbol("radix.slottable");
				function od(e) {
					return (
						ed.isValidElement(e) &&
						"function" == typeof e.type &&
						"__radixId" in e.type &&
						e.type.__radixId === oc
					);
				}
				var op = [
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
						var r = ol("Primitive.".concat(t)),
							n = ed.forwardRef(function (e, n) {
								var i = e.asChild,
									a = ew(e, ["asChild"]),
									o = i ? r : t;
								return (
									"u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
									(0, et.jsx)(o, eP(eS({}, a), { ref: n }))
								);
							});
						return (
							(n.displayName = "Primitive.".concat(t)),
							eP(eS({}, e), eE({}, t, n))
						);
					}, {}),
					of = ed.forwardRef(function (e, t) {
						var r,
							n,
							i = e.container,
							a = ew(e, ["container"]),
							o = ec(ed.useState(!1), 2),
							s = o[0],
							u = o[1];
						oe(function () {
							return u(!0);
						}, []);
						var l =
							i ||
							(s &&
								(null == (n = globalThis) || null == (r = n.document)
									? void 0
									: r.body));
						return l
							? ou().createPortal(
									(0, et.jsx)(op.div, eP(eS({}, a), { ref: t })),
									l,
								)
							: null;
					});
				of.displayName = "Portal";
				var ov = function (e) {
					var t,
						r,
						n,
						i,
						a,
						o,
						s,
						u,
						l,
						c,
						d,
						p,
						f,
						v,
						h,
						m,
						y,
						b = e.present,
						g = e.children,
						E =
							((t = b),
							(a = (i = ec(ed.useState(), 2))[0]),
							(o = i[1]),
							(s = ed.useRef({})),
							(u = ed.useRef(t)),
							(l = ed.useRef("none")),
							(d = (c = ec(
								((r = t ? "mounted" : "unmounted"),
								(n = {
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
								ed.useReducer(function (e, t) {
									var r = n[e][t];
									return null != r ? r : e;
								}, r)),
								2,
							))[0]),
							(p = c[1]),
							ed.useEffect(
								function () {
									var e = oh(s.current);
									l.current = "mounted" === d ? e : "none";
								},
								[d],
							),
							oe(
								function () {
									var e = s.current,
										r = u.current;
									if (r !== t) {
										var n = l.current,
											i = oh(e);
										t
											? p("MOUNT")
											: "none" === i ||
													(null == e ? void 0 : e.display) === "none"
												? p("UNMOUNT")
												: r && n !== i
													? p("ANIMATION_OUT")
													: p("UNMOUNT"),
											(u.current = t);
									}
								},
								[t, p],
							),
							oe(
								function () {
									if (a) {
										var e,
											t,
											r =
												null != (e = a.ownerDocument.defaultView) ? e : window,
											n = function (e) {
												var n = oh(s.current).includes(e.animationName);
												if (
													e.target === a &&
													n &&
													(p("ANIMATION_END"), !u.current)
												) {
													var i = a.style.animationFillMode;
													(a.style.animationFillMode = "forwards"),
														(t = r.setTimeout(function () {
															"forwards" === a.style.animationFillMode &&
																(a.style.animationFillMode = i);
														}));
												}
											},
											i = function (e) {
												e.target === a && (l.current = oh(s.current));
											};
										return (
											a.addEventListener("animationstart", i),
											a.addEventListener("animationcancel", n),
											a.addEventListener("animationend", n),
											function () {
												r.clearTimeout(t),
													a.removeEventListener("animationstart", i),
													a.removeEventListener("animationcancel", n),
													a.removeEventListener("animationend", n);
											}
										);
									}
									p("ANIMATION_END");
								},
								[a, p],
							),
							{
								isPresent: ["mounted", "unmountSuspended"].includes(d),
								ref: ed.useCallback(function (e) {
									e && (s.current = getComputedStyle(e)), o(e);
								}, []),
							}),
						S =
							"function" == typeof g
								? g({ present: E.isPresent })
								: ed.Children.only(g),
						P = eD(
							E.ref,
							(y =
								(m =
									null ==
									(v = Object.getOwnPropertyDescriptor((f = S).props, "ref"))
										? void 0
										: v.get) &&
								"isReactWarning" in m &&
								m.isReactWarning)
								? f.ref
								: (y =
											(m =
												null == (h = Object.getOwnPropertyDescriptor(f, "ref"))
													? void 0
													: h.get) &&
											"isReactWarning" in m &&
											m.isReactWarning)
									? f.props.ref
									: f.props.ref || f.ref,
						);
					return "function" == typeof g || E.isPresent
						? ed.cloneElement(S, { ref: P })
						: null;
				};
				function oh(e) {
					return (null == e ? void 0 : e.animationName) || "none";
				}
				ov.displayName = "Presence";
				var om = window.RadixUI["react-focus-guards"],
					oy = function () {
						return (oy =
							Object.assign ||
							function (e) {
								for (var t, r = 1, n = arguments.length; r < n; r++)
									for (var i in (t = arguments[r]))
										Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
								return e;
							}).apply(this, arguments);
					};
				function ob(e, t) {
					var r = {};
					for (var n in e)
						Object.prototype.hasOwnProperty.call(e, n) &&
							0 > t.indexOf(n) &&
							(r[n] = e[n]);
					if (null != e && "function" == typeof Object.getOwnPropertySymbols)
						for (
							var i = 0, n = Object.getOwnPropertySymbols(e);
							i < n.length;
							i++
						)
							0 > t.indexOf(n[i]) &&
								Object.prototype.propertyIsEnumerable.call(e, n[i]) &&
								(r[n[i]] = e[n[i]]);
					return r;
				}
				var og = "right-scroll-bar-position",
					oE = "width-before-scroll-bar";
				function oS(e, t) {
					return "function" == typeof e ? e(t) : e && (e.current = t), e;
				}
				var oP = "u" > typeof window ? ed.useLayoutEffect : ed.useEffect,
					ow = new WeakMap(),
					ox =
						(void 0 === y && (y = {}),
						((void 0 === b &&
							(b = function (e) {
								return e;
							}),
						(g = []),
						(E = !1),
						(S = {
							read: function () {
								if (E)
									throw Error(
										"Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
									);
								return g.length ? g[g.length - 1] : null;
							},
							useMedium: function (e) {
								var t = b(e, E);
								return (
									g.push(t),
									function () {
										g = g.filter(function (e) {
											return e !== t;
										});
									}
								);
							},
							assignSyncMedium: function (e) {
								for (E = !0; g.length; ) {
									var t = g;
									(g = []), t.forEach(e);
								}
								g = {
									push: function (t) {
										return e(t);
									},
									filter: function () {
										return g;
									},
								};
							},
							assignMedium: function (e) {
								E = !0;
								var t = [];
								if (g.length) {
									var r = g;
									(g = []), r.forEach(e), (t = g);
								}
								var n = function () {
										var r = t;
										(t = []), r.forEach(e);
									},
									i = function () {
										return Promise.resolve().then(n);
									};
								i(),
									(g = {
										push: function (e) {
											t.push(e), i();
										},
										filter: function (e) {
											return (t = t.filter(e)), g;
										},
									});
							},
						})).options = oy({ async: !0, ssr: !1 }, y)),
						S),
					oT = function () {},
					o_ = ed.forwardRef(function (e, t) {
						var r,
							n,
							i,
							a,
							o = ed.useRef(null),
							s = ed.useState({
								onScrollCapture: oT,
								onWheelCapture: oT,
								onTouchMoveCapture: oT,
							}),
							u = s[0],
							l = s[1],
							c = e.forwardProps,
							d = e.children,
							p = e.className,
							f = e.removeScrollBar,
							v = e.enabled,
							h = e.shards,
							m = e.sideCar,
							y = e.noRelative,
							b = e.noIsolation,
							g = e.inert,
							E = e.allowPinchZoom,
							S = e.as,
							P = e.gapMode,
							w = ob(e, [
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
							x =
								((r = [o, t]),
								(n = function (e) {
									return r.forEach(function (t) {
										return oS(t, e);
									});
								}),
								((i = (0, ed.useState)(function () {
									return {
										value: null,
										callback: n,
										facade: {
											get current() {
												return i.value;
											},
											set current(value) {
												var e = i.value;
												e !== value &&
													((i.value = value), i.callback(value, e));
											},
										},
									};
								})[0]).callback = n),
								(a = i.facade),
								oP(
									function () {
										var e = ow.get(a);
										if (e) {
											var t = new Set(e),
												n = new Set(r),
												i = a.current;
											t.forEach(function (e) {
												n.has(e) || oS(e, null);
											}),
												n.forEach(function (e) {
													t.has(e) || oS(e, i);
												});
										}
										ow.set(a, r);
									},
									[r],
								),
								a),
							T = oy(oy({}, w), u);
						return ed.createElement(
							ed.Fragment,
							null,
							v &&
								ed.createElement(m, {
									sideCar: ox,
									removeScrollBar: f,
									shards: h,
									noRelative: y,
									noIsolation: b,
									inert: g,
									setCallbacks: l,
									allowPinchZoom: !!E,
									lockRef: o,
									gapMode: P,
								}),
							c
								? ed.cloneElement(
										ed.Children.only(d),
										oy(oy({}, T), { ref: x }),
									)
								: ed.createElement(
										void 0 === S ? "div" : S,
										oy({}, T, { className: p, ref: x }),
										d,
									),
						);
					});
				(o_.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
					(o_.classNames = { fullWidth: oE, zeroRight: og });
				var oI = function (e) {
					var t = e.sideCar,
						r = ob(e, ["sideCar"]);
					if (!t)
						throw Error(
							"Sidecar: please provide `sideCar` property to import the right car",
						);
					var n = t.read();
					if (!n) throw Error("Sidecar medium not found");
					return ed.createElement(n, oy({}, r));
				};
				oI.isSideCarExport = !0;
				var oC = function () {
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
										var t = B || r.nc;
										return t && e.setAttribute("nonce", t), e;
									})())
								) {
									var i, a;
									(i = t).styleSheet
										? (i.styleSheet.cssText = n)
										: i.appendChild(document.createTextNode(n)),
										(a = t),
										(
											document.head || document.getElementsByTagName("head")[0]
										).appendChild(a);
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
					oR = function () {
						var e = oC();
						return function (t, r) {
							ed.useEffect(
								function () {
									return (
										e.add(t),
										function () {
											e.remove();
										}
									);
								},
								[t && r],
							);
						};
					},
					oA = function () {
						var e = oR();
						return function (t) {
							return e(t.styles, t.dynamic), null;
						};
					},
					oN = { left: 0, top: 0, right: 0, gap: 0 },
					oU = function (e) {
						return parseInt(e || "", 10) || 0;
					},
					oL = function (e) {
						var t = window.getComputedStyle(document.body),
							r = t["padding" === e ? "paddingLeft" : "marginLeft"],
							n = t["padding" === e ? "paddingTop" : "marginTop"],
							i = t["padding" === e ? "paddingRight" : "marginRight"];
						return [oU(r), oU(n), oU(i)];
					},
					oO = function (e) {
						if ((void 0 === e && (e = "margin"), "u" < typeof window))
							return oN;
						var t = oL(e),
							r = document.documentElement.clientWidth,
							n = window.innerWidth;
						return {
							left: t[0],
							top: t[1],
							right: t[2],
							gap: Math.max(0, n - r + t[2] - t[0]),
						};
					},
					ok = oA(),
					oM = "data-scroll-locked",
					oj = function (e, t, r, n) {
						var i = e.left,
							a = e.top,
							o = e.right,
							s = e.gap;
						return (
							void 0 === r && (r = "margin"),
							"\n  ."
								.concat("with-scroll-bars-hidden", " {\n   overflow: hidden ")
								.concat(n, ";\n   padding-right: ")
								.concat(s, "px ")
								.concat(n, ";\n  }\n  body[")
								.concat(oM, "] {\n    overflow: hidden ")
								.concat(n, ";\n    overscroll-behavior: contain;\n    ")
								.concat(
									[
										t && "position: relative ".concat(n, ";"),
										"margin" === r &&
											"\n    padding-left: "
												.concat(i, "px;\n    padding-top: ")
												.concat(a, "px;\n    padding-right: ")
												.concat(
													o,
													"px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ",
												)
												.concat(s, "px ")
												.concat(n, ";\n    "),
										"padding" === r &&
											"padding-right: ".concat(s, "px ").concat(n, ";"),
									]
										.filter(Boolean)
										.join(""),
									"\n  }\n  \n  .",
								)
								.concat(og, " {\n    right: ")
								.concat(s, "px ")
								.concat(n, ";\n  }\n  \n  .")
								.concat(oE, " {\n    margin-right: ")
								.concat(s, "px ")
								.concat(n, ";\n  }\n  \n  .")
								.concat(og, " .")
								.concat(og, " {\n    right: 0 ")
								.concat(n, ";\n  }\n  \n  .")
								.concat(oE, " .")
								.concat(oE, " {\n    margin-right: 0 ")
								.concat(n, ";\n  }\n  \n  body[")
								.concat(oM, "] {\n    ")
								.concat("--removed-body-scroll-bar-size", ": ")
								.concat(s, "px;\n  }\n")
						);
					},
					oD = function () {
						var e = parseInt(document.body.getAttribute(oM) || "0", 10);
						return isFinite(e) ? e : 0;
					},
					oB = function () {
						ed.useEffect(function () {
							return (
								document.body.setAttribute(oM, (oD() + 1).toString()),
								function () {
									var e = oD() - 1;
									e <= 0
										? document.body.removeAttribute(oM)
										: document.body.setAttribute(oM, e.toString());
								}
							);
						}, []);
					},
					oF = function (e) {
						var t = e.noRelative,
							r = e.noImportant,
							n = e.gapMode,
							i = void 0 === n ? "margin" : n;
						oB();
						var a = ed.useMemo(
							function () {
								return oO(i);
							},
							[i],
						);
						return ed.createElement(ok, {
							styles: oj(a, !t, i, r ? "" : "!important"),
						});
					},
					oG = !1;
				if ("u" > typeof window)
					try {
						var oH = Object.defineProperty({}, "passive", {
							get: function () {
								return (oG = !0), !0;
							},
						});
						window.addEventListener("test", oH, oH),
							window.removeEventListener("test", oH, oH);
					} catch (e) {
						oG = !1;
					}
				var oW = !!oG && { passive: !1 },
					oV = function (e, t) {
						if (!(0, em._)(e, Element)) return !1;
						var r = window.getComputedStyle(e);
						return (
							"hidden" !== r[t] &&
							(r.overflowY !== r.overflowX ||
								"TEXTAREA" === e.tagName ||
								"visible" !== r[t])
						);
					},
					oq = function (e, t) {
						var r = t.ownerDocument,
							n = t;
						do {
							if (
								("u" > typeof ShadowRoot &&
									(0, em._)(n, ShadowRoot) &&
									(n = n.host),
								oz(e, n))
							) {
								var i = oX(e, n);
								if (i[1] > i[2]) return !0;
							}
							n = n.parentNode;
						} while (n && n !== r.body);
						return !1;
					},
					oz = function (e, t) {
						return "v" === e ? oV(t, "overflowY") : oV(t, "overflowX");
					},
					oX = function (e, t) {
						return "v" === e
							? [t.scrollTop, t.scrollHeight, t.clientHeight]
							: [t.scrollLeft, t.scrollWidth, t.clientWidth];
					},
					oK = function (e, t, r, n, i) {
						var a,
							o =
								((a = window.getComputedStyle(t).direction),
								"h" === e && "rtl" === a ? -1 : 1),
							s = o * n,
							u = r.target,
							l = t.contains(u),
							c = !1,
							d = s > 0,
							p = 0,
							f = 0;
						do {
							if (!u) break;
							var v = oX(e, u),
								h = v[0],
								m = v[1] - v[2] - o * h;
							(h || m) && oz(e, u) && ((p += m), (f += h));
							var y = u.parentNode;
							u = y && y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? y.host : y;
						} while (
							(!l && u !== document.body) ||
							(l && (t.contains(u) || t === u))
						);
						return (
							d && ((i && 1 > Math.abs(p)) || (!i && s > p))
								? (c = !0)
								: !d && ((i && 1 > Math.abs(f)) || (!i && -s > f)) && (c = !0),
							c
						);
					},
					oY = function (e) {
						return "changedTouches" in e
							? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
							: [0, 0];
					},
					oJ = function (e) {
						return [e.deltaX, e.deltaY];
					},
					oZ = function (e) {
						return e && "current" in e ? e.current : e;
					},
					oQ = 0,
					o$ = [],
					o0 =
						((P = function (e) {
							var t = ed.useRef([]),
								r = ed.useRef([0, 0]),
								n = ed.useRef(),
								i = ed.useState(oQ++)[0],
								a = ed.useState(oA)[0],
								o = ed.useRef(e);
							ed.useEffect(
								function () {
									o.current = e;
								},
								[e],
							),
								ed.useEffect(
									function () {
										if (e.inert) {
											document.body.classList.add(
												"block-interactivity-".concat(i),
											);
											var t = (function (e, t, r) {
												if (r || 2 == arguments.length)
													for (var n, i = 0, a = t.length; i < a; i++)
														(!n && i in t) ||
															(n || (n = Array.prototype.slice.call(t, 0, i)),
															(n[i] = t[i]));
												return e.concat(n || Array.prototype.slice.call(t));
											})(
												[e.lockRef.current],
												(e.shards || []).map(oZ),
												!0,
											).filter(Boolean);
											return (
												t.forEach(function (e) {
													return e.classList.add(
														"allow-interactivity-".concat(i),
													);
												}),
												function () {
													document.body.classList.remove(
														"block-interactivity-".concat(i),
													),
														t.forEach(function (e) {
															return e.classList.remove(
																"allow-interactivity-".concat(i),
															);
														});
												}
											);
										}
									},
									[e.inert, e.lockRef.current, e.shards],
								);
							var s = ed.useCallback(function (e, t) {
									if (
										("touches" in e && 2 === e.touches.length) ||
										("wheel" === e.type && e.ctrlKey)
									)
										return !o.current.allowPinchZoom;
									var i,
										a = oY(e),
										s = r.current,
										u = "deltaX" in e ? e.deltaX : s[0] - a[0],
										l = "deltaY" in e ? e.deltaY : s[1] - a[1],
										c = e.target,
										d = Math.abs(u) > Math.abs(l) ? "h" : "v";
									if ("touches" in e && "h" === d && "range" === c.type)
										return !1;
									var p = oq(d, c);
									if (!p) return !0;
									if (
										(p
											? (i = d)
											: ((i = "v" === d ? "h" : "v"), (p = oq(d, c))),
										!p)
									)
										return !1;
									if (
										(!n.current &&
											"changedTouches" in e &&
											(u || l) &&
											(n.current = i),
										!i)
									)
										return !0;
									var f = n.current || i;
									return oK(f, t, e, "h" === f ? u : l, !0);
								}, []),
								u = ed.useCallback(function (e) {
									if (o$.length && o$[o$.length - 1] === a) {
										var r = "deltaY" in e ? oJ(e) : oY(e),
											n = t.current.filter(function (t) {
												var n;
												return (
													t.name === e.type &&
													(t.target === e.target ||
														e.target === t.shadowParent) &&
													((n = t.delta), n[0] === r[0] && n[1] === r[1])
												);
											})[0];
										if (n && n.should) {
											e.cancelable && e.preventDefault();
											return;
										}
										if (!n) {
											var i = (o.current.shards || [])
												.map(oZ)
												.filter(Boolean)
												.filter(function (t) {
													return t.contains(e.target);
												});
											(i.length > 0 ? s(e, i[0]) : !o.current.noIsolation) &&
												e.cancelable &&
												e.preventDefault();
										}
									}
								}, []),
								l = ed.useCallback(function (e, r, n, i) {
									var a = {
										name: e,
										delta: r,
										target: n,
										should: i,
										shadowParent: (function (e) {
											for (var t = null; null !== e; )
												(0, em._)(e, ShadowRoot) &&
													((t = e.host), (e = e.host)),
													(e = e.parentNode);
											return t;
										})(n),
									};
									t.current.push(a),
										setTimeout(function () {
											t.current = t.current.filter(function (e) {
												return e !== a;
											});
										}, 1);
								}, []),
								c = ed.useCallback(function (e) {
									(r.current = oY(e)), (n.current = void 0);
								}, []),
								d = ed.useCallback(function (t) {
									l(t.type, oJ(t), t.target, s(t, e.lockRef.current));
								}, []),
								p = ed.useCallback(function (t) {
									l(t.type, oY(t), t.target, s(t, e.lockRef.current));
								}, []);
							ed.useEffect(function () {
								return (
									o$.push(a),
									e.setCallbacks({
										onScrollCapture: d,
										onWheelCapture: d,
										onTouchMoveCapture: p,
									}),
									document.addEventListener("wheel", u, oW),
									document.addEventListener("touchmove", u, oW),
									document.addEventListener("touchstart", c, oW),
									function () {
										(o$ = o$.filter(function (e) {
											return e !== a;
										})),
											document.removeEventListener("wheel", u, oW),
											document.removeEventListener("touchmove", u, oW),
											document.removeEventListener("touchstart", c, oW);
									}
								);
							}, []);
							var f = e.removeScrollBar,
								v = e.inert;
							return ed.createElement(
								ed.Fragment,
								null,
								v
									? ed.createElement(a, {
											styles: "\n  .block-interactivity-"
												.concat(
													i,
													" {pointer-events: none;}\n  .allow-interactivity-",
												)
												.concat(i, " {pointer-events: all;}\n"),
										})
									: null,
								f
									? ed.createElement(oF, {
											noRelative: e.noRelative,
											gapMode: e.gapMode,
										})
									: null,
							);
						}),
						ox.useMedium(P),
						oI),
					o1 = ed.forwardRef(function (e, t) {
						return ed.createElement(o_, oy({}, e, { ref: t, sideCar: o0 }));
					});
				o1.classNames = o_.classNames;
				var o2 = new WeakMap(),
					o4 = new WeakMap(),
					o3 = {},
					o5 = 0,
					o6 = function (e) {
						return e && (e.host || o6(e.parentNode));
					},
					o8 = function (e, t, r, n) {
						var i = (Array.isArray(e) ? e : [e])
							.map(function (e) {
								if (t.contains(e)) return e;
								var r = o6(e);
								return r && t.contains(r)
									? r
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
						o3[r] || (o3[r] = new WeakMap());
						var a = o3[r],
							o = [],
							s = new Set(),
							u = new Set(i),
							l = function (e) {
								!e || s.has(e) || (s.add(e), l(e.parentNode));
							};
						i.forEach(l);
						var c = function (e) {
							!e ||
								u.has(e) ||
								Array.prototype.forEach.call(e.children, function (e) {
									if (s.has(e)) c(e);
									else
										try {
											var t = e.getAttribute(n),
												i = null !== t && "false" !== t,
												u = (o2.get(e) || 0) + 1,
												l = (a.get(e) || 0) + 1;
											o2.set(e, u),
												a.set(e, l),
												o.push(e),
												1 === u && i && o4.set(e, !0),
												1 === l && e.setAttribute(r, "true"),
												i || e.setAttribute(n, "true");
										} catch (t) {
											console.error("aria-hidden: cannot operate on ", e, t);
										}
								});
						};
						return (
							c(t),
							s.clear(),
							o5++,
							function () {
								o.forEach(function (e) {
									var t = o2.get(e) - 1,
										i = a.get(e) - 1;
									o2.set(e, t),
										a.set(e, i),
										t || (o4.has(e) || e.removeAttribute(n), o4.delete(e)),
										i || e.removeAttribute(r);
								}),
									--o5 ||
										((o2 = new WeakMap()),
										(o2 = new WeakMap()),
										(o4 = new WeakMap()),
										(o3 = {}));
							}
						);
					},
					o7 = function (e, t, r) {
						void 0 === r && (r = "data-aria-hidden");
						var n = Array.from(Array.isArray(e) ? e : [e]),
							i =
								t ||
								("u" < typeof document
									? null
									: (Array.isArray(e) ? e[0] : e).ownerDocument.body);
						return i
							? (n.push.apply(
									n,
									Array.from(i.querySelectorAll("[aria-live], script")),
								),
								o8(n, i, r, "aria-hidden"))
							: function () {
									return null;
								};
					},
					o9 = "Dialog",
					se = ec(
						(function (e) {
							var t =
									arguments.length > 1 && void 0 !== arguments[1]
										? arguments[1]
										: [],
								r = [],
								n = function () {
									var t = r.map(function (e) {
										return ed.createContext(e);
									});
									return function (r) {
										var n = (null == r ? void 0 : r[e]) || t;
										return ed.useMemo(
											function () {
												return eE(
													{},
													"__scope".concat(e),
													eP(eS({}, r), eE({}, e, n)),
												);
											},
											[r, n],
										);
									};
								};
							return (
								(n.scopeName = e),
								[
									function (t, n) {
										var i = ed.createContext(n),
											a = r.length;
										r = ek(r).concat([n]);
										var o = function (t) {
											var r,
												n = t.scope,
												o = t.children,
												s = ew(t, ["scope", "children"]),
												u =
													(null == n || null == (r = n[e]) ? void 0 : r[a]) ||
													i,
												l = ed.useMemo(function () {
													return s;
												}, Object.values(s));
											return (0, et.jsx)(u.Provider, { value: l, children: o });
										};
										return (
											(o.displayName = t + "Provider"),
											[
												o,
												function (r, o) {
													var s,
														u =
															(null == o || null == (s = o[e])
																? void 0
																: s[a]) || i,
														l = ed.useContext(u);
													if (l) return l;
													if (void 0 !== n) return n;
													throw Error(
														"`"
															.concat(r, "` must be used within `")
															.concat(t, "`"),
													);
												},
											]
										);
									},
									a9.apply(void 0, [n].concat(ek(t))),
								]
							);
						})(o9),
						2,
					),
					st = se[0];
				se[1];
				var sr = ec(st(o9), 2),
					sn = sr[0],
					si = sr[1],
					sa = function (e) {
						var t,
							r,
							n,
							i,
							a,
							o,
							s,
							u,
							l,
							c,
							d,
							p,
							f,
							v,
							h,
							m,
							y,
							b = e.__scopeDialog,
							g = e.children,
							E = e.open,
							S = e.defaultOpen,
							P = e.onOpenChange,
							w = e.modal,
							x = ed.useRef(null),
							T = ed.useRef(null),
							_ = ec(
								((l = (u = { prop: E, defaultProp: S, onChange: P }).prop),
								(f = (p = ec(
									((r = (t = {
										defaultProp: u.defaultProp,
										onChange: (d =
											void 0 === (c = u.onChange) ? function () {} : c),
									}).defaultProp),
									(n = t.onChange),
									(a = ec((i = ed.useState(r)), 1)[0]),
									(o = ed.useRef(a)),
									(s = oi(n)),
									ed.useEffect(
										function () {
											o.current !== a && (s(a), (o.current = a));
										},
										[a, o, s],
									),
									i),
									2,
								))[0]),
								(v = p[1]),
								(m = (h = void 0 !== l) ? l : f),
								(y = oi(d)),
								[
									m,
									ed.useCallback(
										function (e) {
											if (h) {
												var t = "function" == typeof e ? e(l) : e;
												t !== l && y(t);
											} else v(e);
										},
										[h, l, v, y],
									),
								]),
								2,
							),
							I = _[0],
							C = _[1];
						return (0, et.jsx)(sn, {
							scope: b,
							triggerRef: x,
							contentRef: T,
							contentId: on(),
							titleId: on(),
							descriptionId: on(),
							open: void 0 !== I && I,
							onOpenChange: C,
							onOpenToggle: ed.useCallback(
								function () {
									return C(function (e) {
										return !e;
									});
								},
								[C],
							),
							modal: void 0 === w || w,
							children: g,
						});
					};
				sa.displayName = o9;
				var so = "DialogTrigger";
				ed.forwardRef(function (e, t) {
					var r = e.__scopeDialog,
						n = ew(e, ["__scopeDialog"]),
						i = si(so, r),
						a = eD(t, i.triggerRef);
					return (0, et.jsx)(
						op.button,
						eP(
							eS(
								{
									type: "button",
									"aria-haspopup": "dialog",
									"aria-expanded": i.open,
									"aria-controls": i.contentId,
									"data-state": s_(i.open),
								},
								n,
							),
							{ ref: a, onClick: a7(e.onClick, i.onOpenToggle) },
						),
					);
				}).displayName = so;
				var ss = "DialogPortal",
					su = ec(st(ss, { forceMount: void 0 }), 2),
					sl = su[0],
					sc = su[1],
					sd = function (e) {
						var t = e.__scopeDialog,
							r = e.forceMount,
							n = e.children,
							i = e.container,
							a = si(ss, t);
						return (0, et.jsx)(sl, {
							scope: t,
							forceMount: r,
							children: ed.Children.map(n, function (e) {
								return (0, et.jsx)(ov, {
									present: r || a.open,
									children: (0, et.jsx)(of, {
										asChild: !0,
										container: i,
										children: e,
									}),
								});
							}),
						});
					};
				sd.displayName = ss;
				var sp = "DialogOverlay",
					sf = ed.forwardRef(function (e, t) {
						var r = sc(sp, e.__scopeDialog),
							n = e.forceMount,
							i = void 0 === n ? r.forceMount : n,
							a = ew(e, ["forceMount"]),
							o = si(sp, e.__scopeDialog);
						return o.modal
							? (0, et.jsx)(ov, {
									present: i || o.open,
									children: (0, et.jsx)(sh, eP(eS({}, a), { ref: t })),
								})
							: null;
					});
				sf.displayName = sp;
				var sv = ol("DialogOverlay.RemoveScroll"),
					sh = ed.forwardRef(function (e, t) {
						var r = e.__scopeDialog,
							n = ew(e, ["__scopeDialog"]),
							i = si(sp, r);
						return (0, et.jsx)(o1, {
							as: sv,
							allowPinchZoom: !0,
							shards: [i.contentRef],
							children: (0, et.jsx)(
								op.div,
								eP(eS({ "data-state": s_(i.open) }, n), {
									ref: t,
									style: eS({ pointerEvents: "auto" }, n.style),
								}),
							),
						});
					}),
					sm = "DialogContent",
					sy = ed.forwardRef(function (e, t) {
						var r = sc(sm, e.__scopeDialog),
							n = e.forceMount,
							i = void 0 === n ? r.forceMount : n,
							a = ew(e, ["forceMount"]),
							o = si(sm, e.__scopeDialog);
						return (0, et.jsx)(ov, {
							present: i || o.open,
							children: o.modal
								? (0, et.jsx)(sb, eP(eS({}, a), { ref: t }))
								: (0, et.jsx)(sg, eP(eS({}, a), { ref: t })),
						});
					});
				sy.displayName = sm;
				var sb = ed.forwardRef(function (e, t) {
						var r = si(sm, e.__scopeDialog),
							n = ed.useRef(null),
							i = eD(t, r.contentRef, n);
						return (
							ed.useEffect(function () {
								var e = n.current;
								if (e) return o7(e);
							}, []),
							(0, et.jsx)(
								sE,
								eP(eS({}, e), {
									ref: i,
									trapFocus: r.open,
									disableOutsidePointerEvents: !0,
									onCloseAutoFocus: a7(e.onCloseAutoFocus, function (e) {
										var t;
										e.preventDefault(),
											null == (t = r.triggerRef.current) || t.focus();
									}),
									onPointerDownOutside: a7(
										e.onPointerDownOutside,
										function (e) {
											var t = e.detail.originalEvent,
												r = 0 === t.button && !0 === t.ctrlKey;
											(2 === t.button || r) && e.preventDefault();
										},
									),
									onFocusOutside: a7(e.onFocusOutside, function (e) {
										return e.preventDefault();
									}),
								}),
							)
						);
					}),
					sg = ed.forwardRef(function (e, t) {
						var r = si(sm, e.__scopeDialog),
							n = ed.useRef(!1),
							i = ed.useRef(!1);
						return (0, et.jsx)(
							sE,
							eP(eS({}, e), {
								ref: t,
								trapFocus: !1,
								disableOutsidePointerEvents: !1,
								onCloseAutoFocus: function (t) {
									var a, o;
									null == (a = e.onCloseAutoFocus) || a.call(e, t),
										t.defaultPrevented ||
											(n.current ||
												null == (o = r.triggerRef.current) ||
												o.focus(),
											t.preventDefault()),
										(n.current = !1),
										(i.current = !1);
								},
								onInteractOutside: function (t) {
									null == (a = e.onInteractOutside) || a.call(e, t),
										t.defaultPrevented ||
											((n.current = !0),
											"pointerdown" === t.detail.originalEvent.type &&
												(i.current = !0));
									var a,
										o,
										s = t.target;
									(null == (o = r.triggerRef.current)
										? void 0
										: o.contains(s)) && t.preventDefault(),
										"focusin" === t.detail.originalEvent.type &&
											i.current &&
											t.preventDefault();
								},
							}),
						);
					}),
					sE = ed.forwardRef(function (e, t) {
						var r = e.__scopeDialog,
							n = e.trapFocus,
							i = e.onOpenAutoFocus,
							a = e.onCloseAutoFocus,
							o = ew(e, [
								"__scopeDialog",
								"trapFocus",
								"onOpenAutoFocus",
								"onCloseAutoFocus",
							]),
							s = si(sm, r),
							u = ed.useRef(null),
							l = eD(t, u);
						return (
							(0, om.useFocusGuards)(),
							(0, et.jsxs)(et.Fragment, {
								children: [
									(0, et.jsx)(oo.FocusScope, {
										asChild: !0,
										loop: !0,
										trapped: n,
										onMountAutoFocus: i,
										onUnmountAutoFocus: a,
										children: (0, et.jsx)(
											oa.DismissableLayer,
											eP(
												eS(
													{
														role: "dialog",
														id: s.contentId,
														"aria-describedby": s.descriptionId,
														"aria-labelledby": s.titleId,
														"data-state": s_(s.open),
													},
													o,
												),
												{
													ref: l,
													onDismiss: function () {
														return s.onOpenChange(!1);
													},
												},
											),
										),
									}),
									(0, et.jsxs)(et.Fragment, {
										children: [
											(0, et.jsx)(sA, { titleId: s.titleId }),
											(0, et.jsx)(sN, {
												contentRef: u,
												descriptionId: s.descriptionId,
											}),
										],
									}),
								],
							})
						);
					}),
					sS = "DialogTitle",
					sP = ed.forwardRef(function (e, t) {
						var r = e.__scopeDialog,
							n = ew(e, ["__scopeDialog"]),
							i = si(sS, r);
						return (0, et.jsx)(op.h2, eP(eS({ id: i.titleId }, n), { ref: t }));
					});
				sP.displayName = sS;
				var sw = "DialogDescription";
				ed.forwardRef(function (e, t) {
					var r = e.__scopeDialog,
						n = ew(e, ["__scopeDialog"]),
						i = si(sw, r);
					return (0, et.jsx)(
						op.p,
						eP(eS({ id: i.descriptionId }, n), { ref: t }),
					);
				}).displayName = sw;
				var sx = "DialogClose",
					sT = ed.forwardRef(function (e, t) {
						var r = e.__scopeDialog,
							n = ew(e, ["__scopeDialog"]),
							i = si(sx, r);
						return (0, et.jsx)(
							op.button,
							eP(eS({ type: "button" }, n), {
								ref: t,
								onClick: a7(e.onClick, function () {
									return i.onOpenChange(!1);
								}),
							}),
						);
					});
				function s_(e) {
					return e ? "open" : "closed";
				}
				sT.displayName = sx;
				var sI = "DialogTitleWarning",
					sC = ec(
						((w = { contentName: sm, titleName: sS, docsSlug: "dialog" }),
						(x = ed.createContext(w)),
						((T = function (e) {
							var t = e.children,
								r = ew(e, ["children"]),
								n = ed.useMemo(function () {
									return r;
								}, Object.values(r));
							return (0, et.jsx)(x.Provider, { value: n, children: t });
						}).displayName = sI + "Provider"),
						[
							T,
							function (e) {
								var t = ed.useContext(x);
								if (t) return t;
								if (void 0 !== w) return w;
								throw Error(
									"`".concat(e, "` must be used within `").concat(sI, "`"),
								);
							},
						]),
						2,
					),
					sR = (sC[0], sC[1]),
					sA = function (e) {
						var t = e.titleId,
							r = sR(sI),
							n = "`"
								.concat(r.contentName, "` requires a `")
								.concat(
									r.titleName,
									"` for the component to be accessible for screen reader users.\n\nIf you want to hide the `",
								)
								.concat(
									r.titleName,
									"`, you can wrap it with our VisuallyHidden component.\n\nFor more information, see https://radix-ui.com/primitives/docs/components/",
								)
								.concat(r.docsSlug);
						return (
							ed.useEffect(
								function () {
									t && (document.getElementById(t) || console.error(n));
								},
								[n, t],
							),
							null
						);
					},
					sN = function (e) {
						var t = e.contentRef,
							r = e.descriptionId,
							n = sR("DialogDescriptionWarning"),
							i =
								"Warning: Missing `Description` or `aria-describedby={undefined}` for {".concat(
									n.contentName,
									"}.",
								);
						return (
							ed.useEffect(
								function () {
									var e,
										n =
											null == (e = t.current)
												? void 0
												: e.getAttribute("aria-describedby");
									r && n && (document.getElementById(r) || console.warn(i));
								},
								[i, t, r],
							),
							null
						);
					},
					sU = function (e) {
						var t = e.type,
							r = e.sideSheetSide,
							n = e.isSideSheetFlush,
							i = e.sideSheetSize,
							a = e.centerSheetSize,
							o = e.children,
							s = e.overlayClassName,
							u = e.contentClassName,
							l = e.onOpenAutoFocus,
							c = e.onCloseAutoFocus,
							d = e.onPointerDownOutside,
							p = e.onEscapeKeyDown,
							f = e.onInteractOutside;
						return ep().createElement(
							sd,
							null,
							ep().createElement(
								sf,
								{
									"data-testid": "fui-base-sheet-overlay",
									"data-type": t,
									"data-side":
										"sideSheet" === t ? (void 0 === r ? "right" : r) : void 0,
									"data-flush": "sideSheet" === t ? void 0 !== n && n : void 0,
									"data-side-size": "sideSheet" === t ? i : void 0,
									"data-size":
										"centerSheet" === t
											? void 0 === a
												? "Medium"
												: a
											: void 0,
									className: eI(
										"fui-base-sheet-overlay",
										"foundation-web-portal-zindex fixed inset-[0] flex",
										s,
									),
								},
								ep().createElement(
									sy,
									{
										"data-testid": "fui-base-sheet-content",
										className: eI(
											"fui-base-sheet-content relative bg-surface-100 stroke-muted stroke-standard shadow-transient-high",
											"flex flex-col clip",
											u,
										),
										onOpenAutoFocus: l,
										onCloseAutoFocus: c,
										onPointerDownOutside: d,
										onEscapeKeyDown: p,
										onInteractOutside: f,
									},
									o,
								),
							),
						);
					},
					sL = function (e) {
						return (
							("function" != typeof e.checkVisibility || e.checkVisibility()) &&
							!(
								("disabled" in e && e.disabled) ||
								"true" === e.getAttribute("aria-disabled")
							)
						);
					},
					sO = function (e) {
						(0, em._)(e, HTMLInputElement) &&
							"function" == typeof e.select &&
							e.select();
					},
					sk = function (e) {
						var t = e.currentTarget;
						if (t) {
							var r = t.querySelectorAll("[data-autofocus-priority]");
							if (0 !== r.length) {
								var n = [];
								r.forEach(function (e) {
									var t = parseInt(
										e.getAttribute("data-autofocus-priority") || "",
										10,
									);
									!Number.isNaN(t) &&
										(0, em._)(e, HTMLElement) &&
										n.push({ element: e, priority: t });
								}),
									n.sort(function (e, t) {
										return e.priority - t.priority;
									});
								var i = n.find(function (e) {
									return sL(e.element);
								});
								if (i) {
									e.preventDefault();
									var a = document.activeElement === i.element;
									i.element.focus(), a || sO(i.element);
								}
							}
						}
					};
				r(977);
				var sM = "u" > typeof window ? ed.useLayoutEffect : ed.useEffect,
					sj = "u" < typeof window;
				function sD(e) {
					var t =
							arguments.length > 1 && void 0 !== arguments[1]
								? arguments[1]
								: {},
						r = t.defaultValue,
						n = void 0 !== r && r,
						i = t.initializeWithValue,
						a = void 0 === i || i,
						o = function (e) {
							return sj ? n : window.matchMedia(e).matches;
						},
						s = ec(
							(0, ed.useState)(function () {
								return a ? o(e) : n;
							}),
							2,
						),
						u = s[0],
						l = s[1];
					function c() {
						l(o(e));
					}
					return (
						sM(
							function () {
								var t = window.matchMedia(e);
								return (
									c(),
									t.addListener
										? t.addListener(c)
										: t.addEventListener("change", c),
									function () {
										t.removeListener
											? t.removeListener(c)
											: t.removeEventListener("change", c);
									}
								);
							},
							[e],
						),
						u
					);
				}
				var sB = Symbol("radix.slottable");
				function sF(e) {
					return (
						ed.isValidElement(e) &&
						"function" == typeof e.type &&
						"__radixId" in e.type &&
						e.type.__radixId === sB
					);
				}
				var sG = [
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
						var r,
							n,
							i,
							a,
							o,
							s =
								((r = i = "Primitive.".concat(t)),
								((n = ed.forwardRef(function (e, t) {
									var r = e.children,
										n = ew(e, ["children"]);
									if (ed.isValidElement(r)) {
										var i,
											a,
											o,
											s,
											u,
											l = (u =
												(s =
													null ==
													(a = Object.getOwnPropertyDescriptor(
														(i = r).props,
														"ref",
													))
														? void 0
														: a.get) &&
												"isReactWarning" in s &&
												s.isReactWarning)
												? i.ref
												: (u =
															(s =
																null ==
																(o = Object.getOwnPropertyDescriptor(i, "ref"))
																	? void 0
																	: o.get) &&
															"isReactWarning" in s &&
															s.isReactWarning)
													? i.props.ref
													: i.props.ref || i.ref,
											c = (function (e, t) {
												var r = eS({}, t);
												for (var n in t)
													!(function (n) {
														var i = e[n],
															a = t[n];
														/^on[A-Z]/.test(n)
															? i && a
																? (r[n] = function () {
																		for (
																			var e = arguments.length,
																				t = Array(e),
																				r = 0;
																			r < e;
																			r++
																		)
																			t[r] = arguments[r];
																		var n = a.apply(void 0, ek(t));
																		return i.apply(void 0, ek(t)), n;
																	})
																: i && (r[n] = i)
															: "style" === n
																? (r[n] = eS({}, i, a))
																: "className" === n &&
																	(r[n] = [i, a].filter(Boolean).join(" "));
													})(n);
												return eS({}, e, r);
											})(n, r.props);
										return (
											r.type !== ed.Fragment && (c.ref = t ? ej(t, l) : l),
											ed.cloneElement(r, c)
										);
									}
									return ed.Children.count(r) > 1
										? ed.Children.only(null)
										: null;
								})).displayName = "".concat(r, ".SlotClone")),
								(a = n),
								((o = ed.forwardRef(function (e, t) {
									var r = e.children,
										n = ew(e, ["children"]),
										i = ed.Children.toArray(r),
										o = i.find(sF);
									if (o) {
										var s = o.props.children,
											u = i.map(function (e) {
												return e !== o
													? e
													: ed.Children.count(s) > 1
														? ed.Children.only(null)
														: ed.isValidElement(s)
															? s.props.children
															: null;
											});
										return (0, et.jsx)(
											a,
											eP(eS({}, n), {
												ref: t,
												children: ed.isValidElement(s)
													? ed.cloneElement(s, void 0, u)
													: null,
											}),
										);
									}
									return (0, et.jsx)(a, eP(eS({}, n), { ref: t, children: r }));
								})).displayName = "".concat(i, ".Slot")),
								o),
							u = ed.forwardRef(function (e, r) {
								var n = e.asChild,
									i = ew(e, ["asChild"]),
									a = n ? s : t;
								return (
									"u" > typeof window && (window[Symbol.for("radix-ui")] = !0),
									(0, et.jsx)(a, eP(eS({}, i), { ref: r }))
								);
							});
						return (
							(u.displayName = "Primitive.".concat(t)),
							eP(eS({}, e), eE({}, t, u))
						);
					}, {}),
					sH = Object.freeze({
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
					}),
					sW = ed.forwardRef(function (e, t) {
						return (0, et.jsx)(
							sG.span,
							eP(eS({}, e), { ref: t, style: eS({}, sH, e.style) }),
						);
					});
				sW.displayName = "VisuallyHidden";
				var sV = (0, ed.createContext)(null),
					sq = function () {
						var e = (0, ed.useContext)(sV);
						if (!e) throw Error("Sheet components must be used within a Sheet");
						return e;
					},
					sz = function (e) {
						var t = e.open,
							r = e.onOpenChange,
							n = e.defaultOpen,
							i = e.children;
						return ep().createElement(
							sa,
							{ open: t, onOpenChange: r, defaultOpen: n, modal: !0 },
							i,
						);
					},
					sX = function (e) {
						var t,
							r,
							n = e.children,
							i = e.size,
							a = e.centerSheetSize,
							o = e.largeScreenVariant,
							s = void 0 === o ? "center" : o,
							u = e.closeLabel,
							l = e.className,
							c = e.mobilePortraitClassName,
							d = e.mobileLandscapeClassName,
							p = e.largeScreenClassName,
							f = e.onOpenAutoFocus,
							v = e.onCloseAutoFocus,
							h = e.onPointerDownOutside,
							m = e.onEscapeKeyDown,
							y = e.onInteractOutside,
							b = sD("(orientation: portrait) and (max-width: 600px)"),
							g = sD("(orientation: landscape) and (max-height: 600px)");
						r = b
							? "bottomSheet"
							: g || "side" === s
								? "sideSheet"
								: "centerSheet";
						var E = null != (t = null != i ? i : a) ? t : "Medium",
							S = (0, ed.useMemo)(
								function () {
									return {
										centerSheetSize: E,
										largeScreenVariant: s,
										closeLabel: u,
										isPortraitMobile: b,
										isLandscapeMobile: g,
										type: r,
									};
								},
								[E, s, u, b, g, r],
							),
							P = eI(l, b && c, g && d, !b && !g && p);
						return ep().createElement(
							eO.Provider,
							{ value: null },
							ep().createElement(
								sV.Provider,
								{ value: S },
								ep().createElement(
									sU,
									{
										type: r,
										sideSheetSide: "right",
										isSideSheetFlush: g,
										sideSheetSize: null != i ? i : "Medium",
										centerSheetSize: E,
										contentClassName: P,
										onOpenAutoFocus: null != f ? f : sk,
										onCloseAutoFocus: v,
										onPointerDownOutside: h,
										onEscapeKeyDown: m,
										onInteractOutside: y,
									},
									n,
								),
							),
						);
					},
					sK = (0, ed.forwardRef)(function (e, t) {
						var r = eT([e, t]),
							n = r[0],
							i = r.slice(1),
							a = n.children,
							o = n.className,
							s = n.hasPaddingX,
							u = ew(n, ["children", "className", "hasPaddingX"]),
							l = ec(i, 1)[0],
							c = sq().type;
						return ep().createElement(
							"div",
							eS(
								{
									ref: l,
									className: eI(
										"scroll-y",
										(void 0 === s || s) && "padding-x-xlarge",
										"sideSheet" === c ? "grow-1" : "",
										o,
									),
								},
								u,
							),
							a,
						);
					});
				sK.displayName = "SheetBody";
				var sY = function (e) {
						var t = e.className,
							r = e.children,
							n = e.navigation,
							i = e.utilities,
							a = e.visuallyHideTitleText,
							o = sq().closeLabel,
							s = ep().createElement(
								sP,
								{
									className: "text-heading-small content-emphasis margin-none",
								},
								r,
							);
						return ep().createElement(
							"div",
							{
								className: eI(
									t,
									n ? "padding-left-medium" : "padding-left-xlarge",
									"padding-right-small padding-y-small",
									"flex items-center justify-between",
								),
							},
							ep().createElement(
								"div",
								{ className: eI("flex items-center", n && "gap-xsmall") },
								n,
								a ? ep().createElement(sW, null, s) : s,
							),
							ep().createElement(
								"div",
								{ className: eI("flex items-center", i && "gap-xxsmall") },
								i,
								ep().createElement(
									"div",
									{ className: "fui-sheet-close-affordance-container" },
									ep().createElement(
										sT,
										{ asChild: !0 },
										ep().createElement(a8, {
											variant: "Utility",
											size: "Medium",
											icon: "icon-regular-x",
											ariaLabel: o || "",
											"data-autofocus-priority": "1000",
										}),
									),
								),
							),
						);
					},
					sJ = {
						Small: "padding-xsmall",
						Medium: "padding-small",
						Large: "padding-small",
					},
					sZ = { Utility: "bg-action-link", OverMedia: "bg-over-media-100" },
					sQ = function (e) {
						var t = e.variant,
							r = e.size,
							n = e.isCircular,
							i = e.className,
							a = ew(e, ["variant", "size", "isCircular", "className"]);
						return ep().createElement(
							"button",
							eS(
								{
									type: "button",
									className: eI(
										"foundation-web-close-affordance flex stroke-none bg-none cursor-pointer",
										eC,
										sZ[t],
										sJ[r],
										n && "radius-circle",
										i,
									),
								},
								a,
							),
							ep().createElement(eR, null),
							ep().createElement(eL, { name: "icon-regular-x", size: r }),
						);
					},
					s$ = (0, ed.forwardRef)(function (e, t) {
						var r = eT([e, t]),
							n = r[0],
							i = r.slice(1),
							a = n.title,
							o = n.icon,
							s = n.actionLabel,
							u = n.onAction,
							l = n.actions,
							c = n.onClose,
							d = n.closeIconAriaLabel,
							p = n.shouldAutoDismiss,
							f = n.autoDismissDurationMs,
							v = n.className,
							h = ew(n, [
								"title",
								"icon",
								"actionLabel",
								"onAction",
								"actions",
								"onClose",
								"closeIconAriaLabel",
								"shouldAutoDismiss",
								"autoDismissDurationMs",
								"className",
							]),
							m = ec(i, 1)[0],
							y = ec((0, ed.useState)("enter"), 2),
							b = y[0],
							g = y[1],
							E = (0, ed.useRef)(void 0),
							S = (0, ed.useRef)(void 0),
							P = (0, ed.useRef)(void 0),
							w = (0, ed.useRef)(null),
							x =
								null != l
									? l
									: s &&
										u &&
										ep().createElement(
											eY,
											{
												size: "Small",
												variant: "Utility",
												className: "content-inverse-emphasis",
												onClick: u,
												ref: w,
											},
											s,
										),
							T = !!x,
							_ = a.length > 80,
							I = null == p || p,
							C = 4e3;
						T && (C = _ ? 1e4 : 7e3);
						var R = null != f ? f : C,
							A = (0, ed.useCallback)(
								function () {
									"exit" !== b &&
										(g("exit"),
										void 0 !== S.current &&
											(window.clearTimeout(S.current), (S.current = void 0)),
										(P.current = window.setTimeout(function () {
											null == c || c();
										}, 150)));
								},
								[c, b],
							);
						(0, ed.useEffect)(function () {
							return (
								(E.current = window.requestAnimationFrame(function () {
									g("idle");
								})),
								function () {
									void 0 !== E.current &&
										window.cancelAnimationFrame(E.current);
								}
							);
						}, []),
							(0, ed.useEffect)(
								function () {
									void 0 !== S.current &&
										(window.clearTimeout(S.current), (S.current = void 0)),
										I &&
											"exit" !== b &&
											(S.current = window.setTimeout(function () {
												A();
											}, R));
								},
								[R, I, b, A],
							),
							(0, ed.useEffect)(
								function () {
									var e;
									T && (null == (e = w.current) || e.focus());
								},
								[T],
							),
							(0, ed.useEffect)(function () {
								return function () {
									void 0 !== S.current && window.clearTimeout(S.current),
										void 0 !== P.current && window.clearTimeout(P.current),
										void 0 !== E.current &&
											window.cancelAnimationFrame(E.current);
								};
							}, []);
						var N = {
								position: "fixed",
								left: "50%",
								bottom:
									"max(var(--padding-xxlarge, 32px), env(safe-area-inset-bottom))",
								transform: "translate(-50%, ".concat(
									"idle" === b ? "0" : "120%",
									")",
								),
								zIndex: "var(--foundation-portal-zindex, 9999)",
							},
							U = h.style ? eS({}, N, h.style) : N;
						return ep().createElement(
							"div",
							eS(
								{
									ref: m,
									role: "status",
									"aria-live": "polite",
									className: eI(
										"flex items-center gap-xxlarge radius-medium shadow-transient-low bg-inverse-surface-0 padding-x-medium padding-y-medium stroke-standard shrink-0",
										"max-width-[480px] min-height-[48px]",
										"min-width-[min(100%-max(2_*_var(--margin-small),env(safe-area-inset-left)+env(safe-area-inset-right)),393px)]",
										"foundation-web-portal-zindex pointer-events-auto",
										"exit" === b ? "ease-standard-in" : "ease-standard-out",
										v,
									),
									style: eP(eS({}, U), {
										transitionDuration: "".concat(
											"exit" === b ? 150 : 200,
											"ms",
										),
										transitionProperty: "transform",
									}),
								},
								h,
							),
							ep().createElement(
								"div",
								{
									className:
										"flex items-center gap-medium grow-1 basis-0 min-h-[40px]",
								},
								o &&
									ep().createElement(eL, {
										name: o,
										size: "Small",
										className: "shrink-0 content-inverse-emphasis",
									}),
								ep().createElement(
									"div",
									{
										className:
											"grow-1 basis-0 text-caption-large content-inverse-emphasis text-truncate-end",
									},
									a,
								),
							),
							ep().createElement(
								"div",
								{
									className: "flex items-center justify-end gap-small shrink-0",
								},
								x,
								c &&
									ep().createElement(sQ, {
										variant: "Utility",
										size: "Small",
										isCircular: !0,
										className: "content-inverse-emphasis",
										"aria-label": void 0 === d ? "Dismiss snackbar" : d,
										onClick: A,
									}),
							),
						);
					}),
					s0 = [
						"[&::after]:[content:'']",
						"[&::after]:absolute",
						"[&::after]:inset-[0]",
						"[&::after]:[background:linear-gradient(90deg,var(--color-extended-white-0)_0%,var(--color-extended-white-20)_50%,var(--color-extended-white-0)_100%)]",
						"[&::after]:[animation:foundation-web-skeleton-shimmer_1.5s_linear_infinite]",
						"motion-reduce:[&::after]:[content:none]",
					],
					s1 = (0, ed.forwardRef)(function (e, t) {
						var r = eT([e, t]),
							n = r[0],
							i = r.slice(1),
							a = n.className,
							o = n.style,
							s = n.variant,
							u = void 0 === s ? "Rectangle" : s,
							l = n.isAnimated,
							c = n.width,
							d = n.height,
							p = ew(n, [
								"className",
								"style",
								"variant",
								"isAnimated",
								"width",
								"height",
							]),
							f = ec(i, 1)[0],
							v = "Text" === u,
							h = "Circle" === u,
							m = {};
						return (
							v
								? ((m.height = null != d ? d : "1em"),
									(m.width = null != c ? c : "100%"))
								: (void 0 !== c && (m.width = c),
									void 0 !== d && (m.height = d)),
							ep().createElement(
								"div",
								eP(
									eS({ ref: f, "aria-hidden": "true", "data-variant": u }, p),
									{
										className: eI(
											"relative clip block bg-[var(--color-common-shimmer)]",
											v && "radius-xsmall",
											h && "radius-circle",
											!v && !h && "radius-small",
											(void 0 === l || l) && s0,
											a,
										),
										style: eS({}, m, o),
									},
								),
							)
						);
					});
				s1.displayName = "Skeleton";
				var s2 = Error("thumbnail pending"),
					s4 = function (e, t) {
						return t === s2 && e < 5;
					},
					s3 = function (e, t) {
						return null != t
							? t
							: (null == e ? void 0 : e.toLowerCase()) === "avatarheadshot";
					},
					s5 = function (e) {
						var t =
								arguments.length > 1 && void 0 !== arguments[1]
									? arguments[1]
									: 10,
							r = Number.parseInt(e, t);
						return Number.isNaN(r) ? null : r;
					};
				function s6(e) {
					return (s6 = Object.setPrototypeOf
						? Object.getPrototypeOf
						: function (e) {
								return e.__proto__ || Object.getPrototypeOf(e);
							})(e);
				}
				function s8() {
					try {
						var e = !Boolean.prototype.valueOf.call(
							Reflect.construct(Boolean, [], function () {}),
						);
					} catch (e) {}
					return (s8 = function () {
						return !!e;
					})();
				}
				function s7(e, t, r) {
					t = s6(t);
					var n = s8()
						? Reflect.construct(t, r || [], s6(e).constructor)
						: t.apply(e, r);
					if (n && ("object" === (0, e_._)(n) || "function" == typeof n))
						return n;
					if (void 0 === e)
						throw ReferenceError(
							"this hasn't been initialised - super() hasn't been called",
						);
					return e;
				}
				function s9(e, t) {
					return (s9 =
						Object.setPrototypeOf ||
						function (e, t) {
							return (e.__proto__ = t), e;
						})(e, t);
				}
				function ue(e, t) {
					if ("function" != typeof t && null !== t)
						throw TypeError(
							"Super expression must either be null or a function",
						);
					(e.prototype = Object.create(t && t.prototype, {
						constructor: { value: e, writable: !0, configurable: !0 },
					})),
						t && s9(e, t);
				}
				function ut(e, t, r) {
					return (ut = s8()
						? Reflect.construct
						: function (e, t, r) {
								var n = [null];
								n.push.apply(n, t);
								var i = new (Function.bind.apply(e, n))();
								return r && s9(i, r.prototype), i;
							}).apply(null, arguments);
				}
				function ur(e) {
					var t = "function" == typeof Map ? new Map() : void 0;
					return (ur = function (e) {
						if (
							null === e ||
							-1 === Function.toString.call(e).indexOf("[native code]")
						)
							return e;
						if ("function" != typeof e)
							throw TypeError(
								"Super expression must either be null or a function",
							);
						if (void 0 !== t) {
							if (t.has(e)) return t.get(e);
							t.set(e, r);
						}
						function r() {
							return ut(e, arguments, s6(this).constructor);
						}
						return (
							(r.prototype = Object.create(e.prototype, {
								constructor: {
									value: r,
									enumerable: !1,
									writable: !0,
									configurable: !0,
								},
							})),
							s9(r, e)
						);
					})(e);
				}
				var un = r(848),
					ui = (function () {
						function e(t) {
							ng(this, e), eE(this, "value", void 0), (this.value = t);
						}
						return (
							nS(e, [
								{
									key: "cast",
									value: function () {
										return this;
									},
								},
								{
									key: "isOk",
									value: function () {
										return !0;
									},
								},
								{
									key: "isErr",
									value: function () {
										return !1;
									},
								},
								{
									key: "map",
									value: function (t) {
										return new e(t(this.value));
									},
								},
								{
									key: "mapErr",
									value: function (e) {
										return this.cast();
									},
								},
								{
									key: "andThen",
									value: function (e) {
										return e(this.value);
									},
								},
								{
									key: "andThenAsync",
									value: function (e) {
										return e(this.value);
									},
								},
								{
									key: "orElse",
									value: function (e) {
										return this.cast();
									},
								},
								{
									key: "orElseAsync",
									value: function (e) {
										return uo.fromResult(this.cast());
									},
								},
								{
									key: "inspect",
									value: function (e) {
										return e(this.value), this;
									},
								},
								{
									key: "inspectErr",
									value: function (e) {
										return this;
									},
								},
								{
									key: "match",
									value: function (e, t) {
										return e(this.value);
									},
								},
								{
									key: "getOrDefault",
									value: function (e) {
										return this.value;
									},
								},
								{
									key: "getOrNull",
									value: function () {
										return this.value;
									},
								},
								{
									key: "getOrElse",
									value: function (e) {
										return this.value;
									},
								},
								{
									key: "getOrThrow",
									value: function () {
										return this.value;
									},
								},
								{
									key: "getErrOrNull",
									value: function () {
										return null;
									},
								},
							]),
							e
						);
					})(),
					ua = (function () {
						function e(t) {
							ng(this, e), eE(this, "error", void 0), (this.error = t);
						}
						return (
							nS(e, [
								{
									key: "cast",
									value: function () {
										return this;
									},
								},
								{
									key: "isOk",
									value: function () {
										return !1;
									},
								},
								{
									key: "isErr",
									value: function () {
										return !0;
									},
								},
								{
									key: "map",
									value: function (e) {
										return this.cast();
									},
								},
								{
									key: "mapErr",
									value: function (t) {
										return new e(t(this.error));
									},
								},
								{
									key: "andThen",
									value: function (e) {
										return this.cast();
									},
								},
								{
									key: "andThenAsync",
									value: function (e) {
										return uo.fromResult(this.cast());
									},
								},
								{
									key: "orElse",
									value: function (e) {
										return e(this.error);
									},
								},
								{
									key: "orElseAsync",
									value: function (e) {
										return e(this.error);
									},
								},
								{
									key: "inspect",
									value: function (e) {
										return this;
									},
								},
								{
									key: "inspectErr",
									value: function (e) {
										return e(this.error), this;
									},
								},
								{
									key: "match",
									value: function (e, t) {
										return t(this.error);
									},
								},
								{
									key: "getOrDefault",
									value: function (e) {
										return e;
									},
								},
								{
									key: "getOrNull",
									value: function () {
										return null;
									},
								},
								{
									key: "getOrElse",
									value: function (e) {
										return e();
									},
								},
								{
									key: "getOrThrow",
									value: function () {
										throw this.error;
									},
								},
								{
									key: "getErrOrNull",
									value: function () {
										return this.error;
									},
								},
							]),
							e
						);
					})();
				(F || (F = {})).all = function (e) {
					var t = e.findIndex(function (e) {
						return e.isErr();
					});
					return -1 === t
						? new ui(
								e.map(function (e) {
									return e.getOrNull();
								}),
							)
						: e[t];
				};
				var uo = (function () {
						function e(t) {
							ng(this, e), eE(this, "promise", void 0), (this.promise = t);
						}
						return (
							nS(
								e,
								[
									{
										key: "map",
										value: function (t) {
											return new e(
												this.promise.then(function (e) {
													return tn(function () {
														var r, n;
														return ti(this, function (i) {
															switch (i.label) {
																case 0:
																	if (!e.isOk()) return [3, 2];
																	return (n = ui.bind), [4, t(e.value)];
																case 1:
																	return (
																		(r = new (n.apply(ui, [
																			void 0,
																			i.sent(),
																		]))()),
																		[3, 3]
																	);
																case 2:
																	(r = e.cast()), (i.label = 3);
																case 3:
																	return [2, r];
															}
														});
													})();
												}),
											);
										},
									},
									{
										key: "mapErr",
										value: function (t) {
											return new e(
												this.promise.then(function (e) {
													return tn(function () {
														var r, n;
														return ti(this, function (i) {
															switch (i.label) {
																case 0:
																	if (!e.isErr()) return [3, 2];
																	return (n = ua.bind), [4, t(e.error)];
																case 1:
																	return (
																		(r = new (n.apply(ua, [
																			void 0,
																			i.sent(),
																		]))()),
																		[3, 3]
																	);
																case 2:
																	(r = e.cast()), (i.label = 3);
																case 3:
																	return [2, r];
															}
														});
													})();
												}),
											);
										},
									},
									{
										key: "andThen",
										value: function (t) {
											return new e(
												this.promise.then(function (r) {
													if (r.isErr()) return r.cast();
													var n = t(r.value);
													return (0, em._)(n, e) ? n.promise : n;
												}),
											);
										},
									},
									{
										key: "orElse",
										value: function (t) {
											return new e(
												this.promise.then(function (r) {
													if (r.isOk()) return r.cast();
													var n = t(r.error);
													return (0, em._)(n, e) ? n.promise : n;
												}),
											);
										},
									},
									{
										key: "then",
										value: function (e, t) {
											return this.promise.then(e, t);
										},
									},
									{
										key: "inspect",
										value: function (t) {
											return new e(
												this.promise.then(function (e) {
													return e.isOk() && t(e.value), e;
												}),
											);
										},
									},
									{
										key: "inspectErr",
										value: function (t) {
											return new e(
												this.promise.then(function (e) {
													return e.isErr() && t(e.error), e;
												}),
											);
										},
									},
									{
										key: "match",
										value: function (e, t) {
											return this.promise.then(function (r) {
												return r.match(e, t);
											});
										},
									},
									{
										key: "getOrDefault",
										value: function (e) {
											return this.promise.then(function (t) {
												return t.getOrDefault(e);
											});
										},
									},
									{
										key: "getOrNull",
										value: function () {
											return this.promise.then(function (e) {
												return e.getOrNull();
											});
										},
									},
									{
										key: "getOrElse",
										value: function (e) {
											return this.promise.then(function (t) {
												return t.getOrElse(e);
											});
										},
									},
									{
										key: "getOrThrow",
										value: function () {
											return this.promise.then(function (e) {
												return e.getOrThrow();
											});
										},
									},
									{
										key: "getErrOrNull",
										value: function () {
											return this.promise.then(function (e) {
												return e.getErrOrNull();
											});
										},
									},
								],
								[
									{
										key: "fromResult",
										value: function (t) {
											return new e(Promise.resolve(t));
										},
									},
									{
										key: "fromPromise",
										value: function (t, r) {
											return new e(
												t
													.then(function (e) {
														return new ui(e);
													})
													.catch(function (e) {
														return new ua(r(e));
													}),
											);
										},
									},
									{
										key: "fromPromiseResult",
										value: function (t) {
											return new e(t);
										},
									},
									{
										key: "fromExecutor",
										value: function (t) {
											return new e(
												new Promise(function (e) {
													t(e);
												}),
											);
										},
									},
									{
										key: "from",
										value: function (t) {
											return (0, em._)(t, e)
												? t
												: (0, em._)(t, Promise)
													? e.fromPromiseResult(t)
													: e.fromResult(t);
										},
									},
									{
										key: "fn",
										value: function (t) {
											return function () {
												for (
													var r = arguments.length, n = Array(r), i = 0;
													i < r;
													i++
												)
													n[i] = arguments[i];
												return e.fromPromiseResult(t.apply(void 0, ek(n)));
											};
										},
									},
									{
										key: "all",
										value: function (t) {
											return new e(Promise.all(t).then(F.all));
										},
									},
								],
							),
							e
						);
					})(),
					us = function (e) {
						return new ui(e);
					},
					uu = function (e) {
						return new ua(e);
					},
					ul = (function (e) {
						function t(e) {
							var r;
							return (
								ng(this, t),
								eE(
									(r = s7(this, t, [e.error.message, { cause: e }])),
									"cause",
									void 0,
								),
								(r.cause = e),
								r
							);
						}
						return ue(t, e), t;
					})(ur(Error)),
					uc = (function (e) {
						function t(e) {
							var r;
							return (
								ng(this, t),
								eE(
									(r = s7(this, t, [e.message, { cause: e }])),
									"cause",
									void 0,
								),
								(r.cause = e),
								r
							);
						}
						return ue(t, e), t;
					})(ur(Error)),
					ud = function (e) {
						var t;
						try {
							t = JSON.parse(e);
						} catch (e) {
							return uu(new ul({ code: "Syntax", error: e }));
						}
						if (
							null != t &&
							(void 0 === t ? "undefined" : (0, e_._)(t)) === "object"
						)
							try {
								(0, un.scan)(t);
							} catch (e) {
								return uu(new ul({ code: "PrototypeProperty", error: e }));
							}
						return us(t);
					},
					up = function (e, t) {
						try {
							return us(JSON.stringify(e, void 0, t));
						} catch (e) {
							return uu(new uc(e));
						}
					},
					uf = function () {
						if (void 0 === nH) return { batchSize: 100, waitMs: 1e3 };
						var e,
							t,
							r,
							n,
							i,
							a = nH.getElementsByName("performance")[0],
							o = s5(
								null !=
									(e =
										null == a
											? void 0
											: a.getAttribute(
													"data-ui-performance-metrics-batch-size",
												))
									? e
									: "",
							),
							s = ec(
								(null !=
								(t =
									null == a
										? void 0
										: a.getAttribute(
												"data-ui-performance-metrics-batch-wait-time",
											))
									? t
									: ""
								).split(":"),
								3,
							),
							u = s[0],
							l = s[1],
							c = s[2],
							d =
								((null != (r = s5(null != u ? u : "")) ? r : 0) * 3600 +
									(null != (n = s5(null != l ? l : "")) ? n : 0) * 60 +
									(null != (i = s5(null != c ? c : "")) ? i : 0)) *
								1e3;
						return {
							batchSize: null != o ? o : 100,
							waitMs: 0 === d ? 1e3 : d,
						};
					},
					uv = [],
					uh = !1,
					um = function () {
						if (((uh = !1), 0 !== uv.length)) {
							var e = uv;
							uv = [];
							try {
								e2.postUntyped(
									e4.Url.parse(
										"".concat(e1().beaconApi, "/v1/measurements"),
									).getOrThrow(),
									e,
									{
										credentials: "include",
										keepalive: !0,
										signal: AbortSignal.timeout(3e3),
									},
								);
							} catch (e) {}
						}
					},
					uy = function () {
						var e,
							t =
								null == nH
									? void 0
									: nH.getElementsByName("thumbnail-meta-data")[0],
							r =
								void 0 === t
									? 10
									: s5(
											null != (e = t.dataset.thumbnailMetricsSampleSize)
												? e
												: "",
										);
						return null !== r && Math.floor(100 * Math.random()) <= r;
					},
					ub = function (e) {
						return "".concat(
							"AvatarHeadShot" === e ? "AvatarHeadshot" : e,
							"_2d",
						);
					},
					ug = function (e, t) {
						var r = up(t);
						uv.push({ metricName: e, jsonData: r.isOk() ? r.value : "{}" });
						var n = uf(),
							i = n.batchSize,
							a = n.waitMs;
						uv.length >= i ? um() : uh || ((uh = !0), setTimeout(um, a));
					};
				function uE(e, t, r) {
					function n(r, n) {
						var i, a;
						for (var s in (Object.defineProperty(r, "_zod", {
							value: null != (i = r._zod) ? i : {},
							enumerable: !1,
						}),
						null != (a = r._zod).traits || (a.traits = new Set()),
						r._zod.traits.add(e),
						t(r, n),
						o.prototype))
							s in r ||
								Object.defineProperty(r, s, { value: o.prototype[s].bind(r) });
						(r._zod.constr = o), (r._zod.def = n);
					}
					var i,
						a = (function (e) {
							function t() {
								return ng(this, t), s7(this, t, arguments);
							}
							return ue(t, e), t;
						})(null != (i = null == r ? void 0 : r.Parent) ? i : Object);
					function o(e) {
						var t = (null == r ? void 0 : r.Parent) ? new a() : this;
						n(t, e), null != (l = t._zod).deferred || (l.deferred = []);
						var i = !0,
							o = !1,
							s = void 0;
						try {
							for (
								var u, l, c, d = t._zod.deferred[Symbol.iterator]();
								!(i = (c = d.next()).done);
								i = !0
							)
								(0, c.value)();
						} catch (e) {
							(o = !0), (s = e);
						} finally {
							try {
								i || null == d.return || d.return();
							} finally {
								if (o) throw s;
							}
						}
						return t;
					}
					return (
						Object.defineProperty(a, "name", { value: e }),
						Object.defineProperty(o, "init", { value: n }),
						Object.defineProperty(o, Symbol.hasInstance, {
							value: function (t) {
								var n, i;
								return (
									!!(
										(null == r ? void 0 : r.Parent) && (0, em._)(t, r.Parent)
									) ||
									(null == t || null == (i = t._zod) || null == (n = i.traits)
										? void 0
										: n.has(e))
								);
							},
						}),
						Object.defineProperty(o, "name", { value: e }),
						o
					);
				}
				Object.freeze({ status: "aborted" }), Symbol("zod_brand");
				var uS = (function (e) {
					function t() {
						return (
							ng(this, t),
							s7(this, t, [
								"Encountered Promise during synchronous parse. Use .parseAsync() instead.",
							])
						);
					}
					return ue(t, e), t;
				})(ur(Error));
				ur(Error);
				var uP = {};
				function uw(e) {
					return e && Object.assign(uP, e), uP;
				}
				function ux(e, t) {
					return (void 0 === t ? "undefined" : (0, e_._)(t)) === "bigint"
						? t.toString()
						: t;
				}
				function uT(e) {
					return {
						get value() {
							var t = e();
							return Object.defineProperty(this, "value", { value: t }), t;
						},
					};
				}
				function u_(e) {
					var t = +!!e.startsWith("^"),
						r = e.endsWith("$") ? e.length - 1 : e.length;
					return e.slice(t, r);
				}
				var uI = Symbol("evaluating");
				function uC(e, t, r) {
					var n = void 0;
					Object.defineProperty(e, t, {
						get: function () {
							if (n !== uI) return void 0 === n && ((n = uI), (n = r())), n;
						},
						set: function (r) {
							Object.defineProperty(e, t, { value: r });
						},
						configurable: !0,
					});
				}
				var uR =
					"captureStackTrace" in Error
						? Error.captureStackTrace
						: function () {
								for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
									t[r] = arguments[r];
							};
				function uA(e) {
					return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
				}
				function uN(e) {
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
						? eP(eS({}, e), {
								error: function () {
									return e.error;
								},
							})
						: e;
				}
				function uU(e) {
					var t,
						r =
							arguments.length > 1 && void 0 !== arguments[1]
								? arguments[1]
								: 0;
					if (!0 === e.aborted) return !0;
					for (var n = r; n < e.issues.length; n++)
						if ((null == (t = e.issues[n]) ? void 0 : t.continue) !== !0)
							return !0;
					return !1;
				}
				function uL(e, t) {
					return t.map(function (t) {
						return null != t.path || (t.path = []), t.path.unshift(e), t;
					});
				}
				function uO(e) {
					return "string" == typeof e ? e : null == e ? void 0 : e.message;
				}
				function uk(e, t, r) {
					var n,
						i,
						a,
						o,
						s,
						u,
						l,
						c,
						d,
						p,
						f,
						v = eP(eS({}, e), { path: null != (n = e.path) ? n : [] });
					return (
						e.message ||
							(v.message =
								null !=
								(i =
									null !=
									(a =
										null !=
										(o =
											null !=
											(s = uO(
												null == (c = e.inst) ||
													null == (l = c._zod.def) ||
													null == (u = l.error)
													? void 0
													: u.call(l, e),
											))
												? s
												: uO(
														null == t || null == (d = t.error)
															? void 0
															: d.call(t, e),
													))
											? o
											: uO(null == (p = r.customError) ? void 0 : p.call(r, e)))
										? a
										: uO(null == (f = r.localeError) ? void 0 : f.call(r, e)))
									? i
									: "Invalid input"),
						delete v.inst,
						delete v.continue,
						(null == t ? void 0 : t.reportInput) || delete v.input,
						v
					);
				}
				uT(function () {
					var e, t;
					if (
						"u" > typeof navigator &&
						(null == (t = navigator) || null == (e = t.userAgent)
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
				var uM = function (e, t) {
						(e.name = "$ZodError"),
							Object.defineProperty(e, "_zod", {
								value: e._zod,
								enumerable: !1,
							}),
							Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
							(e.message = JSON.stringify(t, ux, 2)),
							Object.defineProperty(e, "toString", {
								value: function () {
									return e.message;
								},
								enumerable: !1,
							});
					},
					uj = uE("$ZodError", uM),
					uD = uE("$ZodError", uM, { Parent: Error }),
					uB =
						((e = uD),
						function (t, r, n, i) {
							var a = n ? Object.assign(n, { async: !1 }) : { async: !1 },
								o = t._zod.run({ value: r, issues: [] }, a);
							if ((0, em._)(o, Promise)) throw new uS();
							if (o.issues.length) {
								var s,
									u = new (null != (s = null == i ? void 0 : i.Err) ? s : e)(
										o.issues.map(function (e) {
											return uk(e, a, uw());
										}),
									);
								throw (uR(u, null == i ? void 0 : i.callee), u);
							}
							return o.value;
						}),
					uF =
						((t = uD),
						function (e, r, n, i) {
							return tn(function () {
								var a, o, s, u;
								return ti(this, function (l) {
									switch (l.label) {
										case 0:
											if (
												((a = n
													? Object.assign(n, { async: !0 })
													: { async: !0 }),
												(o = e._zod.run({ value: r, issues: [] }, a)),
												!(0, em._)(o, Promise))
											)
												return [3, 2];
											return [4, o];
										case 1:
											(o = l.sent()), (l.label = 2);
										case 2:
											if (o.issues.length)
												throw (
													(uR(
														(u = new (
															null != (s = null == i ? void 0 : i.Err) ? s : t
														)(
															o.issues.map(function (e) {
																return uk(e, a, uw());
															}),
														)),
														null == i ? void 0 : i.callee,
													),
													u)
												);
											return [2, o.value];
									}
								});
							})();
						}),
					uG =
						((n = uD),
						function (e, t, r) {
							var i = r ? eP(eS({}, r), { async: !1 }) : { async: !1 },
								a = e._zod.run({ value: t, issues: [] }, i);
							if ((0, em._)(a, Promise)) throw new uS();
							return a.issues.length
								? {
										success: !1,
										error: new (null != n ? n : uj)(
											a.issues.map(function (e) {
												return uk(e, i, uw());
											}),
										),
									}
								: { success: !0, data: a.value };
						}),
					uH =
						((i = uD),
						function (e, t, r) {
							return tn(function () {
								var n, a;
								return ti(this, function (o) {
									switch (o.label) {
										case 0:
											if (
												((n = r
													? Object.assign(r, { async: !0 })
													: { async: !0 }),
												(a = e._zod.run({ value: t, issues: [] }, n)),
												!(0, em._)(a, Promise))
											)
												return [3, 2];
											return [4, a];
										case 1:
											(a = o.sent()), (o.label = 2);
										case 2:
											return [
												2,
												a.issues.length
													? {
															success: !1,
															error: new i(
																a.issues.map(function (e) {
																	return uk(e, n, uw());
																}),
															),
														}
													: { success: !0, data: a.value },
											];
									}
								});
							})();
						});
				RegExp('^[^\\s@"]{1,64}@[^\\s@]{1,255}$', "u");
				var uW = function (e) {
						var t,
							r,
							n = e
								? "[\\s\\S]{"
										.concat(
											null != (t = null == e ? void 0 : e.minimum) ? t : 0,
											",",
										)
										.concat(
											null != (r = null == e ? void 0 : e.maximum) ? r : "",
											"}",
										)
								: "[\\s\\S]*";
						return new RegExp("^".concat(n, "$"));
					},
					uV = { major: 4, minor: 1, patch: 11 },
					uq = uE("$ZodType", function (e, t) {
						null != e || (e = {}),
							(e._zod.def = t),
							(e._zod.bag = e._zod.bag || {}),
							(e._zod.version = uV);
						var r,
							n = ek(null != (s = e._zod.def.checks) ? s : []);
						e._zod.traits.has("$ZodCheck") && n.unshift(e);
						var i = !0,
							a = !1,
							o = void 0;
						try {
							for (
								var s, u, l, c = n[Symbol.iterator]();
								!(i = (l = c.next()).done);
								i = !0
							) {
								var d = l.value,
									p = !0,
									f = !1,
									v = void 0;
								try {
									for (
										var h, m = d._zod.onattach[Symbol.iterator]();
										!(p = (h = m.next()).done);
										p = !0
									)
										(0, h.value)(e);
								} catch (e) {
									(f = !0), (v = e);
								} finally {
									try {
										p || null == m.return || m.return();
									} finally {
										if (f) throw v;
									}
								}
							}
						} catch (e) {
							(a = !0), (o = e);
						} finally {
							try {
								i || null == c.return || c.return();
							} finally {
								if (a) throw o;
							}
						}
						if (0 === n.length)
							null != (u = e._zod).deferred || (u.deferred = []),
								null == (r = e._zod.deferred) ||
									r.push(function () {
										e._zod.run = e._zod.parse;
									});
						else {
							var y = function (e, t, r) {
									var n = uU(e),
										i = !0,
										a = !1,
										o = void 0;
									try {
										for (
											var s, u, l = t[Symbol.iterator]();
											!(i = (u = l.next()).done);
											i = !0
										)
											!(function () {
												var t = u.value;
												if (t._zod.def.when) {
													if (!t._zod.def.when(e)) return;
												} else if (n) return;
												var i = e.issues.length,
													a = t._zod.check(e);
												if (
													(0, em._)(a, Promise) &&
													(null == r ? void 0 : r.async) === !1
												)
													throw new uS();
												if (s || (0, em._)(a, Promise))
													s = (null != s ? s : Promise.resolve()).then(
														function () {
															return tn(function () {
																return ti(this, function (t) {
																	switch (t.label) {
																		case 0:
																			return [4, a];
																		case 1:
																			if ((t.sent(), e.issues.length === i))
																				return [2];
																			return n || (n = uU(e, i)), [2];
																	}
																});
															})();
														},
													);
												else {
													if (e.issues.length === i) return;
													n || (n = uU(e, i));
												}
											})();
									} catch (e) {
										(a = !0), (o = e);
									} finally {
										try {
											i || null == l.return || l.return();
										} finally {
											if (a) throw o;
										}
									}
									return s
										? s.then(function () {
												return e;
											})
										: e;
								},
								b = function (t, r, i) {
									if (uU(t)) return (t.aborted = !0), t;
									var a = y(r, n, i);
									if ((0, em._)(a, Promise)) {
										if (!1 === i.async) throw new uS();
										return a.then(function (t) {
											return e._zod.parse(t, i);
										});
									}
									return e._zod.parse(a, i);
								};
							e._zod.run = function (t, r) {
								if (r.skipChecks) return e._zod.parse(t, r);
								if ("backward" === r.direction) {
									var i = e._zod.parse(
										{ value: t.value, issues: [] },
										eP(eS({}, r), { skipChecks: !0 }),
									);
									return (0, em._)(i, Promise)
										? i.then(function (e) {
												return b(e, t, r);
											})
										: b(i, t, r);
								}
								var a = e._zod.parse(t, r);
								if ((0, em._)(a, Promise)) {
									if (!1 === r.async) throw new uS();
									return a.then(function (e) {
										return y(e, n, r);
									});
								}
								return y(a, n, r);
							};
						}
						e["~standard"] = {
							validate: function (t) {
								try {
									var r,
										n = uG(e, t);
									return n.success
										? { value: n.data }
										: { issues: null == (r = n.error) ? void 0 : r.issues };
								} catch (r) {
									return uH(e, t).then(function (e) {
										var t;
										return e.success
											? { value: e.data }
											: { issues: null == (t = e.error) ? void 0 : t.issues };
									});
								}
							},
							vendor: "zod",
							version: 1,
						};
					}),
					uz = uE("$ZodString", function (e, t) {
						var r, n, i;
						uq.init(e, t),
							(e._zod.pattern =
								null !=
								(r = ek(
									null !=
										(n =
											null == e || null == (i = e._zod.bag)
												? void 0
												: i.patterns)
										? n
										: [],
								).pop())
									? r
									: uW(e._zod.bag)),
							(e._zod.parse = function (r, n) {
								if (t.coerce)
									try {
										r.value = String(r.value);
									} catch (e) {}
								return (
									"string" == typeof r.value ||
										r.issues.push({
											expected: "string",
											code: "invalid_type",
											input: r.value,
											inst: e,
										}),
									r
								);
							});
					});
				function uX(e, t, r) {
					if (e.issues.length) {
						var n;
						(n = t.issues).push.apply(n, ek(uL(r, e.issues)));
					}
					t.value[r] = e.value;
				}
				var uK = uE("$ZodArray", function (e, t) {
					uq.init(e, t),
						(e._zod.parse = function (r, n) {
							var i = function (e) {
									var i = a[e],
										s = t.element._zod.run({ value: i, issues: [] }, n);
									(0, em._)(s, Promise)
										? o.push(
												s.then(function (t) {
													return uX(t, r, e);
												}),
											)
										: uX(s, r, e);
								},
								a = r.value;
							if (!Array.isArray(a))
								return (
									r.issues.push({
										expected: "array",
										code: "invalid_type",
										input: a,
										inst: e,
									}),
									r
								);
							r.value = Array(a.length);
							for (var o = [], s = 0; s < a.length; s++) i(s);
							return o.length
								? Promise.all(o).then(function () {
										return r;
									})
								: r;
						});
				});
				function uY(e, t, r, n) {
					if (e.issues.length) {
						var i;
						(i = t.issues).push.apply(i, ek(uL(r, e.issues)));
					}
					void 0 === e.value
						? r in n && (t.value[r] = void 0)
						: (t.value[r] = e.value);
				}
				var uJ = uE("$ZodObject", function (e, t) {
						uq.init(e, t);
						var r,
							n = Object.getOwnPropertyDescriptor(t, "shape");
						if (!(null == n ? void 0 : n.get)) {
							var i = t.shape;
							Object.defineProperty(t, "shape", {
								get: function () {
									var e = eS({}, i);
									return Object.defineProperty(t, "shape", { value: e }), e;
								},
							});
						}
						var a = uT(function () {
							return (function (e) {
								var t,
									r = Object.keys(e.shape),
									n = !0,
									i = !1,
									a = void 0;
								try {
									for (
										var o, s = r[Symbol.iterator]();
										!(n = (o = s.next()).done);
										n = !0
									) {
										var u,
											l,
											c,
											d,
											p = o.value;
										if (
											!(null == (d = e.shape) ||
											null == (c = d[p]) ||
											null == (l = c._zod) ||
											null == (u = l.traits)
												? void 0
												: u.has("$ZodType"))
										)
											throw Error(
												'Invalid element at key "'.concat(
													p,
													'": expected a Zod schema',
												),
											);
									}
								} catch (e) {
									(i = !0), (a = e);
								} finally {
									try {
										n || null == s.return || s.return();
									} finally {
										if (i) throw a;
									}
								}
								var f = Object.keys((t = e.shape)).filter(function (e) {
									return (
										"optional" === t[e]._zod.optin &&
										"optional" === t[e]._zod.optout
									);
								});
								return eP(eS({}, e), {
									keys: r,
									keySet: new Set(r),
									numKeys: r.length,
									optionalKeys: new Set(f),
								});
							})(t);
						});
						uC(e._zod, "propValues", function () {
							var e = t.shape,
								r = {};
							for (var n in e) {
								var i = e[n]._zod;
								if (i.values) {
									null != r[n] || (r[n] = new Set());
									var a = !0,
										o = !1,
										s = void 0;
									try {
										for (
											var u, l, c = i.values[Symbol.iterator]();
											!(a = (l = c.next()).done);
											a = !0
										) {
											var d = l.value;
											r[n].add(d);
										}
									} catch (e) {
										(o = !0), (s = e);
									} finally {
										try {
											a || null == c.return || c.return();
										} finally {
											if (o) throw s;
										}
									}
								}
							}
							return r;
						});
						var o = t.catchall;
						e._zod.parse = function (t, n) {
							null != r || (r = a.value);
							var i = t.value;
							if (
								!(
									(void 0 === (p = i) ? "undefined" : (0, e_._)(p)) ===
										"object" &&
									null !== p &&
									!Array.isArray(p)
								)
							)
								return (
									t.issues.push({
										expected: "object",
										code: "invalid_type",
										input: i,
										inst: e,
									}),
									t
								);
							t.value = {};
							var s = [],
								u = r.shape,
								l = !0,
								c = !1,
								d = void 0;
							try {
								for (
									var p, f, v = r.keys[Symbol.iterator]();
									!(l = (f = v.next()).done);
									l = !0
								)
									!(function () {
										var e = f.value,
											r = u[e]._zod.run({ value: i[e], issues: [] }, n);
										(0, em._)(r, Promise)
											? s.push(
													r.then(function (r) {
														return uY(r, t, e, i);
													}),
												)
											: uY(r, t, e, i);
									})();
							} catch (e) {
								(c = !0), (d = e);
							} finally {
								try {
									l || null == v.return || v.return();
								} finally {
									if (c) throw d;
								}
							}
							return o
								? (function (e, t, r, n, i, a) {
										var o = [],
											s = i.keySet,
											u = i.catchall._zod,
											l = u.def.type,
											c = !0,
											d = !1,
											p = void 0;
										try {
											for (
												var f, v = Object.keys(t)[Symbol.iterator]();
												!(c = (f = v.next()).done);
												c = !0
											)
												!(function () {
													var i = f.value;
													if (!s.has(i)) {
														if ("never" === l) return o.push(i);
														var a = u.run({ value: t[i], issues: [] }, n);
														(0, em._)(a, Promise)
															? e.push(
																	a.then(function (e) {
																		return uY(e, r, i, t);
																	}),
																)
															: uY(a, r, i, t);
													}
												})();
										} catch (e) {
											(d = !0), (p = e);
										} finally {
											try {
												c || null == v.return || v.return();
											} finally {
												if (d) throw p;
											}
										}
										return (o.length &&
											r.issues.push({
												code: "unrecognized_keys",
												keys: o,
												input: t,
												inst: a,
											}),
										e.length)
											? Promise.all(e).then(function () {
													return r;
												})
											: r;
									})(s, i, t, n, a.value, e)
								: s.length
									? Promise.all(s).then(function () {
											return t;
										})
									: t;
						};
					}),
					uZ = uE("$ZodLiteral", function (e, t) {
						if ((uq.init(e, t), 0 === t.values.length))
							throw Error("Cannot create literal schema with no valid values");
						(e._zod.values = new Set(t.values)),
							(e._zod.pattern = new RegExp(
								"^(".concat(
									t.values
										.map(function (e) {
											return "string" == typeof e
												? uA(e)
												: e
													? uA(e.toString())
													: String(e);
										})
										.join("|"),
									")$",
								),
							)),
							(e._zod.parse = function (r, n) {
								var i = r.value;
								return (
									e._zod.values.has(i) ||
										r.issues.push({
											code: "invalid_value",
											values: t.values,
											input: i,
											inst: e,
										}),
									r
								);
							});
					});
				function uQ(e, t) {
					return e.issues.length && void 0 === t
						? { issues: [], value: void 0 }
						: e;
				}
				var u$ = uE("$ZodOptional", function (e, t) {
						uq.init(e, t),
							(e._zod.optin = "optional"),
							(e._zod.optout = "optional"),
							uC(e._zod, "values", function () {
								return t.innerType._zod.values
									? new Set(ek(t.innerType._zod.values).concat([void 0]))
									: void 0;
							}),
							uC(e._zod, "pattern", function () {
								var e = t.innerType._zod.pattern;
								return e
									? new RegExp("^(".concat(u_(e.source), ")?$"))
									: void 0;
							}),
							(e._zod.parse = function (e, r) {
								if ("optional" === t.innerType._zod.optin) {
									var n = t.innerType._zod.run(e, r);
									return (0, em._)(n, Promise)
										? n.then(function (t) {
												return uQ(t, e.value);
											})
										: uQ(n, e.value);
								}
								return void 0 === e.value ? e : t.innerType._zod.run(e, r);
							});
					}),
					u0 = uE("$ZodNullable", function (e, t) {
						uq.init(e, t),
							uC(e._zod, "optin", function () {
								return t.innerType._zod.optin;
							}),
							uC(e._zod, "optout", function () {
								return t.innerType._zod.optout;
							}),
							uC(e._zod, "pattern", function () {
								var e = t.innerType._zod.pattern;
								return e
									? new RegExp("^(".concat(u_(e.source), "|null)$"))
									: void 0;
							}),
							uC(e._zod, "values", function () {
								return t.innerType._zod.values
									? new Set(ek(t.innerType._zod.values).concat([null]))
									: void 0;
							}),
							(e._zod.parse = function (e, r) {
								return null === e.value ? e : t.innerType._zod.run(e, r);
							});
					});
				Symbol("ZodOutput"), Symbol("ZodInput");
				var u1 = uE("ZodMiniType", function (e, t) {
						if (!e._zod) throw Error("Uninitialized schema in ZodMiniType.");
						uq.init(e, t),
							(e.def = t),
							(e.type = t.type),
							(e.parse = function (t, r) {
								return uB(e, t, r, { callee: e.parse });
							}),
							(e.safeParse = function (t, r) {
								return uG(e, t, r);
							}),
							(e.parseAsync = function (t, r) {
								return tn(function () {
									return ti(this, function (n) {
										return [2, uF(e, t, r, { callee: e.parseAsync })];
									});
								})();
							}),
							(e.safeParseAsync = function (t, r) {
								return tn(function () {
									return ti(this, function (n) {
										return [2, uH(e, t, r)];
									});
								})();
							}),
							(e.check = function () {
								for (
									var r, n = arguments.length, i = Array(n), a = 0;
									a < n;
									a++
								)
									i[a] = arguments[a];
								return e.clone(
									eP(eS({}, t), {
										checks: ek(null != (r = t.checks) ? r : []).concat(
											ek(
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
							(e.clone = function (t, r) {
								var n;
								return (
									(n = new e._zod.constr(null != t ? t : e._zod.def)),
									(!t || (null == r ? void 0 : r.parent)) &&
										(n._zod.parent = e),
									n
								);
							}),
							(e.brand = function () {
								return e;
							}),
							(e.register = function (t, r) {
								return t.add(e, r), e;
							});
					}),
					u2 = uE("ZodMiniString", function (e, t) {
						uz.init(e, t), u1.init(e, t);
					});
				function u4(e) {
					return new u2(eS({ type: "string" }, uN(e)));
				}
				var u3 = uE("ZodMiniArray", function (e, t) {
						uK.init(e, t), u1.init(e, t);
					}),
					u5 = uE("ZodMiniObject", function (e, t) {
						uJ.init(e, t),
							u1.init(e, t),
							uC(e, "shape", function () {
								return t.shape;
							});
					});
				function u6(e, t) {
					return new u5(
						eS({ type: "object", shape: null != e ? e : {} }, uN(t)),
					);
				}
				var u8 = uE("ZodMiniLiteral", function (e, t) {
						uZ.init(e, t), u1.init(e, t);
					}),
					u7 = uE("ZodMiniOptional", function (e, t) {
						u$.init(e, t), u1.init(e, t);
					}),
					u9 = uE("ZodMiniNullable", function (e, t) {
						u0.init(e, t), u1.init(e, t);
					}),
					le = function () {
						var e, t;
						return {
							promise: new Promise(function (r, n) {
								(e = r), (t = n);
							}),
							resolve: e,
							reject: t,
						};
					},
					lt = "150x150",
					lr = "webp",
					ln = function (e) {
						var t, r, n, i;
						return ""
							.concat(e.type, ":")
							.concat(e.targetId, ":")
							.concat(null != (t = e.size) ? t : lt, ":")
							.concat(null != (r = e.format) ? r : lr, ":")
							.concat(null != (n = e.version) ? n : "", ":")
							.concat(null != (i = e.headShape) ? i : "", ":")
							.concat(e.includeBackground ? "bg" : "", ":")
							.concat(e.includeProfileFrame ? "frame" : "");
					},
					li = u6({
						data:
							((I = u6({
								requestId: u4(),
								state: new u8(
									eS(
										{
											type: "literal",
											values: Array.isArray(
												(_ = [
													"Completed",
													"Pending",
													"Blocked",
													"Error",
													"InReview",
												]),
											)
												? _
												: [_],
										},
										uN(void 0),
									),
								),
								imageUrl: new u7({
									type: "optional",
									innerType: new u9({ type: "nullable", innerType: u4() }),
								}),
							})),
							new u3(eS({ type: "array", element: I }, uN(void 0)))),
					}),
					la = function (e, t) {
						var r = new Map();
						return (
							e.data.forEach(function (e) {
								var n = e.requestId,
									i = e.state,
									a = e.imageUrl;
								"Completed" === i
									? r.set(
											n,
											null != a
												? { state: i, imageUrl: a, transportRetries: t }
												: { state: "Error", transportRetries: t },
										)
									: r.set(
											n,
											null != a
												? { state: i, imageUrl: a, transportRetries: t }
												: { state: i, transportRetries: t },
										);
							}),
							r
						);
					},
					lo =
						((C = { delay: 50, maxSize: 100 }),
						(R = function (e) {
							return tn(function () {
								var t, r, n;
								return ti(this, function (i) {
									switch (i.label) {
										case 0:
											return (
												(t = e4.Url.parse(e1().thumbnailsApi)
													.getOrThrow()
													.withPath("/v1/batch")),
												(r = e.map(function (e) {
													var t, r;
													return eS(
														{
															requestId: ln(e),
															type: e.type,
															targetId: e.targetId,
															size: null != (t = e.size) ? t : lt,
															format: null != (r = e.format) ? r : lr,
														},
														null != e.version ? { version: e.version } : {},
														e.headShape ? { headShape: e.headShape } : {},
														e.includeBackground
															? { includeBackground: !0 }
															: {},
														e.includeProfileFrame && "AvatarHeadShot" === e.type
															? { includeProfileFrame: !0 }
															: {},
													);
												})),
												(n = 0),
												[
													4,
													e2.post(t, r, li, {
														credentials: "include",
														headers: { Accept: "application/json" },
														retry: function (e, t) {
															var r = e2.defaultBrowserRetryDelay(e, t);
															return Number.isNaN(r) || (n += 1), r;
														},
													}),
												]
											);
										case 1:
											return [2, la(i.sent().getOrThrow(), n)];
									}
								});
							})();
						}),
						(A = function (e, t) {
							var r;
							return null != (r = e.get(ln(t))) ? r : { state: "Error" };
						}),
						(a = C),
						(o = R),
						(u = a.delay),
						(l = a.maxSize),
						(c = []),
						(d = le()),
						(p = function () {
							var e = d.resolve,
								t = d.reject,
								r = c;
							(c = []), (d = le()), o(r).then(e).catch(t);
						}),
						(N = function (e) {
							0 === c.length && (s = setTimeout(p, u)), c.push(e);
							var t = d.promise;
							return null != l && c.length >= l && (clearTimeout(s), p()), t;
						}),
						function (e) {
							return N(e).then(function (t) {
								return A(t, e);
							});
						}),
					ls = new Set(["GameIcon", "GameThumbnail"]),
					lu = function (e) {
						var t = e.type,
							r = e.format;
						return tn(function () {
							var e;
							return ti(this, function (n) {
								switch (n.label) {
									case 0:
										if (
											"webp" !== (e = ls.has(t) ? "webp" : null != r ? r : lr)
										)
											return [2, e];
										return [
											4,
											(null != G ||
												(G = new Promise(function (e) {
													if (void 0 === nG) return void e(!0);
													var t = new nG.Image();
													(t.onload = function () {
														e(t.width > 0 && t.height > 0);
													}),
														(t.onerror = function () {
															e(!1);
														}),
														(t.src =
															"data:image/webp;base64,UklGRkoAAABXRUJQVlA4WAoAAAAQAAAAAAAAAAAAQUxQSAwAAAARBxAR/Q9ERP8DAABWUDggGAAAABQBAJ0BKgEAAQAAAP4AAA3AAP7mtQAAAA==");
												})),
											G),
										];
									case 1:
										return [2, n.sent() ? "webp" : "png"];
								}
							});
						})();
					},
					ll = function (e) {
						var t,
							r = e.targetId,
							n = e.type,
							i = e.size,
							a = e.format,
							o = e.version,
							s = e.headShape,
							u = e.includeBackground,
							l = e.includeProfileFrame,
							c = e.altName,
							d = e.imgClassName,
							p = e.containerClassName,
							f = e.onLoad,
							v = (0, ed.useRef)(Date.now()),
							h = (0, ed.useRef)(!1),
							m = (0, ed.useRef)(!1),
							y = s3(n, u),
							b = (0, ed.useRef)(!1),
							g = (0, ed.useRef)(0),
							E = (0, ed.useRef)(void 0),
							S = (0, er.useQuery)(
								(function (e) {
									var t =
											arguments.length > 1 && void 0 !== arguments[1]
												? arguments[1]
												: {},
										r = t.prefetch,
										n = void 0 !== r && r,
										i = e.targetId,
										a = e.type,
										o = e.size,
										s = e.format,
										u = e.version,
										l = e.headShape,
										c = e.includeProfileFrame,
										d = s3(a, e.includeBackground);
									return {
										queryKey: ["thumbnail-2d", a, i, o, s, u, l, d, c],
										staleTime: 1 / 0,
										retry: s4,
										queryFn: function () {
											return tn(function () {
												var e;
												return ti(this, function (t) {
													switch (t.label) {
														case 0:
															var r;
															return [
																4,
																((r = {
																	type: a,
																	targetId: i,
																	size: o,
																	format: s,
																	version: u,
																	headShape: l,
																	includeBackground: d,
																	includeProfileFrame: c,
																}),
																tn(function () {
																	var e, t;
																	return ti(this, function (n) {
																		switch (n.label) {
																			case 0:
																				return (
																					(e = [eS({}, r)]),
																					(t = {}),
																					[4, lu(r)]
																				);
																			case 1:
																				return [
																					2,
																					lo.apply(void 0, [
																						eP.apply(
																							void 0,
																							e.concat([
																								((t.format = n.sent()), t),
																							]),
																						),
																					]),
																				];
																		}
																	});
																})()),
															];
														case 1:
															if ("Pending" === (e = t.sent()).state) throw s2;
															if (n)
																return [2, eP(eS({}, e), { prefetched: !0 })];
															return (
																uy() &&
																	ug("ThumbnailStatusCountWebapp", {
																		Status: e.state,
																		ThumbnailType: ub(a),
																	}),
																[2, e]
															);
													}
												});
											})();
										},
									};
								})({
									type: n,
									targetId: r,
									size: i,
									format: a,
									version: o,
									headShape: s,
									includeBackground: y,
									includeProfileFrame: l,
								}),
							),
							P = S.data,
							w = S.isError,
							x = S.error,
							T = S.isPending,
							_ = S.isLoading,
							I = S.failureCount,
							C = void 0 !== P;
						(0, ed.useEffect)(
							function () {
								(v.current = Date.now()),
									(h.current = !1),
									(m.current = !1),
									(b.current = !1),
									(g.current = 0),
									(E.current = void 0);
							},
							[n, r, i, a, o, s, y, l],
						),
							(0, ed.useEffect)(
								function () {
									C || (b.current = !0);
									var e = E.current;
									void 0 !== e && I > e && (g.current += I - e),
										(E.current = I);
								},
								[C, I, n, r, i, a, o, s, y, l],
							),
							(0, ed.useEffect)(
								function () {
									!h.current &&
										w &&
										x === s2 &&
										((h.current = !0),
										uy() &&
											ug("ThumbnailTimeoutWebapp", { ThumbnailType: ub(n) }));
								},
								[w, x, n],
							);
						var R = null != (t = null == P ? void 0 : P.imageUrl) ? t : null,
							A =
								(null == P ? void 0 : P.state) === "Blocked"
									? "icon-blocked"
									: (null == P ? void 0 : P.state) === "InReview"
										? "icon-in-review"
										: (null == P ? void 0 : P.state) === "Error"
											? "icon-broken"
											: w
												? x === s2
													? "icon-pending"
													: "icon-broken"
												: "",
							N = null != T ? T : _,
							U = [
								"thumbnail-2d-container float-left overflow-hidden",
								void 0 === p ? "" : p,
								A,
								N && "thumbnail-2d-loading",
							]
								.filter(Boolean)
								.join(" ");
						return (0, et.jsxs)("span", {
							className: U,
							children: [
								N &&
									(0, et.jsx)(s1, {
										className: "thumbnail-2d-skeleton",
										variant: "Rectangle",
										width: "100%",
										height: "100%",
									}),
								null != R &&
									"" !== R &&
									(0, et.jsx)("img", {
										className: ["size-full", void 0 === d ? "" : d]
											.filter(Boolean)
											.join(" "),
										src: R,
										alt: void 0 === c ? "" : c,
										onLoad: function () {
											if (
												!m.current &&
												(null == P ? void 0 : P.state) === "Completed" &&
												((m.current = !0), !(!0 === P.prefetched && !b.current))
											) {
												var e,
													t = ub(n),
													r = b.current
														? g.current +
															(null != (e = P.transportRetries) ? e : 0)
														: 0;
												ug("ThumbnailLoadDurationWebapp", {
													Status: "Success",
													ThumbnailType: t,
													Value: String(Date.now() - v.current),
												}),
													ug(
														0 === r
															? "ThumbnailNoRetrySuccessWebapp"
															: "ThumbnailRetryWebapp",
														0 === r
															? { ThumbnailType: t }
															: { ThumbnailType: t, Value: String(r) },
													);
											}
											null == f || f();
										},
									}),
							],
						});
					},
					lc = function (e) {
						return e;
					},
					ld = function (e) {
						if (!e.trim()) return null;
						try {
							return BigInt(e);
						} catch (e) {
							return null;
						}
					},
					lp = function (e) {
						return e > 0 && e <= Number.MAX_SAFE_INTEGER
							? lc(e.toString())
							: null;
					},
					lf = function (e) {
						if ("function" != typeof BigInt) {
							var t = e.trim(),
								r = /^\d+$/.test(t) ? s5(t) : null;
							return null == r
								? null
								: Number.isSafeInteger(r) && r > 0
									? lc(r.toString())
									: null;
						}
						var n = ld(e);
						return null == n ? null : lp(n);
					},
					lv = "blackbird",
					lh = function (e) {
						var t = e.userid,
							r = null == t ? null : lf(t);
						return null == r
							? null
							: {
									id: r,
									userName: e.name,
									displayName: e.displayname,
									isVerified: "true" === e.hasverifiedbadge,
									membership: e.membership === lv ? lv : void 0,
									isPremiumUser: "true" === e.ispremiumuser,
									isUnder13: "true" === e.isunder13,
									isAuthenticated: !0,
								};
					},
					lm = function () {
						if (void 0 === H) {
							var e,
								t =
									null == nH ||
									null == (e = nH.querySelector('meta[name="user-data"]'))
										? void 0
										: e.dataset;
							null != t && (H = lh(t));
						}
						return null != H ? H : void 0;
					},
					ly = {
						FraudPaymentAuthorizationAttempt:
							"Label.Sublabel.FraudPaymentAbuse",
						FraudVirtualEconomyAbuse: "Label.Sublabel.FraudVirtualEconomyAbuse",
						FraudAbuseOfAffiliateSystem:
							"Label.Sublabel.FraudAbuseOfTheAffiliateSystem",
						FraudAttemptedUnauthorizedPaymentMethodUse:
							"Label.Sublabel.FraudAttemptedUnauthorizedPaymentMethodUse",
						FraudRepeatedRefundRequests:
							"Label.Sublabel.FraudRepeatedRefundRequests",
						FraudSuspiciousRefundRequests:
							"Label.Sublabel.FraudSuspiciousRefundRequests",
						FraudUnauthorizedPurchase:
							"Label.Sublabel.FraudUnauthorizedPurchase",
						FraudUseOfUnauthorizedOffPlatformTransactions:
							"Label.Sublabel.FraudUseOfUnauthorizedOffPlatformTransactions",
						FraudUseOfUnauthorizedPaymentMethod:
							"Label.Sublabel.FraudUseOfUnauthorizedPaymentMethod",
						FraudSuspiciousAccountPatterns:
							"Label.Sublabel.FraudSuspiciousAccountPatterns",
						FraudChargeback: "Label.AbuseType.Chargeback",
					},
					lb = function (e) {
						return e in ly ? ly[e] : "Label.Sublabel.FraudPaymentAbuse";
					},
					lg = function (e, t, r) {
						var n = Math.ceil(r / 60);
						if (n > 24) {
							var i = Math.ceil(n / 24);
							return e("Text.EconomicRestrictionsDaysGeneral", {
								violation: e(lb(t)),
								day: i,
							});
						}
						return e("Text.EconomicRestrictionsHoursGeneral", {
							violation: e(lb(t)),
							hour: n,
						});
					},
					lE = function (e) {
						var t = e.universeId,
							r = e.price,
							n = e.refreshServers,
							i = e.onSuccess,
							a = e.onError,
							o = ec(
								(0, ed.useState)(function () {
									return nD();
								}),
								1,
							)[0],
							s = (0, er.useQueryClient)(),
							u = (0, er.useMutation)({
								mutationFn: function (e) {
									var n = e.serverName;
									return tn(function () {
										return ti(this, function (e) {
											switch (e.label) {
												case 0:
													return [4, nd(t, n, r, o)];
												case 1:
													return [2, e.sent().data];
											}
										});
									})();
								},
								onSuccess: function (e) {
									e9(ny.PRIVATE_SERVER_LOAD),
										n({ startTime: performance.now() }),
										s.invalidateQueries({ queryKey: tI(t) }),
										null == i || i(e);
								},
								onError: function (e) {
									var t,
										r,
										n =
											null != e &&
											(void 0 === e ? "undefined" : (0, e_._)(e)) ===
												"object" &&
											"data" in e
												? e.data
												: void 0,
										i =
											null == n || null == (r = n.errors) || null == (t = r[0])
												? void 0
												: t.userFacingMessage;
									null == a || a(null != i ? i : "");
								},
							});
						return { createServer: u.mutateAsync, isLoading: u.isPending };
					},
					lS = function (e, t, r) {
						var n = r.universeId,
							i = r.price,
							a = r.discountTotal;
						try {
							(0, nk.sendEventWithTarget)(
								ny.PRIVATE_SERVER_CONFIG,
								"create_private_server_modal",
								eS(
									{
										event_type: e,
										component: "create_private_server_modal",
										subcomponent: t,
										universeId: n,
										surface: "web",
										offer_type:
											i > 0 ? "paid" : a > 0 ? "plus_included" : "free",
										price: i,
									},
									a > 0 && { discount_amount: a },
								),
								nk.targetTypes.WWW,
							);
						} catch (e) {}
					},
					lP = new Set(["_self", "_parent", "_top"]),
					lw = {
						Small: "text-body-small",
						Medium: "text-body-medium",
						Large: "text-body-large",
					},
					lx = {
						Standard: "content-emphasis",
						Emphasis: "content-emphasis",
						Inverse: "content-inverse-default",
					},
					lT = (0, ed.forwardRef)(function (e, t) {
						var r,
							n,
							i,
							a = eT([e, t]),
							o = a[0],
							s = a.slice(1),
							u = o.children,
							l = o.className,
							c = o.size,
							d = o.color,
							p = o.variant,
							f = o.underline,
							v = void 0 === f ? "hover" : f,
							h = o.isExternal,
							m = o.asChild,
							y = ew(o, [
								"children",
								"className",
								"size",
								"color",
								"variant",
								"underline",
								"isExternal",
								"asChild",
							]),
							b = ec(s, 1)[0],
							g =
								((r = null != (i = y.as) ? i : "a"),
								(n = "button" === y.as ? void 0 : y.target),
								void 0 !== h
									? h
									: "button" !== r && void 0 !== n && !lP.has(n)),
							E = eI(
								"foundation-web-link",
								"button" === y.as &&
									"bg-none stroke-none padding-none appearance-none [text-align:inherit]",
								("Standalone" === (void 0 === p ? "Standalone" : p) || g) &&
									"inline-flex items-center gap-xsmall",
								void 0 !== c && lw[c],
								lx[void 0 === d ? "Emphasis" : d],
								"always" === v ? "underline" : "no-underline",
								"hover" === v && "hover:underline",
								"motion-safe:transition-opacity",
								"hover:cursor-pointer hover:[opacity:0.8]",
								"radius-xsmall focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--stroke-standard)] focus-visible:[outline-color:var(--color-system-emphasis)]",
								l,
							),
							S = g
								? ep().createElement("span", {
										"aria-hidden": !0,
										"data-testid": "foundation-web-icon",
										className: eI(
											"grow-0 shrink-0 basis-auto icon size-[1em]",
											"icon-regular-arrow-up-right-from-square",
										),
									})
								: null;
						if (m) {
							y.as;
							var P = ew(y, ["as"]),
								w = ep().Children.only(u);
							return ep().isValidElement(w)
								? ep().createElement(
										eH,
										eP(eS({ ref: b }, P), { className: E }),
										ep().cloneElement(
											w,
											{},
											ep().createElement(
												ep().Fragment,
												null,
												w.props.children,
												S,
											),
										),
									)
								: null;
						}
						if ("button" === y.as) {
							y.as;
							var x = y.type,
								T = ew(y, ["as", "type"]);
							return ep().createElement(
								"button",
								eP(eS({ ref: b, type: null != x ? x : "button" }, T), {
									className: E,
								}),
								u,
								S,
							);
						}
						y.as;
						var _ = ew(y, ["as"]);
						return ep().createElement(
							"a",
							eP(eS({ ref: b }, _), { className: E }),
							u,
							S,
						);
					});
				lT.displayName = "Link";
				var l_ = "__FN_nvfToKPAOuiV__",
					lI = new RegExp("".concat(l_, "(\\d+)\\|")),
					lC = function (e, t, r, n) {
						var i = eS({}, n),
							a = {};
						null == r ||
							r.forEach(function (e, t) {
								var r = t.toString(),
									n = "".concat(l_).concat(r, "|"),
									o = "".concat("__FN_END_nvfToKPAOuiV__").concat(r, "|");
								(i[e.opening] = n),
									(i[e.closing] = o),
									(a[r] = { start: n, end: o, render: e.render, used: !1 });
							});
						var o = e(t, i),
							s = function (e) {
								var r = [],
									n = lI.exec(e);
								if (!n) return [e];
								n.index > 0 && r.push(e.slice(0, n.index));
								var i = n[1] && a[n[1]];
								if (!i)
									return console.warn("Unexpected malformed segment", t), [];
								i.used = !0;
								var o = e.indexOf(i.end);
								if (-1 === o)
									return console.warn("Unexpected malformed segment", t), [];
								var u = e.slice(n.index + n[0].length, o),
									l = i.render(s(u));
								Array.isArray(l) ? r.push.apply(r, ek(l)) : r.push(l);
								var c = e.slice(o + i.end.length);
								return c.length > 0 && r.push.apply(r, ek(s(c))), r;
							},
							u = s(o).filter(function (e) {
								return "" !== e;
							});
						return Object.values(a).some(function (e) {
							return !e.used;
						})
							? (console.warn("Unused segments found", t), [])
							: u.map(function (e, t) {
									return (0, et.jsx)(ed.Fragment, { children: e }, t);
								});
					},
					lR = function (e) {
						var t = e.isPlusUser,
							r = e.price,
							n = e.discountTotal,
							i = (0, ea.useTranslation)().translate,
							a = n > 0,
							o = (0, et.jsxs)("span", {
								className:
									"relative text-body-medium content-muted flex items-center gap-[2px]",
								children: [
									(0, et.jsx)(eL, {
										name: "icon-filled-robux",
										size: "Medium",
									}),
									i(na.pricePerMonthText, { price: String(r + n) }),
									(0, et.jsx)("span", {
										style: {
											position: "absolute",
											left: 0,
											right: 0,
											top: "50%",
											borderTop: "1px solid currentColor",
										},
									}),
								],
							}),
							s = [
								{
									opening: "amountStart",
									closing: "amountEnd",
									render: function () {
										return (0, et.jsxs)("span", {
											className: "inline-flex items-center gap-xxsmall",
											children: [
												(0, et.jsx)(eL, {
													name: "icon-filled-robux",
													size: "XSmall",
												}),
												String(n),
											],
										});
									},
								},
							];
						return t && a && r > 0
							? (0, et.jsxs)(ep().Fragment, {
									children: [
										(0, et.jsxs)("span", {
											className:
												"text-body-medium content-emphasis flex items-center gap-xsmall",
											children: [
												o,
												(0, et.jsxs)("span", {
													className: "flex flex-row items-center gap-[2px]",
													children: [
														(0, et.jsx)(eL, {
															name: "icon-filled-robux",
															size: "Medium",
														}),
														(0, et.jsx)("span", {
															children: i(na.pricePerMonthText, {
																price: String(r),
															}),
														}),
													],
												}),
											],
										}),
										(0, et.jsxs)("span", {
											className:
												"text-body-small content-muted flex items-center gap-xxsmall",
											children: [
												(0, et.jsx)(eL, {
													name: "icon-regular-roblox-plus",
													size: "Small",
												}),
												lC(i, na.savingWithPlusText, s, {
													robuxAmount: String(n),
												}),
											],
										}),
									],
								})
							: t && 0 === r && a
								? (0, et.jsxs)("span", {
										className:
											"text-body-medium content-emphasis flex items-center gap-xsmall",
										children: [
											(0, et.jsx)("span", {
												children: i(na.includedWithBlackbirdText),
											}),
											o,
										],
									})
								: t && 0 === r
									? (0, et.jsx)("span", {
											className:
												"text-body-medium content-emphasis flex items-center gap-xsmall",
											children: i(na.unlimitedIncludedWithBlackbirdText),
										})
									: (0, et.jsxs)("span", {
											className:
												"text-body-medium content-emphasis flex flex-row items-center gap-[2px]",
											children: [
												(0, et.jsx)(eL, {
													name: "icon-filled-robux",
													size: "Medium",
												}),
												(0, et.jsx)("span", {
													children: i(na.pricePerMonthText, {
														price: String(r),
													}),
												}),
											],
										});
					},
					lA = function (e) {
						var t = e.universeId,
							r = e.placeName,
							n = e.price,
							i = e.isPlusUser,
							a = e.isReady,
							o = e.canCreatePrivateServer,
							s = e.onClose,
							u = e.onServerCreated,
							l = e.refreshServers,
							c = e.discounts,
							d = (0, ea.useTranslation)().translate,
							p = ec((0, ed.useState)(null), 2),
							f = p[0],
							v = p[1],
							h = ec((0, ed.useState)(!1), 2),
							m = h[0],
							y = h[1],
							b = ec((0, ed.useState)(!1), 2),
							g = b[0],
							E = b[1],
							S = ec((0, ed.useState)(!1), 2),
							P = S[0],
							w = S[1],
							x = (void 0 === c ? [] : c).reduce(function (e, t) {
								return e + t.robux;
							}, 0);
						(0, ed.useEffect)(function () {
							var e;
							(null == (e = lm()) ? void 0 : e.isUnder13) &&
								to
									.get({
										retryable: !0,
										withCredentials: !0,
										url: "".concat(r8, "/user-settings-api/v1/user-settings"),
									})
									.then(
										function (e) {
											return e.data;
										},
										function () {
											return null;
										},
									)
									.then(function (e) {
										(null == e ? void 0 : e.privateServerPrivacy) === "NoOne" &&
											y(!0);
									}, Function.prototype);
						}, []),
							(0, ed.useEffect)(function () {
								(0, tb.callBehaviour)("account-settings-ui")
									.catch(function () {
										return null;
									})
									.then(function (e) {
										(null == e ? void 0 : e.isPrivateServerPrivacyV2Enabled) &&
											E(!0);
									}, Function.prototype);
							}, []);
						var T = m && g,
							_ = (0, ed.useMemo)(
								function () {
									var e, t, r;
									return d(na.ownersServerText, {
										displayName:
											null != (e = null == (t = lm()) ? void 0 : t.displayName)
												? e
												: null == (r = lm())
													? void 0
													: r.userName,
									});
								},
								[d],
							),
							I = lE({ universeId: t, price: n, refreshServers: l }),
							C = I.createServer,
							R = I.isLoading,
							A = (0, ed.useCallback)(
								function () {
									lS("click", "cta_btn", {
										universeId: t,
										price: n,
										discountTotal: x,
									}),
										v(null),
										C({ serverName: _ })
											.then(function (e) {
												void 0 !== e.FailureReason &&
												void 0 !== e.ExpirationTimeInMinutes
													? v(lg(d, e.FailureReason, e.ExpirationTimeInMinutes))
													: (u(e.vipServerId), s());
											})
											.catch(function (e) {
												var t,
													r,
													n,
													i =
														null != e &&
														(void 0 === e ? "undefined" : (0, e_._)(e)) ===
															"object" &&
														"data" in e
															? e.data
															: void 0;
												v(
													null !=
														(t =
															null == i ||
															null == (n = i.errors) ||
															null == (r = n[0])
																? void 0
																: r.userFacingMessage)
														? t
														: d(na.purchaseError),
												);
											});
								},
								[_, C, x, s, u, n, d, t],
							),
							N = !a || !o || R || (T && !P);
						return (0, et.jsxs)(sX, {
							centerSheetSize: "Medium",
							closeLabel: d("Action.Close"),
							largeScreenVariant: "center",
							children: [
								(0, et.jsx)(sY, {
									children: d(
										i
											? na.createPrivateServerSheetTitle
											: na.subscribeToServerSheetTitle,
									),
								}),
								(0, et.jsx)(sK, {
									children: (0, et.jsxs)("div", {
										className:
											"padding-x-xlarge padding-y-medium gap-y-xlarge flex flex-col",
										children: [
											(0, et.jsxs)("div", {
												className:
													"gap-medium flex flex-row items-center min-width-0",
												children: [
													(0, et.jsx)("div", {
														className:
															"grow-0 shrink-0 basis-auto width-[72px] height-[72px]",
														children: (0, et.jsx)(nO.Thumbnail2d, {
															containerClass: "radius-medium clip",
															format: nO.ThumbnailFormat.jpeg,
															imgClassName: "size-full",
															size: nO.DefaultThumbnailSize,
															targetId: t,
															type: nO.ThumbnailTypes.gameIcon,
														}),
													}),
													(0, et.jsxs)("div", {
														className: "flex flex-col gap-y-xsmall min-width-0",
														children: [
															(0, et.jsx)("span", {
																className:
																	"text-title-medium content-emphasis text-truncate-end",
																children: d(na.placeNamePrivateServer, {
																	placeName: r,
																}),
															}),
															(0, et.jsx)(lR, {
																isPlusUser: i,
																price: n,
																discountTotal: x,
															}),
														],
													}),
												],
											}),
											T &&
												(0, et.jsxs)("label", {
													className:
														"flex items-start gap-x-small cursor-pointer",
													children: [
														(0, et.jsx)("input", {
															type: "checkbox",
															checked: P,
															onChange: function () {
																return w(function (e) {
																	return !e;
																});
															},
															className: "grow-0 shrink-0 margin-top-[2px]",
														}),
														(0, et.jsx)("span", {
															className: "text-caption-medium content-muted",
															children: lC(
																function (e) {
																	return d(e, {
																		privacySettingsLink: "{linkStart}".concat(
																			d(na.privacySettingsText),
																			"{linkEnd}",
																		),
																	});
																},
																na.cantJoinPrivacySettingText,
																[
																	{
																		opening: "linkStart",
																		closing: "linkEnd",
																		render: function (e) {
																			return (0, et.jsx)(lT, {
																				href: (0, r5.getAbsoluteUrl)(
																					"/my/account#!/privacy",
																				),
																				target: "_blank",
																				underline: "always",
																				color: "Standard",
																				isExternal: !1,
																				children: e,
																			});
																		},
																	},
																],
															),
														}),
													],
												}),
											(0, et.jsxs)("div", {
												className: "flex flex-col gap-y-medium",
												children: [
													(0, et.jsx)(eY, {
														className: "width-full",
														isDisabled: N,
														isLoading: R,
														onClick: A,
														size: "Medium",
														variant: "Emphasis",
														children: d(i ? na.createText : na.subscribeText),
													}),
													null !== f &&
														(0, et.jsx)("span", {
															className: "text-caption-medium content-alert",
															role: "alert",
															children: f,
														}),
													n > 0 &&
														(0, et.jsx)("span", {
															className: "text-caption-medium content-muted",
															children: lC(d, na.subscriptionLegalText, [
																{
																	opening: "linkStart",
																	closing: "linkEnd",
																	render: function (e) {
																		return (0, et.jsx)(lT, {
																			href: "https://www.roblox.com/info/terms",
																			target: "_blank",
																			underline: "always",
																			color: "Standard",
																			isExternal: !1,
																			children: e,
																		});
																	},
																},
															]),
														}),
												],
											}),
										],
									}),
								}),
							],
						});
					},
					lN = function (e) {
						var t = e.universeId,
							r = e.title,
							n = e.subtitle,
							i = e.actions;
						return (0, et.jsxs)("div", {
							className:
								"flex flex-col gap-small padding-top-medium width-full large:flex-row large:wrap large:items-center",
							children: [
								(0, et.jsxs)("div", {
									className: "flex items-center gap-medium min-width-0 fill",
									children: [
										(0, et.jsx)("div", {
											className:
												"grow-0 shrink-0 basis-auto width-[72px] height-[72px]",
											children: (0, et.jsx)(ll, {
												type: "GameIcon",
												targetId: t,
												containerClassName: "radius-medium clip",
												imgClassName: "size-full",
											}),
										}),
										(0, et.jsxs)("div", {
											className: "flex flex-col min-width-0",
											children: [
												(0, et.jsx)("span", {
													className:
														"text-title-medium content-emphasis text-truncate-end",
													children: r,
												}),
												(0, et.jsx)("span", {
													className: "text-body-medium content-muted",
													children: n,
												}),
											],
										}),
									],
								}),
								i,
							],
						});
					},
					lU = function (e) {
						var t = e.label,
							r = e.onStart,
							n = e.isDisabled,
							i = e.variant;
						return (0, et.jsx)("div", {
							className:
								"grow-0 shrink-0 basis-auto width-full large:width-[200px]",
							children: (0, et.jsx)(eY, {
								variant: void 0 === i ? "Standard" : i,
								size: "Medium",
								className: "width-full",
								onClick: r,
								isDisabled: n,
								children: t,
							}),
						});
					},
					lL = window.RobloxItemPurchase.ASSET_TYPE_ENUM,
					lO = function (e) {
						var t,
							r = e.universeId,
							n = e.placeId,
							i = e.placeName,
							a = e.price,
							o = e.productId,
							s = e.sellerId,
							u = (e.sellerName, e.isPlusUser),
							l = e.canCreatePrivateServer,
							c = e.refreshServers,
							d = e.isReady,
							p = e.preopenCreatePrivateGame,
							f = void 0 !== p && p,
							v = e.onOpenSheet,
							h = e.hasExistingServers,
							m = void 0 !== h && h,
							y = e.discounts,
							b = void 0 === y ? [] : y,
							g = e.disableRobloxPlusEntrypoints,
							E = (0, ea.useTranslation)().translate,
							S = aZ().trackFreeWithPlusClick,
							P = ec((0, ed.useState)(!1), 2),
							w = P[0],
							x = P[1],
							T = (0, ed.useMemo)(
								function () {
									var e, t, r;
									return E(na.ownersServerText, {
										displayName:
											null != (e = null == (t = lm()) ? void 0 : t.displayName)
												? e
												: null == (r = lm())
													? void 0
													: r.userName,
									});
								},
								[E],
							),
							_ = ec((0, ed.useState)(null), 2),
							I = _[0],
							C = _[1],
							R = lE({
								universeId: r,
								price: a,
								refreshServers: c,
								onError: function (e) {
									C(e || E(na.purchaseError));
								},
							}),
							A = R.createServer,
							N = R.isLoading,
							U = ec((0, ed.useState)(null), 2),
							L = U[0],
							O = U[1],
							k = ec((0, ed.useState)(null), 2),
							M = k[0],
							j = k[1],
							D = (0, ed.useCallback)(
								function () {
									C(null),
										A({ serverName: T })
											.then(function (e) {
												void 0 !== e.FailureReason &&
												void 0 !== e.ExpirationTimeInMinutes
													? C(lg(E, e.FailureReason, e.ExpirationTimeInMinutes))
													: O(e.vipServerId);
											})
											.catch(Function.prototype);
								},
								[T, A, E],
							),
							B = (0, ed.useCallback)(function () {
								x(!1);
							}, []),
							F = (0, ed.useCallback)(function (e) {
								O(e);
							}, []);
						(0, ed.useEffect)(
							function () {
								if (null != L) {
									var e = !1;
									return (
										nl(n, "").then(
											function (t) {
												if (!e) {
													var r,
														n,
														i,
														a =
															null == (r = t.data.data)
																? void 0
																: r.find(function (e) {
																		return e.vipServerId === L;
																	});
													a &&
														j({
															vipServerId: L,
															accessCode: null != (n = a.accessCode) ? n : "",
															instanceId: null != (i = a.id) ? i : null,
														}),
														O(null);
												}
											},
											function () {
												e || O(null);
											},
										),
										function () {
											e = !0;
										}
									);
								}
							},
							[L, n],
						),
							(0, ed.useEffect)(
								function () {
									if (null != M) {
										var e = window.setTimeout(function () {
											return j(null);
										}, 7200);
										return function () {
											return window.clearTimeout(e);
										};
									}
								},
								[M],
							),
							(0, ed.useEffect)(
								function () {
									f && x(!0);
								},
								[f],
							);
						var G = (0, ed.useCallback)(
								function (e) {
									return tn(function () {
										var t, n;
										return ti(this, function (u) {
											switch (u.label) {
												case 0:
													(t = ""), (u.label = 1);
												case 1:
													return (
														u.trys.push([1, 3, , 4]),
														[
															4,
															nO.thumbnailService.getThumbnailImage(
																nO.ThumbnailTypes.gameIcon,
																nO.ThumbnailGameIconSize.size150,
																nO.ThumbnailFormat.webp,
																r,
															),
														]
													);
												case 2:
													return (
														(t =
															null != (n = u.sent().thumbnail.imageUrl)
																? n
																: ""),
														[3, 4]
													);
												case 3:
													return u.sent(), [3, 4];
												case 4:
													return (
														iz.ItemPurchaseUpsellService.showExceedLargestInsufficientRobuxModal(
															a - e,
															{
																assetType: lL.PRIVATE_SERVER,
																expectedCurrency: "Robux",
																expectedPrice: String(a),
																expectedSellerId: String(s),
																itemName: i,
																productId: String(o),
																isPrivateServer: "true",
																isPlace: "false",
															},
															function () {
																window.location.href =
																	"/upgrades/robux?ctx=upsell";
															},
															{
																userBalanceRobux: String(e),
																imageurl: t,
																alerturl: "",
															},
															!0,
														),
														[2]
													);
											}
										});
									})();
								},
								[a, i, o, s, r],
							),
							H = (0, ed.useCallback)(
								function () {
									var e,
										t = null == (e = lm()) ? void 0 : e.id;
									a > 0 && t
										? nv(Number(t)).then(
												function (e) {
													var t = e.robux;
													t < a
														? G(t).catch(function () {
																window.location.href =
																	"/upgrades/robux?ctx=upsell";
															})
														: x(!0);
												},
												function () {
													return x(!0);
												},
											)
										: x(!0);
								},
								[a, G],
							),
							W = b.reduce(function (e, t) {
								return e + t.robux;
							}, 0),
							V = { universeId: r, price: a, discountTotal: W },
							q = W > 0,
							z = a + W,
							X = !u && a > 0,
							K = !u && 0 === a,
							Y = u && 0 === a;
						(0, ed.useEffect)(
							function () {
								w && !K && lS("show", void 0, V);
							},
							[w],
						);
						var J = !d || !l,
							Z = u && q && a > 0,
							Q = (0, et.jsxs)("span", {
								className:
									"relative text-body-medium content-muted flex items-center gap-[2px]",
								children: [
									(0, et.jsx)(eL, {
										name: "icon-filled-robux",
										size: "Medium",
									}),
									E(na.pricePerMonthText, { price: String(z) }),
									(0, et.jsx)("span", {
										style: {
											position: "absolute",
											left: 0,
											right: 0,
											top: "50%",
											borderTop: "1px solid currentColor",
										},
									}),
								],
							});
						t = Z
							? (0, et.jsxs)("span", {
									className: "flex items-center gap-xsmall",
									children: [
										Q,
										(0, et.jsxs)("span", {
											className: "flex items-center gap-[2px]",
											children: [
												(0, et.jsx)(eL, {
													name: "icon-filled-robux",
													size: "Medium",
												}),
												(0, et.jsx)("span", {
													children: E(na.pricePerMonthText, {
														price: String(a),
													}),
												}),
											],
										}),
									],
								})
							: Y && q
								? (0, et.jsxs)("span", {
										className: "flex items-center gap-xsmall",
										children: [
											(0, et.jsx)("span", {
												children: E(na.includedWithBlackbirdText),
											}),
											Q,
										],
									})
								: Y
									? E(na.unlimitedIncludedWithBlackbirdText)
									: a > 0
										? (0, et.jsxs)("span", {
												className: "flex items-center gap-[2px]",
												children: [
													(0, et.jsx)(eL, {
														name: "icon-filled-robux",
														size: "Medium",
													}),
													(0, et.jsx)("span", {
														children: E(na.pricePerMonthText, {
															price: String(a),
														}),
													}),
												],
											})
										: l
											? E(na.limitedToServersText)
											: E(na.freeServerLimitReachedText);
						var $ = w
								? (0, et.jsx)(sz, {
										"data-testid": "create-private-server-sheet-root",
										open: !0,
										onOpenChange: function (e) {
											e || (lS("click", "cancel_btn", V), B());
										},
										children: (0, et.jsx)(lA, {
											canCreatePrivateServer: l,
											discounts: b,
											isPlusUser: u,
											isReady: d,
											onClose: B,
											onServerCreated: F,
											placeName: i,
											price: a,
											refreshServers: c,
											universeId: r,
										}),
									})
								: null,
							ee = (0, ed.useCallback)(
								function () {
									if (null != M) {
										var e = M.accessCode;
										n8(
											n,
											{ instanceId: M.instanceId, accessCode: e },
											nr.Vip.key,
											[],
											!0,
											r,
										)();
									}
								},
								[M, n, r],
							),
							er =
								null !== M
									? (0, et.jsx)(s$, {
											title: E(na.privateServerCreatedText),
											shouldAutoDismiss: !0,
											actions: (0, et.jsx)(eY, {
												variant: "Link",
												size: "Medium",
												onClick: ee,
												children: E(na.joinText),
											}),
										})
									: null;
						return !X || m || (void 0 !== g && g)
							? K && !m
								? (0, et.jsxs)(ep().Fragment, {
										children: [
											(0, et.jsx)(lN, {
												universeId: r,
												title: E(na.placeNamePrivateServer, { placeName: i }),
												subtitle: E(na.limitedToServersText),
												actions: (0, et.jsxs)(ep().Fragment, {
													children: [
														(0, et.jsx)(lU, {
															label: E(na.createOneForFreeText),
															onStart: D,
															isDisabled: J || N,
															variant: "Emphasis",
														}),
														null !== I &&
															(0, et.jsx)("span", {
																className: "text-caption-medium content-alert",
																children: I,
															}),
													],
												}),
											}),
											er,
										],
									})
								: u && !m
									? (0, et.jsxs)(ep().Fragment, {
											children: [
												(0, et.jsx)(lN, {
													universeId: r,
													title: E(na.placeNamePrivateServer, { placeName: i }),
													subtitle: t,
													actions: (0, et.jsx)(lU, {
														label: E(na.createText),
														onStart: H,
														isDisabled: J,
														variant: "Emphasis",
													}),
												}),
												$,
												er,
											],
										})
									: (0, et.jsxs)(ep().Fragment, {
											children: [
												(0, et.jsxs)("div", {
													className:
														"flex items-center justify-between padding-y-medium width-full",
													children: [
														(0, et.jsxs)("div", {
															className:
																"flex items-center gap-medium min-width-0",
															children: [
																(0, et.jsx)("div", {
																	className:
																		"grow-0 shrink-0 basis-auto width-[40px] height-[40px] flex items-center justify-center radius-circle bg-shift-200",
																	children: (0, et.jsx)(eL, {
																		name: "icon-filled-person-play",
																		size: "Medium",
																	}),
																}),
																(0, et.jsxs)("div", {
																	className: "flex flex-col min-width-0",
																	children: [
																		(0, et.jsx)("span", {
																			className:
																				"text-title-medium content-emphasis text-truncate-end",
																			children: E(na.createAPrivateServerText),
																		}),
																		(0, et.jsx)("span", {
																			className:
																				"text-body-medium content-muted",
																			children: t,
																		}),
																	],
																}),
															],
														}),
														(0, et.jsx)("div", {
															className:
																"grow-0 shrink-0 basis-auto [min-width:63px] large:width-[200px]",
															children: (0, et.jsx)(eY, {
																variant: "Standard",
																size: "Small",
																className: "width-full",
																onClick: K ? D : H,
																isDisabled: K ? J || N : J,
																children: E(na.createText),
															}),
														}),
													],
												}),
												K &&
													null !== I &&
													(0, et.jsx)("span", {
														className: "text-caption-medium content-alert",
														children: I,
													}),
												!K && $,
												er,
											],
										})
							: (0, et.jsxs)(ep().Fragment, {
									children: [
										(0, et.jsxs)("div", {
											className:
												"flex flex-col gap-medium padding-top-medium width-full",
											children: [
												(0, et.jsxs)("div", {
													className: "flex items-center gap-medium min-width-0",
													children: [
														(0, et.jsx)("div", {
															className:
																"grow-0 shrink-0 basis-auto width-[72px] height-[72px]",
															children: (0, et.jsx)(ll, {
																type: "GameIcon",
																targetId: r,
																containerClassName: "radius-medium clip",
																imgClassName: "size-full",
															}),
														}),
														(0, et.jsxs)("div", {
															className: "flex flex-col min-width-0",
															children: [
																(0, et.jsx)("span", {
																	className:
																		"text-title-medium content-emphasis text-truncate-end",
																	children: E(na.placeNamePrivateServer, {
																		placeName: i,
																	}),
																}),
																(0, et.jsx)("span", {
																	className: "text-body-medium content-muted",
																	children: E(na.requiresSubscriptionText),
																}),
															],
														}),
													],
												}),
												(0, et.jsxs)("div", {
													className: "flex flex-col gap-small medium:flex-row",
													children: [
														(0, et.jsx)("div", {
															className: "medium:fill",
															children: (0, et.jsx)(eY, {
																variant: "Emphasis",
																size: "Medium",
																className: "width-full",
																onClick: function () {
																	S(), null == v || v();
																},
																children: E(na.freeWithBlackbirdText),
															}),
														}),
														(0, et.jsx)("div", {
															className: "medium:fill",
															children: (0, et.jsx)(eY, {
																variant: "Standard",
																size: "Medium",
																className: "width-full",
																onClick: H,
																isDisabled: J,
																children: (0, et.jsxs)("span", {
																	className:
																		"flex items-center justify-center gap-[2px]",
																	children: [
																		(0, et.jsx)(eL, {
																			name: "icon-filled-robux",
																			size: "Medium",
																		}),
																		(0, et.jsx)("span", {
																			children: E(na.pricePerMonthText, {
																				price: String(a),
																			}),
																		}),
																	],
																}),
															}),
														}),
													],
												}),
											],
										}),
										$,
										er,
									],
								});
					},
					lk = function (e) {
						var t = e.targetId,
							r = e.token,
							n = e.type;
						return null != t
							? (0, et.jsx)(nO.Thumbnail2d, {
									type: null != n ? n : nO.ThumbnailTypes.gameIcon,
									targetId: t,
									containerClass: "radius-circle clip",
									imgClassName: "size-full",
									includeProfileFrame: n === nO.ThumbnailTypes.avatarHeadshot,
								})
							: r
								? (0, et.jsx)(nO.Thumbnail2d, {
										type: nO.ThumbnailTypes.avatarHeadshot,
										targetId: 0,
										token: r,
										containerClass: "radius-circle clip",
										imgClassName: "size-full",
										includeProfileFrame: !0,
									})
								: (0, et.jsx)("div", {
										className: "size-full radius-circle bg-shift-200",
									});
					},
					lM = function (e) {
						var t = e.name,
							r = e.playerCountStatus,
							n = e.thumbnailTargetId,
							i = e.thumbnailToken,
							a = e.thumbnailType,
							o = e.thumbnailLink,
							s = e.secondPlayer,
							u = e.onJoinClick,
							l = e.isJoinDisabled,
							c = e.vipServerId,
							d = e.universeId,
							p = e.isOwner,
							f = e.showEditIcon,
							v = e.joinLabel,
							h = e.buttonVariant,
							m = e.isWebview,
							y = (0, ea.useTranslation)().translate,
							b = null != c ? nt(c, void 0 !== m && m ? d : void 0) : void 0;
						return (0, et.jsxs)("div", {
							className:
								"flex items-center justify-between padding-y-medium width-full",
							children: [
								(0, et.jsxs)("div", {
									className: "flex items-center gap-medium min-width-0",
									children: [
										(0, et.jsxs)("div", {
											className:
												"grow-0 shrink-0 basis-auto relative height-[40px] ".concat(
													s ? "width-[60px]" : "width-[40px]",
												),
											children: [
												s &&
													(0, et.jsx)("div", {
														className:
															"absolute top-0 left-[20px] width-[40px] height-[40px]",
														children: (0, et.jsx)(lk, eS({}, s)),
													}),
												(0, et.jsx)("div", {
													className: "width-[40px] height-[40px] ".concat(
														s ? "relative" : "",
													),
													children: o
														? (0, et.jsx)("a", {
																href: o.href,
																"aria-label": o.ariaLabel,
																children: (0, et.jsx)(lk, {
																	targetId: n,
																	token: i,
																	type: a,
																}),
															})
														: (0, et.jsx)(lk, {
																targetId: n,
																token: i,
																type: a,
															}),
												}),
											],
										}),
										(0, et.jsxs)("div", {
											className: "flex flex-col min-width-0",
											children: [
												(0, et.jsx)("span", {
													className:
														"text-title-medium content-emphasis text-truncate-end",
													children: t,
												}),
												(0, et.jsx)("span", {
													className: "text-body-medium content-muted",
													children: r,
												}),
											],
										}),
									],
								}),
								(0, et.jsxs)("div", {
									className:
										"flex items-center gap-small grow-0 shrink-0 basis-auto",
									children: [
										void 0 !== f &&
											f &&
											void 0 !== p &&
											p &&
											b &&
											(0, et.jsx)(a8, {
												as: "a",
												href: b,
												ariaLabel: y(na.configureServerText),
												icon: "icon-filled-pencil",
												size: "Small",
												variant: "Standard",
											}),
										(0, et.jsx)("div", {
											className: "[min-width:63px] large:width-[200px]",
											children: (0, et.jsx)(eY, {
												variant: void 0 === h ? "Emphasis" : h,
												size: "Small",
												className: "width-full",
												onClick: u,
												isDisabled: void 0 !== l && l,
												children: v,
											}),
										}),
									],
								}),
							],
						});
					},
					lj = function (e, t) {
						var r = t;
						return (
							e.forEach(function (e) {
								e.owner.id === eZ.authenticatedUser.id && (r -= 1);
							}),
							r > 0
						);
					},
					lD = new (tT())(),
					lB = function (e) {
						var t = e.serverListMetadata,
							r = e.isWebview,
							n = e.onOpenSheet,
							i = (0, ea.useTranslation)().translate,
							a = t.canCreateServer,
							o = t.placeId,
							s = t.placeName,
							u = t.price,
							l = t.privateServerProductId,
							c = t.sellerId,
							d = t.sellerName,
							p = t.universeId,
							f = t.privateServerLimit,
							v = t.preopenCreatePrivateGame,
							h = t.discounts,
							m = (0, ta.isBlackbirdUser)(),
							y = aZ(),
							b = y.trackSubscribeBannerClick,
							g = y.trackUpsellBannerShown,
							E = ec((0, ed.useState)(null), 2),
							S = E[0],
							P = E[1];
						(0, ed.useEffect)(function () {
							var e = !1;
							return (
								(
									iX ||
									(iX = tn(function () {
										return ti(this, function (e) {
											switch (e.label) {
												case 0:
													return (
														e.trys.push([0, 2, , 3]),
														[4, iz.Guac.callBehaviour("app-policy")]
													);
												case 1:
													var t;
													return [
														2,
														(null == (t = e.sent())
															? void 0
															: t.DisableRobloxPlusEntrypoints) === !0,
													];
												case 2:
													return e.sent(), [2, !1];
												case 3:
													return [2];
											}
										});
									})())
								).then(
									function (t) {
										e || P(t);
									},
									function () {
										e || P(!1);
									},
								),
								function () {
									e = !0;
								}
							);
						}, []);
						var w = !1 !== S,
							x = nC(nl, !!u, o, ni),
							T = x.hasNext,
							_ = x.hasError,
							I = x.isBusy,
							C = x.loadMoreServers,
							R = x.refreshServers,
							A = x.servers,
							N = x.isReady,
							U = x.joinRestricted,
							L = 0 !== l,
							O = L && !m && a && !w && (A.length > 0 || 0 === u);
						(0, ed.useEffect)(
							function () {
								O && g();
							},
							[O, g],
						);
						var k =
								A.length > 0
									? i(na.yourPrivateServersTitle)
									: i(na.privateServerHeader),
							M = i(na.privateServersSubtitle);
						if (!L) {
							var j,
								D = i(na.privateServersNotSupported, {
									vipServersLink: "\0",
								}).split("\0");
							return (0, et.jsxs)("div", {
								className: "flex flex-col gap-large width-full",
								children: [
									(0, et.jsx)(aQ, { title: k, subtitle: M }),
									(0, et.jsxs)("p", {
										className: "text-body-medium content-muted",
										children: [
											D[0],
											(0, et.jsx)("a", {
												className: "content-link",
												href:
													((j = lD.getRobloxLocale()),
													(0, r5.getUrlWithLocale)("/info/vip-server", j)),
												children: i(na.privateServerHeader),
											}),
											D[1],
										],
									}),
								],
							});
						}
						var B = A.filter(function (e) {
								var t;
								return (null == (t = e.owner) ? void 0 : t.id) != null;
							}),
							F = m || lj(B, f),
							G =
								!m &&
								a &&
								!w &&
								(0, et.jsx)(iq, {
									upsellText: i(na.getUnlimitedWithBlackbirdText),
									subscribeText: i(na.subscribeText),
									onOpenSheet: function () {
										b(), null == n || n();
									},
								});
						return (0, et.jsxs)("div", {
							className: "flex flex-col gap-large width-full",
							children: [
								(0, et.jsx)(aQ, { title: k, subtitle: M }),
								(0, et.jsxs)("div", {
									className: "flex flex-col width-full",
									children: [
										A.length > 0 &&
											G &&
											(0, et.jsx)("div", {
												className: "padding-bottom-large",
												children: G,
											}),
										a &&
											(0, et.jsx)(lO, {
												universeId: p,
												placeId: o,
												placeName: s,
												price: u,
												productId: l,
												sellerId: c,
												sellerName: d,
												isPlusUser: m,
												canCreatePrivateServer: F,
												refreshServers: R,
												isReady: N,
												preopenCreatePrivateGame: v,
												onOpenSheet: n,
												hasExistingServers: A.length > 0,
												discounts: h,
												disableRobloxPlusEntrypoints: w,
											}),
										0 === A.length &&
											0 === u &&
											G &&
											(0, et.jsx)("div", {
												className: "padding-top-large",
												children: G,
											}),
										0 === A.length &&
											!I &&
											_ &&
											(0, et.jsx)("div", {
												className: "padding-y-medium",
												children: (0, et.jsx)("p", {
													className: "text-body-medium content-muted",
													children: i(na.loadServersError),
												}),
											}),
										I &&
											0 === A.length &&
											(0, et.jsx)("div", {
												className: "padding-y-medium",
												children: (0, et.jsx)("span", {
													className: "text-body-medium content-muted",
													children: i(na.loadingText),
												}),
											}),
										A.map(function (e, t) {
											var n,
												a,
												s,
												u,
												l,
												c,
												d,
												f,
												v,
												h,
												m,
												y =
													(null == (d = e.owner) ? void 0 : d.id) ===
													eZ.authenticatedUser.id,
												b = !!e.vipServerId && !e.accessCode,
												g = e.vipServerSubscription,
												E =
													!(null == g ? void 0 : g.active) &&
													(null != (n = null == g ? void 0 : g.price) ? n : 0) >
														0,
												S =
													null !=
														(a = null == g ? void 0 : g.hasInsufficientFunds) &&
													a,
												P = null != (s = null == g ? void 0 : g.expired) && s,
												w = [];
											E && w.push(i(na.renewalCanceledText)),
												S && w.push(i(na.insufficientFunds)),
												b && 0 === w.length && w.push(i(na.inactiveServerText));
											var x =
												w.length > 0
													? w.join(" \xb7 ")
													: i(na.playerCountText, {
															currentPlayers:
																e.playing ||
																(null == (f = e.players) ? void 0 : f.length) ||
																0,
															maximumAllowedPlayers: e.maxPlayers || 0,
														});
											return (0, et.jsx)(
												lM,
												{
													name:
														e.name ||
														i(na.ownersServerText, {
															displayName:
																null == (v = e.owner) ? void 0 : v.displayName,
														}),
													playerCountStatus: x,
													thumbnailTargetId:
														null != (u = null == (h = e.owner) ? void 0 : h.id)
															? u
															: null,
													thumbnailType: nO.ThumbnailTypes.avatarHeadshot,
													thumbnailLink: e.owner
														? {
																href: ne(e.owner.id),
																ariaLabel: e.owner.displayName,
															}
														: void 0,
													onJoinClick: n8(
														o,
														{
															instanceId: null != (l = e.id) ? l : null,
															accessCode: null != (c = e.accessCode) ? c : "",
														},
														nr.Vip.key,
														e.players,
														y,
														p,
													),
													isJoinDisabled:
														I ||
														b ||
														P ||
														(!!U &&
															0 ===
																(e.playing ||
																	(null == (m = e.players)
																		? void 0
																		: m.length) ||
																	0)),
													vipServerId: e.vipServerId,
													universeId: p,
													isOwner: y,
													showEditIcon: !0,
													joinLabel: i(na.joinServerText),
													buttonVariant: "SoftEmphasis",
													isWebview: r,
												},
												e.vipServerId,
											);
										}),
										T &&
											(0, et.jsx)("div", {
												className: "padding-top-medium",
												children: (0, et.jsx)(eY, {
													variant: "Standard",
													size: "Small",
													onClick: function () {
														return C();
													},
													isDisabled: I,
													children: i(na.loadMoreButtonText),
												}),
											}),
									],
								}),
							],
						});
					},
					lF = function (e) {
						var t = e.universeId,
							r = (0, ea.useTranslation)().translate;
						return (0, et.jsx)("div", {
							className: "margin-bottom-large",
							children: (0, et.jsxs)("div", {
								className: "flex flex-col gap-large width-full",
								children: [
									(0, et.jsx)(aQ, {
										title: r(na.createPlayerHostedEventText),
										subtitle: r(na.playerHostedEventSubtitle),
									}),
									(0, et.jsx)("div", {
										className: "flex flex-col width-full",
										children: (0, et.jsxs)("div", {
											className:
												"flex flex-col gap-small padding-top-medium width-full large:flex-row large:wrap large:items-center",
											children: [
												(0, et.jsxs)("div", {
													className:
														"flex items-center gap-medium min-width-0 fill",
													children: [
														(0, et.jsx)("div", {
															className:
																"grow-0 shrink-0 basis-auto width-[72px] height-[72px]",
															children: (0, et.jsx)(nO.Thumbnail2d, {
																type: nO.ThumbnailTypes.gameIcon,
																targetId: t,
																containerClass: "radius-medium clip",
																imgClassName: "size-full",
															}),
														}),
														(0, et.jsxs)("div", {
															className: "flex flex-col min-width-0",
															children: [
																(0, et.jsx)("p", {
																	className:
																		"text-title-medium content-emphasis text-truncate-end",
																	children: r(
																		na.createPlayerHostedEventCardTitle,
																	),
																}),
																(0, et.jsx)("p", {
																	className: "text-body-medium content-muted",
																	children: r(
																		na.createPlayerHostedEventCardSubtitle,
																	),
																}),
															],
														}),
													],
												}),
												(0, et.jsx)("div", {
													className:
														"grow-0 shrink-0 basis-auto width-full large:width-[200px]",
													children: (0, et.jsx)(eY, {
														variant: "Emphasis",
														size: "Medium",
														className: "width-full",
														as: "a",
														href: "/player-hosted-events/create?universeId=".concat(
															t,
														),
														children: r(na.createText),
													}),
												}),
											],
										}),
									}),
								],
							}),
						});
					},
					lG = function (e) {
						var t = e.productType,
							r = e.onMembershipDetected,
							n = ec((0, ed.useState)(!1), 2),
							i = n[0],
							a = n[1],
							o = az(void 0 === t ? aI : t, {
								enabled: i,
								refetchInterval: !!i && 1500,
								retry: 3,
							});
						(0, ed.useEffect)(
							function () {
								if (i) {
									var e = setTimeout(function () {
										a(!1);
									}, 6e4);
									return function () {
										clearTimeout(e);
									};
								}
							},
							[i],
						),
							(0, ed.useEffect)(
								function () {
									i && !0 === o.data && (a(!1), r());
								},
								[i, o.data, r],
							);
						var s = o.refetch;
						return (
							(0, ed.useEffect)(
								function () {
									if (i && "u" > typeof document) {
										var e = function () {
											"visible" === document.visibilityState &&
												s().catch(function () {});
										};
										return (
											document.addEventListener("visibilitychange", e),
											function () {
												document.removeEventListener("visibilitychange", e);
											}
										);
									}
								},
								[i, s],
							),
							{
								startPolling: (0, ed.useCallback)(function () {
									(0, os.flushSync)(function () {
										a(!0);
									});
								}, []),
								stopPolling: (0, ed.useCallback)(function () {
									a(!1);
								}, []),
								isPolling: i,
							}
						);
					},
					lH = function (e) {
						var t = e.SheetComponent,
							r = e.sheetOpen,
							n = e.setSheetOpen,
							i = e.subscriptionProduct,
							a = e.deviceMeta,
							o = e.redirectUrl,
							s = e.assetType,
							u = aZ(),
							l = u.trackSubscribeSheetClick,
							c = u.trackSheetDismiss,
							d = u.trackUpsellShown,
							p = u.trackSubscribePurchaseSucceeded,
							f = u.trackSubscribePurchaseFailed;
						(0, ed.useEffect)(
							function () {
								r && d();
							},
							[r, d],
						);
						var v = (0, ed.useCallback)(
								function () {
									p(), n(!1), window.location.reload();
								},
								[n, p],
							),
							h = lG({
								productType: i.productKey.type,
								onMembershipDetected: v,
							}),
							m = h.startPolling,
							y = h.stopPolling,
							b = h.isPolling;
						return (0, et.jsx)(sz, {
							open: r,
							onOpenChange: function (e) {
								e || (c(), b && f(), n(!1), y());
							},
							children:
								r &&
								(0, et.jsx)(t, {
									assetType: s,
									deviceMeta: a,
									isLoading: !!b || void 0,
									redirectUrl: o,
									subscriptionProductInfo: i,
									onMobilePurchaseInitiated: m,
									onSubscribeClick: l,
								}),
						});
					},
					lW = "".concat(e1().apiGatewayUrl, "/subscriptions"),
					lV = function () {
						var e,
							t = (0, er.useQuery)({
								queryKey: ["subscription-product", "product-id"],
								queryFn: function () {
									return tn(function () {
										var e;
										return ti(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														to.get(
															{
																url: "".concat(lW, "/v2/products"),
																withCredentials: !0,
															},
															{
																ProductType: "Blackbird",
																IncludePurchased: !0,
															},
														),
													];
												case 1:
													if (!(e = t.sent().data.productKeys[0]))
														throw Error("No Plus subscription product found");
													return [2, e];
											}
										});
									})();
								},
								retry: 3,
								retryDelay: 100,
							}),
							r = (0, er.useQuery)({
								queryKey: [
									"subscription-product",
									"product-info",
									null == (e = t.data) ? void 0 : e.id,
								],
								queryFn: function () {
									return tn(function () {
										var e;
										return ti(this, function (r) {
											switch (r.label) {
												case 0:
													if (!(e = t.data))
														throw Error("Product key is required");
													return [
														4,
														to.get({
															url: ""
																.concat(lW, "/v2/products/")
																.concat(encodeURIComponent(e.type), "/")
																.concat(encodeURIComponent(e.id)),
															withCredentials: !0,
														}),
													];
												case 1:
													return [2, r.sent().data.subscriptionProductInfo];
											}
										});
									})();
								},
								enabled: !!t.data,
								retry: 3,
								retryDelay: 100,
							});
						return {
							subscriptionProduct: r.data,
							isLoading:
								t.isLoading || (r.isLoading && "idle" !== r.fetchStatus),
							hasError: t.isError || r.isError,
						};
					},
					lq = window.RobloxItemPurchase.ASSET_TYPE_ENUM,
					lz = function (e) {
						var t,
							r = e.sheetComponent,
							n = (0, ea.useTranslation)().translate,
							i = eg(),
							a = lV().subscriptionProduct,
							o = ec((0, ed.useState)(!1), 2),
							s = o[0],
							u = o[1],
							l = (0, eJ.getDeviceMeta)(),
							c = (0, ed.useCallback)(function () {
								return u(!0);
							}, []),
							d = (0, ed.useMemo)(function () {
								return window.location.href;
							}, []),
							p = tR(),
							f = p.serverListMetadata,
							v = p.isLoading,
							h = p.hasError,
							m = p.refetchServerListMetadata,
							y =
								null !=
									(t =
										null === eZ.authenticatedUser ||
										void 0 === eZ.authenticatedUser
											? void 0
											: eZ.authenticatedUser.isAuthenticated) && t,
							b = r2(
								null == f ? void 0 : f.universeId,
							).isPlayerHostedEventsEnabled,
							g = r3().isLoading,
							E = (0, ed.useRef)(!1);
						return ((0, ed.useEffect)(
							function () {
								if (!E.current && !g && !v && !h && f) {
									E.current = !0;
									try {
										e$().logLayerExposure(rJ);
									} catch (e) {}
								}
							},
							[g, v, h, f],
						),
						v)
							? (0, et.jsx)("div", {
									className:
										"flex items-center justify-center padding-y-xxlarge",
									children: (0, et.jsx)("span", {
										className: "text-body-medium content-muted",
										children: n(na.loadingText),
									}),
								})
							: h || !f
								? (0, et.jsxs)("div", {
										className:
											"flex flex-col items-center gap-medium padding-y-xxlarge",
										children: [
											(0, et.jsx)("span", {
												className: "text-body-medium content-muted",
												children: n(na.serversFailedToLoadText),
											}),
											m &&
												(0, et.jsx)(eY, {
													variant: "Link",
													size: "Small",
													onClick: function () {
														return m();
													},
													children: n(na.privateServerRefreshText),
												}),
										],
									})
								: (0, et.jsxs)(aJ, {
										universeId: f.universeId,
										children: [
											(0, et.jsxs)("div", {
												className: "flex flex-col padding-x-large width-full",
												children: [
													(0, et.jsx)("div", {
														className: "margin-bottom-large",
														children: (0, et.jsx)(lB, {
															serverListMetadata: f,
															isWebview: null == i,
															onOpenSheet: r ? c : void 0,
														}),
													}),
													b && (0, et.jsx)(lF, { universeId: f.universeId }),
													(0, et.jsx)(iV, {
														type: nr.friend.key,
														getGameServers: ns,
														headerTitleResource: na.friendsServersTitle,
														serverListMetadata: f,
														translate: void 0,
													}),
													(0, et.jsx)(iV, {
														type: nr.public.key,
														getGameServers: no,
														headerTitleResource: na.publicServersTitle,
														serverListMetadata: f,
														isAuthenticated: y,
														translate: void 0,
													}),
												],
											}),
											a &&
												l &&
												r &&
												(0, et.jsx)(lH, {
													SheetComponent: r,
													sheetOpen: s,
													setSheetOpen: u,
													subscriptionProduct: a,
													deviceMeta: l,
													redirectUrl: d,
													assetType: lq.PRIVATE_SERVER,
												}),
										],
									});
					},
					lX = function (e) {
						var t = e.sheetComponent,
							r = ec((0, ed.useState)(!1), 2),
							n = r[0],
							i = r[1],
							a = eg();
						return ((0, ed.useEffect)(
							function () {
								n || a !== ef.GameInstances || i(!0);
							},
							[a, n],
						),
						a && !n)
							? (0, et.jsx)(ed.Fragment, {})
							: (0, et.jsx)(lz, { sheetComponent: t });
					},
					lK = function (e) {
						var t,
							r = "".concat(e, "="),
							n =
								null ==
								(t = document.cookie.split("; ").find(function (e) {
									return e.startsWith(r);
								}))
									? void 0
									: t.slice(r.length);
						return null == n ? null : { name: e, value: decodeURIComponent(n) };
					},
					lY = function (e, t, r) {
						var n,
							i = null == r.sameSite ? "" : ";samesite=".concat(r.sameSite),
							a = null == r.domain ? "" : ";domain=".concat(r.domain),
							o = ";path=".concat(null != (n = r.path) ? n : "/"),
							s =
								null == r.expires
									? ""
									: ";expires=".concat(r.expires.toUTCString()),
							u = null == r.maxAge ? "" : ";max-age=".concat(r.maxAge);
						document.cookie = ""
							.concat(e, "=")
							.concat(encodeURIComponent(t), ";secure")
							.concat(i)
							.concat(a)
							.concat(o)
							.concat(s)
							.concat(u);
					},
					lJ = function (e, t, r) {
						lY(e, t, r);
					},
					lZ = function (e, t) {
						lY(e, "", { domain: t.domain, path: t.path, expires: new Date(0) });
					},
					lQ = window.Roblox["core-lib"].index,
					l$ = "RBXPaymentsFlowContext",
					l0 = {
						WEB_ROBUX_PURCHASE: "WebRobuxPurchase",
						MOBILE_WEB_ROBUX_PURCHASE: "MobileWebRobuxPurchase",
						MOBILE_WEB_PREMIUM_PURCHASE: "MobileWebPremiumPurchase",
						WEB_PREMIUM_PURCHASE: "WebPremiumPurchase",
						WEB_CATALOG_ROBUX_UPSELL: "WebCatalogRobuxUpsell",
						WEB_CATALOG_PREMIUM_UPSELL: "WebCatalogPremiumUpsell",
						WEB_CATALOG_COLLECTIVE_ITEM_ROBUX_UPSELL:
							"WebCatalogCollectiveItemRobuxUpsell",
						WEB_CATALOG_BUNDLE_ITEM_ROBUX_UPSELL:
							"WebCatalogBundleItemRobuxUpsell",
						WEB_PAID_GAME_ROBUX_UPSELL: "WebPaidGameRobuxUpsell",
						WEB_GAME_PASS_ROBUX_UPSELL: "WebGamePassRobuxUpsell",
						WEB_DEVELOPER_PRODUCT_ROBUX_UPSELL:
							"WebDeveloperProductRobuxUpsell",
						WEB_PRIVATE_SERVER_ROBUX_UPSELL: "WebPrivateServerRobuxUpsell",
						WEB_CATALOG_CART_ROBUX_UPSELL: "WebCatalogCartRobuxUpsell",
						WEBVIEW_ROBUX_PURCHASE: "WebViewRobuxPurchase",
						WEBVIEW_PREMIUM_PURCHASE: "WebViewPremiumPurchase",
						WEB_ROBUX_GIFT_PURCHASE: "WebRobuxGiftPurchase",
						WEB_ROBUX_GIFT_POST_CHECKOUT: "WebRobuxGiftPostCheckout",
						WEB_GIFT_CARD_PURCHASE: "WebGiftCardPurchase",
						WEB_REDEEM_PAGE: "WebRedeemPage",
						WEB_PAYMENT_METHODS_SETTING: "WebPaymentMethodsSetting",
						WEB_ROBLOX_PLUS_PURCHASE: "WebRobloxPlusPurchase",
						MOBILE_WEB_ROBLOX_PLUS_PURCHASE: "MobileWebRobloxPlusPurchase",
						WEBVIEW_ROBLOX_PLUS_PURCHASE: "WebViewRobloxPlusPurchase",
						WEB_CATALOG_SINGLE_ITEM_PLUS_UPSELL:
							"WebCatalogSingleItemPlusUpsell",
						WEB_CATALOG_RESALE_ITEM_PLUS_UPSELL:
							"WebCatalogResaleItemPlusUpsell",
						WEB_CATALOG_BUNDLE_ITEM_PLUS_UPSELL:
							"WebCatalogBundleItemPlusUpsell",
						WEB_DEVELOPER_SUBSCRIPTION_PLUS_UPSELL:
							"WebDeveloperSubscriptionPlusUpsell",
						WEB_GAME_PASS_PLUS_UPSELL: "WebGamePassPlusUpsell",
						WEB_DEVELOPER_PRODUCT_PLUS_UPSELL: "WebDeveloperProductPlusUpsell",
						WEB_PRIVATE_SERVER_PLUS_UPSELL: "WebPrivateServerPlusUpsell",
						WEB_APP_THEME_PLUS_UPSELL: "WebAppThemePlusUpsell",
						WEB_PROFILE_FRAME_PLUS_UPSELL: "WebProfileFramePlusUpsell",
					},
					l1 = {
						ROBUX_UPSELL: "RobuxUpsell",
						ROBUX_UPSELL_EXCEED_LARGEST_PACKAGE:
							"RobuxUpsellExceedLargestPackage",
						PURCHASE_WARNING: "PurchaseWarning",
						LEAVE_ROBLOX_WARNING: "LeaveRobloxWarning",
						PREMIUM_DISCLOSURES: "PremiumDisclosures",
						PRODUCT_PURCHASE: "ProductPurchase",
						PRODUCT_PURCHASE_IMPRESSION: "ProductPurchaseImpression",
						PRODUCT_PURCHASE_LOADING: "ProductPurchaseLoading",
						PRODUCT_PURCHASE_QUICK_PAY: "ProductPurchaseQuickPay",
						QUICK_PAY_3DS: "QuickPay3DS",
						PREMIUM_PURCHASE: "PremiumPurchase",
						MEMBERSHIP: "Membership",
						MEMBERSHIP_ANGULAR: "MembershipAngular",
						PREMIUM_UPSELL: "PremiumUpsell",
						PAYMENT_METHOD: "PaymentMethod",
						MOBILE_PAYMENT_METHOD: "MobilePaymentMethod",
						MOBILE_PAYMENT_METHOD_SAMSUNG_PAY: "MobilePaymentMethodSamsungPay",
						MOBILE_PAYMENT_METHOD_REDEEM_CREDIT:
							"MobilePaymentMethodRedeemCredit",
						NAVIGATION_MENU: "NavigationMenu",
						PREPARE_PAYMENT_ERROR_OCCURRED: "PreparePaymentErrorOccured",
						XSOLLA: "Xsolla",
						XSOLLA_OTHER: "Xsolla Other",
						XSOLLA_SAVED_PAYMENT_METHOD: "Xsolla SavedCard",
						PAYPAL_POST_PROCESS: "Paypal Post Process",
						BRAINTREE_POST_PROCESS: "Braintree Post Process",
						BRAINTREE_PAYPAL_SAVED_PAYMENT:
							"Braintree PayPal Checkout With Saved Profile",
						ROBLOX_CREDIT: "Roblox Credit",
						ROBLOX_CREDIT_CHECKOUT: "Roblox Credit Checkout",
						ROBLOX_CREDIT_CHECKOUT_WITH_TAX: "Roblox Credit Checkout With Tax",
						ROBLOX_CREDIT_CHECKOUT_WITHOUT_TAX:
							"Roblox Credit Checkout Without Tax",
						ROBLOX_CREDIT_CAPTCHA: "Roblox Credit Captcha",
						LOADING: "Loading",
						CHECKOUT_SUCCESS: "Checkout Success",
						MOBILE_WEB_CHECKOUT_SUCCESS: "MobileWebCheckoutSuccess",
						SUCCESS: "Success",
						ERROR: "Error",
						NAVIGATION_ROBUX_TEXT: "NavigationRobuxText",
						NAVIGATION_DROPDOWN_MENU: "NavigationDropdownMenu",
						LEFT_NAVIGATION_BAR: "LeftNavigationBar",
						TRANSACTION_PAGE: "TransactionPage",
						CATALOG_LIST_PAGE: "CatalogListPage",
						ROBLOX_CREDIT_SETTING_BILLING_PAGE: "RobloxCreditBillingPage",
						REDEEM_ROBLOX_CARD_PAGE: "RedeemRobloxCardPage",
						PURCHASE_VPC_MODAL: "PurchaseVpcModal",
						OPTIMIZED_PURCHASE_VPC_MODAL: "OptimizedPurchaseVpcModal",
						ROBUX_GIFT_LANDING_PAGE: "RobuxGiftLandingPage",
						ROBUX_GIFT_BUNDLE_MESSAGE_PAGE: "RobuxGiftBundleMessagePage",
						ROBUX_GIFT_PRODUCT_SELECTION: "RobuxGiftProductSelection",
						ROBUX_GIFT_MESSAGE_SELECTION: "RobuxGiftMessageSelection",
						ROBUX_GIFT_PHONE_SUBMISSION: "RobuxGiftPhoneSubmission",
						ROBUX_GIFT_PHONE_AUTHENTICATION: "RobuxGiftPhoneAuthentication",
						ROBUX_GIFT_POST_CHECKOUT_SUCCESS: "RobuxGiftPostCheckoutSuccess",
						ROBUX_GIFT_POST_CHECKOUT_FAILURE: "RobuxGiftPostCheckoutFailure",
						ROBUX_GIFT_REQUEST_BANNER: "WebRobuxGiftRequestBanner",
						GIFT_CARD: "GiftCard",
						SHOP_GIFT_CARDS: "ShopGiftCards",
						ECONOMIC_RESTRICTION_ERROR: "EconomicRestrictionError",
						CREDIT_PACKAGE_PURCHASE_MODAL_WITH_TAX:
							"CreditPackagePurchaseModalWithTax",
						CREDIT_PACKAGE_PURCHASE_MODAL_WITHOUT_TAX:
							"CreditPackagePurchaseModalWithoutTax",
						CREDIT_CONVERSION_MODAL_WITH_TAX: "CreditConversionModalWithTax",
						CREDIT_CONVERSION_MODAL_WITHOUT_TAX:
							"CreditConversionModalWithoutTax",
						CREDIT_BALANCE_BIILLING_ADDRESS_FORM:
							"CreditBalanceBillingAddressForm",
						ROBUX_REDIRECT_BANNER: "RobuxRedirectBanner",
						NUVEI_REDIRECTED_TO_EXTERNAL_PAYMENT_PAGE:
							"NuveiRedirectedToExternalPaymentPage",
						NUVEI_SIMPLY_CONNECT_LOADED: "NuveiSimplyConnectLoaded",
						NUVEI_TRANSACTION_APPROVED: "NuveiTransactionApproved",
						NUVEI_TRANSACTION_DECLINED: "NuveiTransactionDeclined",
						NUVEI_TRANSACTION_PENDING: "NuveiTransactionPending",
						NUVEI_SESSION_TIMED_OUT: "NuveiSessionTimedOut",
						NUVEI: "Nuvei",
						ROBUX_GIFT: "RobuxGift",
						ROBUX_GIFT_MODAL: "RobuxGiftModal",
						POST_PURCHASE: "PostPurchase",
						FIRST_TIME_PURCHASE_CONSENT_MODAL: "FirstTimePurchaseConsentModal",
						ROBLOX_PLUS_LANDING: "RobloxPlusLanding",
						ROBLOX_PLUS_UPSELL_BANNER: "RobloxPlusUpsellBanner",
						ROBLOX_PLUS_BUY_ROBUX: "RobloxPlusBuyRobux",
						ROBUX_SEND_TRANSFERS: "RobuxSendTransfers",
						ROBUX_PENDING_TRANSFERS: "RobuxPendingTransfers",
						REDEEM_CREDIT_FOOTER: "RedeemCreditFooter",
						REDEEM_CREDIT_GET_PLUS_MODAL: "RedeemCreditGetPlusModal",
						IOS_PURCHASE_RESTART_ALERT: "IosPurchaseRestartAlert",
						NATIVE_PURCHASE_UI_SHOWN_TIME: "NativePurchaseUiShownTime",
						EARLY_CLICK: "EarlyClick",
						BUY_ROBUX_HYDRATION: "BuyRobuxHydration",
						PURCHASE_SPINNER: "PurchaseSpinner",
					},
					l2 = { VIEW_SHOWN: "ViewShown", USER_INPUT: "UserInput" },
					l4 = eP(
						eS(
							{},
							{
								U13PaymentModal: "U13PaymentModal",
								U13MonthlyThreshold1Modal: "U13MonthlyThreshold1Modal",
								U13MonthlyThreshold2Modal: "U13MonthlyThreshold2Modal",
								ParentalConsentWarningPaymentModal13To17:
									"ParentalConsentWarningPaymentModal13To17",
								RequireEmailVerification: "RequireEmailVerification",
							},
							{
								FraudPaymentAuthorizationAttempt:
									"FraudPaymentAuthorizationAttempt",
								FraudVirtualEconomyAbuse: "FraudVirtualEconomyAbuse",
								FraudAbuseOfAffiliateSystem: "FraudAbuseOfAffiliateSystem",
								FraudAttemptedUnauthorizedPaymentMethodUse:
									"FraudAttemptedUnauthorizedPaymentMethodUse",
								FraudRepeatedRefundRequests: "FraudRepeatedRefundRequests",
								FraudSuspiciousRefundRequests: "FraudSuspiciousRefundRequests",
								FraudUnauthorizedPurchase: "FraudUnauthorizedPurchase",
								FraudUseOfUnauthorizedOffPlatformTransactions:
									"FraudUseOfUnauthorizedOffPlatformTransactions",
								FraudUseOfUnauthorizedPaymentMethod:
									"FraudUseOfUnauthorizedPaymentMethod",
								FraudSuspiciousAccountPatterns:
									"FraudSuspiciousAccountPatterns",
								FraudChargeback: "FraudChargeback",
								None: "None",
								PurchaseNotEnabled: "PurchaseNotEnabled",
								SpendLimitExceeded: "SpendLimitExceeded",
							},
						),
						{
							SUBMIT_ORDER: "Submit Order",
							REDEEM: "Redeem",
							BUY_ROBUX: "Buy Robux",
							BUY_ROBUX_AND_ITEM: "Buy Robux and Item",
							BUY_GIFT_CARD: "Buy Gift Card",
							CONTINUE_TO_CASHSTAR: "Continue to Cashstar",
							CONTINUE_TO_VNG: "Continue to Vng",
							EXTERNAL_LINK_MODAL: "External Link Modal",
							CANCEL: "Cancel",
							CLOSE: "Close",
							CONTINUE: "Continue",
							BACK: "Back",
							CARD_NUMBER_FORM: "Card Number Form",
							PAY_NOW: "Pay Now",
							PROCEED_TO_CHECKOUT: "Proceed to Checkout",
							SEND_RECEIPT_TO_EMAIL: "Send receipt to email",
							OPEN_EXTERNAL_LINK: "External Link",
							PAYMENT_METHOD_LIST: "Other payment method list",
							GIFT_CARD: "Gift Card",
							OK: "OK",
							PREMIUM: "Premium",
							GET_PREMIUM: "Get Premium",
							GO_TO_ROBUX_STORE: "Go To Robux Store",
							U13_PAYMENT_MODAL: "U13PaymentModal",
							U13_PARENTAL_CONSENT_WARNING: "U13ParentalConsentWarning",
							PAYMENT_MODAL_13_TO_17: "PaymentModal13To17",
							U13_MONTHLY_THRESHOLD_1_MODAL: "U13MonthlyThreshold1Modal",
							U13_MONTHLY_THRESHOLD_2_MODAL: "U13MonthlyThreshold2Modal",
							REQUIRE_EMAIL_VERIFICATION: "RequireEmailVerification",
							PURCHASE: "PURCHASE",
							REQUIRE_TWO_STEP_VERIFICATION: "RequireTwoStepVerification",
							ROBUX_ICON: "Robux Icon",
							PAGE_REFRESHED: "PageRefreshed",
							BACK_FORWARD_DETECTED: "Back/Forward Triggered",
							PAGE_LOADED_FROM_BACK_FORWARD_CACHE:
								"Back/Forward Triggered & Loaded From Cache",
							GO_TO_ROBUX_PURCHASE_PAGE: "Go to Robux Purchase Page",
							BILLING_EMAIL_NOT_PREFILLED: "Billing Email Not Prefilled",
							CREDIT_CONVERSION: "Credit Conversion",
							GO_TO_SETTINGS: "Go to Settings",
							PREPARE_PAYMENT_REQUEST_FETCH_FAILED:
								"PreparePaymentRequestFetchFailed",
							PREPARE_PAYMENT_REQUEST_FLOOD_CHECKED:
								"PreparePaymentRequestFloodChecked",
							PREPARE_PAYMENT_REQUEST_REDIRECTED:
								"PreparePaymentRequestRedirected",
							PAYMENT_METHOD_DROPDOWN: "Payment Method Dropdown",
							USE_DIFFERENT_PAYMENT_METHOD: "Use Different Payment Method",
							SAMSUNG_PAY_SELECTED: "Samsung Pay Selected",
							REDEEM_CREDIT_SELECTED: "Redeem Credit Selected",
							GIFT_NOW: "Gift now",
							CHECKOUT: "Checkout",
							VERIFY: "Verify",
							REQUEST_ROBUX: "Request Robux",
							BUY_NOW: "Buy Now",
							ADD_TO_CART: "Add to Cart",
							GIFT_CARD_AMOUNT_BUTTON: "GiftCardAmountButton",
							GIFT_CARD_TYPE_BUTTON: "GiftCardTypeButton",
							GIFT_CARD_RECIPIENT_TYPE_BUTTON: "GiftCardRecipientTypeButton",
							JOIN: "Join",
							BUY_REDIRECT: "Buy (redirect)",
							RETURN_TO_APP: "Return to app",
							SHOW_MORE: "Show more",
							SHOW_LESS: "Show less",
							TOGGLE_ON: "Toggle (on)",
							TOGGLE_OFF: "Toggle (off)",
							BUY: "Buy",
							PURCHASE_SUCCESS: "Purchase Success",
							CONFIRM: "Confirm",
							ROBLOX_PLUS_FREE_TRIAL: "RobloxPlusFreeTrial",
							ROBLOX_PLUS_SUBSCRIBE: "RobloxPlusSubscribe",
							ROBLOX_PLUS_BUNDLE_SHEET_OPENED: "RobloxPlusBundleSheetOpened",
							ROBLOX_PLUS_BUNDLE_TIER_SELECTED: "RobloxPlusBundleTierSelected",
							ROBLOX_PLUS_BILLING_PERIOD_SHEET_OPENED:
								"RobloxPlusBillingPeriodSheetOpened",
							ROBLOX_PLUS_BILLING_PERIOD_SELECTED:
								"RobloxPlusBillingPeriodSelected",
							ROBLOX_PLUS_BILLING_PERIOD_SHEET_DISMISSED:
								"RobloxPlusBillingPeriodSheetDismissed",
							ROBLOX_PLUS_LEARN_MORE: "RobloxPlusLearnMore",
							TRANSFER_SEND_BUTTON: "TransferSendButton",
							TRANSFER_SEND_SHEET: "TransferSendSheet",
							TRANSFER_SEND_USER_SELECTED: "TransferSendUserSelected",
							TRANSFER_PENDING_BUTTON: "TransferPendingButton",
							TRANSFER_PENDING_SHEET: "TransferPendingSheet",
							TRANSFER_PENDING_ACCEPT_CLICK: "TransferPendingAcceptClick",
							GET_PLUS_CLICKED: "GetPlusClicked",
							GET_ROBUX_CLICKED: "GetRobuxClicked",
							TIER_SELECTED: "TierSelected",
							SUBSCRIBE_CLICKED: "SubscribeClicked",
						},
					),
					l3 = {
						ABANDONED: "Abandoned",
						FAILED_PREPARE_PAYMENT_REQUEST: "FailedPreparePaymentRequest",
						PASSED_PREPARE_PAYMENT_REQUEST: "PassedPreparePaymentRequest",
						PASSED_PREPARE_PAYMENT_REQUEST_WITH_TAX:
							"PassedPreparePaymentRequestWithTax",
						FAILED_UPDATE_ADDRESS_FOR_CHECKOUT_SESSION:
							"FailedUpdateAddressForCheckoutSession",
						PASSED_UPDATE_ADDRESS_FOR_CHECKOUT_SESSION:
							"PassedUpdateAddressForCheckoutSession",
						FAILED_GET_APPROXIMATE_USER_LOCATION:
							"FailedGetApproximateUserLocation",
						PASSED_GET_APPROXIMATE_USER_LOCATION:
							"PassedGetApproximateUserLocation",
						FAILED_PROCESS_PAYMENT: "FailedProcessPayment",
						PASSED_PROCESS_PAYMENT: "PassedProcessPayment",
						FAILED_GET_NEXT_PURCHASABLE_METADATA:
							"FailedGetNextPurchasableMetadata",
						PASSED_GET_NEXT_PURCHASABLE_METADATA:
							"PassedGetNextPurchasableMetadata",
						REDIRECTED_TO_PREMIUM_PAGE: "RedirectedToPremiumPage",
						EXISTING_FLOW_OVERWRITTEN_BY: "ExistingFlowOverwrittenBy",
						PAYMENT_FLOW_STARTED: "PaymentFlowStarted",
						BROWSER_PAGE_CHANGED: "BrowserPageChanged",
						CAPTCHA: "Captcha",
						SUCCESS: "Success",
						ERROR: "Error",
						CONTINUE: "Continue",
						CANCEL: "Cancel",
						PAYMENT_FLOW_ENDED: "PaymentFlowEnded",
					},
					l5 = "Game Pass",
					l6 = "Private Server",
					l8 = "Bundle",
					l7 = "Package",
					l9 = "Product",
					ce = {
						FLOW_CONTINUE: "payment-user-journey:continue",
						FLOW_REFERRER_VALID: "payment-user-journey:referrer-valid",
					},
					ct = function () {
						return null != nG && null != nH;
					},
					cr = function () {
						return { domain: ".".concat(e1().domain), maxAge: 600 };
					},
					cn = (function () {
						function e(t, r) {
							ng(this, e),
								eE(this, "purchaseFlowUuid", void 0),
								eE(this, "triggeringContext", void 0),
								(this.purchaseFlowUuid = t),
								(this.triggeringContext = r);
						}
						return (
							nS(
								e,
								[
									{
										key: "save",
										value: function () {
											if (ct()) {
												var e,
													t,
													r = ""
														.concat(
															null != (e = this.purchaseFlowUuid) ? e : "",
															",",
														)
														.concat(
															null != (t = this.triggeringContext) ? t : "",
														),
													n = cr();
												lJ(l$, r, { domain: n.domain, maxAge: n.maxAge });
											}
										},
									},
								],
								[
									{
										key: "stop",
										value: function () {
											ct() && lZ(l$, { domain: cr().domain });
										},
									},
									{
										key: "loadFromCookie",
										value: function () {
											if (!ct()) return null;
											var t = lK(l$);
											if (null == t || "" === t.value) return null;
											var r = ec(t.value.split(","), 2),
												n = r[0],
												i = r[1];
											return new e(
												"" === n ? void 0 : n,
												null != i && (0, lQ.isStringEnum)(l0, i) ? i : void 0,
											);
										},
									},
								],
							),
							e
						);
					})();
				function ci(e, t) {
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
				function ca(e, t) {
					var r = t.publish,
						n = t.captureException,
						i = t.featureName;
					function a(e, t, r) {
						if (null != r) {
							var a = (0, em._)(r, Error) ? r.name || "Error" : "UnknownError",
								o = i ? "".concat(i, "_").concat(e) : e;
							return (
								ci("captureException", function () {
									null == n || n(r, { error_counter: o });
								}),
								eP(eS({}, t), { errorType: a })
							);
						}
						return t;
					}
					return {
						trackCounter: function () {
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
								t[n] = arguments[n];
							var i = ec(t, 2),
								a = i[0],
								o = i[1];
							ci("publish", function () {
								r(a, o);
							});
						},
						trackError: function () {
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
								t[n] = arguments[n];
							var i = ec(t, 3),
								o = i[0],
								s = i[1],
								u = i[2],
								l = a(
									o,
									eP(eS({}, null != s ? s : {}), { severity: "error" }),
									u,
								);
							ci("publish", function () {
								r(o, l);
							});
						},
						trackCriticalError: function () {
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
								t[n] = arguments[n];
							var i = ec(t, 3),
								o = i[0],
								s = i[1],
								u = i[2],
								l = a(
									o,
									eP(eS({}, null != s ? s : {}), { severity: "critical" }),
									u,
								);
							ci("publish", function () {
								r(o, l);
							});
						},
					};
				}
				var co = function (e, t) {
						var r;
						null == nG ||
							null == (r = nG.Sentry) ||
							r.captureException(e, t ? { tags: t } : void 0);
					},
					cs = {
						featureName: "PaymentsFlowAnalytics",
						team: "Economy > Payments & Fraud",
						features: {
							PaymentFlow: {
								counters: [
									"UserPaymentFlowMidPurchaseStepTriggeredWithoutCtx",
									"UserPaymentFlowFlowEnded",
									{
										name: "UserPaymentFlowEventSent",
										dimensions: [
											"transport",
											"requestedTransport",
											"eventName",
										],
									},
									{
										name: "UserPaymentFlowEventFetchFailed",
										dimensions: [
											"eventName",
											"viewName",
											"platform",
											"visibility",
											"elapsed",
										],
									},
									{
										name: "UserPaymentFlowEventImgFailed",
										dimensions: [
											"eventName",
											"viewName",
											"platform",
											"visibility",
											"elapsed",
										],
									},
								],
								errors: [
									"UserPaymentFlowWrongUsageOfMethod",
									"UserPaymentFlowSendEventWithoutUuidOrCtx",
									"UserPaymentFlowLoadPreExistingCtxError",
									"UserPaymentFlowSendStatusEventError",
									"UserPaymentFlowSendUserEventError",
									"UserPaymentFlowStartFlowError",
									"UserPaymentFlowFlowEndedWithoutTriggerContext",
									"UserPaymentFlowSendEventKeepaliveError",
								],
							},
						},
					},
					cu = am(cs.featureName),
					cl = ca(cs, {
						publish: cu,
						captureException: co,
						featureName: cs.featureName,
					}),
					cc = cl.trackCounter,
					cd = cl.trackError,
					cp = "__rbxPaymentsFlowListenersAttached",
					cf = function (e) {
						var t = e.currentTarget;
						return null != t &&
							"innerText" in t &&
							"string" == typeof t.innerText
							? t.innerText
							: "";
					},
					cv = function (e) {
						var t;
						null == nH ||
							null == (t = nH.querySelector("#header li a.robux-menu-btn")) ||
							t.addEventListener("click", function (t) {
								e.sendUserPurchaseFlowEvent({
									triggerContext: l0.WEB_ROBUX_PURCHASE,
									isMidPurchaseStep: !1,
									viewName: l1.NAVIGATION_MENU,
									purchaseEventType: l2.USER_INPUT,
									viewMessage: cf(t),
								});
							});
					},
					ch = function (e) {
						var t, r;
						null == nH ||
							null == (t = nH.querySelector("#item-details #upgrade-button")) ||
							t.addEventListener("click", function () {
								e.sendUserPurchaseFlowEvent({
									triggerContext: l0.WEB_PREMIUM_PURCHASE,
									isMidPurchaseStep: !1,
									viewName: l1.PREMIUM_UPSELL,
									purchaseEventType: l2.USER_INPUT,
									viewMessage: l4.GET_PREMIUM,
								});
							}),
							null == nH ||
								null ==
									(r = nH.querySelector("#item-details .premium-prompt a")) ||
								r.addEventListener("click", function (t) {
									e.sendUserPurchaseFlowEvent({
										triggerContext: l0.WEB_PREMIUM_PURCHASE,
										isMidPurchaseStep: !1,
										viewName: l1.PREMIUM_UPSELL,
										purchaseEventType: l2.USER_INPUT,
										viewMessage: cf(t),
									});
								});
					},
					cm = function () {
						for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
							t[r] = arguments[r];
						var n = !0,
							i = !1,
							a = void 0;
						try {
							for (
								var o, s = t[Symbol.iterator]();
								!(n = (o = s.next()).done);
								n = !0
							) {
								var u = o.value;
								if (null != u && "" !== u) return u;
							}
						} catch (e) {
							(i = !0), (a = e);
						} finally {
							try {
								n || null == s.return || s.return();
							} finally {
								if (i) throw a;
							}
						}
						return "";
					},
					cy = "__rbxPaymentsFlowUuid",
					cb = function (e) {
						if (null != e && "type" in e && "string" == typeof e.type)
							return e.type;
					},
					cg = [
						{
							web: l0.WEB_ROBUX_PURCHASE,
							webview: l0.WEBVIEW_ROBUX_PURCHASE,
							mobileWeb: l0.MOBILE_WEB_ROBUX_PURCHASE,
						},
						{
							web: l0.WEB_PREMIUM_PURCHASE,
							webview: l0.WEBVIEW_PREMIUM_PURCHASE,
							mobileWeb: l0.MOBILE_WEB_PREMIUM_PURCHASE,
						},
						{
							web: l0.WEB_ROBLOX_PLUS_PURCHASE,
							webview: l0.WEBVIEW_ROBLOX_PLUS_PURCHASE,
							mobileWeb: l0.MOBILE_WEB_ROBLOX_PLUS_PURCHASE,
						},
					],
					cE = new nw(
						new nP({ baseUrl: "https://ecsv2.".concat(e1().domain, "/www") }),
					),
					cS = function () {
						return "function" == typeof (null == nG ? void 0 : nG.fetch);
					},
					cP = function () {
						var e = (0, eJ.getDeviceMeta)();
						return (null == e ? void 0 : e.isIosApp)
							? "iosApp"
							: (null == e ? void 0 : e.isAndroidApp)
								? "androidApp"
								: [
											null == e ? void 0 : e.isInApp,
											null == e ? void 0 : e.isAmazonApp,
											null == e ? void 0 : e.isUWPApp,
											null == e ? void 0 : e.isXboxApp,
											null == e ? void 0 : e.isWin32App,
											null == e ? void 0 : e.isUniversalApp,
											null == e ? void 0 : e.isSamsungGalaxyStoreApp,
											null == e ? void 0 : e.isPcGdkApp,
											null == e ? void 0 : e.isStudio,
										].some(function (e) {
											return !0 === e;
										})
									? "otherApp"
									: "browser";
					},
					cw = function () {
						var e;
						return null != (e = null == nH ? void 0 : nH.visibilityState)
							? e
							: "unknown";
					},
					cx = function (e, t, r, n, i) {
						var a;
						cc(e, {
							eventName: t,
							viewName: r,
							platform: n,
							visibility: cw(),
							elapsed:
								(a = Date.now() - i) < 100
									? "lt100ms"
									: a < 1e3
										? "lt1s"
										: a < 1e4
											? "lt10s"
											: "gte10s",
						});
					},
					cT = function (e, t, r, n) {
						var i = cP(),
							a = null != r ? r : "",
							o = "fetch" === n && cS() ? "fetch" : "img";
						cc("UserPaymentFlowEventSent", {
							transport: o,
							requestedTransport: n,
							eventName: t,
						});
						var s = Date.now();
						"img" === o
							? cE.sendEventViaImg(e, function (e) {
									e || cx("UserPaymentFlowEventImgFailed", t, a, i, s);
								})
							: cE
									.sendEventViaFetch(e, function (e) {
										e || cx("UserPaymentFlowEventFetchFailed", t, a, i, s);
									})
									.catch(function (e) {
										cd("UserPaymentFlowSendEventKeepaliveError", null, e);
									});
					},
					c_ = new ((function () {
						function e() {
							ng(this, e),
								eE(this, "purchaseFlowUuid", ""),
								eE(this, "triggerContext", void 0),
								eE(this, "ENUM_TRIGGERING_CONTEXT", l0),
								eE(this, "ENUM_VIEW_NAME", l1),
								eE(this, "ENUM_PURCHASE_EVENT_TYPE", l2),
								eE(this, "ENUM_VIEW_MESSAGE", l4),
								eE(this, "ENUM_PURCHASE_STATUS", l3),
								eE(this, "ENUM_CUSTOM_EVENT", ce),
								eE(this, "eventMetadata", {}),
								eE(this, "webStack", void 0),
								ct() && this.loadOrStartPaymentFlow();
						}
						return (
							nS(
								e,
								[
									{
										key: "loadOrStartPaymentFlow",
										value: function () {
											if (null != nG)
												try {
													if (
														(this.purchaseFlowUuid ||
															this.tryLoadPreExistingCtx(),
														this.purchaseFlowUuid || this.adoptSharedFlowUuid(),
														!this.purchaseFlowUuid)
													) {
														var t = e.getUrlAnalyticId();
														(this.purchaseFlowUuid = null != t ? t : nD()),
															this.writePaymentFlowContextIntoCookie();
													}
													this.publishSharedFlowUuid();
												} catch (e) {
													cd("UserPaymentFlowStartFlowError", null, e);
												}
										},
									},
									{
										key: "getPaymentFlowUuid",
										value: function () {
											return this.adoptSharedFlowUuid(), this.purchaseFlowUuid;
										},
									},
									{
										key: "setPaymentFlowUuid",
										value: function (e) {
											(this.purchaseFlowUuid = e),
												this.publishSharedFlowUuid(),
												this.writePaymentFlowContextIntoCookie();
										},
									},
									{
										key: "setWebStack",
										value: function (e) {
											ct() && (this.webStack = e);
										},
									},
									{
										key: "mergeEventMetadata",
										value: function (e) {
											ct() &&
												(this.eventMetadata = eS({}, this.eventMetadata, e));
										},
									},
									{
										key: "startRobuxUpsellFlow",
										value: function (e) {
											var t = e.assetType,
												r = e.isReseller,
												n = e.itemId;
											(this.eventMetadata.item_type = t),
												(this.eventMetadata.item_id = void 0 === n ? "" : n),
												t === l5
													? (this.triggerContext =
															l0.WEB_GAME_PASS_ROBUX_UPSELL)
													: t === l9
														? (this.triggerContext =
																l0.WEB_DEVELOPER_PRODUCT_ROBUX_UPSELL)
														: "Place" === t
															? (this.triggerContext =
																	l0.WEB_PAID_GAME_ROBUX_UPSELL)
															: t === l6
																? (this.triggerContext =
																		l0.WEB_PRIVATE_SERVER_ROBUX_UPSELL)
																: t === l8 || t === l7
																	? (this.triggerContext =
																			l0.WEB_CATALOG_BUNDLE_ITEM_ROBUX_UPSELL)
																	: void 0 !== r && r
																		? (this.triggerContext =
																				l0.WEB_CATALOG_COLLECTIVE_ITEM_ROBUX_UPSELL)
																		: (this.triggerContext =
																				l0.WEB_CATALOG_ROBUX_UPSELL),
												this.writePaymentFlowContextIntoCookie();
										},
									},
									{
										key: "startRobloxPlusUpsellFlow",
										value: function (e) {
											var t = e.assetType,
												r = e.isReseller,
												n = e.itemId;
											if (
												((this.eventMetadata.item_type = t),
												(this.eventMetadata.item_id = void 0 === n ? "" : n),
												void 0 !== r && r)
											)
												this.triggerContext =
													l0.WEB_CATALOG_RESALE_ITEM_PLUS_UPSELL;
											else
												switch (t) {
													case l5:
														this.triggerContext = l0.WEB_GAME_PASS_PLUS_UPSELL;
														break;
													case l9:
														this.triggerContext =
															l0.WEB_DEVELOPER_PRODUCT_PLUS_UPSELL;
														break;
													case l6:
														this.triggerContext =
															l0.WEB_PRIVATE_SERVER_PLUS_UPSELL;
														break;
													case l8:
													case l7:
														this.triggerContext =
															l0.WEB_CATALOG_BUNDLE_ITEM_PLUS_UPSELL;
														break;
													case "Subscription":
														this.triggerContext =
															l0.WEB_DEVELOPER_SUBSCRIPTION_PLUS_UPSELL;
														break;
													default:
														this.triggerContext =
															l0.WEB_CATALOG_SINGLE_ITEM_PLUS_UPSELL;
												}
											this.writePaymentFlowContextIntoCookie();
										},
									},
									{
										key: "sendUserPurchaseFlowEvent",
										value: function (e) {
											this.sendFlowEvent(e, "img");
										},
									},
									{
										key: "sendUserPurchaseFlowEventViaFetch",
										value: function (e) {
											this.sendFlowEvent(e, "fetch");
										},
									},
									{
										key: "sendFlowEvent",
										value: function (t, r) {
											var n = t.triggerContext,
												i = t.isMidPurchaseStep,
												a = t.viewName,
												o = t.purchaseEventType,
												s = t.viewMessage,
												u = t.eventMetadata,
												l = t.eventOnlyMetadata,
												c = t.isTerminalView;
											if (ct())
												try {
													var d = e.reclassifyPlatformTriggeringContext({
														triggerContext: n,
													});
													if (
														((this.eventMetadata = eS(
															{},
															this.eventMetadata,
															void 0 === u ? {} : u,
														)),
														!a && !o && !s)
													)
														return void cd("UserPaymentFlowWrongUsageOfMethod");
													this.adoptSharedTriggerContext(),
														!this.triggerContext &&
															((this.triggerContext = d),
															this.writePaymentFlowContextIntoCookie(),
															i &&
																cc(
																	"UserPaymentFlowMidPurchaseStepTriggeredWithoutCtx",
																)),
														this.sendEvent(
															{
																eventName: "UserPurchaseFlow",
																viewName: a,
																purchaseEventType: o,
																viewMessage: s,
																eventOnlyMetadata: l,
															},
															r,
														),
														void 0 !== c && c && this.handleTerminalPage(r);
												} catch (e) {
													cd("UserPaymentFlowSendUserEventError", null, e);
												}
										},
									},
									{
										key: "sendUserPurchaseStatusEvent",
										value: function (e) {
											this.sendStatusEvent(e, "img");
										},
									},
									{
										key: "sendUserPurchaseStatusEventViaFetch",
										value: function (e) {
											this.sendStatusEvent(e, "fetch");
										},
									},
									{
										key: "sendStatusEvent",
										value: function (t, r) {
											var n = t.triggerContext,
												i = t.status,
												a = t.viewMessage,
												o = t.viewName;
											if (ct())
												try {
													var s = e.reclassifyPlatformTriggeringContext({
														triggerContext: n,
													});
													if (!i && !a && !o)
														return void cd("UserPaymentFlowWrongUsageOfMethod");
													this.adoptSharedTriggerContext(),
														this.triggerContext ||
															((this.triggerContext = s),
															this.writePaymentFlowContextIntoCookie()),
														this.sendEvent(
															{
																eventName: "UserPurchaseStatus",
																viewName: o,
																viewMessage: a,
																status: i,
															},
															r,
														),
														e.isTerminalView(o) && this.handleTerminalPage(r);
												} catch (e) {
													cd("UserPaymentFlowSendStatusEventError", null, e);
												}
										},
									},
									{
										key: "adoptSharedTriggerContext",
										value: function () {
											if (!this.triggerContext) {
												this.adoptSharedFlowUuid();
												var e = cn.loadFromCookie();
												(null == e ? void 0 : e.triggeringContext) != null &&
													e.purchaseFlowUuid === this.purchaseFlowUuid &&
													(this.triggerContext = e.triggeringContext);
											}
										},
									},
									{
										key: "adoptSharedFlowUuid",
										value: function () {
											if (null != nG && cy in nG) {
												var e = nG[cy];
												"string" == typeof e &&
													"" !== e &&
													(this.purchaseFlowUuid = e);
											}
										},
									},
									{
										key: "publishSharedFlowUuid",
										value: function () {
											null != nG &&
												this.purchaseFlowUuid &&
												Object.assign(nG, eE({}, cy, this.purchaseFlowUuid));
										},
									},
									{
										key: "writePaymentFlowContextIntoCookie",
										value: function () {
											this.adoptSharedFlowUuid(),
												new cn(
													this.purchaseFlowUuid,
													this.triggerContext,
												).save();
										},
									},
									{
										key: "sendEvent",
										value: function (t, r) {
											var n = t.eventName,
												i = t.viewName,
												a = t.purchaseEventType,
												o = t.viewMessage,
												s = t.status,
												u = t.eventOnlyMetadata;
											if (
												(this.adoptSharedFlowUuid(),
												!this.purchaseFlowUuid || !this.triggerContext)
											)
												return void cd(
													"UserPaymentFlowSendEventWithoutUuidOrCtx",
												);
											if (null != nG) {
												var l = e.getReferralUrl(),
													c = e.extractView(l),
													d = e.extractView(nG.location.href),
													p = "fetch" === r && cS() ? "fetch" : "img",
													f = JSON.stringify(
														eP(
															eS(
																{},
																this.eventMetadata,
																u,
																void 0 === this.webStack
																	? {}
																	: { webStack: this.webStack },
															),
															{ eventTransport: p },
														),
													);
												cT(
													{
														target: "www",
														localTime: new Date(),
														eventType: n,
														context: this.triggerContext,
														additionalProperties: {
															purchase_flow_uuid: this.purchaseFlowUuid,
															view_name: i,
															purchase_event_type: a,
															view_message: o,
															status: s,
															refurl: l.substring(0, 200),
															prev_view_path: c,
															current_view_path: d,
															event_metadata: f,
														},
													},
													n,
													i,
													r,
												);
											}
										},
									},
									{
										key: "tryLoadPreExistingCtx",
										value: function () {
											if (null != nH && null != nG)
												try {
													var e = nH.referrer,
														t = e && new URL(e).hostname.endsWith(e1().domain),
														r =
															nG.performance.getEntriesByType("navigation")[0],
														n = cb(r);
													if (!t && "back_forward" !== n && "reload" !== n)
														return;
													var i = cn.loadFromCookie();
													i &&
														(i.purchaseFlowUuid &&
															(this.purchaseFlowUuid = i.purchaseFlowUuid),
														i.triggeringContext &&
															(this.triggerContext = i.triggeringContext));
												} catch (e) {
													cd("UserPaymentFlowLoadPreExistingCtxError", null, e);
												}
										},
									},
									{
										key: "handleTerminalPage",
										value: function (e) {
											if (this.purchaseFlowUuid) {
												if (!this.triggerContext)
													return void cd(
														"UserPaymentFlowFlowEndedWithoutTriggerContext",
													);
												cn.stop(),
													this.sendStatusEvent(
														{
															triggerContext: this.triggerContext,
															status: l3.PAYMENT_FLOW_ENDED,
														},
														e,
													),
													cc("UserPaymentFlowFlowEnded");
											}
										},
									},
								],
								[
									{
										key: "extractView",
										value: function (e) {
											if (!e) return "";
											var t = new URL(e);
											return t.hostname.endsWith(".".concat(e1().domain))
												? t.pathname
												: "External";
										},
									},
									{
										key: "isTerminalView",
										value: function (e) {
											return e === l1.CHECKOUT_SUCCESS;
										},
									},
									{
										key: "getReferralUrl",
										value: function () {
											var e;
											if (null == nH) return "";
											try {
												return cm(
													nH.referrer,
													null == nG || null == (e = nG.frames.top)
														? void 0
														: e.document.referrer,
												);
											} catch (e) {
												return nH.referrer;
											}
										},
									},
									{
										key: "getUrlAnalyticId",
										value: function () {
											return null == nG
												? null
												: new URLSearchParams(nG.location.search).get(
														"analyticId",
													);
										},
									},
									{
										key: "reclassifyPlatformTriggeringContext",
										value: function (e) {
											var t = e.triggerContext,
												r = (0, eJ.getDeviceMeta)(),
												n = [
													null == r ? void 0 : r.isAmazonApp,
													null == r ? void 0 : r.isUWPApp,
													null == r ? void 0 : r.isIosApp,
													null == r ? void 0 : r.isAndroidApp,
												].some(function (e) {
													return !0 === e;
												}),
												i = !0,
												a = !1,
												o = void 0;
											try {
												for (
													var s, u = cg[Symbol.iterator]();
													!(i = (s = u.next()).done);
													i = !0
												) {
													var l = s.value,
														c = l.web,
														d = l.webview,
														p = l.mobileWeb;
													if (t === c || t === d) return n ? d : c;
													if (t === p) return n ? d : p;
												}
											} catch (e) {
												(a = !0), (o = e);
											} finally {
												try {
													i || null == u.return || u.return();
												} finally {
													if (a) throw o;
												}
											}
											return t;
										},
									},
								],
							),
							e
						);
					})())();
				if (
					null != nH &&
					(null == nG ||
						(!0 !== Reflect.get(nG, cp) &&
							(Object.assign(nG, eE({}, cp, !0)), 1)))
				) {
					var cI = function () {
						cv(c_),
							(null == nH
								? void 0
								: nH.getElementById("display-price-container")) == null &&
								ch(c_);
					};
					"loading" === nH.readyState
						? nH.addEventListener("DOMContentLoaded", cI)
						: cI();
				}
				var cC = function (e) {
						try {
							localStorage.removeItem(e);
						} catch (e) {}
					},
					cR = function (e) {
						var t = null;
						try {
							t = localStorage.getItem(e);
						} catch (e) {}
						return null == t ? null : ud(t).getOrNull();
					},
					cA = (function (e) {
						function t(e) {
							var r;
							return (
								ng(this, t),
								eE((r = s7(this, t, [e.code, { cause: e }])), "cause", void 0),
								(r.cause = e),
								r
							);
						}
						return ue(t, e), t;
					})(ur(Error)),
					cN = function (e, t) {
						var r = up(t);
						if (r.isErr())
							return uu(new cA({ code: "JsonSerialization", error: r.error }));
						try {
							return localStorage.setItem(e, r.value), us(null);
						} catch (e) {
							return uu(new cA({ code: "Unknown", error: e }));
						}
					},
					cU = 0,
					cL = function (e) {
						cU = Number.MAX_SAFE_INTEGER;
						var t = cR("expiryList");
						if (null != t && 0 !== t.version)
							return uu(new cA({ code: "PageRefreshNeeded" }));
						var r = Date.now(),
							n = {},
							i = !0,
							a = !1,
							o = void 0;
						try {
							for (
								var s,
									u,
									l = Object.entries(
										null != (s = null == t ? void 0 : t.data) ? s : {},
									)[Symbol.iterator]();
								!(i = (u = l.next()).done);
								i = !0
							) {
								var c = ec(u.value, 2),
									d = c[0],
									p = c[1];
								if (d === (null == e ? void 0 : e.key)) {
									var f = e.options.maxAge;
									if (null != f) {
										var v = r + f;
										(cU = Math.min(cU, v)), (n[d] = v);
									}
								} else r >= p ? cC(d) : ((cU = Math.min(cU, p)), (n[d] = p));
							}
						} catch (e) {
							(a = !0), (o = e);
						} finally {
							try {
								i || null == l.return || l.return();
							} finally {
								if (a) throw o;
							}
						}
						return cN("expiryList", { version: 0, data: n });
					},
					cO = function (e, t) {
						var r =
							arguments.length > 2 && void 0 !== arguments[2]
								? arguments[2]
								: {};
						return cL({ key: e, options: r }).andThen(function () {
							return cN(e, t);
						});
					};
				function ck(e, t) {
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
				function cM(e) {
					return (
						(void 0 === e ? "undefined" : (0, e_._)(e)) === "object" &&
						"config" in e
					);
				}
				var cj = {
						featureName: "PaymentsPackage",
						team: "Economy > Payments & Fraud",
						features: {
							PriceTag: {
								counters: [{ name: "PriceTag_ArabicLocaleTriggered" }],
								criticalErrors: [
									{
										name: "PriceTag_NumberFormatLocaleException",
										dimensions: ["currencyCode", "internalPageName"],
									},
									{
										name: "PriceTag_DataNotValid",
										dimensions: ["currencyCode"],
									},
								],
							},
							RobuxBalance: {
								counters: [{ name: "RobuxBalance_UpdatedOnRefetch" }],
								apiCalls: ["GetRobuxBalance"],
							},
							PaymentSession: {
								apiCalls: [
									"CreatePaymentSession",
									"GetPaymentSession",
									"GetPaymentSessionByCheckoutSessionId",
								],
							},
							Metadata: { apiCalls: ["GetMetadata"] },
							PersonalizedBonusItem: {
								apiCalls: [
									"CreateOrGetBonusSessionByPaymentSessionId",
									"GetDisplayableBonusForProduct",
									"GetBonusSessionByCheckoutSessionId",
									"GetThumbnails",
									"HandleGameJoinEvent",
								],
							},
							CreditConversion: {
								errors: [
									{
										name: "Error_CreditConversion_ApiFailed",
										dimensions: ["call", "statusCode"],
									},
								],
							},
							CreditBalancePayment: {
								errors: [
									{
										name: "Error_CreditBalancePayment_UpdateAddressFailed",
										dimensions: ["statusCode"],
									},
								],
							},
						},
					},
					cD = am(cj.featureName),
					cB = ca(cj, { publish: cD, captureException: co });
				cB.trackCounter, cB.trackError, cB.trackCriticalError;
				var cF = function (e) {
					return tn(function () {
						var t, r, n, i, a, o, s, u, l;
						return ti(this, function (c) {
							switch (c.label) {
								case 0:
									(t = e.eventCounterProps.call),
										cD((r = "".concat(t, "_API")), {
											statusCode: "Throughput",
										}),
										(c.label = 1);
								case 1:
									if (
										(c.trys.push([1, 8, , 9]),
										(n = eS({ url: e.url, fullError: !0 }, e.config)),
										"GET" !== e.method)
									)
										return [3, 3];
									return [
										4,
										(0, to.get)(n, null == (a = e.config) ? void 0 : a.params),
									];
								case 2:
								case 4:
									return (i = c.sent()), [3, 7];
								case 3:
									if ("POST" !== e.method) return [3, 5];
									return [4, (0, to.post)(n, e.data)];
								case 5:
									return [4, (0, to.delete)(n, e.data)];
								case 6:
									(i = c.sent()), (c.label = 7);
								case 7:
									return (
										(o = i.data),
										(s = i.headers),
										cD(r, { statusCode: "200" }),
										[2, { data: o, headers: s }]
									);
								case 8:
									throw (
										((l = (function (e) {
											if (cM(e)) {
												var t, r, n;
												return null !=
													(t =
														null != (r = e.code)
															? r
															: null == e || null == (n = e.response)
																? void 0
																: n.status.toString())
													? t
													: "UnknownAxiosError";
											}
											return "UnknownError";
										})((u = c.sent()))),
										cD(r, { statusCode: l }),
										(function (e) {
											if (
												(function (e) {
													if (
														(void 0 === e ? "undefined" : (0, e_._)(e)) !==
															"object" ||
														null === e
													)
														return !1;
													var t = e._className,
														r = e.parameters;
													return (
														"generic-challenge-error" === t &&
														(null == r ? void 0 : r.kind) === "abandoned"
													);
												})(e)
											)
												return !1;
											if (!cM(e)) return !0;
											var t,
												r = null == (t = e.response) ? void 0 : t.status;
											return void 0 === r || r >= 500;
										})(u) && co(u, { call: t, statusCode: l }),
										u)
									);
								case 9:
									return [2];
							}
						});
					})();
				};
				!(function (e, t) {
					var r = null != t ? t : e,
						n = r.publish,
						i = r.captureException,
						a = r.featureName;
					function o() {
						var e;
						return (
							ng(this, o),
							(e = s7(this, o, arguments)),
							eE(e, "state", { error: null }),
							e
						);
					}
					ue(o, ed.Component),
						nS(
							o,
							[
								{
									key: "componentDidCatch",
									value: function (e, t) {
										var r,
											o = null != (r = this.props.name) ? r : "ReactCrash",
											s = a ? "".concat(a, "_").concat(o) : o;
										ck("captureException", function () {
											null == i ||
												i(
													e,
													eS(
														{ error_counter: s },
														t.componentStack
															? { componentStack: t.componentStack }
															: {},
													),
												);
										});
										var u = e.name || "Error";
										ck("publish", function () {
											n(o, { severity: "critical", errorType: u });
										});
									},
								},
								{
									key: "render",
									value: function () {
										var e = this.state.error;
										if (e) {
											var t = this.props.fallback;
											return "function" == typeof t
												? t(e)
												: void 0 !== t
													? t
													: null;
										}
										return this.props.children;
									},
								},
							],
							[
								{
									key: "getDerivedStateFromError",
									value: function (e) {
										return { error: e };
									},
								},
							],
						);
				})(cj, {
					publish: cD,
					captureException: co,
					featureName: cj.featureName,
				});
				var cG = "paymentSession-".concat(
						null != (W = null == (V = lm()) ? void 0 : V.id) ? W : "loggedout",
					),
					cH = function (e) {
						return new Date(e.expiresAt) < new Date();
					},
					cW = function () {
						var e;
						return (
							(null == (e = (0, r5.getQueryParam)("paymentSessionId"))
								? void 0
								: e.toString()) || void 0
						);
					},
					cV = function () {
						var e;
						if (!q || ((e = q).settled && (!e.session || cH(e.session)))) {
							var t = {
								request: tn(function () {
									return ti(this, function (e) {
										return [
											2,
											cF({
												method: "POST",
												url: "".concat(
													e0.EnvironmentUrls.apiGatewayUrl,
													"/payments-gateway/v1/payment-sessions",
												),
												data: { paymentFlowId: c_.getPaymentFlowUuid() },
												config: { withCredentials: !0 },
												eventCounterProps: { call: "CreatePaymentSession" },
											})
												.then(function (e) {
													return e.data;
												})
												.catch(function () {}),
										];
									});
								})().then(function (e) {
									return (
										(t.settled = !0),
										(t.session = null == e ? void 0 : e.paymentSession),
										t.session
									);
								}),
								settled: !1,
							};
							q = t;
						}
						return q.request;
					},
					cq = function (e) {
						if ((null == z ? void 0 : z.id) !== e) {
							var t = tn(function () {
								return ti(this, function (t) {
									return [
										2,
										cF({
											method: "GET",
											url: ""
												.concat(
													e0.EnvironmentUrls.apiGatewayUrl,
													"/payments-gateway/v1/payment-sessions/",
												)
												.concat(e),
											config: { withCredentials: !0 },
											eventCounterProps: { call: "GetPaymentSession" },
										})
											.then(function (e) {
												return e.data;
											})
											.catch(function () {}),
									];
								});
							})().then(function (e) {
								return (
									(null == z ? void 0 : z.request) === t && (z = void 0),
									null == e ? void 0 : e.paymentSession
								);
							});
							z = { id: e, request: t };
						}
						return z.request;
					},
					cz = function (e) {
						if (X) return X;
						var t,
							r =
								null !== (Date.now() >= cU && cL(), (t = cR(cG))) &&
								void 0 !== t
									? t
									: void 0,
							n = cW();
						return n
							? (null == r ? void 0 : r.id) === n
								? (X = { session: r, wasCreated: !1 })
								: { session: void 0, wasCreated: !1 }
							: { session: e ? void 0 : r, wasCreated: !1 };
					};
				eE((K = {}), aI.toLowerCase(), aI),
					eE(K, "robloxplus", aI),
					eE(K, a_.toLowerCase(), a_),
					eE((Y = {}), aN, "Weekly"),
					eE(Y, aU, "Monthly"),
					eE(Y, aL, "Yearly"),
					eE((J = {}), aN, "Label.DurationTitleWeekly"),
					eE(J, aU, "Label.DurationTitle"),
					eE(J, aL, "Label.DurationTitleYearly"),
					eE((Z = {}), aN, {
						singular: "Label.SubscriptionPeriodWeek",
						plural: "Label.SubscriptionPeriodWeeks",
					}),
					eE(Z, aU, {
						singular: "Label.SubscriptionPeriodMonth",
						plural: "Label.SubscriptionPeriodMonths",
					}),
					eE(Z, aL, {
						singular: "Label.SubscriptionPeriodYear",
						plural: "Label.SubscriptionPeriodYears",
					});
				var cX =
					(eE((Q = {}), aN, { singular: "label.week", plural: "label.weeks" }),
					eE(Q, aU, { singular: "Label.month", plural: "Label.months" }),
					eE(Q, aL, { singular: "label.year", plural: "label.years" }),
					Q);
				function cK(e, t) {
					var r,
						n = null != (r = cX[e]) ? r : cX.Month;
					return 1 === t ? n.singular : n.plural;
				}
				function cY(e, t) {
					var r = null == e ? void 0 : e.freeTrialOffer;
					if (!r) return null;
					var n = r.duration,
						i = r.periodType;
					return (i !== aN && i !== aU && i !== aL) ||
						!Number.isFinite(n) ||
						n <= 0
						? null
						: {
								trialDuration: n,
								trialPeriodType: i,
								trialPeriodKey: cK(i, n),
								billingPeriodKey: cK(t, 1),
							};
				}
				eE(($ = {}), aP.toLowerCase(), aP),
					eE($, aw.toLowerCase(), aw),
					eE($, ax.toLowerCase(), ax),
					eE((ee = {}), aP, "Stripe"),
					eE(ee, aw, ak),
					eE(ee, ax, ak),
					eE(ee, "RobloxCredit", "CreditBalance"),
					ek([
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
						ek([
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
				var cJ = ek([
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
						ek([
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
					cZ = ek([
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
						ek([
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
					),
					cQ = function (e) {
						var t = ec(e.split("-"), 2),
							r = t[0],
							n = t[1];
						return ""
							.concat(r, "-")
							.concat(null == n ? void 0 : n.toUpperCase());
					};
				ek([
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
					ek([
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
				var c$ = new Map([["zh_cjv", "zh_cn"]]);
				function c0(e) {
					var t,
						r,
						n =
							null != e
								? e
								: null !=
										(t =
											null !=
											(r = (function () {
												if (!("u" < typeof document)) {
													var e = document.documentElement.lang;
													if (e)
														return (0, lQ.arrayIncludes)(cZ, e)
															? e.toLowerCase()
															: void 0;
												}
											})())
												? r
												: (function () {
														if ("u" < typeof document) return;
														var e,
															t = document.querySelector(
																'meta[name="locale-data"]',
															);
														if ((0, em._)(t, HTMLMetaElement)) {
															var r = t.dataset.languageCode;
															if (r) {
																var n = null != (e = c$.get(r)) ? e : r;
																if ((0, lQ.arrayIncludes)(cJ, n))
																	return n.replace("_", "-");
															}
														}
													})())
									? t
									: "en-us";
					return (0, ed.useMemo)(
						function () {
							return {
								dateTime: function (e, t) {
									try {
										return new Intl.DateTimeFormat(cQ(n), t).format(
											(0, em._)(e, Date) ? e : new Date(e),
										);
									} catch (e) {
										return "";
									}
								},
								number: function (e, t) {
									try {
										return new Intl.NumberFormat(cQ(n), t).format(e);
									} catch (t) {
										return String(e);
									}
								},
							};
						},
						[n],
					);
				}
				var c1 = "".concat(e1().websiteUrl, "/info/terms"),
					c2 = function (e) {
						var t = e.iconName,
							r = e.label;
						return (0, et.jsxs)("div", {
							className: "gap-x-medium items-center flex flex-row",
							children: [
								(0, et.jsx)(eL, { name: t, size: "Large" }),
								(0, et.jsx)("span", {
									className: "[font-size:var(--font-size-350)]",
									children: r,
								}),
							],
						});
					},
					c4 = function (e) {
						var t,
							r = e.featureConfig,
							n = e.currencySubscriptionBenefit,
							i = e.freeTrialOffer,
							a = (0, ea.useTranslation)().translate,
							o = c0(),
							s =
								(null == i || null == (t = i.freeTrialOffer)
									? void 0
									: t.periodType) === aN
									? 60 + 7 * i.freeTrialOffer.duration
									: 60,
							u = (0, ed.useMemo)(
								function () {
									var e;
									return null == (e = r.virtualTransactionDiscounts)
										? void 0
										: e.find(function (e) {
												return 0 === e.periodIndex;
											});
								},
								[r],
							),
							l = (0, ed.useMemo)(
								function () {
									var e;
									return null == (e = r.virtualTransactionDiscounts)
										? void 0
										: e
												.filter(function (e) {
													return e.periodIndex > 0;
												})
												.reduce(function (e, t) {
													return null === e || t.periodIndex < e.periodIndex
														? t
														: e;
												}, null);
								},
								[r],
							);
						return (0, et.jsxs)("div", {
							className: "gap-y-xlarge flex flex-col",
							children: [
								u &&
									(l
										? (0, et.jsx)(c2, {
												iconName: "icon-regular-tag",
												label: a("Description.Benefit.DiscountV3", {
													trialUnlockDays: o.number(s),
												}),
											})
										: (0, et.jsx)(c2, {
												iconName: "icon-regular-tag",
												label: a("Description.Benefit.DiscountBase", {
													discountPercent: o.number(0.01 * u.discountPercent, {
														style: "percent",
													}),
												}),
											})),
								(0, et.jsx)(c2, {
									iconName: "icon-regular-paint-brush",
									label: a("Description.Benefit.Customize"),
								}),
								(0, et.jsx)(c2, {
									iconName: "icon-regular-controller",
									label: a("Label.BlackbirdPSDiscount"),
								}),
								n &&
									n.entitledAmountMicrosPerGrantingPeriod > 0 &&
									(0, et.jsx)(c2, {
										iconName: "icon-regular-robux",
										label: a("Description.Benefit.RobuxStipend", {
											amount: o.number(
												Math.round(
													n.entitledAmountMicrosPerGrantingPeriod / 1e6,
												),
											),
											periodType: n.grantingPeriodType,
										}),
									}),
								r.isRobuxTransferEnabled &&
									(0, et.jsx)(c2, {
										iconName: "icon-regular-robux",
										label: a("Description.Benefit.RobuxTransfers"),
									}),
								r.isTradingEnabled &&
									(0, et.jsx)(c2, {
										iconName: "icon-regular-hand-two-arrows-horizontal",
										label: a("Description.Benefit.TradeResellItems"),
									}),
								r.isUgcPublishingEnabled &&
									(0, et.jsx)(c2, {
										iconName: "icon-regular-arrow-up-from-landscape-rectangle",
										label: a("Description.Benefit.PublishItems"),
									}),
							],
						});
					},
					c3 = window.Roblox["core-scripts"].format.string,
					c5 = function (e, t) {
						var r = c0();
						return (0, ed.useMemo)(
							function () {
								var n = e.units + 1e-9 * e.nanos;
								return r.number(
									n,
									eS({ style: "currency", currency: e.currencyCode }, t),
								);
							},
							[r, e, t],
						);
					},
					c6 = function (e) {
						var t = e.eligibleOffers,
							r = e.price,
							n = e.periodType,
							i = (0, ea.useTranslation)().translate,
							a = c5(r),
							o = i("Description.BillingInfo", {
								price: "<span class='text-heading-medium'>".concat(
									(0, c3.escapeHtml)(a),
									"</span>",
								),
								periodType: n,
							}),
							s =
								null == t
									? void 0
									: t.find(function (e) {
											return "FreeTrial" === e.offerType;
										}),
							u = null != s,
							l = cY(s, n),
							c = l
								? i("Label.RobloxPlusPriceRowV3", {
										boldStart: "<b>",
										boldEnd: "</b>",
										trialDuration: l.trialDuration,
										trialPeriodLabel: i(l.trialPeriodKey),
										price: (0, c3.escapeHtml)(a),
										periodType: n,
									})
								: i("Description.BillingInfoWithFreeTrialOffer", {
										boldTagStart: "<b>",
										boldTagEnd: "</b>",
										trialPeriod: 1,
										trialPeriodType: n,
										price: (0, c3.escapeHtml)(a),
										periodType: n,
									});
						return (0, et.jsx)("span", {
							dangerouslySetInnerHTML: { __html: u ? c : o },
							className: "text-body-large",
						});
					},
					c8 = function (e) {
						var t = e.productType,
							r = e.productId,
							n = e.deviceMeta,
							i = e.variant,
							a = e.size,
							o = e.className,
							s = e.isDisabled,
							u = void 0 !== s && s,
							l = e.redirectUrl,
							c = e.referrerId,
							d = e.paymentSessionId,
							p = e.onSubscribeClick,
							f = e.onMobilePurchaseInitiated,
							v = e.isLoading,
							h = e.children,
							m = e.trackSubscriptionButtonClick,
							y = e.loadingStateDisabled,
							b = ec((0, ed.useState)(!1), 2),
							g = b[0],
							E = b[1],
							S = n.isAndroidApp || n.isIosApp,
							P = S ? "/mobile-app-upgrades/buy" : "/upgrades/paymentmethods",
							w = e4.UrlSearchParams.new(
								eS(
									{
										ctx: "subscription",
										type: t === aI ? "RobloxPlus" : t,
										id: r,
									},
									d ? { paymentSessionId: d } : {},
									c ? { referrerId: c } : {},
									!S && l ? { redirectUrl: l } : {},
								),
							),
							x = "".concat(P, "?").concat(w.toString()),
							T = (0, ed.useCallback)(
								function () {
									if (!u && x) {
										if (
											(null == m || m(),
											l &&
												(function (e) {
													try {
														var t = JSON.stringify({ url: e, ts: Date.now() });
														null == nG ||
															nG.sessionStorage.setItem(
																"roblox_subscription_redirect_url",
																t,
															);
													} catch (e) {}
												})(l),
											null == p || p(),
											S)
										) {
											null == f || f();
											return;
										}
										E(!0);
									}
								},
								[u, x, m, l, p, S, f],
							);
						return (0, et.jsx)(eY, {
							as: "a",
							className: o,
							href: x,
							isDisabled: u || !x,
							isLoading: void 0 !== y && y ? void 0 : null != v ? v : g,
							size: a,
							variant: void 0 === i ? "Emphasis" : i,
							onClick: T,
							children: h,
						});
					},
					c7 = c_.ENUM_TRIGGERING_CONTEXT,
					c9 = function (e) {
						var t,
							r,
							n = e.subscriptionProductInfo,
							i = e.deviceMeta,
							a = e.redirectUrl,
							o = e.assetType,
							s = e.triggeringContext,
							u = void 0 === s ? c7.WEB_PRIVATE_SERVER_PLUS_UPSELL : s,
							l = e.onSubscribeClick,
							c = e.onMobilePurchaseInitiated,
							d = e.isLoading,
							p = e.onBack,
							f = e.title,
							v = e.subtitle,
							h = e.showBrandIcon,
							m = e.showBillingInfo,
							y = e.showPriceInCta,
							b = (0, ea.useTranslation)().translate,
							g = (
								null !=
								(t = (function () {
									var e =
										arguments.length > 0 &&
										void 0 !== arguments[0] &&
										arguments[0];
									return (function () {
										var e =
												arguments.length > 0 &&
												void 0 !== arguments[0] &&
												arguments[0],
											t = ec(
												(0, ed.useState)(function () {
													return cz(e);
												}),
												1,
											)[0],
											r = ec((0, ed.useState)(t.session), 2),
											n = r[0],
											i = r[1],
											a = ec((0, ed.useState)(t.wasCreated), 2),
											o = a[0],
											s = a[1],
											u = (0, ed.useCallback)(function (e) {
												return tn(function () {
													var t, r, n;
													return ti(this, function (a) {
														switch (a.label) {
															case 0:
																if (!e) return [3, 2];
																return [4, cq(e)];
															case 1:
																return (r = a.sent()), [3, 3];
															case 2:
																(r = void 0), (a.label = 3);
															case 3:
																if (!(n = !(t = r))) return [3, 5];
																return s(!0), [4, cV()];
															case 4:
																(t = a.sent()), (a.label = 5);
															case 5:
																if (!t) return [2];
																return (
																	(X = { session: t, wasCreated: n }),
																	cO(cG, t),
																	i(t),
																	[2]
																);
														}
													});
												})();
											}, []);
										return (
											(0, ed.useEffect)(
												function () {
													if (n) {
														cH(n) && u();
														return;
													}
													u(cW());
												},
												[u, n],
											),
											(0, ed.useMemo)(
												function () {
													return {
														paymentSession: n,
														wasCreatedByCurrentClient: o,
													};
												},
												[n, o],
											)
										);
									})(e).paymentSession;
								})())
									? t
									: {}
							).id,
							E = n.productKey,
							S = E.type,
							P = E.id,
							w = n.periodType,
							x = n.localizedPrice,
							T = n.eligibleOffers,
							_ =
								null ==
								(r = n.productTypeDetails.robloxSubscriptionProductDetails)
									? void 0
									: r.featureConfig,
							I = (0, ed.useMemo)(
								function () {
									return T.find(function (e) {
										return "FreeTrial" === e.offerType;
									});
								},
								[T],
							),
							C = null != I,
							R = c5(x),
							A = (0, ed.useMemo)(
								function () {
									return C
										? c_.ENUM_VIEW_MESSAGE.ROBLOX_PLUS_FREE_TRIAL
										: c_.ENUM_VIEW_MESSAGE.ROBLOX_PLUS_SUBSCRIBE;
								},
								[C],
							),
							N = (0, ed.useRef)(!1);
						(0, ed.useEffect)(
							function () {
								!N.current &&
									g &&
									((N.current = !0),
									o && c_.startRobloxPlusUpsellFlow({ assetType: o }),
									c_.sendUserPurchaseFlowEvent({
										triggerContext: u,
										isMidPurchaseStep: !1,
										viewName: c_.ENUM_VIEW_NAME.ROBLOX_PLUS_UPSELL_BANNER,
										purchaseEventType: c_.ENUM_PURCHASE_EVENT_TYPE.VIEW_SHOWN,
										viewMessage: A,
										eventMetadata: g ? { paymentSessionId: g } : {},
									}));
							},
							[g, o, u, A],
						);
						var U = (0, ed.useCallback)(
								function () {
									c_.sendUserPurchaseFlowEvent({
										triggerContext: u,
										isMidPurchaseStep: !1,
										viewName: c_.ENUM_VIEW_NAME.ROBLOX_PLUS_UPSELL_BANNER,
										purchaseEventType: c_.ENUM_PURCHASE_EVENT_TYPE.USER_INPUT,
										viewMessage: A,
										eventMetadata: g ? { paymentSessionId: g } : {},
									}),
										null == l || l();
								},
								[u, A, l, g],
							),
							L = cY(I, w),
							O = C && null != L,
							k = (0, ed.useMemo)(
								function () {
									var e,
										t =
											null == I || null == (e = I.freeTrialOffer)
												? void 0
												: e.estimatedTrialEndDate;
									return t
										? new Date(t).toLocaleDateString(void 0, {
												year: "numeric",
												month: "long",
												day: "numeric",
											})
										: "";
								},
								[I],
							),
							M = [
								{
									opening: "linkStart",
									closing: "linkEnd",
									render: function (e) {
										return (0, et.jsx)("a", {
											className: "underline",
											href: c1,
											rel: "noopener noreferrer",
											target: "_blank",
											children: e,
										});
									},
								},
							],
							j =
								void 0 !== y && y && !C
									? b("Description.BillingInfo", { price: R, periodType: w })
									: b(C ? "Action.TryItForFree" : "Action.Subscribe"),
							D = (0, et.jsx)(c8, {
								className: p ? "width-full" : void 0,
								deviceMeta: i,
								isLoading: d,
								paymentSessionId: g,
								productId: P,
								productType: S,
								redirectUrl: a,
								trackSubscriptionButtonClick: U,
								onMobilePurchaseInitiated: c,
								children: j,
							});
						return (0, et.jsxs)(sX, {
							centerSheetSize: "Medium",
							className: p
								? "[&_.fui-sheet-close-affordance-container]:hidden"
								: void 0,
							closeLabel: b("Action.Close"),
							largeScreenVariant: "center",
							children: [
								(0, et.jsxs)(sY, {
									children: [
										(0, et.jsxs)("div", {
											className: "gap-x-small flex items-center",
											children: [
												(void 0 === h || h) &&
													(0, et.jsx)(eL, {
														className: "size-1000",
														name: "icon-regular-roblox-plus",
													}),
												null != f ? f : b("Title.GetBlackbird"),
											],
										}),
										(void 0 === m || m) &&
											(0, et.jsx)("div", {
												className: "margin-top-small",
												children: (0, et.jsx)(c6, {
													eligibleOffers: T,
													periodType: w,
													price: x,
												}),
											}),
										null != v &&
											(0, et.jsx)("div", {
												className:
													"margin-top-small text-body-large content-default",
												children: v,
											}),
									],
								}),
								(0, et.jsx)(sK, {
									children: (0, et.jsxs)("div", {
										className: "padding-large gap-y-xlarge flex flex-col",
										children: [
											_ &&
												(0, et.jsx)(c4, {
													featureConfig: eP(eS({}, _), {
														isTradingEnabled: !1,
														isUgcPublishingEnabled: !1,
													}),
													freeTrialOffer: I,
													periodType: w,
												}),
											p
												? (0, et.jsxs)("div", {
														className: "gap-x-medium flex",
														children: [
															D,
															(0, et.jsx)(eY, {
																className: "width-full",
																variant: "Standard",
																onClick: p,
																children: b("Action.Back"),
															}),
														],
													})
												: D,
											(0, et.jsx)("span", {
												className: "text-caption-medium content-muted",
												children: O
													? lC(
															b,
															"Description.SubscriptionFreeTrialLegalV2",
															M,
															{
																date: k,
																trialDuration: String(L.trialDuration),
																trialPeriodLabel: b(L.trialPeriodKey),
																billingPeriodLabel: b(L.billingPeriodKey),
															},
														)
													: lC(
															b,
															C
																? "Description.SubscriptionFreeTrialLegal"
																: "Description.SubscriptionLegal",
															M,
															C ? { date: k } : void 0,
														),
											}),
										],
									}),
								}),
							],
						});
					},
					de = JSON.parse(
						'{"P":["CommonUI.Messages","CommonUI.Controls","Feature.ServerList","Feature.VIPServer","Feature.PrivateServers","Feature.NotApproved","IAPExperience.PurchaseError","Purchasing.PurchaseDialog","Feature.RobloxSubscription"]}',
					);
				ei()(function () {
					var e,
						t = document.getElementById("running-game-instances-container"),
						r = document.getElementById("server-list-web-app");
					t
						? (0, ea.renderWithErrorBoundary)(
								(0, et.jsx)(er.QueryClientProvider, {
									client: ea.queryClient,
									children: (0, et.jsx)(ea.TranslationProvider, {
										config: de.P,
										children: (0, et.jsx)(lX, { sheetComponent: c9 }),
									}),
								}),
								t,
							)
						: r
							? (0, ea.renderWithErrorBoundary)(
									(0, et.jsx)(er.QueryClientProvider, {
										client: ea.queryClient,
										children: (0, et.jsx)(ea.TranslationProvider, {
											config: de.P,
											children: (0, et.jsx)("div", {
												id: "all-servers-lists",
												children: (0, et.jsx)("div", {
													id: "running-game-instances-container",
													children: (0, et.jsx)(lX, { sheetComponent: c9 }),
												}),
											}),
										}),
									}),
									r,
								)
							: null == (e = window.EventTracker) ||
								e.fireEvent("ServerListEntryNoDomNodeFound");
				});
			})();
	})(),
	window.Roblox &&
		window.Roblox.BundleDetector &&
		window.Roblox.BundleDetector.bundleDetected(
			(document.currentScript &&
				document.currentScript.getAttribute("data-bundlename")) ||
				"ServerList",
		);
//# sourceMappingURL=https://sourcemaps.rbxcdn.com/serverList-d00525cea8f7d0af.js.map
