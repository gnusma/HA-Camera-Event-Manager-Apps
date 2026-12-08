// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, ee = h.trustedTypes, te = ee ? ee.emptyScript : "", ne = h.reactiveElementPolyfillSupport, g = (e, t) => e, re = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? te : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ie = (e, t) => !l(e, t), ae = {
	attribute: !0,
	type: String,
	converter: re,
	reflect: !1,
	useDefault: !1,
	hasChanged: ie
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ae) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ae;
	}
	static _$Ei() {
		if (this.hasOwnProperty(g("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(g("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(g("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? re : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? re : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ie)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[g("elementProperties")] = /* @__PURE__ */ new Map(), _[g("finalized")] = /* @__PURE__ */ new Map(), ne?.({ ReactiveElement: _ }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var oe = globalThis, se = (e) => e, v = oe.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, le = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + y, de = `<${ue}>`, b = document, x = () => b.createComment(""), S = (e) => e === null || typeof e != "object" && typeof e != "function", fe = Array.isArray, pe = (e) => fe(e) || typeof e?.[Symbol.iterator] == "function", C = "[ 	\n\f\r]", w = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, he = />/g, T = RegExp(`>|${C}(?:([^\\s"'>=/]+)(${C}*=${C}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, _e = /"/g, ve = /^(?:script|style|textarea|title)$/i, E = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), D = Symbol.for("lit-noChange"), O = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), k = b.createTreeWalker(b, 129);
function be(e, t) {
	if (!fe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var xe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = w;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === w ? c[1] === "!--" ? o = me : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = T) : (ve.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = T) : o = he : o === T ? c[0] === ">" ? (o = i ?? w, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? T : c[3] === "\"" ? _e : ge) : o === _e || o === ge ? o = T : o === me || o === he ? o = w : (o = T, i = void 0);
		let d = o === T && e[t + 1].startsWith("/>") ? " " : "";
		a += o === w ? n + de : l >= 0 ? (r.push(s), n.slice(0, l) + le + n.slice(l) + y + d) : n + y + (l === -2 ? t : d);
	}
	return [be(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Se = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = xe(t, n);
		if (this.el = e.createElement(l, r), k.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = k.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(le)) {
					let t = u[o++], n = i.getAttribute(e).split(y), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? we : r[1] === "?" ? Te : r[1] === "@" ? Ee : M
					}), i.removeAttribute(e);
				} else e.startsWith(y) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ve.test(i.tagName)) {
					let e = i.textContent.split(y), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], x()), k.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], x());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ue) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(y, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += y.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function A(e, t, n = e, r) {
	if (t === D) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = S(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = A(e, i._$AS(e, t.values), i, r)), t;
}
var Ce = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		k.currentNode = r;
		let i = k.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new j(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new De(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = k.nextNode(), a++);
		}
		return k.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, j = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = O, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = A(this, e, t), S(e) ? e === O || e == null || e === "" ? (this._$AH !== O && this._$AR(), this._$AH = O) : e !== this._$AH && e !== D && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== O && S(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Se.createElement(be(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ce(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ye.get(e.strings);
		return t === void 0 && ye.set(e.strings, t = new Se(e)), t;
	}
	k(t) {
		fe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(x()), this.O(x()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, M = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = O, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = O;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = A(this, e, t, 0), a = !S(e) || e !== this._$AH && e !== D, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = A(this, r[n + o], t, o), s === D && (s = this._$AH[o]), a ||= !S(s) || s !== this._$AH[o], s === O ? e = O : e !== O && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === O ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, we = class extends M {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === O ? void 0 : e;
	}
}, Te = class extends M {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== O);
	}
}, Ee = class extends M {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = A(this, e, t, 0) ?? O) === D) return;
		let n = this._$AH, r = e === O && n !== O || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== O && (n === O || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, De = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		A(this, e);
	}
}, Oe = {
	M: le,
	P: y,
	A: ue,
	C: 1,
	L: xe,
	R: Ce,
	D: pe,
	V: A,
	I: j,
	H: M,
	N: Te,
	U: Ee,
	B: we,
	F: De
};
(0, oe.litHtmlPolyfillSupport)?.(Se, j), (oe.litHtmlVersions ??= []).push("3.3.3");
var ke = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new j(t.insertBefore(x(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Ae = globalThis, N = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ke(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return D;
	}
};
N._$litElement$ = !0, N.finalized = !0, Ae.litElementHydrateSupport?.({ LitElement: N }), (0, Ae.litElementPolyfillSupport)?.({ LitElement: N }), (Ae.litElementVersions ??= []).push("4.2.2");
// src/styles.ts
var P = o`
  :host { font-family: var(--paper-font-body1_-_font-family, Arial, sans-serif); color: var(--primary-text-color, #212121); }
  * { box-sizing: border-box; }
  h1, h2, h3 { font-family: inherit; } h2 { font-size: 21px; } h3 { font-size: 17px; }
  p, li { line-height: 1.5; } a { color: var(--primary-color, #007fa8); }
  button, input, select, textarea { font: inherit; color: inherit; }
  button, .action { cursor: pointer; min-height: 44px; padding: 10px 14px; border: 1px solid var(--divider-color, #bbb); border-radius: 6px; background: var(--card-background-color, white); }
  button:disabled { opacity: .6; cursor: not-allowed; }
  button :is(ha-icon,.app-icon), .action :is(ha-icon,.app-icon), nav a :is(ha-icon,.app-icon) { --mdc-icon-size: 18px; vertical-align: middle; margin-inline-end: 6px; }
  .app-icon { width: var(--mdc-icon-size, 18px); height: var(--mdc-icon-size, 18px); }
  button.primary, .action { color: var(--primary-color, #007fa8); }
  button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 3px solid var(--primary-color, #007fa8); outline-offset: 3px; }
  label.field { display: flex; flex-direction: column; gap: 7px; margin-block: 14px; min-width: 0; }
  label.check { display: flex; gap: 10px; align-items: flex-start; margin-block: 10px; min-height: 30px; }
  label.check input { margin-top: 5px; }
  input:not([type=checkbox]), select, textarea { width: 100%; padding: 10px; background: var(--card-background-color, white); border: 1px solid var(--divider-color, #bbb); border-radius: 5px; min-height: 44px; }
  textarea { min-height: 85px; resize: vertical; }
  section, article.card, fieldset { background: var(--card-background-color, white); border: 1px solid var(--divider-color, #ddd); border-radius: var(--ha-card-border-radius, 12px); padding: 20px; margin-block: 16px; min-width: 0; }
  fieldset legend { font-weight: bold; padding-inline: 8px; }
  .muted, small { color: var(--secondary-text-color, #666); }
  .notice { padding: 12px 16px; background: var(--secondary-background-color, #eee); border-left: 4px solid var(--primary-color, #03a9f4); border-radius: 4px; }
  .error { border-left-color: var(--error-color, #db4437); }
  .badge { display: inline-block; padding: 3px 8px; margin: 3px; border: 1px solid var(--divider-color, #bbb); border-radius: 16px; font-size: 13px; }
  .row, .buttons { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 12px; }
  .entity { border-bottom: 1px solid var(--divider-color, #ddd); padding-block: 10px; overflow-wrap: anywhere; }
  .entity:last-child { border-bottom: 0; }
  pre { font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 250px; overflow: auto; }
  summary { cursor: pointer; min-height: 32px; } dl { display: grid; grid-template-columns: minmax(100px, 1fr) 2fr; gap: 10px; } dd { margin: 0; overflow-wrap: anywhere; }
  @media(max-width:600px) { section, article.card, fieldset { padding: 14px; } dl { grid-template-columns: 1fr; } }
`, je = /^\/api\/hassio_ingress\/[a-zA-Z0-9_-]+$/, Me = /^(?:\/cameras\/snapshot-tester\/?|\/[a-z][a-z-]*(?:\/[a-f0-9]{32})?\/?)?$/;
function F() {
	let e = document.querySelector("ha-cem-panel[data-ingress]")?.dataset.ingress;
	return e && je.test(e) ? e : void 0;
}
function I(e) {
	let t = F();
	return t ? `${t}${e || "/"}` : `/ha-cem${e}`;
}
function Ne(e) {
	window.parent.postMessage({ type: e }, location.origin);
}
function Pe(e, t) {
	if (!/^camera\.[a-z0-9_]+$/.test(t)) return;
	let n = new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	});
	window.parent === window ? e.dispatchEvent(n) : window.parent.document.querySelector("home-assistant")?.dispatchEvent(n);
}
function Fe(e, t) {
	if (!je.test(t)) return () => void 0;
	let n = new AbortController(), r = { signal: n.signal }, i, a, o = async (e, r = "GET", i) => {
		let a = await fetch(`${t}/${e}`, {
			method: r,
			signal: n.signal,
			credentials: "same-origin",
			redirect: "error",
			headers: r === "POST" ? {
				"Content-Type": "application/json",
				"X-HA-CEM-Request": "1"
			} : {},
			body: r === "POST" ? JSON.stringify(i ?? {}) : void 0
		});
		if (!a.ok) throw Object.assign(/* @__PURE__ */ Error(`Camera Event Manager returned HTTP ${a.status}`), { status_code: a.status });
		return a.json();
	}, s = () => {
		let n = location.pathname.slice(t.length).replace(/\/$/, "");
		Me.test(n) && (e.route = {
			prefix: t,
			path: n
		});
	};
	return window.addEventListener("popstate", s, r), window.addEventListener("location-changed", s, r), window.addEventListener("message", (n) => {
		if (n.origin !== location.origin || n.source !== window.parent || n.data?.type !== "home-assistant/properties") return;
		e.narrow = n.data.narrow === !0;
		let r = n.data.route?.path;
		if (typeof r != "string") return;
		let [i] = r.split("?", 1);
		if (!Me.test(i)) return;
		let o = `${t}${i || "/"}${window.parent.location.search}`;
		if (o === a) return;
		let c = a === void 0;
		a = o, (!c || i && i !== "/") && o !== location.pathname + location.search && (history.replaceState(null, "", o), s());
	}, r), s(), window.parent !== window && Ne("home-assistant/subscribe-properties"), (async () => {
		let t = await o("session"), r = {
			id: t.id,
			is_admin: !0
		};
		n.signal.aborted || (e.hass = {
			user: r,
			connection: { async subscribeEvents(e) {
				let n = t, r = !1, a = window.setInterval(async () => {
					if (!(document.hidden || r)) {
						r = !0;
						try {
							let t = await o("session");
							(t.ready !== n.ready || t.revision !== n.revision) && e(t), n = t;
						} catch {} finally {
							r = !1;
						}
					}
				}, 6e3);
				return i = () => clearInterval(a), i;
			} },
			callApi: (e, t, n) => o(`api/${t}`, e, n)
		});
	})().catch(() => {
		n.signal.aborted || e.showIngressError();
	}), () => {
		n.abort(), i?.();
	};
}
// src/icons.ts
var Ie = {
	"account-plus-outline": "M15,4A4,4 0 0,0 11,8A4,4 0 0,0 15,12A4,4 0 0,0 19,8A4,4 0 0,0 15,4M15,5.9C16.16,5.9 17.1,6.84 17.1,8C17.1,9.16 16.16,10.1 15,10.1A2.1,2.1 0 0,1 12.9,8A2.1,2.1 0 0,1 15,5.9M4,7V10H1V12H4V15H6V12H9V10H6V7H4M15,13C12.33,13 7,14.33 7,17V20H23V17C23,14.33 17.67,13 15,13M15,14.9C17.97,14.9 21.1,16.36 21.1,17V18.1H8.9V17C8.9,16.36 12,14.9 15,14.9Z",
	"archive-outline": "M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z",
	"arrow-left": "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
	"bell-outline": "M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z",
	bookshelf: "M9 3V18H12V3H9M12 5L16 18L19 17L15 4L12 5M5 5V18H8V5H5M3 19V21H21V19H3Z",
	"camera-outline": "M20,4H16.83L15,2H9L7.17,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4M20,18H4V6H8.05L9.88,4H14.12L15.95,6H20V18M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15Z",
	"camera-plus": "M3 4V1H5V4H8V6H5V9H3V6H0V4M6 10V7H9V4H16L17.8 6H21C22.1 6 23 6.9 23 8V20C23 21.1 22.1 22 21 22H5C3.9 22 3 21.1 3 20V10M13 19C17.45 19 19.69 13.62 16.54 10.46C13.39 7.31 8 9.55 8 14C8 16.76 10.24 19 13 19M9.8 14C9.8 16.85 13.25 18.28 15.26 16.26C17.28 14.25 15.85 10.8 13 10.8C11.24 10.8 9.8 12.24 9.8 14Z",
	cctv: "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z",
	cellphone: "M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3C19,1.89 18.1,1 17,1Z",
	"check-bold": "M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z",
	"check-circle-outline": "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z",
	"chevron-down": "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
	"chevron-left": "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",
	"chevron-right": "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
	"clipboard-check-outline": "M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z",
	close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
	"cog-outline": "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z",
	"content-copy": "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",
	"content-duplicate": "M11,17H4A2,2 0 0,1 2,15V3A2,2 0 0,1 4,1H16V3H4V15H11V13L15,16L11,19V17M19,21V7H8V13H6V7A2,2 0 0,1 8,5H19A2,2 0 0,1 21,7V21A2,2 0 0,1 19,23H8A2,2 0 0,1 6,21V19H8V21H19Z",
	"content-save-outline": "M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z",
	"database-outline": "M12 3C7.58 3 4 4.79 4 7V17C4 19.21 7.59 21 12 21S20 19.21 20 17V7C20 4.79 16.42 3 12 3M18 17C18 17.5 15.87 19 12 19S6 17.5 6 17V14.77C7.61 15.55 9.72 16 12 16S16.39 15.55 18 14.77V17M18 12.45C16.7 13.4 14.42 14 12 14C9.58 14 7.3 13.4 6 12.45V9.64C7.47 10.47 9.61 11 12 11C14.39 11 16.53 10.47 18 9.64V12.45M12 9C8.13 9 6 7.5 6 7S8.13 5 12 5C15.87 5 18 6.5 18 7S15.87 9 12 9Z",
	"delete-outline": "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",
	"delete-sweep-outline": "M15,16H19V18H15V16M15,8H22V10H15V8M15,12H21V14H15V12M11,10V18H5V10H11M13,8H3V18A2,2 0 0,0 5,20H11A2,2 0 0,0 13,18V8M14,5H11L10,4H6L5,5H2V7H14V5Z",
	"email-outline": "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z",
	"eye-outline": "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z",
	"file-document-outline": "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z",
	"file-edit-outline": "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z",
	"filter-outline": "M15,19.88C15.04,20.18 14.94,20.5 14.71,20.71C14.32,21.1 13.69,21.1 13.3,20.71L9.29,16.7C9.06,16.47 8.96,16.16 9,15.87V10.75L4.21,4.62C3.87,4.19 3.95,3.56 4.38,3.22C4.57,3.08 4.78,3 5,3V3H19V3C19.22,3 19.43,3.08 19.62,3.22C20.05,3.56 20.13,4.19 19.79,4.62L15,10.75V19.88M7.04,5L11,10.06V15.58L13,17.58V10.05L16.96,5H7.04Z",
	"folder-image": "M5,17L9.5,11L13,15.5L15.5,12.5L19,17M20,6H12L10,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8A2,2 0 0,0 20,6Z",
	"folder-open-outline": "M6.1,10L4,18V8H21A2,2 0 0,0 19,6H12L10,4H4A2,2 0 0,0 2,6V18A2,2 0 0,0 4,20H19C19.9,20 20.7,19.4 20.9,18.5L23.2,10H6.1M19,18H6L7.6,12H20.6L19,18Z",
	"gesture-tap-button": "M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",
	group: "M1,1V5H2V19H1V23H5V22H19V23H23V19H22V5H23V1H19V2H5V1M5,4H19V5H20V19H19V20H5V19H4V5H5M6,6V14H9V18H18V9H14V6M8,8H12V12H8M14,11H16V16H11V14H14",
	harddisk: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z",
	"heart-pulse": "M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z",
	"image-outline": "M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z",
	"lightning-bolt-outline": "M11 9.47V11H14.76L13 14.53V13H9.24L11 9.47M13 1L6 15H11V23L18 9H13V1Z",
	"link-variant": "M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",
	"map-marker-outline": "M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z",
	menu: "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",
	"minus-circle-outline": "M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7,13H17V11H7",
	"motion-sensor": "M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z",
	pause: "M14,19H18V5H14M6,19H10V5H6V19Z",
	"pause-octagon-outline": "M15,16H13V8H15V16M11,16H9V8H11V16M15.73,3L21,8.27V15.73L15.73,21H8.27L3,15.73V8.27L8.27,3H15.73M14.9,5H9.1L5,9.1V14.9L9.1,19H14.9L19,14.9V9.1L14.9,5Z",
	pencil: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
	play: "M8,5.14V19.14L19,12.14L8,5.14Z",
	"play-circle-outline": "M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z",
	"playlist-plus": "M3 16H10V14H3M18 14V10H16V14H12V16H16V20H18V16H22V14M14 6H3V8H14M14 10H3V12H14V10Z",
	"plus-circle-outline": "M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M13,7H11V11H7V13H11V17H13V13H17V11H13V7Z",
	refresh: "M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z",
	restart: "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z",
	restore: "M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z",
	"send-outline": "M4 6.03L11.5 9.25L4 8.25L4 6.03M11.5 14.75L4 17.97V15.75L11.5 14.75M2 3L2 10L17 12L2 14L2 21L23 12L2 3Z",
	"source-branch": "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z",
	stop: "M18,18H6V6H18V18Z",
	"text-box-outline": "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z",
	"timeline-outline": "M4 2V8H2V2H4M2 22V16H4V22H2M5 12C5 13.11 4.11 14 3 14C1.9 14 1 13.11 1 12C1 10.9 1.9 10 3 10C4.11 10 5 10.9 5 12M24 6V18C24 19.11 23.11 20 22 20H10C8.9 20 8 19.11 8 18V14L6 12L8 10V6C8 4.89 8.9 4 10 4H22C23.11 4 24 4.89 24 6M10 6V18H22V6H10Z",
	"timer-edit-outline": "M13 14H11V8H13V14M15 1H9V3H15V1M5 13C5 9.13 8.13 6 12 6C15.29 6 18.05 8.28 18.79 11.34L19.39 10.74C19.71 10.42 20.1 10.21 20.5 10.1C20.18 9.11 19.67 8.19 19.03 7.39L20.45 5.97C20 5.46 19.55 5 19.04 4.56L17.62 6C16.07 4.74 14.12 4 12 4C7.03 4 3 8.03 3 13C3 17.63 6.5 21.44 11 21.94V19.92C7.61 19.43 5 16.53 5 13M13 19.96V22H15.04L21.17 15.88L19.13 13.83L13 19.96M22.85 13.47L21.53 12.15C21.33 11.95 21 11.95 20.81 12.15L19.83 13.13L21.87 15.17L22.85 14.19C23.05 14 23.05 13.67 22.85 13.47Z",
	"timer-pause-outline": "M21 13.35C20.36 13.13 19.7 13 19 13C19 9.13 15.87 6 12 6S5 9.13 5 13 8.13 20 12 20C12.37 20 12.72 19.96 13.08 19.91C13.18 20.6 13.4 21.25 13.71 21.83C13.16 21.94 12.59 22 12 22C7.03 22 3 17.97 3 13S7.03 4 12 4C14.12 4 16.07 4.74 17.62 6L19.04 4.56C19.55 5 20 5.46 20.45 5.97L19.03 7.39C20.26 8.93 21 10.88 21 13C21 13.12 21 13.23 21 13.35M11 14H13V8H11V14M15 1H9V3H15V1M19.63 16.5V21.5H21.5V16.5H19.63M16.5 21.5H18.38V16.5H16.5V21.5Z",
	"video-outline": "M15,8V16H5V8H15M16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5V7A1,1 0 0,0 16,6Z",
	"view-dashboard-outline": "M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z",
	wrench: "M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z"
}, L = (e) => F() ? E`<svg class="app-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${Ie[e] ?? "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z"} fill="currentColor"></path></svg>` : E`<ha-icon icon=${`mdi:${e}`} aria-hidden="true"></ha-icon>`, Le = o`
  :host {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: auto;
    container-type: inline-size;
    background: var(--primary-background-color, #fafafa);
    --navigation-surface: var(--card-background-color, white);
    --navigation-active: var(--secondary-background-color, #eaf3f7);
  }
  .native-header {
    display: flex; align-items: center; gap: 8px; padding: 6px 12px;
    flex-shrink: 0;
    background: var(--app-header-background-color, var(--navigation-surface));
    color: var(--app-header-text-color, var(--primary-text-color, #212121));
    border-bottom: 1px solid var(--divider-color, #ddd);
  }
  .native-header h1 { font-size: 19px; font-weight: 600; margin: 0; }
  .native-header .icon-button { background: transparent; border-color: transparent; }
  .shell { flex: 1 0 auto; width: min(100%, 1440px); margin-inline: auto; }
  .desktop-nav { display: none; }
  main { min-width: 0; padding: 14px; }
  main:focus { outline: none; }
  article.card { overflow-wrap: anywhere; }
  .preview-settings { margin-block: 12px; }
  .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .toolbar .command { display: inline-flex; align-items: center; gap: 5px; }
  .toolbar .command :is(ha-icon,.app-icon) { margin: 0; flex: none; }
  .toolbar .primary { background: var(--navigation-active); font-weight: 650; color: inherit; }
  .preview-progress { display: grid; gap: 3px; margin-inline-start: auto; min-width: 62px; font-size: 11px; }
  .preview-progress > span { display: flex; align-items: center; gap: 4px; justify-content: flex-end; white-space: nowrap; }
  .preview-progress :is(ha-icon,.app-icon) { --mdc-icon-size: 14px; }
  .preview-progress progress { display: block; width: 100%; height: 6px; accent-color: var(--primary-color, #007fa8); }
  .progress-label { display: none; }
  .icon-button {
    display: inline-grid; place-items: center; flex: 0 0 44px; width: 44px;
    padding: 0; color: inherit;
  }
  .icon-button :is(ha-icon,.app-icon) { --mdc-icon-size: 20px; margin: 0; }
  .discovery-status { color: var(--secondary-text-color, #555); font-size: 13px; flex-basis: 100%; }
  .refresh-label, .wide-label { display: none; }
  .overview-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .stat-card {
    display: grid; gap: 4px; min-height: 88px; padding: 12px; align-content: center;
    color: inherit; text-decoration: none; background: var(--navigation-surface);
    border: 1px solid var(--divider-color, #ddd); border-radius: var(--ha-card-border-radius, 12px);
  }
  .stat-card strong { font-size: 25px; line-height: 1; }
  .stat-card span { overflow-wrap: anywhere; color: var(--secondary-text-color, #555); }
  .mobile-nav {
    position: sticky; z-index: 1; bottom: 0; display: grid;
    flex-shrink: 0;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    padding: 5px 5px max(5px, env(safe-area-inset-bottom)); gap: 2px;
    background: var(--navigation-surface); border-top: 1px solid var(--divider-color, #ddd);
  }
  .nav-link, .more-button {
    display: flex; align-items: center; gap: 7px; color: inherit; text-decoration: none;
    min-height: 44px; border-radius: 8px; padding: 6px 8px;
  }
  :is(.nav-link,.more-button) :is(ha-icon,.app-icon) { margin: 0; flex: none; }
  :is(.nav-link,.more-button):is(:hover,[aria-current="page"],[data-active]) {
    background: var(--navigation-active);
  }
  .nav-link[aria-current="page"], .more-button[data-active] { font-weight: 700; }
  .mobile-nav :is(.nav-link,.more-button) {
    justify-content: center; flex-direction: column; min-width: 0; border: 0;
    min-height: 52px; font-size: 11px; gap: 3px; padding: 4px 1px;
  }
  .mobile-nav .more-button:not([data-active]):not(:hover) { background: transparent; }
  .mobile-nav :is(ha-icon,.app-icon) { --mdc-icon-size: 20px; }
  dialog {
    position: fixed; inset: auto 0 0; margin: 0 auto; padding: 0 16px 16px;
    width: min(100%, 460px); max-width: 100%; max-height: 82dvh;
    color: inherit; background: var(--navigation-surface); overflow: auto;
    border: 1px solid var(--divider-color, #ddd); border-radius: 16px 16px 0 0;
  }
  dialog::backdrop { background: rgb(0 0 0 / 55%); }
  .menu-header {
    position: sticky; top: 0; display: flex; align-items: center; justify-content: space-between;
    padding-block: 8px; background: var(--navigation-surface); z-index: 1;
  }
  .menu-header h2 { margin: 0; }
  .nav-groups { display: grid; gap: 12px; }
  .nav-group { display: grid; gap: 2px; min-width: 0; }
  .nav-group h3 {
    color: var(--secondary-text-color, #555); font-size: 12px; margin: 0; padding: 4px 8px;
  }
  @container (min-width: 520px) {
    .progress-label { display: inline; }
    .refresh-label, .wide-label { display: inline; }
    .compact-label { display: none; }
    .discovery-status { flex-basis: auto; }
    .overview-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  @container (min-width: 860px) {
    .shell { display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: start; }
    .desktop-nav {
      display: block; position: sticky; top: 0; overflow-y: auto;
      max-height: 100dvh; padding: 16px 10px 16px 12px;
      border-inline-end: 1px solid var(--divider-color, #ddd);
    }
    .desktop-nav .nav-link { min-height: 36px; font-size: 14px; overflow-wrap: anywhere; }
    .desktop-nav .nav-group { gap: 1px; }
    .mobile-nav { display: none; }
    main { padding: 24px; }
  }
`, R = (e) => e.kind.startsWith("email_") ? "email" : "push";
function z(e) {
	if (e.kind !== "mobile_app_action" || !e.name.startsWith("notify.mobile_app_")) return e.name;
	let t = e.name.slice(18).replaceAll("_", " ").trim();
	return t ? t[0].toUpperCase() + t.slice(1) : e.name;
}
var Re = () => ({
	sleep: [],
	battery: [],
	charging: [],
	solar: [],
	stale_seconds: 86400,
	warning: 30,
	critical: 15
});
function B(e) {
	return e === "http_rtsp" ? "HTTP with RTSP fallback" : e === "rtsp" ? "RTSP via Home Assistant" : "HTTP";
}
var V = [
	"General",
	"Cameras",
	"Related Entities",
	"Triggers",
	"Conditions",
	"Capture",
	"Storage",
	"Notifications",
	"Health",
	"Additional Actions",
	"Test & Validation",
	"Review & Activate"
], H = [
	2,
	4,
	8,
	12
], U = (e) => e.startsWith("sensor.") ? ["false", "true"] : ["off", "on"], ze = (e) => ["binary_sensor", "input_boolean"].includes(e.domain) || e.domain === "sensor" && U(e.entity_id).includes(e.state ?? "");
function Be(e) {
	let t = e.triggers.items, n = t.length <= 100 && t.every((e) => {
		if (!e.ref || e.kind !== "state" || e.duration || !/^(binary_sensor|input_boolean|sensor)\./.test(e.ref.entity_id)) return !1;
		let t = U(e.ref.entity_id);
		return t.includes(e.to_value) && (!e.from_value || t.includes(e.from_value) && e.from_value !== e.to_value);
	});
	return e.mode === "quick" && e.cameras.length <= 1 && e.cameras.every((e) => e.ref.id === e.capture.id && e.ref.id === e.live.id && ["unknown", "mains"].includes(e.power)) && ["native", "http_snapshot"].includes(e.capture.method) && e.triggers.mode === "ANY" && e.triggers.mapping === "all" && n && e.notifications.mode === "push" && e.notifications.recipients.length <= 1 && !e.notifications.email_recipients.length && !e.notifications.manual_targets.length && !e.conditions.start && !e.conditions.end && !e.conditions.days.length && !e.conditions.entities.length && !e.notifications.quiet.start && !e.notifications.quiet.end && !e.health.enabled && !e.actions.length;
}
var Ve = [
	"Custom",
	"Single Camera Security",
	"Entrance/Doorbell",
	"Perimeter Group",
	"Garage Security",
	"Technical Monitoring"
], W = (e) => ({
	id: e.id,
	entity_id: e.entity_id
});
function He(e, t) {
	let n = e.entities.filter((e) => t.includes(e.id)), r = new Set(n.map((e) => e.device_id).filter(Boolean)), i = e.devices.filter((e) => r.has(e.id)), a = e.entities.filter((e) => e.device_id && r.has(e.device_id)), o = [], s = new Set(n.map((e) => e.area_id).filter(Boolean)), c = new Set(n.flatMap((e) => e.labels)), l = new Set(i.flatMap((e) => e.config_entries));
	for (let n of e.entities) {
		if (a.some((e) => e.id === n.id) || t.includes(n.id)) continue;
		let u = e.devices.find((e) => e.id === n.device_id), d = [];
		i.some((e) => e.via_device_id && e.via_device_id === n.device_id) && d.push("Parent device"), u?.via_device_id && r.has(u.via_device_id) && d.push("Child device"), ((u?.config_entries ?? []).some((e) => l.has(e)) || n.config_entry_id && l.has(n.config_entry_id)) && d.push("Shared integration entry"), n.area_id && s.has(n.area_id) && d.push("Same area"), n.labels.some((e) => c.has(e)) && d.push("Shared label"), d.length && o.push({
			entity: n,
			provenance: d
		});
	}
	return {
		same: a,
		suggestions: o
	};
}
function G(e, t) {
	return t.frame_override ? t.frame_override : t.power === "battery" || t.power === "solar" ? 1 : e.capture.frames;
}
// src/camera-preview.ts
var Ue = "ha-cem-previews-updated", We = (e) => !e.disabled && !!e.state && ![
	"off",
	"unavailable",
	"unknown"
].includes(e.state ?? ""), Ge = class extends N {
	constructor(...e) {
		super(...e), this.blocked = !1, this.automatic = !1, this.thumbnailOnly = !1, this._jpeg = "", this._message = "", this._loading = !1, this._request = 0, this.visible = !1, this.onVisibility = () => this.schedule(0);
	}
	static {
		this.properties = {
			entity: { attribute: !1 },
			api: { attribute: !1 },
			blocked: { type: Boolean },
			automatic: { type: Boolean },
			thumbnailOnly: {
				type: Boolean,
				attribute: "thumbnail-only",
				reflect: !0
			},
			_jpeg: { state: !0 },
			_loading: { state: !0 },
			_message: { state: !0 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; margin-block: 4px 10px; }
    :host([thumbnail-only]) { margin: 0; }
    .still-row { display: flex; align-items: center; gap: 8px; }
    .still { display: grid; place-items: center; flex: 0 0 68px; width: 68px; height: 44px; margin: 0;
      overflow: hidden; border-radius: 6px; background: var(--secondary-background-color, #eee); }
    img { display: block; width: 68px; height: 44px; object-fit: contain; }
    small { display: block; margin-top: 4px; }
  `];
	}
	willUpdate(e) {
		let t = e.get("entity");
		this.entity && (e.has("api") || e.has("entity") && (t?.id !== this.entity.id || t?.entity_id !== this.entity.entity_id)) && this.reset();
	}
	updated(e) {
		this.visible && (e.has("entity") || e.has("automatic") || e.has("api") || e.has("blocked")) && (!this.refreshTimer || e.has("automatic") || e.has("blocked")) && this.schedule(0);
	}
	connectedCallback() {
		super.connectedCallback(), typeof IntersectionObserver < "u" && (this.observer = new IntersectionObserver((e) => {
			this.visible = !!e.at(-1)?.isIntersecting, this.schedule(0);
		}), this.observer.observe(this), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener(Ue, this.onVisibility));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.observer?.disconnect(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener(Ue, this.onVisibility), this.visible = !1, this.reset();
	}
	reset() {
		clearTimeout(this.refreshTimer), this.refreshTimer = void 0, this._request++, this._jpeg = "", this._message = "", this._loading = !1;
	}
	schedule(e) {
		clearTimeout(this.refreshTimer), this.refreshTimer = void 0, this.visible && !document.hidden && this.api && this.entity && (this.refreshTimer = setTimeout(() => {
			this.refreshTimer = void 0, this.load(!0);
		}, e * 1e3));
	}
	get unavailable() {
		return this.blocked || !We(this.entity);
	}
	async load(e = !1) {
		if (!this.api || !e && this.unavailable) return;
		if (this._loading) {
			e && this.schedule(1);
			return;
		}
		if (!e && !this.automatic && !window.confirm(`Confirm that ${this.entity.name} is mains-powered and locally connected. Request one still image from ${this.entity.entity_id}?`)) return;
		let t = ++this._request;
		this._loading = !0, e || (this._message = "Loading still…");
		try {
			let { jpeg: n, captured_at: r, source: i } = await this.api("camera_preview", "POST", {
				camera: W(this.entity),
				...e ? { automatic: !0 } : { confirmed_local_mains: !0 }
			});
			if (t === this._request) {
				this._jpeg = n;
				let e = new Date(r ?? Date.now()), t = e.toLocaleTimeString("en", { hour12: !1 }), a = e.toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? t : `${e.toLocaleDateString("en")} ${t}`;
				this._message = n ? `${i === "archive" ? "Archived still" : "Last still"} · ${a}` : "";
			}
		} catch {
			t === this._request && !e && (this._message = "Still unavailable. Check the camera and its capture policy.");
		} finally {
			t === this._request && (this._loading = !1);
		}
	}
	render() {
		if (!this.entity) return "";
		let e = E`<div class="still">${this._jpeg ? E`<img width="68" height="44" src=${`data:image/jpeg;base64,${this._jpeg}`} alt=${this.thumbnailOnly ? "" : `Preview of ${this.entity.name}`}>` : this.thumbnailOnly ? L("cctv") : ""}</div>`;
		return this.thumbnailOnly ? e : this.api ? E`<div class="still-row"><button type="button" ?disabled=${this.unavailable || this._loading} @click=${() => void this.load()}>${L("image-outline")}Preview still</button>
      ${e}</div>
      ${this._message ? E`<small role="status">${this._message}</small>` : ""}` : "";
	}
};
customElements.get("ha-cem-camera-preview") || customElements.define("ha-cem-camera-preview", Ge);
// src/types.ts
function Ke(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return t.schema_version === 1 && typeof t.integration_version == "string" && typeof t.milestone == "string" && t.monitoring_available === !0;
}
// node_modules/lit-html/directive.js
var qe = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Je = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Ye = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: Xe } = Oe, Ze = (e) => e, Qe = () => document.createComment(""), K = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new Xe(r.insertBefore(Qe(), i), r.insertBefore(Qe(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = Ze(e).nextSibling;
				Ze(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, q = (e, t, n = e) => (e._$AI(t, n), e), $e = {}, et = (e, t = $e) => e._$AH = t, tt = (e) => e._$AH, nt = (e) => {
	e._$AR(), e._$AA.remove();
}, rt = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, J = Je(class extends Ye {
	constructor(e) {
		if (super(e), e.type !== qe.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = tt(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = q(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = q(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = q(i[d], a[m]), K(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = q(i[f], a[p]), K(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = rt(o, p, m), u = rt(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = K(e, i[d]);
					q(t, a[p]), c[p] = t;
				} else c[p] = q(n, a[p]), K(e, i[d], n), i[t] = null;
				p++;
			} else nt(i[f]), f--;
		} else nt(i[d]), d++;
		for (; p <= m;) {
			let t = K(e, c[m + 1]);
			q(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && nt(e);
		}
		return this.ut = o, et(e, c), D;
	}
}), it = class extends N {
	constructor(...e) {
		super(...e), this.rows = [], this.selected = [], this.previewBlocked = [], this.groupByDevice = !1, this.title = "Select entities", this._query = "", this._limit = 50;
	}
	static {
		this.properties = {
			rows: { attribute: !1 },
			selected: { attribute: !1 },
			catalog: { attribute: !1 },
			groupByDevice: { type: Boolean },
			title: {},
			previewApi: { attribute: !1 },
			previewBlocked: { attribute: !1 },
			previewCameras: { attribute: !1 },
			_query: { state: !0 },
			_limit: { state: !0 }
		};
	}
	static {
		this.styles = P;
	}
	render() {
		let e = this.rows.filter((e) => `${e.name} ${e.entity_id} ${e.domain} ${e.integration}`.toLowerCase().includes(this._query.toLowerCase())), t = new Map(this.catalog?.devices.map((e) => [e.id, e.name])), n = new Map(this.catalog?.areas.map((e) => [e.id, e.name])), r = (e) => `${t.get(e.device_id) ?? "Unregistered device"} · ${e.domain}`;
		return this.groupByDevice && e.sort((e, t) => r(e).localeCompare(r(t))), E`<label class="field">Search ${this.title.toLowerCase()}
      <input type="search" .value=${this._query} @input=${(e) => {
			this._query = e.target.value, this._limit = 50;
		}}>
    </label><p class="muted">${e.length} matches • ${this.selected.length} selected</p>
    ${e.length ? J(e.slice(0, this._limit), (e) => e.id, (i, a) => E`
      ${this.groupByDevice && (!a || r(i) !== r(e[a - 1])) ? E`<h4>${r(i)}</h4>` : ""}
      <div class="entity">
      <label class="check"><input type="checkbox" .checked=${this.selected.some((e) => e.id === i.id)}
        aria-label=${`Select ${i.entity_id}`} @change=${() => this.dispatchEvent(new CustomEvent("entity-toggle", {
			detail: i,
			bubbles: !0,
			composed: !0
		}))}>
        <span><strong>${i.name}</strong><br><small>${i.entity_id} • ${i.state ?? "No state"} • ${i.integration}</small>
          ${i.domain === "camera" && this.catalog ? E`<small>${t.get(i.device_id) ?? "No registered device"} • ${n.get(i.area_id) ?? "No area"} • Capture capability unverified</small>` : ""}
          ${i.flags.map((e) => E`<span class="badge">${e}</span>`)}
          ${i.actionable ? E`<small>Control reference only — selecting it performs no action.</small>` : ""}
        </span></label>
      ${i.domain === "camera" && this.previewApi ? E`<ha-cem-camera-preview .entity=${i} .api=${this.previewApi} .blocked=${this.previewBlocked.includes(i.id)}
        .automatic=${this.previewCameras?.some((e) => e.id === i.id && e.entity_id === i.entity_id) ?? !1}></ha-cem-camera-preview>` : ""}
      <details><summary>Entity details</summary><p>${i.category || "No category"} • features ${i.supported_features} • ${i.last_updated ?? "No state timestamp"}</p>
        <pre>${JSON.stringify(i.attributes, null, 2)}</pre>
        <p class="muted">Registered domain actions (not executed or device-verified): ${i.actions.join(", ") || "None"}</p>
      </details></div>`) : E`<p>No matching entities. Registry-only and disabled entries appear when registered; they are never enabled automatically.</p>`}
    ${e.length > this._limit ? E`<p>Showing ${this._limit} of ${e.length} matches.</p><button @click=${() => this._limit += 50}>${L("chevron-down")}Show more entities</button>` : ""}`;
	}
};
customElements.get("ha-cem-entity-picker") || customElements.define("ha-cem-entity-picker", it);
// src/rule-replay.ts
var at = () => ({
	trigger: 1,
	at: 0,
	before: "",
	after: ""
}), ot = class extends N {
	constructor(...e) {
		super(...e), this.busy = !1, this.samples = [at()], this.overrides = {};
	}
	static {
		this.properties = {
			triggers: { attribute: !1 },
			conditionRefs: { attribute: !1 },
			result: { attribute: !1 },
			busy: { type: Boolean },
			samples: { state: !0 },
			overrides: { state: !0 }
		};
	}
	static {
		this.styles = P;
	}
	submit(e) {
		e.preventDefault();
		let t = e.target, n = new FormData(t), r = {
			start: String(n.get("start") ?? ""),
			until: Number(n.get("until")),
			conditions: Object.fromEntries(Object.entries(this.overrides).filter(([, e]) => e !== "")),
			signals: this.samples.map((e) => {
				let t = this.triggers[e.trigger - 1], n = {
					trigger: e.trigger,
					at: e.at,
					before: e.before || null,
					after: e.after || null
				};
				return t.kind === "event" ? {
					...n,
					before: "previous event",
					after: "new event",
					after_attributes: { event_type: e.after }
				} : t.kind === "attribute" ? {
					...n,
					before: "active",
					after: "active",
					before_attributes: { [t.attribute]: e.before },
					after_attributes: { [t.attribute]: e.after }
				} : n;
			})
		};
		this.dispatchEvent(new CustomEvent("simulate-rule", {
			detail: r,
			bubbles: !0,
			composed: !0
		}));
	}
	set(e, t) {
		this.samples = this.samples.map((n, r) => r === e ? {
			...n,
			...t
		} : n), this.dispatchEvent(new CustomEvent("clear-replay", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return this.triggers.length ? E`<h3>Dry-run Rule</h3>
      <p>Enter synthetic signals in time order. Conditions use current HA states unless you enter an override. The report lists any matching cameras and planned actions.</p>
      <form @submit=${this.submit}>
        <div class="grid"><label class="field">Start time (ISO 8601, optional)<input name="start" maxlength="40" placeholder="2026-12-03T18:00:00Z"></label>
        <label class="field">Run through second<input name="until" type="number" min="0" max="86400" value="60" required></label></div>
        ${this.samples.map((e, t) => {
			let n = this.triggers[e.trigger - 1];
			return E`<fieldset><legend>Signal ${t + 1}</legend><div class="grid">
            <label class="field">Source trigger<select @change=${(e) => this.set(t, { trigger: Number(e.target.value) })}>
              ${this.triggers.map((t, n) => E`<option value=${n + 1} .selected=${e.trigger === n + 1}>${n + 1}. ${t.label || t.ref?.entity_id || t.event_type || "Unconfigured"}</option>`)}</select></label>
            <label class="field">Offset seconds<input type="number" min="0" max="86400" .value=${String(e.at)} required @change=${(e) => this.set(t, { at: Number(e.target.value) })}></label>
            ${n?.kind === "bus" ? "" : E`
              ${n?.kind === "event" ? "" : E`<label class="field">Before<input maxlength="255" .value=${e.before} @change=${(e) => this.set(t, { before: e.target.value })}></label>`}
              <label class="field">${n?.kind === "event" ? "Event value" : "After"}<input maxlength="255" .value=${e.after} @change=${(e) => this.set(t, { after: e.target.value })}></label>`}
            </div>${this.samples.length > 1 ? E`<button type="button" @click=${() => {
				this.samples = this.samples.filter((e, n) => n !== t);
			}}>${L("minus-circle-outline")}Remove signal ${t + 1}</button>` : ""}</fieldset>`;
		})}
        ${this.conditionRefs.length ? E`<details><summary>Override condition states</summary>${this.conditionRefs.map((e) => E`<label class="field">${e.entity_id}<input maxlength="255" placeholder="Use current state" @change=${(t) => {
			this.overrides = {
				...this.overrides,
				[e.id]: t.target.value
			};
		}}></label>`)}</details>` : ""}
        <div class="buttons"><button type="button" ?disabled=${this.samples.length >= 16} @click=${() => {
			this.samples = [...this.samples, at()];
		}}>${L("plus-circle-outline")}Add signal</button>
        <button class="primary" type="submit" ?disabled=${this.busy || this.samples.some((e) => e.trigger > this.triggers.length)}>${L("play-circle-outline")}Run dry run</button></div>
      </form>
      ${this.result ? E`<section aria-label="Dry-run results"><h3>Simulated results</h3>${this.result.results.map((e) => E`<article class="card">
        <p>+${e.offset}s · <strong>${e.status.replaceAll("_", " ")}</strong></p>
        ${e.sources?.length ? E`<p>Signals: ${e.sources.map((e) => e.label).join(", ")}</p>` : ""}
        ${e.conditions?.length ? E`<ul>${e.conditions.map((e) => E`<li>${e.input}: ${e.result}</li>`)}</ul>` : ""}
        ${e.planned ? E`<p>Planned capture: ${e.planned.capture} for ${e.camera_ids?.length ?? 0} camera(s). Planned destinations: ${e.planned.destinations.join(", ") || "None"}. Scripts: ${e.planned.scripts.join(", ") || "None"}.</p>` : ""}
      </article>`)}</section>` : ""}` : E`<p>Add a trigger to run a dry run.</p>`;
	}
};
customElements.get("ha-cem-rule-replay") || customElements.define("ha-cem-rule-replay", ot);
// src/quick-setup.ts
var st = [
	"Camera",
	"Sensor",
	"Push",
	"Review"
], ct = 30, lt = (e) => e && !e.disabled && e.state !== null && !["unknown", "unavailable"].includes(e.state), ut = class extends N {
	constructor(...e) {
		super(...e), this.step = 2, this.busy = !1, this.saved = !1, this.canApply = !1, this.isTemplate = !1, this.testEvent = "", this.pushResult = "", this._queries = {
			camera: "",
			sensor: ""
		}, this._cameraLimit = ct, this._addingTrigger = !1;
	}
	static {
		this.properties = {
			profile: { attribute: !1 },
			catalog: { attribute: !1 },
			step: { type: Number },
			validation: { attribute: !1 },
			cameraDefaults: { attribute: !1 },
			httpSnapshots: { attribute: !1 },
			busy: { type: Boolean },
			saved: { type: Boolean },
			canApply: { type: Boolean },
			isTemplate: { type: Boolean },
			ruleMode: {},
			testEvent: {},
			snapshotCheck: { attribute: !1 },
			pushResult: {},
			_queries: { state: !0 },
			_cameraLimit: { state: !0 },
			_addingTrigger: { state: !0 },
			previewApi: { attribute: !1 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; max-width: 760px; }
    h2 { margin: 0; }
    header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-block: 18px 12px; }
    header button { font-size: 13px; }
    .stages { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 0; margin: 0; list-style: none; }
    .stages li { padding: 6px 3px; text-align: center; color: var(--secondary-text-color, #666); border-bottom: 3px solid var(--divider-color, #ddd); font-size: 13px; }
    .stages [aria-current="step"] { border-color: var(--primary-color, #007fa8); color: inherit; font-weight: 700; }
    section h3 { margin-top: 0; }
    p { overflow-wrap: anywhere; }
    footer { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-block: 12px 20px; }
    .strong-action { font-weight: 650; color: inherit; background: var(--secondary-background-color, #eef5f8); }
    .summary { margin: 6px 0 16px; }
    .checks { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--divider-color, #ddd); }
    .checks h4 { margin: 0 0 8px; }
    .secondary { margin-top: 12px; }
    .picker-search { display: grid; gap: 7px; margin-block: 14px; }
    .search-line { display: flex; align-items: center; gap: 6px; }
    .search-line input { min-width: 0; }
    .search-line button { flex: 0 0 44px; padding: 0; }
    .search-line button :is(ha-icon,.app-icon) { margin: 0; }
    .camera-field { margin-block: 14px; }
    .camera-label { display: block; margin-bottom: 7px; }
    .camera-picker > summary, .camera-choice {
      display: flex; align-items: center; gap: 10px; min-height: 44px;
      padding: 8px 10px; background: var(--card-background-color, white);
      border: 1px solid var(--divider-color, #bbb); border-radius: 6px;
    }
    .camera-picker > summary { list-style: none; }
    .camera-picker > summary::-webkit-details-marker { display: none; }
    .camera-picker > summary:focus-visible { outline: 3px solid var(--primary-color, #007fa8); outline-offset: 3px; }
    .camera-picker[open] > summary > .chevron { transform: rotate(180deg); }
    .camera-picker .chevron { flex: none; }
    .camera-caption { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .camera-caption small { display: block; margin-top: 2px; }
    .camera-choices { display: grid; gap: 5px; max-block-size: min(40dvh, 360px); overflow: auto; padding: 4px; }
    .camera-choice { width: 100%; text-align: start; }
    .camera-choice[aria-pressed=true] { border-color: var(--primary-color, #007fa8); }
    .camera-clear, .add-trigger { margin-top: 8px; }
    .trigger + .trigger { margin-top: 14px; border-top: 1px solid var(--divider-color, #ddd); }
  `];
	}
	updated(e) {
		e.has("step") && this.shadowRoot?.querySelector("h3")?.focus();
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			composed: !0,
			bubbles: !0
		}));
	}
	change(e) {
		let t = structuredClone(this.profile);
		e(t), this.emit("profile-change", t);
	}
	entitySearch(e, t, n) {
		let r = this._queries[e], i = r.trim().toLowerCase().split(/\s+/).filter(Boolean), a = new Set(t.filter((e) => {
			let t = `${e.name} ${e.entity_id}`.toLowerCase();
			return i.every((e) => t.includes(e));
		}).map((e) => e.id)), o = (t) => {
			this._queries = {
				...this._queries,
				[e]: t
			}, e === "camera" && (this._cameraLimit = ct);
		}, s = `quick-${e}-search`;
		return {
			visible: t.filter((e) => e.id === n || a.has(e.id)),
			field: E`<div class="picker-search">
        <label for=${s}>Search ${e}s</label>
        <div class="search-line">
          <input id=${s} type="search" autocomplete="off" autocapitalize="off" spellcheck="false"
            placeholder="Name or entity ID" .value=${r}
            @input=${(e) => o(e.target.value)}>
          ${r ? E`<button type="button" aria-label=${`Clear ${e} search`} @click=${() => {
				o(""), this.shadowRoot?.getElementById(s)?.focus();
			}}>${L("close")}</button>` : ""}
        </div>
        ${i.length && !a.size ? E`<small role="status">No matching ${e}s.</small>` : ""}
      </div>`
		};
	}
	closeCameraPicker() {
		let e = this.shadowRoot?.querySelector(".camera-picker");
		e && (e.open = !1, e.querySelector("summary")?.focus());
	}
	chooseCamera(e) {
		this.closeCameraPicker(), this.profile.cameras[0]?.ref.id !== e?.id && this.change((t) => {
			let n = e && W(e);
			t.cameras = n ? [{
				ref: n,
				capture: n,
				live: n,
				power: this.cameraDefaults?.power ?? "unknown",
				connection: this.cameraDefaults?.connection ?? "unknown",
				wake_allowed: !1,
				frame_override: 0,
				request_budget: 0,
				request_warning_percent: 80,
				power_status: Re()
			}] : [], t.primary_camera_id = n?.id ?? "", this.httpSnapshots?.some((e) => e.id === n?.id) || (t.capture.method = "native"), e && !t.name.trim() && (t.name = `${e.name} monitoring`.slice(0, 120));
		});
	}
	cameraPicker(e, t) {
		let n = e.find((e) => e.id === t?.id), r = this.entitySearch("camera", e, t?.id), i = n ? [n, ...r.visible.filter((e) => e.id !== n.id)] : r.visible, a = (e) => E`<ha-cem-camera-preview .entity=${e} .api=${this.previewApi} thumbnail-only></ha-cem-camera-preview>`, o = (e) => E`<span class="camera-caption">${e.name}<small>${e.entity_id}</small></span>`;
		return E`<div class="camera-field">
      <span class="camera-label" id="quick-camera-label">Camera</span>
      <details class="camera-picker" @keydown=${(e) => {
			e.key === "Escape" && (e.stopPropagation(), this.closeCameraPicker());
		}}>
        <summary aria-labelledby="quick-camera-label quick-camera-choice" id="quick-camera-choice">
          ${n ? E`${a(n)}${o(n)}` : E`<span class="camera-caption">${t ? `Unavailable: ${t.entity_id}` : "Choose a camera"}</span>`}
          <span class="chevron">${L("chevron-down")}</span>
        </summary>
        ${r.field}
        ${i.length ? E`<div class="camera-choices" role="group" aria-label="Available cameras">
          ${J(i.slice(0, this._cameraLimit), (e) => e.id, (e) => E`
            <button type="button" class="camera-choice" data-camera-id=${e.id} aria-pressed=${e.id === n?.id}
              @click=${() => this.chooseCamera(e)}>${a(e)}${o(e)}</button>`)}
          ${i.length > this._cameraLimit ? E`<button type="button" @click=${() => this._cameraLimit += ct}>Show more cameras</button>` : ""}
        </div>` : ""}
        ${t ? E`<button type="button" class="camera-clear" @click=${() => this.chooseCamera()}>Clear camera selection</button>` : ""}
      </details>
    </div>`;
	}
	cameraStep() {
		let e = this.profile.cameras[0], t = this.httpSnapshots?.find((t) => t.id === e?.capture.id), n = this.catalog.entities.filter((e) => e.domain === "camera" && !e.disabled);
		return E`<label class="field">Profile name<input maxlength="120" .value=${this.profile.name}
      @input=${(e) => this.change((t) => {
			t.name = e.target.value;
		})}></label>
      ${this.cameraPicker(n, e?.ref)}
      ${e ? E`<div class="grid"><label class="field">Power source<select .value=${e.power} @change=${(e) => {
			let t = e.target.value;
			this.change((e) => {
				e.cameras[0].power = t;
			});
		}}>${[
			["unknown", "Choose power source"],
			["mains", "Always powered"],
			["battery", "Battery"],
			["solar", "Solar"]
		].map(([t, n]) => E`<option value=${t} .selected=${t === e.power}>${n}</option>`)}</select></label>
        <label class="field">Connection<select .value=${e.connection} @change=${(e) => {
			let t = e.target.value;
			this.change((e) => {
				e.cameras[0].connection = t;
			});
		}}>${[
			["unknown", "Choose connection"],
			["local_direct", "Direct on local network"],
			["local_hub", "Local recorder or hub"],
			["cloud", "Cloud"],
			["hybrid", "Hybrid"]
		].map(([t, n]) => E`<option value=${t} .selected=${t === e.connection}>${n}</option>`)}</select></label></div>
        ${t || this.profile.capture.method === "http_snapshot" ? E`<label class="field">Snapshot source
          <select .value=${this.profile.capture.method} @change=${(e) => {
			let t = e.target.value === "http_snapshot" ? "http_snapshot" : "native";
			this.change((e) => {
				e.capture.method = t;
			});
		}}>
            <option value="native">Home Assistant snapshot</option>
            <option value="http_snapshot" ?disabled=${!t}>${t ? `Verified snapshot · ${B(t.protocol)} · Channel ${t.channel}` : "Verified snapshot source missing"}</option>
          </select></label>` : ""}
        ${["battery", "solar"].includes(e.power) || ["cloud", "hybrid"].includes(e.connection) ? E`<p class="notice">Use Advanced Setup for a power-aware or cloud capture plan.</p>` : ""}` : ""}`;
	}
	sensorField(e, t, n, r, i) {
		let a = e?.ref, o = new Set(this.profile.triggers.items.filter((t) => t !== e).map((e) => e.ref?.id)), s = n.filter((e) => e.id === a?.id || r.has(e.id) && !o.has(e.id)), c = s.filter((e) => i && e.device_id === i), l = s.filter((e) => !i || e.device_id !== i), u = (e) => J(e, (e) => e.id, (e) => E`
      <option value=${e.id} .selected=${e.id === a?.id}>${e.name} · ${e.entity_id}</option>`), d = t ? `Trigger sensor ${t + 1}` : "Trigger sensor", f = U(a?.entity_id ?? "");
		return E`<div class="trigger">
      <label class="field">${d}<select id=${`trigger-sensor-${t}`} aria-label=${d} .value=${a?.id ?? ""}
        @change=${(n) => {
			let r = s.find((e) => e.id === n.target.value);
			this._addingTrigger = !1, this.change((n) => {
				if (a && (n.entities = n.entities.filter((e) => e.id !== a.id)), !r) {
					e && n.triggers.items.splice(t, 1);
					return;
				}
				let i = W(r);
				n.entities.some((e) => e.id === i.id) || n.entities.push(i);
				let [o, s] = U(i.entity_id), c = e?.to_value === o ? o : s, l = r.domain === "sensor" ? c === s ? o : s : "";
				n.triggers.items[t] = {
					ref: i,
					label: r.name.slice(0, 120),
					kind: "state",
					from_value: l,
					to_value: c,
					attribute: "",
					duration: 0,
					camera_ids: [],
					comparison: "above",
					threshold: ""
				};
			});
		}}>
        <option value="" .selected=${!a}>${a ? "Remove this trigger" : "Choose a sensor"}</option>
        ${a && !s.some((e) => e.id === a.id) ? E`<option value=${a.id} selected>Unavailable: ${a.entity_id}</option>` : ""}
        ${c.length ? E`<optgroup label="Same device as camera">${u(c)}</optgroup>` : ""}
        ${l.length ? E`<optgroup label="Other sensors and helpers">${u(l)}</optgroup>` : ""}
      </select></label>
      ${e ? E`<label class="field">Changes to<select .value=${e.to_value} @change=${(e) => {
			let n = e.target.value;
			this.change((e) => {
				let r = e.triggers.items[t];
				r.to_value = n, r.from_value === n && (r.from_value = f.find((e) => e !== n) ?? "");
			});
		}}>${f.map((t) => E`<option value=${t} .selected=${e.to_value === t}>${t}</option>`)}</select></label>
      <details><summary>Trigger options</summary>
        <label class="field">Previous state<select .value=${e.from_value} @change=${(e) => {
			let n = e.target.value;
			this.change((e) => {
				e.triggers.items[t].from_value = n;
			});
		}}>
          <option value="" .selected=${!e.from_value}>Any available state</option>
          ${f.filter((t) => t !== e.to_value).map((t) => E`
            <option value=${t} .selected=${e.from_value === t}>${t}</option>`)}
        </select></label>
        <label class="field">Event label<input maxlength="120" .value=${e.label ?? ""} @input=${(e) => {
			let n = e.target.value;
			this.change((e) => {
				e.triggers.items[t].label = n;
			});
		}}></label>
      </details>` : ""}
    </div>`;
	}
	sensorStep() {
		let e = this.profile.triggers.items, t = new Set(e.map((e) => e.ref?.id)), n = this.catalog.entities.filter((e) => !e.disabled && (ze(e) || t.has(e.id))), r = this.entitySearch("sensor", n), i = new Set(r.visible.map((e) => e.id)), a = this.catalog.entities.find((e) => e.id === this.profile.primary_camera_id)?.device_id;
		return E`${r.field}
      ${e.map((e, t) => this.sensorField(e, t, n, i, a))}
      ${!e.length || this._addingTrigger ? this.sensorField(void 0, e.length, n, i, a) : ""}
      ${e.length && e.length < 100 && !this._addingTrigger ? E`
        <button type="button" class="add-trigger" @click=${async () => {
			this._addingTrigger = !0, await this.updateComplete, this.shadowRoot?.getElementById(`trigger-sensor-${e.length}`)?.focus();
		}}>${L("playlist-plus")}Add trigger</button>` : ""}
      ${e.length > 1 ? E`<p>Any of these triggers can start capture.</p>` : ""}`;
	}
	pushStep() {
		let e = this.catalog.recipients.filter((e) => e.usable && R(e) === "push"), t = this.profile.notifications.recipients[0] ?? "", n = e.some((e) => e.id === t && e.kind === "mobile_app_action"), r = this.profile.notifications.mappings.find((e) => e.destination_id === t), i = (e, n) => this.change((r) => {
			r.notifications.mappings = e ? [{
				device_id: e,
				destination_id: t,
				platform: n
			}] : [];
		});
		return E`<label class="field">Push recipient<select .value=${t} @change=${(e) => this.change((t) => {
			let n = e.target.value;
			t.notifications.recipients = n ? [n] : [], t.notifications.mappings = t.notifications.mappings.filter((e) => e.destination_id === n);
		})}><option value="" .selected=${!t}>Choose a destination</option>
      ${t && !e.some((e) => e.id === t) ? E`<option value=${t} selected>Unavailable: ${t}</option>` : ""}
      ${e.map((e) => E`<option value=${e.id} .selected=${e.id === t}>${z(e)}</option>`)}</select></label>
      ${e.length ? "" : E`<p>No push destinations are available. <a href=${I("/recipients")}>Open Notification Recipients</a></p>`}
      ${n ? E`<details class="secondary"><summary>Companion settings for Android buttons${r?.platform === "android" ? " · configured" : ""}</summary>
        <label class="field">Registered device<select .value=${r?.device_id ?? ""} @change=${(e) => i(e.target.value, "unknown")}>
          <option value="" .selected=${!r}>Choose the matching Companion device</option>
          ${this.catalog.mobile_devices.map((e) => E`<option value=${e.id} .selected=${r?.device_id === e.id}>${e.name}</option>`)}</select></label>
        <label class="field">Platform<select ?disabled=${!r} .value=${r?.platform ?? "unknown"} @change=${(e) => {
			r && i(r.device_id, e.target.value);
		}}><option value="unknown" .selected=${!r || r.platform === "unknown"}>Choose platform</option><option value="android" .selected=${r?.platform === "android"}>Android</option><option value="ios" .selected=${r?.platform === "ios"}>iOS</option></select></label></details>` : ""}`;
	}
	reviewStep() {
		let e = this.profile.cameras[0], t = this.profile.triggers.items.map((e) => ({
			trigger: e,
			source: this.catalog.entities.find((t) => t.id === e.ref?.id)
		})), n = this.catalog.recipients.find((e) => e.id === this.profile.notifications.recipients[0] && e.usable), r = this.catalog.entities.find((t) => t.id === e?.ref.id), i = this.profile.capture.method === "http_snapshot", a = this.httpSnapshots?.find((t) => t.id === e?.capture.id), o = i ? !(!r || r.state === null || r.disabled || !a || a.protocol === "rtsp" && !lt(r)) : lt(r) && r?.state !== "off", s = !!(e && o && e.power === "mains" && ["local_direct", "local_hub"].includes(e.connection)), c = t.length > 0 && t.every(({ source: e }) => !!(e && lt(e) && U(e.entity_id).includes(e.state ?? ""))), l = !!n, u = s && c && l && !!this.profile.name.trim(), d = [...this.validation?.errors ?? [], ...this.validation?.rule_errors ?? []], f = this.ruleMode === "operate" && this.saved;
		return E`<dl class="summary"><dt>Camera</dt><dd>${r?.name ?? "Choose a camera"}${e ? ` · ${G(this.profile, e)} frames per event` : ""}</dd>
      ${i ? E`<dt>Snapshot source</dt><dd>${a ? B(a.protocol) : "Verified snapshot source missing"}</dd>` : ""}
      <dt>${t.length > 1 ? "Triggers" : "Trigger"}</dt><dd>${t.length ? t.map(({ trigger: e, source: t }) => E`<div>${t?.name ?? e.ref?.entity_id} · ${e.from_value ? `${e.from_value} → ` : "to "}${e.to_value}</div>`) : "Choose a sensor"}</dd>
      <dt>Recipient</dt><dd>${n ? z(n) : "Choose an available push destination"}</dd></dl>
      ${this.profile.conditions.cooldown_mode === "completion" ? E`<p>One event at a time · ${this.profile.conditions.cooldown}s cooldown after completion</p>` : ""}
      ${u ? "" : E`<ul class="notice">${!s || !this.profile.name.trim() ? E`<li>Enter a name and confirm an available local, always-powered camera.</li>` : ""}${c ? "" : E`<li>Choose at least one available trigger sensor.</li>`}${l ? "" : E`<li>Choose an available push destination.</li>`}</ul>`}
      ${d.length ? E`<ul role="alert" class="notice error">${d.map((e) => E`<li>${e}</li>`)}</ul>` : ""}
      ${this.validation?.warnings.length ? E`<details class="secondary"><summary>Review notes</summary><ul>${this.validation.warnings.map((e) => E`<li>${e}</li>`)}</ul></details>` : ""}
      ${u && !this.validation ? E`<button type="button" @click=${() => this.emit("validate-draft")}>${L("check-circle-outline")}Check profile</button>` : ""}
      <div class="checks"><h4>Test camera and push</h4><div class="buttons">
        <button type="button" ?disabled=${!s || this.busy || this.snapshotCheck?.status === "pending"} @click=${() => this.emit("test-event", { kind: "snapshot" })}>${L("camera-outline")}Test snapshot</button>
        <button type="button" ?disabled=${!s || !l || this.busy || this.snapshotCheck?.status === "pending"} @click=${() => this.emit("test-event", {
			kind: "push",
			target: n?.id
		})}>${L("send-outline")}Send test push</button>
        ${this.testEvent ? E`<a href=${I(`/event/${this.testEvent}`)} target="_blank" rel="noopener">Open test event</a>` : ""}</div>
        ${this.snapshotCheck ? E`<p role="status">${this.snapshotCheck.message}</p>` : ""}${this.pushResult ? E`<p role="status">${this.pushResult}</p>` : ""}</div>
      <div class="checks"><h4>${this.isTemplate ? "Reusable template" : "Save and enable"}</h4>
        ${this.isTemplate ? E`<p>Open Templates to create a monitoring profile from this template.</p>` : f ? E`<p role="status">Monitoring is enabled.</p>` : E`<p>${this.saved ? "Enable monitoring to start capture and delivery when the sensor changes." : "Save the disabled draft before enabling monitoring."}</p>`}
        <div class="buttons"><button type="button" ?disabled=${this.busy || this.saved} @click=${() => this.emit("save-draft", { asTemplate: !1 })}>${L("content-save-outline")}${this.isTemplate ? "Save template" : "Save disabled draft"}</button>
        ${!this.isTemplate && !f ? E`<button class="strong-action" type="button" ?disabled=${!u || !this.canApply || !this.validation?.activation_allowed || this.busy} @click=${() => this.emit("enable-quick-profile")}>${L("play")}Enable monitoring</button>` : ""}</div></div>`;
	}
	render() {
		let e = Math.max(0, H.indexOf(this.step)), t = [
			() => this.cameraStep(),
			() => this.sensorStep(),
			() => this.pushStep(),
			() => this.reviewStep()
		];
		return E`<header><h2>Quick Setup${this.isTemplate ? " · Template" : ""}</h2><button type="button" @click=${() => this.emit("open-advanced-setup")}>${L("cog-outline")}Advanced Setup</button></header>
      <ol class="stages" aria-label="Setup progress">${st.map((t, n) => E`<li aria-current=${n === e ? "step" : "false"}>${t}</li>`)}</ol>
      <section><h3 tabindex="-1">${[
			"Choose your camera",
			"Choose what triggers capture",
			"Choose who receives push",
			"Review and test"
		][e]}</h3>${t[e]()}</section>
      <footer>${e ? E`<button type="button" @click=${() => this.emit("step-change", H[e - 1])}>${L("chevron-left")}Back</button>` : ""}
        ${e < t.length - 1 ? E`<button type="button" class="strong-action" @click=${() => this.emit("step-change", H[e + 1])}>${L("chevron-right")}Next</button>` : ""}
        <details><summary>More options</summary><div class="buttons">${e < t.length - 1 ? E`<button type="button" ?disabled=${this.busy} @click=${() => this.emit("save-draft", { asTemplate: !1 })}>${L("content-save-outline")}Save disabled draft</button>` : ""}
          ${this.isTemplate ? "" : E`<button type="button" ?disabled=${this.busy} @click=${() => this.emit("save-draft", { asTemplate: !0 })}>${L("content-copy")}Save as template</button>`}
          <button type="button" @click=${() => this.emit("cancel-wizard")}>${L("close")}Cancel</button></div></details></footer>`;
	}
};
customElements.get("ha-cem-quick-setup") || customElements.define("ha-cem-quick-setup", ut);
// src/wizard.ts
var dt = [
	"text-box-outline",
	"cctv",
	"link-variant",
	"lightning-bolt-outline",
	"filter-outline",
	"camera-outline",
	"database-outline",
	"bell-outline",
	"heart-pulse",
	"gesture-tap-button",
	"check-circle-outline",
	"clipboard-check-outline"
], ft = [
	["Snapshot", "image-outline"],
	["Archive", "archive-outline"],
	["Live View", "video-outline"]
], pt = class extends N {
	constructor(...e) {
		super(...e), this._storageBusy = !1, this._storageResult = "", this.replayBusy = !1, this.canApply = !1, this.quickSetup = !1, this.saved = !1, this.pushResult = "", this.testEvent = "", this.step = 1, this.busy = !1, this.isTemplate = !1;
	}
	static {
		this.properties = {
			profile: { attribute: !1 },
			catalog: { attribute: !1 },
			validation: { attribute: !1 },
			baseline: { attribute: !1 },
			step: { type: Number },
			busy: { type: Boolean },
			isTemplate: { type: Boolean },
			cameraDefaults: { attribute: !1 },
			library: { attribute: !1 },
			libraryEditing: { attribute: !1 },
			replay: { attribute: !1 },
			replayBusy: { type: Boolean },
			canApply: { type: Boolean },
			testEvent: {},
			quickSetup: { type: Boolean },
			saved: { type: Boolean },
			snapshotCheck: { attribute: !1 },
			pushResult: {},
			ruleMode: {},
			api: { attribute: !1 },
			previewCameras: { attribute: !1 },
			httpSnapshots: { attribute: !1 },
			_storageBusy: { state: !0 },
			_storageResult: { state: !0 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; container-type: inline-size; }
    .step-buttons { display: none; }
    nav button { font-size: 13px; }
    nav button[aria-current=step] { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, white); }
    footer { display: flex; flex-wrap: wrap; gap: 10px; padding-block: 18px; }
    .preview { border: 1px dashed var(--divider-color, #aaa); padding: 14px; }
    @container (min-width: 640px) {
      .step-select { display: none; }
      .step-buttons { display: flex; flex-wrap: wrap; gap: 5px; }
    }
  `];
	}
	updated(e) {
		e.has("step") && this.shadowRoot?.querySelector("h2")?.focus();
	}
	event(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	changeProfile(e) {
		let t = structuredClone(this.profile);
		e(t), this.event("profile-change", t);
	}
	get(e) {
		return e.split(".").reduce((e, t) => e[t], this.profile);
	}
	set(e, t) {
		this.changeProfile((n) => {
			let r = e.split("."), i = n;
			for (let e of r.slice(0, -1)) i = i[e];
			i[r.at(-1)] = t;
		});
	}
	input(e, t, n = "text", r = 0, i = 1e5) {
		return E`<label class="field">${e}<input type=${n} min=${r} max=${i} maxlength=${[
			"name",
			"site",
			"group"
		].includes(t) ? 120 : t === "notifications.message" ? 1e3 : 255}
      .value=${String(this.get(t) ?? "")} @change=${(e) => {
			let r = e.target;
			r.reportValidity() && this.set(t, n === "number" ? Number(r.value) : r.value);
		}}></label>`;
	}
	select(e, t, n, r) {
		return E`<label class="field">${e}<select .value=${String(this.get(t))} @change=${(e) => this.set(t, e.target.value)}>
      ${n.map((e, n) => E`<option value=${e} .selected=${this.get(t) === e}>${r?.[n] ?? e.replaceAll("_", " ")}</option>`)}</select></label>`;
	}
	check(e, t) {
		return E`<label class="check"><input type="checkbox" .checked=${!!this.get(t)} @change=${(e) => this.set(t, e.target.checked)}>${e}</label>`;
	}
	advanced(e, t) {
		return this.profile.mode === "advanced" ? t : E`<details><summary>${e}</summary>${t}</details>`;
	}
	picker(e, t, n, r, i = !1, a = !1) {
		let o = a ? this.profile.cameras.filter((e) => ["battery", "solar"].includes(e.power) || ["cloud", "hybrid"].includes(e.connection)).flatMap((e) => [
			e.ref.id,
			e.capture.id,
			e.live.id
		]) : [];
		return E`<ha-cem-entity-picker .title=${e} .rows=${t} .selected=${n} .catalog=${this.catalog} .groupByDevice=${i}
      .previewApi=${a ? this.api : void 0} .previewBlocked=${o} .previewCameras=${this.previewCameras}
      @entity-toggle=${(e) => {
			e.stopPropagation();
			let t = e.detail;
			r(n.some((e) => e.id === t.id) ? n.filter((e) => e.id !== t.id) : [...n, W(t)]);
		}}></ha-cem-entity-picker>`;
	}
	recipientChoices(e, t, n) {
		let r = this.get(t), i = this.catalog.recipients.filter((e) => e.usable && (!n || R(e) === n)).sort((e, t) => z(e).localeCompare(z(t))), a = r.filter((e) => !i.some((t) => t.id === e));
		return E`<fieldset><legend>${e}</legend>${i.length ? i.map((e) => E`
      <label class="check"><input type="checkbox" .checked=${r.includes(e.id)} @change=${() => this.set(t, r.includes(e.id) ? r.filter((t) => t !== e.id) : [...r, e.id])}>
        ${z(e)}</label>`) : E`<p>No destinations available for this channel.</p>`}
      ${a.length ? E`<p class="muted">Review saved destinations that are now unavailable for this channel.</p>${a.map((e) => E`
        <label class="check"><input type="checkbox" .checked=${!0} @change=${() => this.set(t, r.filter((t) => t !== e))}>
          ${this.destinationName(e)}</label>`)}` : ""}</fieldset>`;
	}
	destinationName(e) {
		let t = this.catalog.recipients.find((t) => t.id === e);
		return t ? z(t) : e;
	}
	name(e) {
		return this.catalog.entities.find((t) => t.id === e)?.name ?? e;
	}
	resourcePicker(e) {
		let t = this.library?.filter((t) => t.kind === e) ?? [];
		return !t.length || this.libraryEditing ? "" : E`<label class="field">Use saved ${e} configuration<select @change=${(e) => {
			let n = e.target, r = t.find((e) => e.id === n.value);
			r && this.changeProfile((e) => {
				r.kind === "camera" ? (e.cameras = [...e.cameras.filter((e) => e.ref.id !== r.value.ref.id), {
					...structuredClone(r.value),
					source_config: {
						id: r.id,
						revision: r.revision
					}
				}], e.primary_camera_id ||= r.value.ref.id) : (e.notifications = structuredClone(r.value), e.recipient_plan = {
					id: r.id,
					revision: r.revision
				});
			}), n.value = "";
		}}><option value="">Choose configuration</option>${t.map((e) => E`<option value=${e.id}>${e.name} · revision ${e.revision}</option>`)}</select></label>`;
	}
	saveResource(e, t = 0) {
		return this.libraryEditing && this.libraryEditing.kind !== e ? "" : E`<form class="row" @submit=${(n) => {
			n.preventDefault();
			let r = String(new FormData(n.target).get("name") ?? "").trim();
			if (!r) return;
			let i = e === "camera" ? {
				name: r,
				kind: e,
				value: this.profile.cameras[t]
			} : {
				name: r,
				kind: e,
				value: this.profile.notifications
			};
			this.event("save-resource", i);
		}}>
      <label class="field">Reusable ${e} name<input name="name" maxlength="120" required .value=${this.libraryEditing?.name ?? ""}></label>
      <button ?disabled=${this.busy} type="submit">${L("content-save-outline")}${this.libraryEditing ? "Update" : "Save reusable"} ${e}</button>
    </form>`;
	}
	general() {
		return E`${this.input("Profile name", "name")}
      <label class="field">Description<textarea maxlength="2000" .value=${this.profile.description} @change=${(e) => this.set("description", e.target.value)}></textarea></label>
      <div class="grid">${this.select("Setup mode", "mode", ["quick", "advanced"], ["Quick Setup", "Advanced Setup"])}
        ${this.select("Preset", "preset", Ve)}${this.input("Site / location", "site")}${this.input("Group name (optional)", "group")}</div>
      <label class="field">Area<select .value=${this.profile.area_id} @change=${(e) => this.set("area_id", e.target.value)}>
        <option value="" .selected=${!this.profile.area_id}>No area</option>${this.catalog.areas.map((e) => E`<option value=${e.id} .selected=${this.profile.area_id === e.id}>${e.name}</option>`)}</select></label>
      <p>Quick Setup starts with the defaults and groups optional fields. Advanced Setup shows those fields directly. Both save disabled drafts. Presets label the intended use.</p>`;
	}
	cameras() {
		let e = this.catalog.entities.filter((e) => e.domain === "camera");
		return E`<p>Select one or more cameras. Streams and channels remain distinct even when they share an NVR device.</p>
      ${this.resourcePicker("camera")}
      ${this.picker("Cameras", e, this.profile.cameras.map((e) => e.ref), (e) => this.changeProfile((t) => {
			t.cameras = e.map((e) => t.cameras.find((t) => t.ref.id === e.id) ?? {
				ref: e,
				capture: e,
				live: e,
				power: this.cameraDefaults?.power ?? "unknown",
				connection: this.cameraDefaults?.connection ?? "unknown",
				wake_allowed: !1,
				frame_override: 0,
				request_budget: 0,
				request_warning_percent: 80,
				power_status: Re()
			}), t.cameras.some((e) => e.ref.id === t.primary_camera_id) || (t.primary_camera_id = t.cameras[0]?.ref.id ?? "");
		}), !1, !0)}
      ${this.profile.cameras.map((t, n) => E`<fieldset><legend>${this.name(t.ref.id)}</legend>
        <label class="check"><input type="radio" name="primary-camera" .checked=${this.profile.primary_camera_id === t.ref.id} @change=${() => this.set("primary_camera_id", t.ref.id)}>Primary camera</label>
        <div class="grid">${["capture", "live"].map((r) => E`<label class="field">${r === "capture" ? "Capture entity" : "Live-view entity"}<select .value=${t[r].id} @change=${(t) => {
			let i = e.find((e) => e.id === t.target.value);
			i && this.set(`cameras.${n}.${r}`, W(i));
		}}>${e.some((e) => e.id === t[r].id) ? "" : E`<option value=${t[r].id} selected>Missing: ${t[r].entity_id}</option>`}${e.map((e) => E`<option value=${e.id} .selected=${t[r].id === e.id}>${e.name} — ${e.entity_id}</option>`)}</select></label>`)}
          ${this.select("Power source", `cameras.${n}.power`, [
			"unknown",
			"mains",
			"battery",
			"solar"
		])}
          ${this.select("Connection mode", `cameras.${n}.connection`, [
			"unknown",
			"local_direct",
			"local_hub",
			"cloud",
			"hybrid"
		])}
          ${this.input("Frame override (0 = power-aware default)", `cameras.${n}.frame_override`, "number", 0, 10)}</div>
        ${this.check("Permit event-time wake-up", `cameras.${n}.wake_allowed`)}
        <p class="muted">Planned frames: ${G(this.profile, t)}. Capture behavior depends on the selected camera integration.</p>
        <button @click=${() => this.changeProfile((e) => {
			e.cameras.splice(n, 1), e.primary_camera_id === t.ref.id && (e.primary_camera_id = e.cameras[0]?.ref.id ?? "");
		})}>${L("minus-circle-outline")}Remove camera reference</button>
        ${this.saveResource("camera", n)}
      </fieldset>`)}`;
	}
	related() {
		let e = He(this.catalog, this.profile.cameras.map((e) => e.ref.id)), t = (e) => this.set("entities", e);
		return E`<h3>All same-device entities</h3><p>Every registered domain is included. Selecting a control only stores a reference; it does not operate or enable it.</p>
      ${this.picker("Same-device entities", e.same, this.profile.entities, t, !0)}
      <h3>Related-device suggestions — separate provenance</h3>
      ${e.suggestions.length ? e.suggestions.map(({ entity: e, provenance: n }) => E`<label class="check"><input type="checkbox" .checked=${this.profile.entities.some((t) => t.id === e.id)} @change=${() => t(this.profile.entities.some((t) => t.id === e.id) ? this.profile.entities.filter((t) => t.id !== e.id) : [...this.profile.entities, W(e)])}>
        <span>${e.name} <small>${e.entity_id}</small><br>${n.join("; ")} — suggestion, not a same-device match</span></label>`) : E`<p>No related-device suggestions.</p>`}
      <h3>Arbitrary external entities / sensors</h3>
      ${this.picker("External entities", this.catalog.entities, this.profile.entities, t)}
      <h3>Selected references (including missing entities)</h3>${this.profile.entities.map((e) => E`<p>${this.name(e.id)} — ${e.entity_id} <button @click=${() => t(this.profile.entities.filter((t) => t.id !== e.id))}>${L("minus-circle-outline")}Remove reference</button></p>`)}`;
	}
	triggers() {
		let e = this.catalog.entities.filter((e) => this.profile.entities.some((t) => t.id === e.id));
		return E`<p>ANY accepts any matching signal. ALL requires each configured trigger to match within the correlation window. Conditions are checked when the signals qualify.</p>
      <div class="grid">${this.select("Event combination", "triggers.mode", ["ANY", "ALL"])}${this.input("Correlation window (seconds)", "triggers.window", "number", 1, 3600)}
        ${this.select("Trigger-to-camera mapping", "triggers.mapping", [
			"all",
			"related",
			"explicit"
		], [
			"All group cameras",
			"Cameras on the same device",
			"Explicit camera mapping"
		])}</div>
      ${e.length ? E`<label class="field">Add selected trigger entity<select aria-label="Add trigger entity" .value=${""} @change=${(t) => {
			let n = e.find((e) => e.id === t.target.value);
			n && this.changeProfile((e) => e.triggers.items.push({
				ref: W(n),
				kind: "state",
				from_value: "",
				to_value: "",
				attribute: "",
				duration: 0,
				camera_ids: [],
				threshold: "",
				comparison: "above"
			})), t.target.value = "";
		}}><option value="">Choose an entity</option>${e.map((e) => E`<option value=${e.id}>${e.entity_id}</option>`)}</select></label>` : E`<p>Select trigger references in Related Entities first. Empty trigger plans may still be saved as disabled drafts.</p>`}
      <button @click=${() => this.changeProfile((e) => e.triggers.items.push({
			kind: "bus",
			event_type: "",
			from_value: "",
			to_value: "",
			attribute: "",
			duration: 0,
			camera_ids: [],
			threshold: "",
			comparison: "above"
		}))}>${L("plus-circle-outline")}Add event-bus trigger</button>
      ${this.profile.triggers.items.map((e, t) => E`<fieldset><legend>${e.ref?.entity_id ?? "Event bus"}</legend><div class="grid">
        ${e.ref ? this.select("Trigger type", `triggers.items.${t}.kind`, [
			"state",
			"numeric",
			"attribute",
			"event"
		]) : this.input("Exact HA event type", `triggers.items.${t}.event_type`)}
        ${this.input("Event label", `triggers.items.${t}.label`)}
        ${["state", "attribute"].includes(e.kind) ? this.input("From value (literal string)", `triggers.items.${t}.from_value`) : ""}
        ${[
			"state",
			"attribute",
			"event"
		].includes(e.kind) ? this.input("To / event value (literal string)", `triggers.items.${t}.to_value`) : ""}
        ${e.kind === "attribute" ? this.input("Attribute name", `triggers.items.${t}.attribute`) : ""}
        ${[
			"state",
			"attribute",
			"numeric"
		].includes(e.kind) ? this.input("Duration (seconds)", `triggers.items.${t}.duration`, "number", 0, 86400) : ""}
        ${e.kind === "numeric" ? E`${this.input("Numeric threshold", `triggers.items.${t}.threshold`)}${this.select("Comparison", `triggers.items.${t}.comparison`, ["above", "below"])}` : ""}</div>
        ${this.profile.triggers.mapping === "explicit" ? this.profile.cameras.map((n) => E`<label class="check"><input type="checkbox" .checked=${e.camera_ids.includes(n.ref.id)} @change=${() => this.set(`triggers.items.${t}.camera_ids`, e.camera_ids.includes(n.ref.id) ? e.camera_ids.filter((e) => e !== n.ref.id) : [...e.camera_ids, n.ref.id])}>${this.name(n.ref.id)}</label>`) : ""}
        <button @click=${() => this.changeProfile((e) => e.triggers.items.splice(t, 1))}>${L("minus-circle-outline")}Remove trigger plan</button></fieldset>`)}`;
	}
	conditions() {
		let e = this.profile.conditions.cooldown_mode === "completion";
		return E`<p>AND/OR combines state conditions separately from event-time correlation. The schedule uses your Home Assistant time zone.</p>
      ${this.advanced("Optional condition settings", E`<div class="grid">${this.select("Condition combination", "conditions.operator", ["AND", "OR"])}${this.input("Start time (optional)", "conditions.start", "time")}${this.input("End time (optional)", "conditions.end", "time")}
      ${this.input("Debounce (seconds)", "conditions.debounce", "number", 0, 3600)}
      ${this.select("Cooldown starts", "conditions.cooldown_mode", ["trigger", "completion"], ["At trigger", "After event · one event at a time"])}
      ${this.input("Rule cooldown (seconds)", "conditions.cooldown", "number", 0, 86400)}
      ${e ? "" : this.input("Camera cooldown (seconds)", "conditions.camera_cooldown", "number", 0, 86400)}
      ${this.select("Unavailable inputs", "conditions.unavailable", ["block", "warn"])}</div>
      <div class="row">${[
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat",
			"Sun"
		].map((e, t) => E`<label class="check"><input type="checkbox" .checked=${this.profile.conditions.days.includes(t)} @change=${() => this.set("conditions.days", this.profile.conditions.days.includes(t) ? this.profile.conditions.days.filter((e) => e !== t) : [...this.profile.conditions.days, t])}>${e}</label>`)}</div>
      ${this.picker("Alarm, presence or helper conditions", this.catalog.entities, this.profile.conditions.entities, (e) => this.set("conditions.entities", e))}
      ${this.input("Default required condition state", "conditions.state")}
      ${this.profile.conditions.entities.map((e) => E`<label class="field">State override for ${this.name(e.id)}
        <input maxlength="255" .value=${this.profile.conditions.states?.[e.id] ?? ""} placeholder="Use default condition state" @change=${(t) => {
			let n = t.target.value, r = { ...this.profile.conditions.states };
			n ? r[e.id] = n : delete r[e.id], this.set("conditions.states", r);
		}}></label>`)}`)}`;
	}
	capture() {
		let e = [
			"native",
			"existing_script",
			"unsupported"
		], t = [
			"HA native snapshot",
			"Existing HA script",
			"Other adapter — unsupported"
		];
		return (this.httpSnapshots || this.profile.capture.method === "http_snapshot") && (e.splice(1, 0, "http_snapshot"), t.splice(1, 0, "Verified camera snapshots")), E`<p class="notice">Power policy applies to tests. Unknown power and battery or solar cameras without wake permission skip capture.</p>
      ${this.advanced("Optional capture settings", E`<div class="grid">${this.select("Capture adapter", "capture.method", e, t)}
        ${this.input("Mains frame count", "capture.frames", "number", 1, 10)}${this.input("Capture timeout (seconds)", "capture.timeout", "number", 1, 120)}${this.input("Retries", "capture.retries", "number", 0, 3)}
        ${this.select("Primary image", "capture.image", ["last_valid", "first_valid"])}</div>
      <label class="field">Mains offsets from event start (comma-separated seconds)<input .value=${this.profile.capture.offsets.join(", ")} @change=${(e) => {
			let t = e.target.value.split(",").map((e) => Number(e.trim()));
			t.length > 10 || t.some((e) => !Number.isInteger(e) || e < 0 || e > 300) ? (e.target.setCustomValidity("Use 1–10 integer offsets between 0 and 300 seconds"), e.target.reportValidity()) : (e.target.setCustomValidity(""), this.set("capture.offsets", t));
		}}></label>${this.check("Plan parallel group capture (subject to future worker limits)", "capture.parallel")}
      ${this.profile.capture.method === "existing_script" ? E`
        ${this.picker("Existing capture script", this.catalog.entities.filter((e) => e.domain === "script"), this.profile.capture.script, (e) => this.set("capture.script", e.slice(-1)))}
        ${this.input("Script filename field", "capture.script_filename_field")}
        ${this.input("Script camera entity field (optional)", "capture.script_camera_field")}
        <p>The existing script receives a new private filename and can use its own approved camera configuration.</p>` : ""}`)}
      ${this.profile.capture.method === "http_snapshot" ? E`<p>Each capture camera needs a source saved in
        <a href=${I("/camera-snapshots")} target="_blank" rel="noopener">Camera Snapshots</a>.
        Set each camera to always powered and locally connected.</p>` : ""}
      <p>Default mains offsets: +1, +3, +6 seconds. Battery/solar plans use their own event-driven frame policy, not these idle schedules.</p>
      ${this.captureTest()}`;
	}
	captureTest() {
		let e = this.profile.cameras.find((e) => e.ref.id === this.profile.primary_camera_id);
		return E`<div class="buttons"><button ?disabled=${!(e?.power === "mains" || ["battery", "solar"].includes(e?.power ?? "") && e?.wake_allowed) || this.profile.capture.method === "unsupported" || this.busy} @click=${() => this.event("test-event", { kind: "snapshot" })}>${L("camera-outline")}Test snapshot</button>
      ${this.testEvent ? E`<a class="action" href=${I(`/event/${this.testEvent}`)} target="_blank" rel="noopener">${L("image-outline")}Open test event</a>` : ""}</div>`;
	}
	notificationTest(e) {
		let t = this.profile.notifications, n = e === "push" ? t.recipients : t.email_recipients, r = this.catalog.recipients.filter((t) => t.usable && R(t) === e && n.includes(t.id));
		return r.length ? !this.testEvent && !this.profile.cameras.some((e) => e.ref.id === this.profile.primary_camera_id) ? E`<div class="row"><p>Choose a primary camera before sending a test ${e === "push" ? "notification" : "email"}.</p>
        <button type="button" @click=${() => this.event("step-change", 2)}>${L("camera-outline")}Choose a camera</button></div>` : E`<form class="row" @submit=${(t) => {
			t.preventDefault();
			let n = new FormData(t.target).get("target");
			typeof n == "string" && this.event("test-event", {
				kind: e,
				target: n
			});
		}}><label class="field">Test ${e} destination<select name="target" required>
      ${r.map((e) => E`<option value=${e.id}>${z(e)}</option>`)}</select></label>
      <button type="submit" ?disabled=${this.busy}>${L("send-outline")}Test ${e}</button></form>` : "";
	}
	storage() {
		let e = this.profile.cameras.reduce((e, t) => e + G(this.profile, t), 0), t = this.profile.storage.retention_days || 30, n = e * this.profile.storage.average_jpeg_kb * this.profile.storage.events_per_day * t / 1024;
		return E`${this.select("Managed storage root", "storage.root_id", ["managed_default"], ["Private managed archive"])}
      <div class="grid">${this.input("Retention (days)", "storage.retention_days", "number", 0, 3650)}${this.input("Average JPEG size (KB, estimate)", "storage.average_jpeg_kb", "number", 1, 2e4)}
        ${this.input("Estimated events per day", "storage.events_per_day", "number", 0, 1e5)}${this.input("Quota plan (MB, 0 = unset)", "storage.quota_mb", "number", 0, 1e7)}</div>
      <p>Set retention to 0 to inherit the archive policy. Estimated use over ${t} days is ${Math.round(n).toLocaleString("en")} MB.</p>
      <button ?disabled=${!this.api || this._storageBusy} @click=${() => void this.verifyStorage()}>${L("harddisk")}Test managed storage</button>
      ${this._storageResult ? E`<p role="status">${this._storageResult}</p>` : ""}
      <p><a href=${I("/storage")} target="_blank" rel="noopener">Open storage and cleanup preview in a new tab</a></p>`;
	}
	async verifyStorage() {
		if (this.api && !this._storageBusy) {
			this._storageBusy = !0, this._storageResult = "";
			try {
				let e = await this.api("archive/verify", "POST", { root: this.profile.storage.root_id }), t = (e) => Math.round(e / 1024 ** 2).toLocaleString("en");
				this._storageResult = `Read and write check passed. ${t(e.free_bytes)} MiB free of ${t(e.total_bytes)} MiB.`, (e.low_space || e.quota_reached) && (this._storageResult += " The space reserve or quota may block new frames.");
			} catch {
				this._storageResult = "Managed storage could not be verified.";
			} finally {
				this._storageBusy = !1;
			}
		}
	}
	notifications() {
		let e = this.profile.notifications, t = !!F();
		return E`<p class="muted">${t ? "Set up SMTP in the App’s Configuration tab for email attachments." : "Email attachments require a TLS-enabled SMTP recipient."} Verify receipt after sending a test.</p>
      ${this.resourcePicker("recipient")}
      ${this.select("Notification plan", "notifications.mode", [
			"push",
			"email",
			"both",
			"archive"
		], [
			"Push only",
			"Email only",
			"Push + Email",
			"Archive only"
		])}
      ${this.recipientChoices("Push and text destinations", "notifications.recipients", "push")}
      ${e.recipients.filter((e) => this.catalog.recipients.some((t) => t.id === e && t.kind === "mobile_app_action" && t.usable)).map((t) => {
			let n = e.mappings.find((e) => e.destination_id === t), r = (n, r) => this.set("notifications.mappings", [...e.mappings.filter((e) => e.destination_id !== t), ...n ? [{
				destination_id: t,
				device_id: n,
				platform: r
			}] : []]);
			return E`<details><summary>Companion mapping for ${this.destinationName(t)}${n ? " · configured" : " · optional for text, required for Android actions"}</summary>
          <label class="field">Registered device<select .value=${n?.device_id ?? ""} @change=${(e) => r(e.target.value, n?.platform ?? "unknown")}><option value="" .selected=${!n}>Unmapped / unknown</option>${this.catalog.mobile_devices.map((e) => E`<option value=${e.id} .selected=${n?.device_id === e.id}>${e.name}</option>`)}</select></label>
          <label class="field">Platform<select ?disabled=${!n} .value=${n?.platform ?? "unknown"} @change=${(e) => r(n?.device_id ?? "", e.target.value)}>${[
				"unknown",
				"android",
				"ios",
				"other"
			].map((e) => E`<option .selected=${(n?.platform ?? "unknown") === e}>${e}</option>`)}</select></label></details>`;
		})}
      <label class="field">Manual notify action references (comma-separated, staged only)<input .value=${e.manual_targets.join(", ")} @change=${(e) => this.set("notifications.manual_targets", e.target.value.split(",").map((e) => e.trim()).filter(Boolean))}></label>
      ${this.recipientChoices("Email destinations", "notifications.email_recipients", "email")}
      ${this.notificationTest("push")}${this.notificationTest("email")}
      ${this.windowFields("Security quiet hours", "notifications.quiet")}
      ${[.../* @__PURE__ */ new Set([...e.recipients, ...e.email_recipients])].map((t) => E`
        <label class="check"><input type="checkbox" .checked=${e.quiet_exempt.includes(t)} @change=${(n) => this.set("notifications.quiet_exempt", n.target.checked ? [...e.quiet_exempt, t] : e.quiet_exempt.filter((e) => e !== t))}>Allow ${this.catalog.recipients.find((e) => e.id === t)?.name ?? "selected destination"} during security quiet hours</label>`)}
      <div class="grid">${this.select("Email images", "notifications.email_attachments", [
			"all",
			"last",
			"inline",
			"links"
		])}${this.input("Email attachment limit (MB)", "notifications.email_limit_mb", "number", 1, 25)}
        ${this.input("Default pause duration (hours)", "notifications.pause_hours", "number", 1, 24)}${this.select("Pause channels", "notifications.pause_channel", [
			"both",
			"push",
			"email"
		])}${this.select("Pause scope", "notifications.pause_scope", [
			"profile",
			"camera",
			"sensor",
			"group",
			"site",
			"global"
		])}</div>
      <a href=${I("/pauses")}>Open Pause Timers configuration</a>
      <h3>Notification preview</h3>${this.input("Title template", "notifications.title")}
      ${this.input("Message template", "notifications.message")}${this.select("Group delivery", "notifications.delivery", ["group", "per_camera"])}${this.check("Send a progressive push update when the first frame is saved", "notifications.progressive")}
      ${this.select("Notification tag policy", "notifications.tag_mode", ["event", "camera"], ["Keep each event separate", "Replace the latest notification for this scope"])}
      <div class="preview"><strong>${e.title}</strong><p>${e.message}</p><p>${t ? "Snapshot opens the saved frame after Home Assistant sign-in." : "Inline preview uses the saved event frame."}</p><div class="row">${ft.map(([e, t]) => E`<button disabled>${L(t)}${e}</button>`)}</div><p>Default: Security channel · high priority · TTL 0 · final last-valid frame</p></div>
      <div class="buttons"><button @click=${() => this.changeProfile((e) => {
			e.notifications.title = "{camera_name} - {event_name}", e.notifications.message = "{event_name} | {actual_saved_count} snapshots saved | {local_time}", e.notifications.progressive = !1;
		})}>${L("restore")}Reset notification text</button>
      </div>
      ${this.testEvent ? E`<p>Notification tests can attach frames from the <a href=${I(`/event/${this.testEvent}`)} target="_blank" rel="noopener">last test event</a>.</p>` : ""}
      ${this.saveResource("recipient")}`;
	}
	health() {
		let e = this.catalog.entities.filter((e) => e.domain === "binary_sensor"), t = this.catalog.entities.filter((e) => e.domain === "sensor"), n = [
			["sleep", "Sleeping sensor (On means sleeping)"],
			["battery", "Battery percentage sensor"],
			["charging", "Charging sensor (On means charging)"],
			["solar", "Solar power or energy sensor"]
		];
		return E`<p>Passive health uses existing HA states after the profile is committed. Operating rules can send technical alerts with a separate opt-in.</p>
      ${this.check("Enable passive health monitoring", "health.enabled")}${this.input("Offline threshold (seconds)", "health.offline_seconds", "number", 30, 86400)}
      ${this.check("Send technical health alerts", "health.alerts")}${this.check("Send recovery notifications", "health.recovery")}
      ${this.check("Alert when battery crosses a warning or critical level", "health.battery_alerts")}
      ${this.windowFields("Technical quiet hours", "health.quiet")}${this.windowFields("Health maintenance window", "health.maintenance")}
      ${this.picker("Existing availability sensors", this.catalog.entities, this.profile.health.entities, (e) => this.set("health.entities", e))}
      ${this.picker("Host connectivity sensors", e, this.profile.health.hosts, (e) => this.set("health.hosts", e))}
      ${this.picker("Provider connectivity sensors", e, this.profile.health.providers, (e) => this.set("health.providers", e))}
      ${this.profile.cameras.map((r, i) => {
			let a = `cameras.${i}.power_status`;
			return E`<fieldset><legend>${this.name(r.ref.id)} power and requests</legend>
          <div class="grid">${n.map(([n, i]) => {
				let o = n === "sleep" || n === "charging" ? e : t, s = r.power_status[n][0];
				return E`<label class="field">${i}<select @change=${(e) => {
					let t = o.find((t) => t.id === e.target.value);
					this.set(`${a}.${n}`, t ? [W(t)] : []);
				}}><option value="" .selected=${!s}>None</option>
              ${s && !o.some((e) => e.id === s.id) ? E`<option value=${s.id} selected>Missing: ${s.entity_id}</option>` : ""}
              ${o.map((e) => E`<option value=${e.id} .selected=${e.id === s?.id}>${e.name}</option>`)}
            </select></label>`;
			})}${this.input("Data stale after (seconds)", `${a}.stale_seconds`, "number", 60, 604800)}
          ${this.input("Battery warning (%)", `${a}.warning`, "number", 1, 100)}
          ${this.input("Battery critical (%)", `${a}.critical`, "number", 0, 99)}
          ${this.input("Capture requests per hour (0 uses power/transport default)", `cameras.${i}.request_budget`, "number", 0, 120)}
          ${this.input("Request budget warning (%)", `cameras.${i}.request_warning_percent`, "number", 1, 100)}</div></fieldset>`;
		})}
      ${this.recipientChoices("Technical health recipients", "health.recipients")}`;
	}
	windowFields(e, t) {
		return E`<fieldset><legend>${e} (HA local time)</legend>
      <div class="grid">${this.input("Start", `${t}.start`, "time")}${this.input("End", `${t}.end`, "time")}</div>
    </fieldset>`;
	}
	actions() {
		return E`<p class="notice">Additional actions are staged references only. No script, light, siren, PTZ or arbitrary service is dispatched. Disruptive controls will require later explicit validation.</p>
      ${this.picker("Existing scripts", this.catalog.entities.filter((e) => e.domain === "script"), this.profile.actions, (e) => this.set("actions", e))}`;
	}
	validationView() {
		return E`<button class="primary" @click=${() => this.event("validate-draft")}>${L("check-circle-outline")}Validate draft references</button>
      <p>Checks live registry references and staged configuration only. Failed checks never activate anything and do not prevent saving a disabled draft.</p>
      ${this.validation ? E`<h3>${this.validation.valid_for_review ? "References ready for review" : "Review needs attention"}</h3>
        ${this.validation.errors.length || this.validation.rule_errors?.length ? E`<ul role="alert">${[...this.validation.errors, ...this.validation.rule_errors ?? []].map((e) => E`<li>${e}</li>`)}</ul>` : ""}
        <ul>${this.validation.warnings.map((e) => E`<li>${e}</li>`)}</ul>
        <dl>${Object.entries(this.validation.checks).map(([e, t]) => E`<dt>${e.replaceAll("_", " ")}</dt><dd>${t.replaceAll("_", " ")}</dd>`)}</dl>` : E`<p>Validation has not run for these edits.</p>`}
      ${this.step === 11 ? E`${this.captureTest()}${this.notificationTest("push")}${this.notificationTest("email")}` : ""}
      ${this.step === 11 ? E`<ha-cem-rule-replay .triggers=${this.profile.triggers.items} .conditionRefs=${this.profile.conditions.entities} .result=${this.replay} .busy=${this.replayBusy}></ha-cem-rule-replay>` : ""}`;
	}
	review() {
		let e = this.profile, t = this.baseline ? Object.keys(e).filter((t) => JSON.stringify(e[t]) !== JSON.stringify(this.baseline[t])) : [];
		return E`<h3>${e.name || "Untitled disabled draft"}</h3>
      <dl><dt>Mode / preset</dt><dd>${e.mode} • ${e.preset}</dd><dt>Group / site</dt><dd>${e.group || "None"} / ${e.site || "None"}</dd>
        <dt>Camera plan</dt><dd>${e.cameras.map((t) => E`<p>${this.name(t.ref.id)}: capture ${t.capture.entity_id}, live ${t.live.entity_id}; ${t.power}/${t.connection}; ${G(e, t)} planned frame(s).</p>`)}</dd>
        <dt>Selected trigger/sensor references</dt><dd>${e.entities.map((e) => e.entity_id).join(", ") || "None"}</dd>
        <dt>Trigger mapping</dt><dd>${e.triggers.mode} / ${e.triggers.mapping}, ${e.triggers.window}s window. ${e.triggers.items.map((e) => `${e.ref?.entity_id || e.event_type || "Unconfigured event"}: ${e.from_value} → ${e.to_value}`).join("; ") || "No trigger plan"}</dd>
        <dt>Conditions</dt><dd>${e.conditions.operator}, cooldown ${e.conditions.cooldown}s, unavailable inputs: ${e.conditions.unavailable}</dd>
        <dt>Storage</dt><dd>Private managed archive · ${e.storage.retention_days ? `${e.storage.retention_days} days` : "Inherit retention policy"}</dd>
        <dt>Notifications</dt><dd>${e.notifications.mode}; ${e.notifications.recipients.length} push and ${e.notifications.email_recipients.length} email references</dd>
        <dt>Pause default</dt><dd>${e.notifications.pause_hours} hours, ${e.notifications.pause_channel}, ${e.notifications.pause_scope} scope (runtime unavailable)</dd>
        <dt>Effective state</dt><dd>Disabled draft — no active monitoring or notifications</dd>
      </dl>${t.length ? E`<p>Changed since saved: ${t.join(", ")}. Saving increments the revision; stale revisions are rejected.</p>` : ""}
      ${this.validationView()}<button ?disabled=${!this.canApply || !this.validation?.activation_allowed || this.busy} @click=${() => this.event("commit-rule")}>${L("check-bold")}Commit saved draft as evaluation rule</button>
      <p>Save your changes before committing. Enable passive evaluation from Rules.</p>`;
	}
	render() {
		return !this.profile || !this.catalog ? E`<p role="status">Loading Wizard…</p>` : this.quickSetup ? E`<ha-cem-quick-setup .profile=${this.profile} .catalog=${this.catalog} .step=${this.step}
      .cameraDefaults=${this.cameraDefaults} .httpSnapshots=${this.httpSnapshots} .previewApi=${this.api} .validation=${this.validation} .busy=${this.busy} .saved=${this.saved} .canApply=${this.canApply}
      .isTemplate=${this.isTemplate} .ruleMode=${this.ruleMode} .testEvent=${this.testEvent} .snapshotCheck=${this.snapshotCheck} .pushResult=${this.pushResult}></ha-cem-quick-setup>` : E`<h2 tabindex="-1">Monitoring Profile Wizard${this.isTemplate ? " — Template" : ""}</h2>
      <p class="notice">A draft can be tested explicitly. Capture and delivery from live signals require a separate confirmation in Rules.</p>
      <nav aria-label="Wizard steps">
        <label class="field step-select">Wizard step
          <select @change=${(e) => this.event("step-change", Number(e.target.value))}>
            ${V.map((e, t) => E`<option value=${t + 1} .selected=${this.step === t + 1}>${t + 1} of ${V.length} · ${e}</option>`)}
          </select>
        </label>
        <div class="step-buttons">${V.map((e, t) => E`<button aria-current=${this.step === t + 1 ? "step" : "false"} @click=${() => this.event("step-change", t + 1)}>${L(dt[t])}${t + 1}. ${e}</button>`)}</div>
      </nav>
      <section aria-label=${V[this.step - 1]}><h3>Step ${this.step}: ${V[this.step - 1]}</h3>${[
			() => this.general(),
			() => this.cameras(),
			() => this.related(),
			() => this.triggers(),
			() => this.conditions(),
			() => this.capture(),
			() => this.storage(),
			() => this.notifications(),
			() => this.health(),
			() => this.actions(),
			() => this.validationView(),
			() => this.review()
		][this.step - 1]()}</section>
      <footer><button ?disabled=${this.step === 1} @click=${() => this.event("step-change", this.step - 1)}>${L("chevron-left")}Back</button><button ?disabled=${this.step === 12} @click=${() => this.event("step-change", this.step + 1)}>${L("chevron-right")}Next</button>
        ${this.libraryEditing ? "" : E`<button class="primary" ?disabled=${this.busy} @click=${() => this.save(!1)}>${L("content-save-outline")}Save disabled draft</button><button ?disabled=${this.busy} @click=${() => this.save(!0)}>${L("content-copy")}Save as template</button>`}
        <button @click=${() => this.event("cancel-wizard")}>${L("close")}Cancel without changes</button></footer>`;
	}
	save(e) {
		let t = [...this.shadowRoot.querySelectorAll("input, textarea, select")].find((e) => !e.closest("form") && !e.checkValidity());
		t ? t.reportValidity() : this.event("save-draft", { asTemplate: e });
	}
};
customElements.get("ha-cem-wizard") || customElements.define("ha-cem-wizard", pt);
// node_modules/lit-html/directives/keyed.js
var mt = Je(class extends Ye {
	constructor() {
		super(...arguments), this.key = O;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (et(e), this.key = t), n;
	}
}), ht = class extends N {
	constructor(...e) {
		super(...e), this.path = "", this._src = "";
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			path: {},
			_src: { state: !0 }
		};
	}
	static {
		this.styles = o`
    :host { display: block; width: min(120px, 30%); aspect-ratio: 3 / 2; }
    img { display: block; width: 100%; height: 100%; object-fit: contain; }
  `;
	}
	connectedCallback() {
		super.connectedCallback(), this.observer = new IntersectionObserver(([e]) => {
			e?.isIntersecting && (this.observer?.disconnect(), this.load());
		}), this.observer.observe(this);
	}
	disconnectedCallback() {
		this.observer?.disconnect(), super.disconnectedCallback();
	}
	async load() {
		let e = this.path;
		try {
			let { jpeg: t } = await this.api(e);
			this.isConnected && this.path === e && (this._src = `data:image/jpeg;base64,${t}`);
		} catch {}
	}
	render() {
		return this._src ? E`<img src=${this._src} alt="Event thumbnail">` : "";
	}
};
customElements.get("ha-cem-frame-thumb") || customElements.define("ha-cem-frame-thumb", ht);
// src/event-view.ts
var gt = class extends N {
	constructor(...e) {
		super(...e), this.eventId = "", this.ruleId = "", this.generation = 0, this._selected = "", this._jpeg = "", this._error = "", this._next = null, this._saving = !1, this._saved = "", this._loading = !1, this._annotationKey = 0, this.filters = new URLSearchParams(), this.loadSeq = 0, this.frameSeq = 0;
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			eventId: {},
			ruleId: {},
			generation: { type: Number },
			_event: { state: !0 },
			_rows: { state: !0 },
			_selected: { state: !0 },
			_jpeg: { state: !0 },
			_error: { state: !0 },
			_next: { state: !0 },
			_choices: { state: !0 },
			_saving: { state: !0 },
			_saved: { state: !0 },
			_loading: { state: !0 },
			_annotationKey: { state: !0 }
		};
	}
	static {
		this.styles = P;
	}
	updated(e) {
		if (e.has("eventId") || e.has("ruleId")) {
			this._event = void 0, this._rows = void 0, this._next = null, this._selected = "", this._jpeg = "", this._error = "", this._saved = "", this.editRevision = void 0, this.filters = new URLSearchParams();
			let e = new URLSearchParams(location.search).get("site");
			e && !this.eventId && this.filters.set("site", e), this.frameSeq++;
		}
		(e.has("eventId") || e.has("ruleId") || e.has("generation")) && (this.eventId || !this._rows) && this.load();
	}
	async load(e) {
		let t = ++this.loadSeq;
		this._loading = !0;
		try {
			if (this.eventId) {
				let e = await this.api(`events/${encodeURIComponent(this.eventId)}`);
				if (t !== this.loadSeq || !this.isConnected) return;
				if (this.editRevision !== void 0 && this._event && (e.event.metadata = this._event.metadata), this._event = e.event, !this._selected && e.event.frames.length) {
					let t = new URLSearchParams(location.search).get("frame"), n = e.event.frames.filter((t) => t.camera_id === e.event.primary_camera_id), r = n.length ? n : e.event.frames, i = e.event.frames.find((e) => e.id === t) ?? r.at(e.event.image_policy === "first_valid" ? 0 : -1);
					this.choose(i);
				}
			} else {
				let n = new URLSearchParams(this.filters);
				e && n.set("cursor", e.join("|")), this.ruleId && n.set("rule_id", this.ruleId);
				let [r, i] = await Promise.all([this.api(`events?${n}`), e ? Promise.resolve(this._choices) : this.api("event_choices")]);
				if (t !== this.loadSeq || !this.isConnected) return;
				this._rows = e ? [...this._rows ?? [], ...r.events] : r.events, this._next = r.next_cursor, this._choices = i;
			}
			this._error = "";
		} catch {
			t === this.loadSeq && (this._error = this.eventId ? "This event is unavailable." : "Event archive could not load. Check the filter dates and retry.");
		} finally {
			t === this.loadSeq && (this._loading = !1);
		}
	}
	filter(e) {
		e.preventDefault(), this.filters = new URLSearchParams();
		for (let [t, n] of new FormData(e.currentTarget)) n && this.filters.set(t, String(n));
		this._rows = void 0, this._next = null, this.load();
	}
	async save(e) {
		if (e.preventDefault(), !this._event || this._saving) return;
		let t = this.eventId, n = new FormData(e.currentTarget);
		this._saving = !0, this._saved = "", this._error = "";
		try {
			let { metadata: e } = await this.api(`events/${t}`, "POST", {
				revision: this.editRevision ?? this._event.metadata.revision,
				reviewed: n.has("reviewed"),
				favorite: n.has("favorite"),
				protected: n.has("protected"),
				tags: String(n.get("tags")).split(",").map((e) => e.trim()).filter(Boolean),
				notes: String(n.get("notes")),
				retention_days: Number(n.get("retention_days"))
			});
			if (this.eventId !== t || !this.isConnected || !this._event) return;
			this.loadSeq++, this._loading = !1, this.editRevision = void 0, this._event = {
				...this._event,
				metadata: e
			}, this._saved = "Event details saved.";
		} catch {
			this.eventId === t && (this._error = "Changes could not be saved. Check the tag and note limits or reload the latest event details.");
		} finally {
			this._saving = !1;
		}
	}
	filtersView() {
		let e = this._choices, t = (e, t, n) => E`
      <label class="field">${t}<select name=${e}><option value="">All</option>
        ${n.map(([t, n]) => E`<option value=${t} ?selected=${this.filters.get(e) === t}>${n}</option>`)}
      </select></label>`, n = [["true", "Yes"], ["false", "No"]];
		return E`<form @submit=${this.filter}>
      <div class="grid">
        <label class="field">From date<input name="from" type="date"></label>
        <label class="field">Before date<input name="before" type="date"></label>
        ${t("camera", "Camera", e?.cameras.map((e) => [e.id, `${e.name} (${e.count})`]) ?? [])}
        ${t("site", "Site", e?.site.map((e) => [e, e]) ?? [])}
        ${t("detection", "Detection type", e?.detection.map((e) => [e, e]) ?? [])}
        ${t("status", "Status", [
			"completed",
			"partial",
			"failed",
			"interrupted",
			"capturing",
			"test_notification"
		].map((e) => [e, e.replaceAll("_", " ")]))}
        ${t("reviewed", "Reviewed", n)}${t("protected", "Protected", n)}${t("favorite", "Favorite", n)}
      </div>
      <button type="submit" ?disabled=${this._loading}>${L("filter-outline")}Apply filters</button>
    </form>`;
	}
	annotationForm(e) {
		return E`<form @submit=${this.save} @input=${() => {
			this.editRevision ??= e.revision;
		}}>
      <h3>Event details</h3>
      <fieldset ?disabled=${this._saving}>
        <label class="check"><input name="reviewed" type="checkbox" .checked=${e.reviewed}>Reviewed</label>
        <label class="check"><input name="favorite" type="checkbox" .checked=${e.favorite}>Favorite</label>
        <label class="check"><input name="protected" type="checkbox" .checked=${e.protected}>Protect from retention cleanup</label>
        <label class="field">Tags (comma-separated, up to 12 of 32 characters)<input name="tags" maxlength="396" .value=${e.tags.join(", ")}></label>
        <label class="field">Notes<textarea name="notes" maxlength="2000" .value=${e.notes}></textarea></label>
        <label class="field">Retention override in days (0 inherits)<input name="retention_days" type="number" min="0" max="3650" required .value=${String(e.retention_days)}></label>
        <button type="submit">${L("content-save-outline")}Save event details</button>
        <button type="button" @click=${() => {
			this.editRevision = void 0, this._saved = "", this._annotationKey++, this.load();
		}}>${L("refresh")}Reload event details</button>
      </fieldset>
      ${this._saved ? E`<p role="status">${this._saved}</p>` : ""}
    </form>`;
	}
	async choose(e) {
		let t = ++this.frameSeq;
		this._selected = e.id, this._jpeg = "", this._error = "";
		try {
			let n = await this.api(`events/${encodeURIComponent(this.eventId)}/frames/${encodeURIComponent(e.id)}?format=json`);
			t === this.frameSeq && this.isConnected && (this._jpeg = `data:image/jpeg;base64,${n.jpeg}`);
		} catch {
			t === this.frameSeq && (this._error = "This saved frame is unavailable.");
		}
	}
	render() {
		let e = this._error ? E`<p class="notice error" role="alert">${this._error}</p>` : "";
		if (!this.eventId) return E`<h2>Events</h2>${this.ruleId ? E`<p>Showing this profile's events. <a href=${I("/events")}>View all events</a></p>` : ""}
      ${this._choices ? E`<p>${this._choices.count} events · ${this._choices.unreviewed} unreviewed · ${this._choices.protected} protected</p>` : ""}
      ${this.filtersView()}
      ${e}${this._rows ? this._rows.length ? J(this._rows, (e) => e.id, (e) => E`<article class="card">
        <h3><a href=${I(`/event/${e.id}`)}>${e.label}</a></h3>
        <p>${e.name}${e.site ? ` · ${e.site}` : ""} · ${new Date(e.created_at).toLocaleString("en")} · ${e.status.replaceAll("_", " ")}${e.test ? " · Test" : ""}</p>
        <p>${e.reviewed ? "Reviewed" : "Unreviewed"}${e.favorite ? " · Favorite" : ""}${e.protected ? " · Protected" : ""}</p>
        ${e.thumbnail_ids.length ? E`<a aria-label=${`Open ${e.label} frames`} href=${I(`/event/${e.id}`)} style="display:flex;gap:4px">
          ${e.thumbnail_ids.map((t) => E`<ha-cem-frame-thumb .api=${this.api} .path=${`events/${e.id}/frames/${t}?thumb=1&format=json`}></ha-cem-frame-thumb>`)}
        </a>` : ""}
      </article>`) : E`<p>No events in this view.</p>` : this._error ? "" : E`<p role="status">Loading events…</p>`}
      ${this._next ? E`<button ?disabled=${this._loading} @click=${() => void this.load(this._next)}>${L("chevron-down")}Show more events</button>` : ""}`;
		let t = this._event;
		if (!t) return E`<h2>Event details</h2>${e}${this._error ? "" : E`<p role="status">Loading event…</p>`}`;
		let n = t.frames.find((e) => e.id === this._selected);
		return E`<h2>${t.label}</h2><p>${t.name} · ${new Date(t.created_at).toLocaleString("en")} · ${t.status.replaceAll("_", " ")}${t.test ? " · Test" : ""}</p>
      <a href=${I(t.rule_id ? `/events/${t.rule_id}` : "/events")}>Open event archive</a>
      ${e}${this._jpeg && n ? E`<img style="display:block;max-width:100%;max-height:70vh;margin-block:16px" src=${this._jpeg} alt=${`Saved frame ${n.sequence}`}> ` : t.status === "capturing" ? E`<p role="status">Capturing event frames…</p>` : t.frames.length ? "" : E`<p>No verified frames were saved.</p>`}
      <div class="buttons">${t.frames.map((e) => E`<button aria-pressed=${String(e.id === this._selected)} @click=${() => void this.choose(e)}>${L("image-outline")}
        ${t.cameras.find((t) => t.id === e.camera_id)?.name ?? "Camera"} · Frame ${e.sequence}</button>`)}</div>
      ${t.cameras.map((e) => E`<article class="card"><h3>${e.name}</h3>
        <p>${t.frames.filter((t) => t.camera_id === e.id).length} / ${e.requested} planned frames saved.</p>
        ${e.errors.length ? E`<p>${e.errors.map((e) => e.replaceAll("_", " ")).join(", ")}</p>` : ""}
        <button @click=${() => Pe(this, e.live_entity)}>${L("video-outline")}Open Live View</button>
      </article>`)}
      ${mt(`${t.id}:${t.metadata.revision}:${this._annotationKey}`, this.annotationForm(t.metadata))}
      <h3>Notification attempts</h3>${t.attempts.length ? E`<ul>${t.attempts.map((e) => E`<li>${e.channel} · ${e.outcome.replaceAll("_", " ")}</li>`)}</ul>` : E`<p>No delivery attempts recorded.</p>`}`;
	}
};
customElements.get("ha-cem-event-view") || customElements.define("ha-cem-event-view", gt);
// src/storage-view.ts
function Y(e) {
	let t = [
		[1024 ** 3, "GiB"],
		[1024 ** 2, "MiB"],
		[1024, "KiB"],
		[1, "B"]
	], [n, r] = t.find(([t]) => e >= t) ?? t[3];
	return `${(e / n).toLocaleString("en", { maximumFractionDigits: 2 })} ${r}`;
}
var _t = class extends N {
	constructor(...e) {
		super(...e), this.discoveredCameras = [], this._image = "", this._busy = !1, this._error = "", this._message = "", this._cameras = [];
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			_status: { state: !0 },
			_preview: { state: !0 },
			_legacy: { state: !0 },
			_image: { state: !0 },
			_busy: { state: !0 },
			_error: { state: !0 },
			_message: { state: !0 },
			_cameras: { state: !0 },
			discoveredCameras: { attribute: !1 }
		};
	}
	static {
		this.styles = P;
	}
	get cameras() {
		let e = new Map(this._cameras.map((e) => [e.id, e]));
		for (let t of this.discoveredCameras) e.set(t.id, t);
		return Array.from(e.values()).sort((e, t) => e.name.localeCompare(t.name, "en"));
	}
	updated(e) {
		e.has("api") && this.refresh();
	}
	async refresh() {
		await this.perform(async () => {
			let [e, t] = await Promise.all([this.api("archive"), this.api("event_choices")]);
			this._status = e, this._cameras = t.cameras;
		});
	}
	async perform(e) {
		if (!this._busy) {
			this._busy = !0, this._error = "", this._message = "";
			try {
				await e();
			} catch {
				this._error = "The archive request failed. Refresh storage or create a fresh preview and retry.";
			} finally {
				this._busy = !1;
			}
		}
	}
	save(e) {
		e.preventDefault();
		let t = this._status;
		if (!t) return;
		let n = new FormData(e.target), r = n.has("automatic"), i = r ? window.confirm("Enable daily deletion of eligible managed events at 03:30 Home Assistant time? Protected events and original legacy files are excluded.") : !1;
		if (r && !i) return;
		let a = { ...t.values.camera_days };
		for (let e of this.cameras) {
			let t = Number(n.get(`camera_${e.id}`));
			t ? a[e.id] = t : delete a[e.id];
		}
		this.perform(async () => {
			this._status = await this.api("archive", "POST", {
				revision: t.revision,
				confirmed: i,
				values: {
					retention_days: Number(n.get("retention_days")),
					quota_mb: Number(n.get("quota_mb")),
					min_free_mb: Number(n.get("min_free_mb")),
					automatic: r,
					camera_days: a
				}
			}), this._preview = void 0, this._message = "Archive policy saved.";
		});
	}
	cleanup(e) {
		let t = this._preview?.token;
		(e !== "execute" || t && window.confirm("Permanently remove eligible indexed events and their managed JPEGs from this preview?")) && (e !== "retry" || window.confirm("Retry the previously confirmed cleanup journal?")) && this.perform(async () => {
			if (e === "preview") this._preview = await this.api("retention", "POST", { operation: e });
			else {
				let n = await this.api("retention", "POST", {
					operation: e,
					confirmed: !0,
					...e === "execute" ? { token: t } : {}
				});
				this._preview = void 0, this._status = await this.api("archive");
				let r = n.run?.outcomes.removed?.events ?? 0;
				this._message = e === "execute" ? `Cleanup removed ${r} event(s). See the audit below.` : "Recovery checked the existing journal.";
			}
		});
	}
	legacy(e) {
		e.preventDefault();
		let t = new FormData(e.target).get("root");
		this.perform(async () => {
			this._image = "", this._legacy = await this.api(`legacy?root=${encodeURIComponent(String(t))}`);
		});
	}
	showLegacy(e) {
		let t = this._legacy?.token;
		t && this.perform(async () => {
			let n = await this.api(`legacy/${t}/${e}?format=json`);
			this._image = `data:image/jpeg;base64,${n.jpeg}`;
		});
	}
	render() {
		let e = this._status, t = e?.values, n = this._busy, r = this.cameras;
		return E`<h2>Storage and Retention</h2>
      <button ?disabled=${n} @click=${() => void this.refresh()}>${L("refresh")}Refresh storage</button>
      ${this._error ? E`<p class="notice error" role="alert">${this._error}</p>` : ""}
      ${this._message ? E`<p class="notice" role="status">${this._message}</p>` : ""}
      ${e && t ? E`<section><h3>Private managed archive</h3>
        <p>${e.events} events · ${e.frames} frames · ${Y(e.used_bytes)} indexed · ${Y(e.free_bytes)} free of ${Y(e.total_bytes)}</p>
        ${e.low_space || e.quota_reached ? E`<p role="alert">New frames may be blocked by the space reserve or quota.</p>` : ""}
        <form @submit=${this.save}>
          <div class="grid">
            <label class="field">Fallback retention days<input name="retention_days" type="number" min="1" max="3650" required .value=${String(t.retention_days)}></label>
            <label class="field">Global quota (MiB)<input name="quota_mb" type="number" min="1" max="1000000" required .value=${String(t.quota_mb)}></label>
            <label class="field">Minimum free space (MiB)<input name="min_free_mb" type="number" min="0" max="100000" required .value=${String(t.min_free_mb)}></label>
          </div>
          <label class="check"><input name="automatic" type="checkbox" .checked=${t.automatic}>Run eligible cleanup daily at 03:30</label>
          ${r.length ? E`<details><summary>Per-camera retention</summary>
            <p>Zero inherits the profile or fallback. A grouped event uses the longest camera period unless it has an event override.</p>
            ${r.map((e) => E`<label class="field">${e.name} retention days
              <input name=${`camera_${e.id}`} type="number" min="0" max="3650" .value=${String(t.camera_days[e.id] ?? 0)}></label>`)}
          </details>` : ""}
          <button ?disabled=${n} type="submit">${L("content-save-outline")}Save archive policy</button>
        </form></section>` : ""}
      <section><h3>Retention preview</h3><button ?disabled=${n} @click=${() => this.cleanup("preview")}>${L("eye-outline")}Preview cleanup</button>
        ${this._preview ? E`<p role="status">${this._preview.candidates.length} eligible event(s) · ${Y(this._preview.candidates.reduce((e, t) => e + t.bytes, 0))}</p>
          ${this._preview.more ? E`<p>This batch shows the first 100 eligible events.</p>` : ""}
          <ul>${this._preview.candidates.map((e) => E`<li><a href=${I(`/event/${e.id}`)}>${e.label}</a> · ${new Date(e.created_at).toLocaleString("en")} · ${e.files} frames</li>`)}</ul>
          <button ?disabled=${n || !this._preview.candidates.length} @click=${() => this.cleanup("execute")}>${L("delete-sweep-outline")}Clean up previewed events</button>` : ""}
        ${e?.runs.some((e) => !e.finished_at) ? E`<button ?disabled=${n} @click=${() => this.cleanup("retry")}>${L("restart")}Retry pending cleanup</button>` : ""}
        ${e?.runs.length ? E`<h4>Recent cleanup runs</h4>
          <ul>${e.runs.map((e) => E`<li>${new Date(e.created_at).toLocaleString("en")} · ${Object.entries(e.outcomes).map(([e, t]) => `${e.replaceAll("_", " ")}: ${t.events} events, ${t.files} frames, ${Y(t.bytes)}`).join(" · ") || "No eligible events"}</li>`)}</ul>` : ""}
      </section>
      <section><h3>Read-only legacy preview</h3><p>Preview archived snapshot files from the Home Assistant local media area.</p>
        <form class="row" @submit=${this.legacy}><label class="field">Legacy root<select name="root"><option value="local">Local media</option><option value="camera_events">Local media / camera_events</option></select></label>
          <button ?disabled=${n} type="submit">${L("folder-image")}Preview legacy files</button></form>
        ${this._image ? E`<img src=${this._image} alt="Read-only legacy frame" style="max-width:100%">` : ""}
        ${this._legacy ? E`${this._legacy.truncated ? E`<p>Preview limit reached.</p>` : ""}
          ${this._legacy.groups.length ? this._legacy.groups.map((e) => E`<article class="card"><h4>${e.name}</h4>
            <p>${e.local_timestamp.replace("T", " ")} · Unknown detection · ${e.frames.length}/3 frames${e.duplicates ? ` · ${e.duplicates} duplicates skipped` : ""}</p>
            <div class="buttons">${e.frames.map((e) => E`<button ?disabled=${n} @click=${() => this.showLegacy(e.id)}>${L("image-outline")}Preview frame ${e.sequence}</button>`)}</div></article>`) : E`<p>No matching legacy files.</p>`}` : ""}
      </section>`;
	}
};
customElements.get("ha-cem-storage-view") || customElements.define("ha-cem-storage-view", _t);
// src/pause-view.ts
var vt = [
	15,
	30,
	60,
	120,
	240,
	480,
	720,
	1440
], yt = class extends N {
	constructor(...e) {
		super(...e), this.generation = 0, this.hours = 4, this._time = Date.now(), this._selected = "global:", this._channel = "both", this._minutes = 240, this._error = "", this._busy = !1, this.clockOffset = 0, this.request = 0, this.expiredRefresh = !1;
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			catalog: { attribute: !1 },
			target: { attribute: !1 },
			hours: { type: Number },
			generation: { type: Number },
			_rows: { state: !0 },
			_time: { state: !0 },
			_selected: { state: !0 },
			_channel: { state: !0 },
			_minutes: { state: !0 },
			_error: { state: !0 },
			_busy: { state: !0 }
		};
	}
	static {
		this.styles = P;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = setInterval(() => {
			this._time = Date.now() + this.clockOffset, !this.expiredRefresh && this._rows?.pauses.some((e) => e.expires_at && Date.parse(e.expires_at) <= this._time) && (this.expiredRefresh = !0, this.load());
		}, 1e3);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearInterval(this.timer);
	}
	updated(e) {
		e.has("hours") && (this._minutes = this.hours * 60), e.has("target") && (this._selected = this.target ? `${this.target.scope}:${this.target.id}` : "global:"), (e.has("generation") || !this._rows && e.has("api")) && this.load();
	}
	async load() {
		let e = ++this.request;
		try {
			let t = await this.api("pauses");
			if (e !== this.request || !this.isConnected) return;
			this._rows = t, this.clockOffset = Date.parse(t.now) - Date.now(), this._time = Date.now() + this.clockOffset, this._error = "", t.options.some((e) => `${e.scope}:${e.id}` === this._selected) || (this._selected = "global:");
		} catch {
			e === this.request && (this._error = "Pause state could not load. Refresh to retry.");
		} finally {
			this.expiredRefresh = !1;
		}
	}
	async change(e, t) {
		let n = this._rows?.options.find((e) => `${e.scope}:${e.id}` === this._selected);
		if (!n || this._busy) return;
		if (e !== "resume" && (!Number.isInteger(this._minutes) || this._minutes < 1 || this._minutes > 10080)) {
			this._error = "Duration must be between 1 and 10,080 minutes.";
			return;
		}
		let r = t ? this.label(t.scope, t.scope_id) : n.label, i = t?.channel ?? this._channel, a = i === "capture" ? "event capture" : i === "both" ? "push and email" : i;
		if (window.confirm(`${e === "disable" ? "Disable indefinitely" : e === "extend" ? "Change expiry from now" : e === "resume" ? "Resume this pause" : "Pause"}: ${r} · ${a}?`)) {
			this._busy = !0;
			try {
				let r = t?.id ?? crypto.randomUUID().replaceAll("-", "");
				await this.api("pauses", "POST", {
					operation: e,
					id: r,
					revision: t?.revision ?? 0,
					scope: n.scope,
					scope_id: n.id,
					channel: i,
					minutes: this._minutes,
					confirmed: !0
				}), await this.load();
			} catch {
				this._error = "Pause change failed. The scope or revision may have changed.";
			} finally {
				this._busy = !1;
			}
		}
	}
	label(e, t) {
		return this._rows?.options.find((n) => n.scope === e && n.id === t)?.label ?? t;
	}
	remaining(e) {
		if (!e.expires_at) return "Disabled indefinitely";
		let t = Math.max(0, Math.ceil((Date.parse(e.expires_at) - this._time) / 1e3)), n = [
			Math.floor(t / 3600),
			Math.floor(t % 3600 / 60),
			t % 60
		].map((e) => String(e).padStart(2, "0")).join(":");
		return t ? `Paused · ${n} remaining · resumes ${new Date(e.expires_at).toLocaleString("en")}` : "Expired";
	}
	render() {
		let e = this._rows?.options.find((e) => `${e.scope}:${e.id}` === this._selected), t = this.catalog?.entities.find((t) => t.id === e?.id), n = t?.device_id ? this.catalog.entities.filter((e) => e.device_id === t.device_id) : [], r = n.find((e) => e.attributes.device_class === "motion"), i = n.find((e) => e.attributes.device_class === "battery");
		return E`<h2>Security Pause Timers</h2>
      <p>Notification pauses keep detection, capture and event storage running. Each applicable pause is enforced independently.</p>
      ${this._error ? E`<p class="notice error" role="alert">${this._error}</p>` : ""}
      ${this._rows ? E`<section><div class="grid">
        <label class="field">Pause scope<select @change=${(e) => {
			this._selected = e.target.value;
		}}>
          ${this._rows.options.map((e) => E`<option value=${`${e.scope}:${e.id}`} .selected=${this._selected === `${e.scope}:${e.id}`}>${e.scope} · ${e.label}</option>`)}</select></label>
        <label class="field">Channels<select @change=${(e) => {
			this._channel = e.target.value;
		}}>
          ${[
			["both", "Push and email"],
			["push", "Push only"],
			["email", "Email only"],
			["health", "Technical health alerts"],
			["capture", "Advanced: pause event capture"]
		].map(([e, t]) => E`<option value=${e} .selected=${this._channel === e}>${t}</option>`)}</select></label>
        <label class="field">Duration preset<select @change=${(e) => {
			e.target.value && (this._minutes = Number(e.target.value));
		}}>
          <option value="" .selected=${!vt.includes(this._minutes)}>Custom duration</option>
          ${vt.map((e) => E`<option value=${e} .selected=${this._minutes === e}>${e < 60 ? `${e} minutes` : `${e / 60} hours`}</option>`)}</select></label>
        <label class="field">Duration (minutes)<input type="number" min="1" max="10080" .value=${String(this._minutes)} @change=${(e) => {
			this._minutes = Number(e.target.value);
		}}></label>
        </div>${t ? E`<p>State: ${t.state ?? "Unavailable"} · Motion: ${r?.state ?? "Not provided"} · Battery: ${i?.state ?? "Not provided"}</p>` : ""}
        <div class="buttons"><button ?disabled=${this._busy} @click=${() => void this.change("pause")}>${L("pause")}Pause</button>
          <button ?disabled=${this._busy} @click=${() => void this.change("disable")}>${L("pause-octagon-outline")}Disable indefinitely</button></div>
      </section>
      <h3>Active pauses</h3>${this._rows.pauses.length ? this._rows.pauses.map((e) => E`<article class="card">
        <h4>${e.scope} · ${this.label(e.scope, e.scope_id)}</h4><p>${e.channel} · ${this.remaining(e)}</p>
        <div class="buttons"><button ?disabled=${this._busy || !e.expires_at} @click=${() => void this.change("extend", e)}>${L("timer-edit-outline")}Change duration from now</button>
        <button ?disabled=${this._busy} @click=${() => void this.change("resume", e)}>${L("play")}Resume now</button></div>
      </article>`) : E`<p>Notifications ON · No active pause</p>`}` : E`<p role="status">Loading pauses…</p>`}`;
	}
};
customElements.get("ha-cem-pause-view") || customElements.define("ha-cem-pause-view", yt);
// src/health-view.ts
var X = (e) => e ? new Date(e).toLocaleString("en") : "No report", bt = class extends N {
	constructor(...e) {
		super(...e), this.recipients = [], this.generation = 0, this._site = new URLSearchParams(location.search).get("site") ?? "", this._error = "", this._message = "", this._busy = !1, this.loadSequence = 0;
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			recipients: { attribute: !1 },
			generation: { type: Number },
			_data: { state: !0 },
			_site: { state: !0 },
			_error: { state: !0 },
			_message: { state: !0 },
			_busy: { state: !0 }
		};
	}
	static {
		this.styles = P;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = setInterval(() => void this.load(), 3e4);
	}
	disconnectedCallback() {
		clearInterval(this.timer), super.disconnectedCallback();
	}
	updated(e) {
		(e.has("api") || e.has("_site") || e.has("generation")) && this.load();
	}
	async load() {
		let e = this._site, t = ++this.loadSequence;
		try {
			let n = await this.api(`health?site=${encodeURIComponent(e)}`);
			if (!this.isConnected || t !== this.loadSequence) return;
			this._data = n, this._error = "";
		} catch {
			this.isConnected && t === this.loadSequence && (this._error = "Health status could not load.");
		}
	}
	async test(e, t) {
		if (e.preventDefault(), this._busy || !window.confirm("Send a technical health test to the selected destination?")) return;
		let n = new FormData(e.currentTarget).get("recipient");
		this._busy = !0, this._message = "";
		try {
			let e = await this.api("health", "POST", {
				rule_id: t,
				recipient: n,
				confirmed: !0
			});
			this._message = e.submitted ? "Home Assistant accepted the test request." : "No health test was submitted.";
		} catch {
			this._message = "The health test could not be submitted.";
		} finally {
			this._busy = !1;
		}
	}
	telemetry(e, t) {
		return e ? E`${t ? t[+!!e.value] : `${e.value}${e.unit ? ` ${e.unit}` : ""}`}
      · ${X(e.reported_at)}${e.stale ? " · Stale" : ""}` : "No report";
	}
	camera(e) {
		let t = e.limit ?? 0, n = e.requests ?? 0, r = Math.ceil(t * (e.request_warning_percent ?? 80) / 100);
		return E`<dl>
      <dt>Power and connection</dt><dd>${e.power} · ${e.connection?.replaceAll("_", " ")}</dd>
      <dt>Sleep signal</dt><dd>${this.telemetry(e.sleep, ["Awake", "Sleeping"])}</dd>
      <dt>Battery</dt><dd>${this.telemetry(e.battery)}${e.battery?.level && !e.battery.stale ? ` · ${e.battery.level}` : ""}</dd>
      ${e.battery_change_per_day === void 0 ? "" : E`<dt>Battery trend</dt><dd>${e.battery_change_per_day} percentage points/day across ${e.battery_samples} samples</dd>`}
      ${e.battery_gain_per_day === void 0 ? "" : E`<dt>Estimated daily recharge</dt><dd>${e.battery_gain_per_day} percentage points/day from observed increases</dd>`}
      <dt>Charging</dt><dd>${this.telemetry(e.charging, ["Discharging or idle", "Charging"])}</dd>
      <dt>Solar</dt><dd>${this.telemetry(e.solar)}</dd>
      <dt>HA-CEM capture requests in the past hour</dt><dd>${n}${t ? ` / ${t}` : " · No configured limit"}
        ${t && n >= t ? " · Budget exhausted" : t && n >= r ? " · Near budget" : ""}</dd>
    </dl>${e.battery_history?.length ? E`<details><summary>Recent battery reports</summary><ul>${e.battery_history.map((e) => E`<li>${(/* @__PURE__ */ new Date(e.at * 1e3)).toLocaleString("en")} · ${e.percent}%</li>`)}</ul></details>` : ""}`;
	}
	render() {
		let e = this._data;
		return E`<h2>Health</h2>
      <p>Channel status uses HA availability. Host and provider sensors report their own connectivity.</p>
      <div class="row"><label class="field">Site<select @change=${(e) => {
			this._site = e.target.value;
		}}>
        <option value="">All sites</option>
        ${[.../* @__PURE__ */ new Set([...e?.sites ?? [], this._site])].filter(Boolean).map((e) => E`<option value=${e} .selected=${e === this._site}>${e}</option>`)}
      </select></label><button @click=${() => void this.load()}>${L("refresh")}Refresh health</button><a href=${I("/pauses")}>Mute health alerts in Pause Timers</a></div>
      ${this._error ? E`<p role="alert">${this._error}</p>` : e ? "" : E`<p role="status">Loading health…</p>`}
      ${this._message ? E`<p role="status">${this._message}</p>` : ""}
      ${e?.limited ? E`<p role="alert">The configured monitoring limit has been reached.</p>` : ""}
      ${e?.rows.length === 0 ? E`<p>No monitored entities for this selection. Enable passive health in a committed profile.</p>` : ""}
      ${e?.rows.map((e) => E`<article class="card">
        <h3>${e.name}</h3>
        <p>${e.kind} · <strong>${e.status}</strong> · ${e.profile}${e.site ? ` · ${e.site}` : ""}
          ${e.muted ? " · Alerts muted" : e.quiet ? " · Quiet hours" : ""}</p>
        <p>Last HA report ${X(e.reported_at)} · Last available ${X(e.last_good)}</p>
        <p>${e.reason}</p>
        ${e.offline_since === null ? "" : E`<p>Unavailable since ${(/* @__PURE__ */ new Date(e.offline_since * 1e3)).toLocaleString("en")}</p>`}
        ${e.kind === "channel" ? this.camera(e) : ""}
      </article>`)}
      ${e?.incidents.length ? E`<section><h3>Recent incidents</h3><ul>${e.incidents.map((t) => E`<li>
        ${e.rows.find((e) => e.key === t.track)?.name} · ${X(t.opened_at)}
        · ${t.recovered_at ? `Recovered ${X(t.recovered_at)}` : "Open"}
      </li>`)}</ul></section>` : ""}
      ${e?.targets.length ? E`<section><h3>Test a health notification</h3>${e.targets.map((e) => E`
        <form class="row" @submit=${(t) => void this.test(t, e.id)}>
          <label class="field">${e.name}<select name="recipient" required>
            ${e.recipients.map((e) => E`<option value=${e}>${this.recipients.find((t) => t.id === e)?.name ?? "Configured destination"}</option>`)}
          </select></label><button type="submit" ?disabled=${this._busy}>${L("send-outline")}Send health test</button>
        </form>`)}</section>` : ""}`;
	}
};
customElements.get("ha-cem-health-view") || customElements.define("ha-cem-health-view", bt);
// src/recipient-view.ts
var xt = [
	[
		"mobile",
		"Mobile push",
		"cellphone"
	],
	[
		"email",
		"Email",
		"email-outline"
	],
	[
		"other",
		"Other notifications",
		"bell-outline"
	]
];
function St(e) {
	return e.kind === "mobile_app_action" ? "mobile" : R(e) === "email" ? "email" : "other";
}
var Ct = class extends N {
	constructor(...e) {
		super(...e), this.standalone = !1, this._query = "", this._showIds = !1;
	}
	static {
		this.properties = {
			catalog: { attribute: !1 },
			standalone: { type: Boolean },
			_query: { state: !0 },
			_showIds: { state: !0 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; container-type: inline-size; }
    .tools { display: flex; flex-wrap: wrap; align-items: end; gap: 8px 18px; margin-block: 12px; }
    .tools .field { flex: 1 1 210px; margin: 0; max-width: 460px; }
    .tools .check { align-items: center; margin: 0; min-height: 44px; }
    .tools .check input { margin-top: 0; }
    .destinations { display: grid; gap: 10px; align-items: start; }
    .group { padding: 14px; margin: 0; }
    .group h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; }
    .group h3 :is(ha-icon,.app-icon) { --mdc-icon-size: 19px; color: var(--primary-color, #007fa8); }
    .group p, .secondary p { margin: 8px 0 0; }
    .rows { list-style: none; padding: 0; margin: 0; }
    .rows li { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; justify-content: space-between;
      padding-block: 9px; overflow-wrap: anywhere; }
    .rows li + li { border-top: 1px solid var(--divider-color, #ddd); }
    .rows li > span { flex: 1 1 145px; min-width: 0; }
    .rows small { display: block; margin-top: 2px; }
    .rows button { font-size: 13px; }
    .secondary { border: 1px solid var(--divider-color, #ddd); border-radius: 8px; margin-block: 10px; padding: 7px 12px; }
    .secondary summary { display: flex; align-items: center; gap: 6px; min-height: 32px; }
    .secondary summary :is(ha-icon,.app-icon) { --mdc-icon-size: 16px; }
    .secondary[open] summary :is(ha-icon,.app-icon) { transform: rotate(90deg); }
    .secondary p { margin-bottom: 5px; }
    .integration-link { margin-block: 14px; }
    @container (min-width: 720px) { .destinations { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  `];
	}
	reference(e) {
		return e.id.startsWith("action:") ? e.id.slice(7) : this.catalog.entities.find((t) => t.id === e.id)?.entity_id ?? e.id;
	}
	empty(e) {
		return e === "mobile" ? "No Companion App push destination is available." : e === "email" ? this.standalone ? "Set up SMTP in the App’s Configuration tab." : "Set up a TLS-enabled SMTP recipient in Home Assistant." : "No other supported notification destinations.";
	}
	destination(e) {
		let t = z(e);
		return E`<li><span><strong>${t}</strong>${this._showIds ? E`<small><code>${this.reference(e)}</code></small>` : ""}</span>
      <button type="button" aria-label=${`Use ${t} in a profile`} @click=${() => this.dispatchEvent(new CustomEvent("recipient-select", {
			detail: e.id,
			bubbles: !0,
			composed: !0
		}))}>${L("playlist-plus")}Use in profile</button></li>`;
	}
	render() {
		let e = this._query.trim().toLowerCase(), t = (t) => t.toLowerCase().includes(e), n = this.catalog.recipients.filter((n) => !e || t(`${z(n)} ${this.reference(n)}`)).sort((e, t) => z(e).localeCompare(z(t))), r = n.filter((e) => !e.usable), i = this.catalog.mobile_devices.filter((e) => t(`${e.name} ${e.manufacturer} ${e.model}`)).sort((e, t) => e.name.localeCompare(t.name)), a = xt.map(([e, t, r]) => ({
			key: e,
			title: t,
			symbol: r,
			available: n.filter((t) => t.usable && St(t) === e)
		})).filter(({ available: t }) => !e || t.length);
		return E`<h2>Notification Recipients</h2>
      <div class="tools"><label class="field">Search recipients<input type="search" .value=${this._query}
        @input=${(e) => {
			this._query = e.target.value;
		}}></label>
        <label class="check"><input type="checkbox" .checked=${this._showIds}
          @change=${(e) => {
			this._showIds = e.target.checked;
		}}>Show identifiers</label></div>
      ${e && !n.length && !i.length ? E`<p role="status">No recipients or registered devices match the search.</p>` : ""}
      <div class="destinations">${a.map(({ key: e, title: t, symbol: n, available: r }) => E`
        <section class="group" aria-labelledby=${e}><h3 id=${e}>${L(n)}${t}</h3>
          ${r.length ? E`<ul class="rows" role="list">${J(r, (e) => e.id, (e) => this.destination(e))}</ul>` : E`<p class="muted">${this.empty(e)}</p>`}</section>`)}</div>
      ${r.length ? E`<details class="secondary"><summary>${L("chevron-right")}Unavailable destinations (${r.length})</summary>
        <ul class="rows" role="list">${r.map((e) => E`<li><span><strong>${z(e)}</strong>
          <small>${xt.find(([t]) => t === St(e))?.[1]}${e.kind === "email_action" ? " · Requires a configured SMTP recipient" : ""}</small>${this._showIds ? E`<small><code>${this.reference(e)}</code></small>` : ""}</span></li>`)}</ul></details>` : ""}
      ${i.length ? E`<details class="secondary"><summary>${L("chevron-right")}Registered Companion devices (${i.length})</summary>
        <p class="muted">Confirm device mappings in the profile Wizard.</p><ul class="rows" role="list">${i.map((e) => E`<li><span><strong>${e.name}</strong>${e.manufacturer || e.model ? E`<small>${[e.manufacturer, e.model].filter(Boolean).join(" ")}</small>` : ""}</span></li>`)}</ul></details>` : ""}
      <p class="integration-link"><a href="/config/integrations" target=${this.standalone ? "_top" : "_self"}>Manage Home Assistant integrations</a></p>`;
	}
};
customElements.get("ha-cem-recipient-view") || customElements.define("ha-cem-recipient-view", Ct);
// src/http-snapshot-tester.ts
var wt = 32, Z = {
	invalid_jpeg: "The endpoint did not return a valid JPEG.",
	image_dimensions: "The JPEG exceeds the supported dimensions.",
	http_snapshot_auth_failed: "The camera rejected the login or lacks snapshot permission.",
	http_snapshot_timeout: "The snapshot request timed out.",
	http_snapshot_connection_failed: "Connection failed. Check the IP, port and TLS certificate.",
	http_snapshot_unsupported: "The snapshot path or channel is unavailable.",
	http_snapshot_response: "Unexpected HTTP response.",
	http_snapshot_too_large: "The image exceeds the size limit.",
	http_snapshot_busy: "Another snapshot test is running.",
	invalid_snapshot_url: "Enter a complete HTTP or HTTPS URL with a private IPv4 address. Use the sign-in fields for credentials. Basic authentication requires HTTPS.",
	http_source_in_use: "Disable the operating rule using this source before editing it.",
	http_source_limit: "The saved snapshot source limit was reached.",
	preview_capture_paused: "Capture is paused.",
	preview_power_policy: "The saved camera policy does not allow this test.",
	preview_reference_changed: "The camera reference changed. Refresh discovery.",
	entity_unavailable: "The camera entity is unavailable.",
	request_budget: "The camera request budget was reached.",
	storage_failed: "The source could not be saved.",
	http_source_mapping_changed: "The Home Assistant address or channel changed. Reload the camera list.",
	http_source_mapping_missing: "The address or channel could not be found in Home Assistant.",
	http_source_signin_missing: "Enter the camera or recorder sign-in.",
	http_snapshot_auth_skipped: "Skipped after this device rejected the sign-in.",
	rtsp_snapshot_timeout: "Home Assistant timed out reading the configured stream.",
	rtsp_snapshot_unavailable: "Home Assistant could not read the configured stream.",
	request_failed: "The test request failed. Check the address and the Home Assistant session."
};
function Tt(e) {
	if (!["saved", "verified"].includes(e.result)) return Z[e.result] ?? "Snapshot test failed.";
	let t = `${B(e.protocol)} ${e.result} · ${e.elapsed_ms} ms${e.recorder_frame ? " · recorder frame" : ""}`;
	return e.http_result ? `${t} · HTTP: ${Z[e.http_result] ?? "Test failed."}` : e.rtsp_result && e.rtsp_result !== "verified" ? `${t} · RTSP: ${Z[e.rtsp_result] ?? "Test failed."}` : t;
}
function Et(e, t) {
	return E`<label class="check"><input type="checkbox" .checked=${e}
    @change=${(e) => t(e.target.checked)}>
    Save the verified source and sign-in for each camera</label>`;
}
function Dt() {
	return E`<label class="check"><input name="rtsp" type="checkbox">
    Verify RTSP fallback for cameras configured with an RTSP stream in Home Assistant</label>`;
}
var Ot = class extends N {
	constructor(...e) {
		super(...e), this.cameras = [], this.sources = [], this.showManual = !1, this.candidates = [], this._mappings = [{
			camera: "",
			channel: 1
		}], this._scheme = "http", this._auth = "digest", this._port = 80, this._format = "channel", this._candidateId = "", this._candidateProgress = "", this._saveSource = !0, this._busy = !1, this._results = [], this._error = "";
	}
	static {
		this.properties = {
			cameras: { attribute: !1 },
			sources: { attribute: !1 },
			api: { attribute: !1 },
			showManual: { type: Boolean },
			selectedCamera: { attribute: !1 },
			hint: { attribute: !1 },
			candidates: { attribute: !1 },
			_mappings: { state: !0 },
			_scheme: { state: !0 },
			_auth: { state: !0 },
			_port: { state: !0 },
			_busy: { state: !0 },
			_results: { state: !0 },
			_error: { state: !0 },
			_format: { state: !0 },
			_saveSource: { state: !0 },
			_candidateId: { state: !0 },
			_candidateProgress: { state: !0 },
			_savedTest: { state: !0 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; }
    summary { font-weight: 650; }
    details { margin-block: 12px; }
    form { margin-top: 12px; }
    .mapping { display: grid; grid-template-columns: minmax(0, 1fr) 8rem auto; align-items: end; gap: 8px; }
    .mapping .field { margin-block: 5px 0; }
    .camera-settings { margin: 0 0 12px; }
    .result { margin-block: 5px 12px; }
    .result img { width: 76px; height: 48px; object-fit: contain; border-radius: 4px; background: var(--secondary-background-color, #eee); }
    progress { width: min(100%, 220px); accent-color: var(--primary-color, #007fa8); }
    .saved { justify-content: space-between; overflow-wrap: anywhere; }
    @media (max-width: 500px) { .mapping { grid-template-columns: minmax(0, 1fr) auto; } .mapping label:first-child { grid-column: 1 / -1; } }
  `];
	}
	willUpdate(e) {
		e.has("candidates") && this._candidateId && !this.candidates.some((e) => e.id === this._candidateId) && (this._candidateId = "", this._format === "found" && (this._auth = "none")), this.selectedCamera && e.has("selectedCamera") && e.get("selectedCamera")?.id !== this.selectedCamera.id && (this._mappings = [{
			camera: this.selectedCamera.id,
			channel: this.sources[0]?.channel ?? this.hint?.channel ?? 1
		}], this._scheme = this.hint?.scheme ?? "http", this._port = this.hint?.port ?? 80, this._format = this.candidates.length && !this.sources.length ? "found" : !this.hint || this.sources[0]?.manual_origin ? "url" : "channel", this._format === "found" && (this._auth = "none"));
	}
	get _useUrl() {
		return this._format === "url";
	}
	get mappings() {
		return this._useUrl ? this._mappings.slice(0, 1) : this._mappings;
	}
	changeMapping(e, t) {
		this._mappings = this._mappings.map((n, r) => r === e ? {
			...n,
			...t
		} : n), this._results = [];
	}
	setFormat(e) {
		this._format = e, this._auth = e === "found" ? "none" : "digest", this._results = [], this._error = "";
	}
	notify() {
		this.dispatchEvent(new Event("http-sources-changed", {
			bubbles: !0,
			composed: !0
		}));
	}
	async testFound(e, t) {
		let n = this._candidateId ? this.candidates.filter((e) => e.id === this._candidateId) : this.candidates, r = this._candidateId ? t : {
			auth: "none",
			username: "",
			password: ""
		}, i = {
			schema_version: 1,
			result: "http_source_mapping_missing"
		}, a = !1;
		for (let [t, o] of n.entries()) {
			if (!this.isConnected) break;
			if (this._candidateProgress = `Testing URL ${t + 1} of ${n.length}…`, i = await this.api("camera_http_snapshot", "POST", {
				operation: "test_candidate",
				camera: W(e),
				candidate_id: o.id,
				signin: r,
				confirmed_local_mains: !0,
				save_source: this._saveSource
			}), [
				"saved",
				"verified",
				"http_snapshot_busy",
				"http_source_mapping_changed",
				"preview_capture_paused",
				"preview_power_policy",
				"request_budget",
				"http_source_in_use"
			].includes(i.result)) return i;
			a ||= i.result === "http_snapshot_auth_failed";
		}
		return a ? {
			schema_version: 1,
			result: "http_snapshot_auth_failed"
		} : i;
	}
	async run(e) {
		if (this._busy) return;
		let t = new FormData(e), n = this.mappings.map(({ camera: e, channel: t }) => ({
			camera: this.cameras.find((t) => t.id === e),
			channel: t
		}));
		if (this._error = "", n.some((e) => !e.camera) || new Set(n.map((e) => e.camera?.id)).size !== n.length) {
			this._error = "Select a different Home Assistant camera for each row.";
			return;
		}
		let r = {
			auth: this._auth,
			username: String(t.get("username") ?? ""),
			password: String(t.get("password") ?? "")
		}, i = t.has("private-vpn"), a = String(t.get("endpoint") ?? "").trim(), o = e.elements.namedItem("password");
		o && (o.value = ""), this._busy = !0, this._results = [];
		try {
			for (let { camera: o, channel: s } of n) {
				if (!this.isConnected || !o) break;
				try {
					let c = this._useUrl ? {
						operation: "test_url",
						endpoint: a,
						signin: r,
						channel: s,
						confirmed_shared_network: i
					} : {
						operation: "test",
						target: {
							scheme: this._scheme,
							host: String(t.get("host") ?? "").trim(),
							port: this._port,
							...r,
							channel: s,
							confirmed_shared_network: i
						},
						try_recorder_frame: t.has("recorder")
					}, l = this._format === "found" ? await this.testFound(o, r) : await this.api("camera_http_snapshot", "POST", {
						...c,
						camera: W(o),
						confirmed_local_mains: !0,
						try_rtsp: t.has("rtsp"),
						save_source: this._saveSource
					});
					if (this._results = [...this._results, l], this._useUrl && l.result === "saved") {
						let t = e.elements.namedItem("endpoint");
						t && (t.value = "");
					}
					if (n.length > 1 && (l.result === "http_snapshot_auth_failed" || l.http_result === "http_snapshot_auth_failed")) {
						this._error = "Batch stopped after the login was rejected to avoid repeated failed logins.";
						break;
					}
				} catch {
					this._error = "The test request failed. Check the LAN address, port and session, then retry.";
					break;
				}
			}
		} finally {
			this._busy = !1, this._candidateProgress = "", this._results.some((e) => e.result === "saved") && this.notify();
		}
	}
	async testSavedSignin(e, t) {
		if (this._busy || !window.confirm(`Test the saved snapshot for “${t.name}”? Confirm that it is locally connected and always powered.`)) return;
		this._busy = !0;
		let n = {
			id: e.id,
			verifiedAt: e.verified_at
		};
		this._savedTest = n, this._error = "";
		try {
			let r = await this.api("camera_http_snapshot", "POST", {
				operation: "test_saved_signin",
				camera: W(t),
				verified_at: e.verified_at,
				confirmed_local_mains: !0
			});
			this._savedTest = {
				...n,
				result: r
			};
		} catch {
			this._savedTest = {
				...n,
				result: {
					schema_version: 1,
					result: "request_failed"
				}
			};
		} finally {
			this._busy = !1;
		}
	}
	async removeSource(e) {
		if (!this._busy && window.confirm("Remove this verified camera snapshot source?")) {
			this._busy = !0, this._error = "";
			try {
				let { result: t } = await this.api("camera_http_snapshot", "POST", {
					operation: "remove",
					id: e.id
				});
				t === "removed" ? this.notify() : this._error = Z[t] ?? "The saved source could not be removed.";
			} catch {
				this._error = "The saved source could not be removed.";
			} finally {
				this._busy = !1;
			}
		}
	}
	render() {
		let e = this.cameras.filter((e) => e.id.startsWith("registry:") && !e.disabled), t = this._results.length, n = this._results.filter((e) => e.result === "saved").length, r = this._results.filter((e) => e.result === "verified").length, i = this._format === "found", a = this.candidates.find((e) => e.id === this._candidateId)?.origin ?? "", o = E`
      <form @submit=${(e) => {
			e.preventDefault(), this.run(e.currentTarget);
		}}>
        <fieldset class="camera-settings" ?disabled=${this._busy}><legend>${this.selectedCamera ? this.sources.length ? "Edit source or sign-in" : "Snapshot settings" : "Camera or recorder"}</legend>
          <label class="field">Endpoint format<select .value=${this._format} @change=${(e) => this.setFormat(e.target.value)}>
            ${this.candidates.length ? E`<option value="found" .selected=${i}>Discovered URLs</option>` : ""}
            <option value="channel" .selected=${this._format === "channel"}>Dahua address and channel</option>
            <option value="url" .selected=${this._useUrl}>Full HTTP(S) URL</option></select></label>
          ${i ? E`<label class="field">Discovered URL<select .value=${this._candidateId} @change=${(e) => {
			this._candidateId = e.target.value, this._auth = "none";
		}}>
            <option value="">Try all (${this.candidates.length})</option>
            ${this.candidates.map((e, t) => E`<option value=${e.id}>${t + 1}. ${e.label} · ${e.origin}</option>`)}
          </select></label>
          ${a ? "" : E`<p class="muted">Choose one URL to use a camera or recorder sign-in.</p>`}` : ""}
          ${this._useUrl ? E`<label class="field">Snapshot URL
            <input name="endpoint" type="url" required maxlength="2048" autocomplete="off" spellcheck="false">
          </label><p class="muted">Use the camera's private IPv4 address and enter any username and password separately.</p>` : ""}
          <div class="grid">
            ${this._useUrl || i ? "" : E`
            <label class="field">Private IPv4 address<input name="host" required maxlength="15" inputmode="decimal" autocomplete="off" .value=${this.hint?.host ?? ""}></label>
            <label class="field">Protocol<select .value=${this._scheme} @change=${(e) => {
			this._scheme = e.target.value, this._port = this._scheme === "https" ? 443 : 80, this._scheme === "http" && this._auth === "basic" && (this._auth = "digest");
		}}><option value="http">HTTP</option><option value="https">HTTPS</option></select></label>
            <label class="field">Port<input type="number" min="1" max="65535" required .value=${String(this._port)}
              @input=${(e) => this._port = Number(e.target.value)}></label>`}
            ${i && !a ? "" : E`<label class="field">Authentication<select .value=${this._auth} @change=${(e) => this._auth = e.target.value}>
              <option value="digest">Digest</option><option value="none">None</option>
              ${(i ? a.startsWith("https://") : this._useUrl || this._scheme === "https") ? E`<option value="basic">Basic over HTTPS</option>` : ""}</select></label>`}
            ${this._auth === "none" ? "" : E`
              <label class="field">Snapshot user<input name="username" required maxlength="120" autocomplete="off"></label>
              <label class="field">Snapshot password<input name="password" type="password" required maxlength="256" autocomplete="new-password"></label>`}
          </div>
          ${this._useUrl || i ? "" : E`<label class="check"><input name="recorder" type="checkbox">Allow recorder frame fallback when the standard JPEG request fails</label>`}
          ${i ? "" : E`${Dt()}
          <label class="check"><input name="private-vpn" type="checkbox">This shared-range address belongs to my private camera network (100.64.0.0/10)</label>`}
          ${!this.selectedCamera && !this._useUrl ? E`<h3>Camera channels</h3>` : ""}
          ${this.mappings.map((t, n) => {
			let r = this._results[n];
			return E`
              <div class=${this.selectedCamera ? "" : "mapping"}>
                ${this.selectedCamera ? "" : E`<label class="field">Home Assistant camera<select required .value=${t.camera}
                  @change=${(e) => this.changeMapping(n, { camera: e.target.value })}>
                  <option value="" .selected=${!t.camera}>Choose a camera</option>
                  ${e.map((e) => E`<option value=${e.id} .selected=${e.id === t.camera}>${e.name} · ${e.entity_id}</option>`)}</select></label>`}
                ${i ? "" : E`<label class="field">${this._useUrl ? "Channel label" : "Channel"}<input type="number" required min="1" max="256" .value=${String(t.channel)}
                  @input=${(e) => this.changeMapping(n, { channel: Number(e.target.value) })}></label>`}
                ${this.selectedCamera || this._useUrl ? "" : E`<button type="button" aria-label=${`Remove mapping ${n + 1}`} ?disabled=${this._mappings.length === 1}
                  @click=${() => {
				this._mappings = this._mappings.filter((e, t) => t !== n), this._results = [];
			}}>${L("close")}</button>`}
              </div>
              ${r ? E`<div class="row result">
                ${r.jpeg ? E`<img alt="JPEG from the tested channel" src=${`data:image/jpeg;base64,${r.jpeg}`}>` : ""}
                <span>${Tt(r)}</span></div>` : ""}
            `;
		})}
          ${this.selectedCamera || this._useUrl ? "" : E`<p><button type="button" ?disabled=${this._mappings.length >= wt} @click=${() => {
			let e = Math.min(256, this._mappings.at(-1).channel + 1);
			this._mappings = [...this._mappings, {
				camera: "",
				channel: e
			}], this._results = [];
		}}>${L("playlist-plus")}Add camera channel</button></p>`}
          <label class="check"><input type="checkbox" required>${this.selectedCamera ? "This camera is locally connected and always powered." : "These devices are locally connected and always powered."}</label>
          ${Et(this._saveSource, (e) => {
			this._saveSource = e;
		})}
          <button type="submit" class="primary" ?disabled=${!e.length}>${L("camera-outline")}${i ? "Test discovered URLs" : this._useUrl ? "Test URL" : this.selectedCamera ? "Test snapshot" : "Test channels"}${this._saveSource ? " and save" : ""}</button>
        </fieldset>
      </form>
      ${this._busy || t ? E`<div class="row" role="status"><progress aria-label="Snapshot test progress" max=${this.mappings.length} value=${t}></progress>
        <span>${this._candidateProgress || `${t} of ${this.mappings.length} checked · ${r ? `${r} verified` : `${n} saved`}`}</span></div>` : ""}
      ${this._error ? E`<p class="notice error" role="alert">${this._error}</p>` : ""}
      ${i && !this._busy && (this._error || t && !n && !r) ? E`<button type="button" @click=${() => this.setFormat("url")}>Enter URL manually</button>` : ""}
      ${n ? E`<p>Check that the preview shows the intended camera before using the source in a profile.</p>` : ""}`;
		return E`
      ${this.sources.length ? E`<h3>${this.selectedCamera ? "Saved source" : "Saved snapshot sources"}</h3>${this.sources.map((t) => {
			let n = e.find((e) => e.id === t.id && e.state !== null), r = this._savedTest?.id === t.id && this._savedTest.verifiedAt === t.verified_at ? this._savedTest : void 0, i = r?.result;
			return E`
        <article class="entity">
          <div class="row saved">
            <span>${this.selectedCamera ? "" : `${n?.name ?? "Missing camera"} · `}Channel ${t.channel} · ${B(t.protocol)}</span>
            <div class="buttons">
              ${t.protocol !== "rtsp" && n ? E`<button type="button" ?disabled=${this._busy} @click=${() => void this.testSavedSignin(t, n)}>${L("camera-outline")}${t.saved_signin ? "Test saved sign-in" : "Test saved snapshot"}</button>` : ""}
              <button type="button" ?disabled=${this._busy} @click=${() => void this.removeSource(t)}>${L("delete-outline")}Remove source</button>
            </div>
          </div>
          ${t.url ? E`<label class="field">HTTP snapshot URL<input readonly .value=${t.url} @click=${(e) => e.currentTarget.select()}></label>` : ""}
          ${t.manual_origin ? E`<p>Manual URL · ${t.manual_origin}</p>` : ""}
          <p>Last verified · <time datetime=${t.verified_at}>${new Date(t.verified_at).toLocaleString("en")}</time>${t.saved_signin ? " · Sign-in saved" : ""}</p>
          <div class="row result" role="status">${i?.jpeg ? E`<img alt="JPEG from the saved source" src=${`data:image/jpeg;base64,${i.jpeg}`}>` : ""}
            ${i ? Tt(i) : r ? "Testing saved snapshot…" : ""}</div>
        </article>`;
		})}` : ""}
      ${this.selectedCamera ? o : E`<details ?open=${this.showManual}><summary>Manual address or URL</summary>${o}</details>`}`;
	}
};
customElements.define("ha-cem-http-snapshot-tester", Ot);
// src/http-snapshot-discovery.ts
var Q = 40;
function kt(e) {
	return e.disabled ? "Disabled in Home Assistant" : e.id.startsWith("registry:") ? e.state === null ? "No active Home Assistant state" : e.state === "unavailable" || e.state === "unknown" ? "Unavailable in Home Assistant" : e.flags?.includes("orphaned") ? "Orphaned Home Assistant entity" : "" : "Entity registry entry required to save a source";
}
function At(e) {
	return !e.disabled && e.state !== null && e.id.startsWith("registry:");
}
function jt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.saved || !n.endpoint || !n.address) continue;
		let { host: e, port: r, scheme: i } = n.address, a = `${i}://${e}:${r}`, o = t.get(a) ?? {
			address: n.address,
			label: n.device,
			cameras: []
		};
		o.cameras.push(n), t.set(a, o);
	}
	return t;
}
var Mt = class extends N {
	constructor(...e) {
		super(...e), this.cameras = [], this.sources = [], this._auth = {}, this._working = !1, this._saveSource = !0, this._total = 0, this._results = [], this._error = "", this._query = "", this._sourceFilter = "all", this._limit = Q, this._selected = "", this._batchReady = !1, this.cameraApi = async (e, t, n) => {
			let r = await this.api(e, t, n);
			return t === "POST" && "result" in r && (r.result === "saved" || r.result === "removed") ? this.sourceChanges() : t === "POST" && "result" in r && r.result === "http_source_mapping_changed" && this.load(), r;
		};
	}
	static {
		this.properties = {
			api: { attribute: !1 },
			cameras: { attribute: !1 },
			sources: { attribute: !1 },
			_plan: { state: !0 },
			_auth: { state: !0 },
			_working: { state: !0 },
			_results: { state: !0 },
			_total: { state: !0 },
			_error: { state: !0 },
			_saveSource: { state: !0 },
			_query: { state: !0 },
			_sourceFilter: { state: !0 },
			_limit: { state: !0 },
			_selected: { state: !0 },
			_batchReady: { state: !0 }
		};
	}
	static {
		this.styles = [P, o`
    :host { display: block; }
    summary { font-weight: 650; overflow-wrap: anywhere; }
    .filters { display: grid; grid-template-columns: minmax(0, 1fr) minmax(150px, 220px); gap: 12px; align-items: end; margin-top: 12px; }
    .filters .field { margin: 0; }
    .camera-list { list-style: none; margin-block: 12px; padding: 0; }
    .camera { border: 1px solid var(--divider-color, #ddd); border-radius: var(--ha-card-border-radius, 12px);
      background: var(--card-background-color, white); margin-block: 8px; }
    .camera-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(150px, 220px) 160px;
      gap: 12px; align-items: center; padding: 12px 14px; }
    .identity { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .identity > :first-child { flex: none; margin-top: 2px; color: var(--secondary-text-color, #666); }
    .identity h3 { margin: 0; overflow-wrap: anywhere; font-size: 15px; }
    .identity small, .status small { display: block; overflow-wrap: anywhere; margin-block-start: 2px; }
    .status { font-size: 14px; }
    .status .badge { margin: 0; }
    .editor { padding: 0 14px 14px; min-width: 0; }
    .batch { margin-block: 18px; }
    @media (max-width: 620px) {
      .filters { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); }
      .camera-row { grid-template-columns: minmax(0, 1fr) auto; gap: 8px 10px; }
      .identity { grid-column: 1 / -1; }
    }
    @media (max-width: 370px) {
      .filters { grid-template-columns: 1fr; }
      .camera-row button { padding-inline: 9px; }
    }
    .channels { margin-block: 4px 12px; }
    .result img { width: 76px; height: 48px; object-fit: contain; border-radius: 4px; }
    progress { width: min(100%, 220px); accent-color: var(--primary-color, #007fa8); }
  `];
	}
	updated(e) {
		e.has("api") && this.load();
	}
	async load() {
		this._error = "";
		try {
			this._plan = await this.api("camera_http_snapshot");
		} catch {
			this._error = "Could not load camera addresses from Home Assistant.";
		}
	}
	sourceChanges() {
		this.isConnected && (this.dispatchEvent(new Event("http-sources-changed", {
			bubbles: !0,
			composed: !0
		})), this.load());
	}
	auth(e, t) {
		return this._auth[e] ?? (t.cameras[0].saved_signin ? "saved" : "digest");
	}
	async run(e, t) {
		if (this._working) return;
		let n = new FormData(e), r = [...t].flatMap(([e, t]) => {
			let r = {
				auth: this.auth(e, t),
				username: String(n.get(`${e}/username`) ?? ""),
				password: String(n.get(`${e}/password`) ?? "")
			};
			return t.cameras.map((t) => ({
				key: e,
				camera: t,
				signin: r
			}));
		});
		e.querySelectorAll("input[type=\"password\"]").forEach((e) => {
			e.value = "";
		}), this._working = !0, this._error = "", this._total = r.length, this._results = [];
		let i = /* @__PURE__ */ new Set();
		try {
			for (let { key: e, camera: t, signin: a } of r) {
				if (!this.isConnected) break;
				let r = ["digest", "basic"].includes(a.auth) && (!a.username || !a.password), o = {
					schema_version: 1,
					result: r ? "http_source_signin_missing" : "http_snapshot_auth_skipped"
				};
				if (!r && !i.has(e)) {
					try {
						o = await this.api("camera_http_snapshot", "POST", {
							operation: "test_discovered",
							camera: t.camera,
							endpoint: t.endpoint,
							signin: a,
							confirmed_local_mains: !0,
							try_recorder_frame: n.has("recorder"),
							try_rtsp: n.has("rtsp"),
							save_source: this._saveSource
						});
					} catch {
						o = {
							schema_version: 1,
							result: "request_failed"
						};
					}
					(o.result === "http_snapshot_auth_failed" || o.http_result === "http_snapshot_auth_failed") && i.add(e);
				}
				this._results = [...this._results, {
					camera: t,
					result: o
				}];
			}
		} finally {
			this._working = !1, this._results.some(({ result: e }) => e.result === "saved") && this.sourceChanges();
		}
	}
	cameraList() {
		let e = new Map((this._plan?.sources ?? this.sources).map((e) => [e.id, e])), t = new Map((this._plan?.cameras ?? []).map((e) => [e.camera.id, e])), n = this._query.trim().toLowerCase(), r = [...this.cameras].sort((e, t) => e.name.localeCompare(t.name) || e.entity_id.localeCompare(t.entity_id)), i = r.filter((t) => {
			let r = e.has(t.id);
			return this._sourceFilter === "saved" && !r || this._sourceFilter === "unsaved" && (r || !At(t)) ? !1 : `${t.name} ${t.entity_id}`.toLowerCase().includes(n);
		}), a = r.filter((t) => e.has(t.id)).length;
		return E`
      <div class="filters">
        <label class="field">Search cameras<input type="search" placeholder="Name or entity ID" .value=${this._query}
          @input=${(e) => {
			this._query = e.target.value, this._limit = Q;
		}}></label>
        <label class="field">Source status<select aria-label="Filter by snapshot source" .value=${this._sourceFilter}
          @change=${(e) => {
			this._sourceFilter = e.target.value, this._limit = Q;
		}}>
          <option value="all">All cameras</option><option value="saved">Saved source</option><option value="unsaved">Needs setup</option>
        </select></label>
      </div>
      <p class="muted" role="status">${r.length} cameras · ${a} with a saved source${i.length === r.length ? "" : ` · ${i.length} matching`}</p>
      ${i.length ? E`<ul class="camera-list">${J(i.slice(0, this._limit), (e) => e.id, (n) => {
			let r = e.get(n.id), i = t.get(n.id), a = this._plan?.suggestions?.[n.id] ?? [], o = i?.address && i.channel ? {
				...i.address,
				channel: i.channel
			} : void 0, s = kt(n), c = At(n), l = c && this._selected === n.id;
			return E`<li class="camera">
          <div class="camera-row">
            <div class="identity">${L("cctv")}<div><h3>${n.name}</h3><small>${n.entity_id}</small>
              ${s ? E`<small>${s}</small>` : ""}</div></div>
            <div class="status">
              <span class="badge">${r ? "Source saved" : c ? a.length ? "Snapshot URLs found" : o ? "Address found" : "Needs setup" : "Setup unavailable"}</span>
              ${r ? E`<small>${B(r.protocol)}${r.saved_signin ? " · Sign-in saved" : ""}</small>` : ""}
            </div>
            ${c ? E`<button type="button" class="primary" aria-expanded=${String(l)}
              ?disabled=${!this._plan && !this._error}
              aria-label=${`${l ? "Close" : r ? "Manage" : "Set up"} snapshot source for ${n.name}`}
              @click=${() => {
				this._selected = l ? "" : n.id;
			}}>${L(l ? "close" : "camera-outline")}
              ${l ? "Close" : r ? "Manage source" : "Set up source"}</button>` : ""}
          </div>
          ${l ? E`<div class="editor"><ha-cem-http-snapshot-tester .api=${this.cameraApi}
            .cameras=${[n]} .selectedCamera=${n} .hint=${o} .sources=${r ? [r] : []} .candidates=${a}
            @http-sources-changed=${(e) => e.stopPropagation()}></ha-cem-http-snapshot-tester></div>` : ""}
        </li>`;
		})}</ul>` : E`<p>${r.length ? "No cameras match your filters." : "No cameras are available in Home Assistant discovery."}</p>`}
      ${i.length > this._limit ? E`<button type="button" @click=${() => {
			this._limit += Q;
		}}>${L("chevron-down")}Show more cameras (${i.length - this._limit} remaining)</button>` : ""}`;
	}
	render() {
		let e = this._plan, t = jt(e?.cameras ?? []), n = e?.cameras.filter((e) => !e.saved && !e.endpoint) ?? [], r = this._results.filter(({ result: e }) => e.result === "saved").length, i = this._results.filter(({ result: e }) => e.result === "verified").length, a = new Set(this.cameras.filter(At).map((e) => e.id)), o = (e?.sources ?? this.sources).filter((e) => !a.has(e.id));
		return E`
      ${!e && !this._error ? E`<p class="muted" role="status">Finding snapshot URLs in Home Assistant…</p>` : ""}
      ${this.cameraList()}
      ${this._error ? E`<div class="row"><p role="status">${this._error}</p><button type="button" @click=${() => void this.load()}>${L("refresh")}Retry</button></div>` : ""}
      <details class="batch" @toggle=${(e) => {
			e.currentTarget.open && (this._batchReady = !0);
		}}><summary>Batch setup</summary>
      ${this._batchReady ? E`
      <p>Test several cameras or recorder channels with a shared sign-in.</p>
      ${e ? "" : E`<p role="status">${this._error || "Loading known cameras…"}</p>`}
      ${e && !t.size ? E`<p>${e.cameras.some((e) => e.saved) ? "No unsaved endpoints are ready to test." : "No known Dahua addresses and channels are ready to test."}</p>` : ""}
      ${t.size ? E`
        <form @submit=${(e) => {
			e.preventDefault(), this.run(e.currentTarget, t);
		}}>
          <fieldset ?disabled=${this._working}><legend>Discovered devices</legend>
            ${[...t].map(([e, n]) => {
			let r = this.auth(e, n), i = n.cameras[0].saved_signin;
			return E`<details class="entity" ?open=${t.size === 1}>
                <summary>${n.label} · ${n.address.host}:${n.address.port} · ${n.cameras.length} cameras</summary>
                <ul class="channels">${n.cameras.map((e) => E`<li>${e.name} · Channel ${e.channel}</li>`)}</ul>
                <div class="grid"><label class="field">Authentication<select .value=${r} @change=${(t) => {
				this._auth = {
					...this._auth,
					[e]: t.target.value
				};
			}}>
                  ${i ? E`<option value="saved" .selected=${r === "saved"}>Use saved sign-in</option>` : ""}
                  <option value="digest" .selected=${r === "digest"}>Digest</option>
                  ${n.address.scheme === "https" ? E`<option value="basic" .selected=${r === "basic"}>Basic over HTTPS</option>` : ""}
                  <option value="none" .selected=${r === "none"}>None</option></select></label>
                  ${r === "digest" || r === "basic" ? E`
                    <label class="field">Snapshot user<input name=${`${e}/username`} autocomplete="off" maxlength="120"></label>
                    <label class="field">Snapshot password<input name=${`${e}/password`} type="password" autocomplete="new-password" maxlength="256"></label>` : ""}
                </div></details>`;
		})}
            <label class="check"><input name="recorder" type="checkbox" checked>Try a recorder frame when the standard JPEG request fails</label>
            ${Dt()}
            <label class="check"><input type="checkbox" required>These devices are locally connected and always powered.</label>
            ${Et(this._saveSource, (e) => {
			this._saveSource = e;
		})}
            <button type="submit" class="primary">${L("camera-outline")}Test discovered cameras</button>
          </fieldset>
        </form>` : ""}
      ${this._total ? E`<div class="row" role="status"><progress aria-label="Snapshot test progress" max=${this._total} value=${this._results.length}></progress>
        <span>${this._results.length} of ${this._total} processed · ${i ? `${i} verified` : `${r} saved`}</span></div>` : ""}
      ${this._results.map(({ camera: e, result: t }) => E`<div class="entity row result">
        ${t.jpeg ? E`<img alt="JPEG from the tested channel" src=${`data:image/jpeg;base64,${t.jpeg}`}>` : ""}
        <span>${e.name} · Channel ${e.channel} · ${Tt(t)}</span></div>`)}
      ${n.length ? E`<details><summary>Needs an address or channel (${n.length})</summary>
        <ul>${n.map((e) => E`<li>${e.name} · ${e.address ? "Channel unknown" : "Private IPv4 address unavailable"}</li>`)}</ul></details>` : ""}
      <ha-cem-http-snapshot-tester .api=${this.api} .cameras=${this.cameras}
        .sources=${o} .showManual=${!(!e || t.size)}
        @http-sources-changed=${(e) => {
			e.stopPropagation(), this.sourceChanges();
		}}></ha-cem-http-snapshot-tester>
      ` : ""}
      </details>`;
	}
};
customElements.define("ha-cem-http-snapshot-discovery", Mt);
// src/ha-cem-panel.ts
var $ = [
	[
		"",
		"Overview",
		"view-dashboard-outline"
	],
	[
		"events",
		"Events",
		"timeline-outline"
	],
	[
		"cameras",
		"Cameras",
		"cctv"
	],
	[
		"rules",
		"Rules",
		"source-branch"
	]
], Nt = [
	["Monitoring", [
		...$,
		[
			"pauses",
			"Pause Timers",
			"timer-pause-outline"
		],
		[
			"health",
			"Health",
			"heart-pulse"
		]
	]],
	["Configuration", [
		[
			"drafts",
			"Profiles",
			"file-edit-outline"
		],
		[
			"camera-snapshots",
			"Camera Snapshots",
			"image-outline"
		],
		[
			"related",
			"Related Entities",
			"link-variant"
		],
		[
			"sensors",
			"Sensors",
			"motion-sensor"
		],
		[
			"recipients",
			"Notification Recipients",
			"bell-outline"
		],
		[
			"library",
			"Reusable Configurations",
			"bookshelf"
		],
		[
			"groups",
			"Groups",
			"group"
		],
		[
			"templates",
			"Templates",
			"file-document-outline"
		],
		[
			"locations",
			"Locations",
			"map-marker-outline"
		]
	]],
	["System", [[
		"storage",
		"Storage",
		"database-outline"
	], [
		"settings",
		"Settings",
		"cog-outline"
	]]]
], Pt = class extends N {
	constructor(...e) {
		super(...e), this.narrow = !1, this.route = {
			prefix: "/ha-cem",
			path: ""
		}, this._drafts = [], this._rules = {
			schema_version: 1,
			rules: [],
			recent: []
		}, this._library = [], this._replayBusy = !1, this._testEvent = "", this._quickSetup = !1, this._pushResult = "", this.viewApi = (e, t, n) => this.api(e, t, n), this._settingsDirty = !1, this._updatingPreviews = !1, this._previewRequest = 0, this._step = 1, this._dirty = !1, this._busy = !1, this._loading = !0, this._message = "", this._error = "", this._query = "", this._limit = 50, this._cameraIds = [], this._externalRefs = [], this._sessionKey = "", this._requestId = 0, this._formEpoch = 0, this._editRevision = 0, this._lastPath = "", this._internalRoute = !1, this._openingId = "", this._refreshing = !1, this._manualRefresh = !1, this._refreshFailed = !1, this._lastRefresh = "", this._moreOpen = !1, this._focusContent = !1, this.onBeforeUnload = (e) => {
			(this._dirty || this._settingsDirty) && (e.preventDefault(), e.returnValue = "");
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			panel: { attribute: !1 },
			route: { attribute: !1 },
			_catalog: { state: !0 },
			_drafts: { state: !0 },
			_settings: { state: !0 },
			_settingsEdit: { state: !0 },
			_profile: { state: !0 },
			_draft: { state: !0 },
			_validation: { state: !0 },
			_step: { state: !0 },
			_dirty: { state: !0 },
			_busy: { state: !0 },
			_loading: { state: !0 },
			_message: { state: !0 },
			_error: { state: !0 },
			_query: { state: !0 },
			_limit: { state: !0 },
			_cameraIds: { state: !0 },
			_externalRefs: { state: !0 },
			_rules: { state: !0 },
			_library: { state: !0 },
			_libraryEditing: { state: !0 },
			_replay: { state: !0 },
			_replayBusy: { state: !0 },
			_testEvent: { state: !0 },
			_pauseTarget: { state: !0 },
			_profileTest: { state: !0 },
			_quickSetup: { state: !0 },
			_snapshotCheck: { state: !0 },
			_pushResult: { state: !0 },
			_manualRefresh: { state: !0 },
			_refreshFailed: { state: !0 },
			_lastRefresh: { state: !0 },
			_moreOpen: { state: !0 },
			_updatingPreviews: { state: !0 },
			_previewBatch: { state: !0 }
		};
	}
	static {
		this.styles = [P, Le];
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("beforeunload", this.onBeforeUnload), this.dataset.ingress && (this.ingressCleanup = Fe(this, this.dataset.ingress)), this.syncSession();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("beforeunload", this.onBeforeUnload), this.ingressCleanup?.(), this.ingressCleanup = void 0, this._unsubscribe?.(), this._unsubscribe = void 0, this._refreshTimer && clearTimeout(this._refreshTimer), clearTimeout(this._previewTimer), this.clearTest(), this.clearProfileTest(), this._previewRequest++, this._requestId++, this._formEpoch++, this._sessionKey = "";
	}
	updated(e) {
		e.has("hass") && this.syncSession();
		let t = this.route.path.replace(/\/$/, "");
		if (e.has("route") && t !== this._lastPath) {
			if (!this._internalRoute && (this._dirty || this._settingsDirty) && !window.confirm("Discard unsaved changes?")) {
				this.go(this._lastPath, !0);
				return;
			}
			let e = this._internalRoute && this._lastPath.startsWith("/wizard") && t === `/wizard/${this._draft?.id}`;
			this._internalRoute = !1, t.startsWith("/wizard") || (this._dirty = !1, this._profile = void 0, this._draft = void 0, this._formEpoch++, this.clearTest()), this._lastPath = t, this._query = "", this._limit = 50, e || (this.scrollTop = 0), this._focusContent && this.renderRoot.querySelector("#view-content")?.focus({ preventScroll: !0 }), this._focusContent = !1, this.openRoute();
		}
	}
	async syncSession() {
		if (!this.isConnected || !this.hass) return;
		let e = `${this.hass.user.id}:${this.hass.user.is_admin}`;
		if ((e !== this._sessionKey || this.hass.connection !== this._connection) && (this._unsubscribe?.(), this._unsubscribe = void 0, this._sessionKey = e, this._connection = this.hass.connection, this._requestId++, this._formEpoch++, clearTimeout(this._previewTimer), this._previewRequest++, this._previewBatch = void 0, this._refreshing = !1, this._manualRefresh = !1, this._refreshFailed = !1, this._lastRefresh = "", this._catalog = void 0, this._profile = void 0, this._drafts = [], this._dirty = !1, this._draft = void 0, this._defaults = void 0, this._validation = void 0, this._rules = {
			schema_version: 1,
			rules: [],
			recent: []
		}, this._library = [], this._libraryEditing = void 0, this._replay = void 0, this.clearTest(), this.clearProfileTest(), this._settings = void 0, this._settingsEdit = void 0, this._settingsDirty = !1, this._externalRefs = [], this._cameraIds = [], this.hass.user.is_admin)) {
			if (this._connection) {
				let t = this._connection;
				try {
					let n = await t.subscribeEvents(() => {
						this._refreshTimer && clearTimeout(this._refreshTimer), this._refreshTimer = setTimeout(() => {
							this.isConnected && this.refresh();
						}, 500);
					}, "ha_cem_updated");
					this.isConnected && this._sessionKey === e && this._connection === t ? this._unsubscribe = n : n();
				} catch {}
			}
			this.isConnected && this._sessionKey === e && await this.refresh();
		}
	}
	async api(e, t = "GET", n) {
		if (!this.hass?.user.is_admin) throw Error("Administrator access required");
		let r = await this.hass.callApi(t, `ha_cem/${e}`, n);
		if (!r || typeof r != "object" || r.schema_version !== 1) throw Error("Unsupported API schema");
		return r;
	}
	showIngressError() {
		this._error = "The App could not load its Home Assistant session. Open Camera Event Manager again from Settings → Apps.";
	}
	async refresh(e = !1) {
		if (!this.hass?.user.is_admin || (e && (this._manualRefresh = !0), this._refreshing)) return;
		this._refreshing = !0, this._refreshFailed = !1;
		let t = ++this._requestId, n = this.dataset.ingress ? "Camera Event Manager is waiting for Home Assistant. Check the App log or refresh discovery." : "Camera Event Manager did not respond. Check its setup in Settings → Devices & services, then refresh discovery.";
		try {
			let e = await this.hass.callApi("GET", "ha_cem/status");
			if (n = "The integration returned an unsupported API response. If you just updated it, restart Home Assistant and reopen this panel.", !Ke(e)) throw Error("Unsupported status schema");
			!this._previewBatch && e.preview_batch && this.showPreviewBatch(e.preview_batch), n = "Camera discovery data could not be loaded. Refresh discovery to retry.";
			let [r, i, a, o, s] = await Promise.all([
				this.api("discovery?limit=200"),
				this.api("drafts"),
				this.api("settings"),
				this.api("rules"),
				this.api("library")
			]);
			for (; r.next_offset !== null;) {
				let e = await this.api(`discovery?snapshot_id=${encodeURIComponent(r.snapshot_id)}&offset=${r.next_offset}&limit=200`);
				if (e.snapshot_id !== r.snapshot_id || e.generation !== r.generation) throw Error("Discovery changed");
				r.entities.push(...e.entities), r.next_offset = e.next_offset;
			}
			if (t !== this._requestId || !this.isConnected) return;
			this._catalog = r, this._drafts = i.drafts, this._defaults = i.defaults, this._rules = o, this._library = s.items, this._settingsDirty || (this._settings = a, this._settingsEdit = structuredClone(a.values)), this._error = "", this._loading = !1, this._manualRefresh && (this._lastRefresh = (/* @__PURE__ */ new Date()).toLocaleTimeString("en", { hour12: !1 })), this._manualRefresh && this._previewBatch && this.refreshPreviewBatch(!0), await this.openRoute();
		} catch {
			t === this._requestId && this.isConnected && (this._loading = !1, this._refreshFailed = !0, this._error = `${n} Your unsaved edits are retained.`);
		} finally {
			t === this._requestId && (this._refreshing = !1, this._manualRefresh = !1);
		}
	}
	showPreviewBatch(e) {
		this._previewBatch && e.revision !== this._previewBatch.revision && window.dispatchEvent(new Event(Ue)), this._previewBatch = e, clearTimeout(this._previewTimer), this._previewTimer = setTimeout(() => void this.refreshPreviewBatch(), e.running ? 1e3 : 15e3);
	}
	async refreshPreviewBatch(e = !1) {
		if (!this._previewBatch) return;
		let t = ++this._previewRequest;
		clearTimeout(this._previewTimer);
		try {
			if (!document.hidden || e) {
				let n = await this.api("camera_preview/batch", e ? "POST" : "GET", e ? {} : void 0);
				t === this._previewRequest && this.isConnected && this.showPreviewBatch(n);
				return;
			}
		} catch {
			e && t === this._previewRequest && (this._error = "Could not start thumbnail refresh. Use Refresh discovery to retry.");
		}
		t === this._previewRequest && this.isConnected && (this._previewTimer = setTimeout(() => void this.refreshPreviewBatch(), 15e3));
	}
	navigate(e) {
		if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
		let t = e.composedPath().find((e) => e instanceof HTMLAnchorElement), n = F() || "/ha-cem";
		if (!t || t.origin !== location.origin || t.hash || t.hasAttribute("download") || t.target && t.target !== "_self" || t.pathname !== n && !t.pathname.startsWith(`${n}/`) || t.pathname === location.pathname && t.search !== location.search) return;
		e.preventDefault();
		let r = t.pathname.slice(n.length).replace(/\/$/, "") + t.search;
		r === this.route.path.replace(/\/$/, "") + location.search ? this.closeMore() : (!this._dirty && !this._settingsDirty || window.confirm("Discard unsaved changes?")) && (this._dirty = !1, this._settingsDirty = !1, this.closeMore(), this._focusContent = !0, this.go(r));
	}
	go(e, t = !1) {
		if (e === this.route.path.replace(/\/$/, "") + location.search) return;
		this._internalRoute = !0;
		let n = t ? history.state : { from: location.pathname + location.search + location.hash };
		history[t ? "replaceState" : "pushState"](n, "", I(e)), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } }));
	}
	goBack() {
		if ((this._dirty || this._settingsDirty) && !window.confirm("Discard unsaved changes?")) return;
		if (this._dirty = !1, this._settingsDirty = !1, this.route.path.replace(/\/$/, "") === "/cameras/snapshot-tester") {
			this.go("/cameras");
			return;
		}
		let e = F(), t = history.state?.from;
		if (typeof t == "string" && /^\/(?![\\/])/.test(t) && (!e || t.startsWith(`${e}/`))) history.back();
		else if (e) {
			let e = this.route.path.split("/")[1];
			this.go(e === "event" ? "/events" : e === "wizard" ? "/drafts" : "", !0);
		} else history.replaceState(null, "", "/"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !0 } }));
	}
	async openRoute() {
		if (!this._defaults) return;
		let e = this.route.path.split("/").filter(Boolean);
		if (e[0] !== "wizard") return;
		let t = e[1] ?? "";
		t && this._draft?.id !== t && this._openingId !== t ? await this.openDraft(t) : !t && !this._profile && this.newDraft();
	}
	newDraft(e = [], t = "", n = !0) {
		this._defaults && this._catalog && (!this._dirty && !this._settingsDirty || window.confirm("Discard unsaved changes?")) && (this._settingsDirty = !1, this._formEpoch++, this._editRevision++, this._profile = structuredClone(this._defaults), this._draft = void 0, this._baseline = void 0, this._libraryEditing = void 0, this._replay = void 0, this.clearTest(), this._quickSetup = n && this._profile.mode === "quick" && e.length <= 1, this._validation = void 0, this._step = this._quickSetup ? H[0] : 1, this._dirty = !1, this._message = "", this._profile.group = t, this._profile.entities = this._quickSetup ? [] : structuredClone(this._externalRefs), this._profile.cameras = this._catalog.entities.filter((t) => e.includes(t.id) && t.domain === "camera").map((e) => ({
			ref: W(e),
			capture: W(e),
			live: W(e),
			power: this._settings?.values.power ?? "unknown",
			connection: this._settings?.values.connection ?? "unknown",
			wake_allowed: !1,
			frame_override: 0,
			request_budget: 0,
			request_warning_percent: 80,
			power_status: Re()
		})), this._profile.primary_camera_id = this._profile.cameras[0]?.ref.id ?? "", this.go("/wizard"));
	}
	async openDraft(e) {
		this._openingId = e;
		let t = ++this._formEpoch;
		try {
			let n = await this.api(`drafts/${encodeURIComponent(e)}`);
			if (t !== this._formEpoch || !this.isConnected) return;
			this._draft = n.draft, this._profile = structuredClone(n.draft.profile), this._baseline = structuredClone(n.draft.profile), this._libraryEditing = void 0, this._replay = void 0, this.clearTest(), this._quickSetup = H.includes(n.draft.step) && Be(n.draft.profile), this._validation = n.validation, this._step = n.draft.step, this._dirty = !1, this._message = "Saved settings opened and references revalidated.";
		} catch {
			this._error = "Draft unavailable. Refresh the list; missing or changed drafts are not overwritten.";
		} finally {
			t === this._formEpoch && (this._openingId = "");
		}
	}
	editProfile(e) {
		this._profile = e, this._editRevision++, this._dirty = !0, this._validation = void 0, this._replay = void 0, this.clearTest();
	}
	openAdvancedSetup() {
		if (!this._profile) return;
		let e = this._dirty || !!this._draft;
		this._quickSetup = !1, this._step = 1, this.editProfile({
			...this._profile,
			mode: "advanced"
		}), this._dirty = e;
	}
	async save(e = !1) {
		if (!this._profile || this._busy) return;
		this._busy = !0;
		let t = this._editRevision, n = this._formEpoch;
		try {
			let r = await this.api("drafts", "POST", {
				...!e && this._draft ? {
					id: this._draft.id,
					revision: this._draft.revision
				} : { revision: 0 },
				profile: this._profile,
				step: this._step,
				is_template: e || (this._draft?.is_template ?? !1)
			});
			if (n !== this._formEpoch || !this.isConnected) return;
			this._draft = r.draft, this._baseline = structuredClone(r.draft.profile), this._validation = r.validation, t === this._editRevision && (this._profile = structuredClone(r.draft.profile), this._dirty = !1), this._message = this._dirty ? "Saved the submitted revision. Your later edits are still unsaved." : `Saved ${r.draft.is_template ? "template" : "disabled draft"}, revision ${r.draft.revision}. Nothing activated.`, this._error = "", this.go(`/wizard/${r.draft.id}`, !0), await this.refresh();
		} catch {
			this._error = "Save failed. The draft may have changed in another session or contain invalid fields. Your edits are retained; reopen a saved revision before retrying a conflict.";
		} finally {
			this._busy = !1;
		}
	}
	async validate() {
		if (!this._profile) return;
		let e = this._profile;
		try {
			let t = await this.api("validate", "POST", {
				profile: e,
				id: this._draft?.id ?? ""
			});
			e === this._profile && (this._validation = t);
		} catch {
			this._error = "Validation failed. Check field values and refresh discovery; nothing was activated.";
		}
	}
	async simulate(e) {
		if (!this._profile || this._replayBusy) return;
		let t = this._profile, n = this._formEpoch;
		this._replayBusy = !0, this._replay = void 0;
		try {
			let r = await this.api("simulate", "POST", {
				...e,
				profile: t
			});
			n === this._formEpoch && t === this._profile && (this._replay = r, this._error = "");
		} catch {
			n === this._formEpoch && (this._error = "Dry run failed. Check references, trigger settings, sample order and the time range.");
		} finally {
			this._replayBusy = !1;
		}
	}
	async changeRule(e, t, n) {
		if (this._busy || e === "apply" && (!this._draft || this._dirty)) return;
		let r = n?.id ?? this._draft?.id;
		if (!r) return;
		let i = {
			apply: t === "operate" ? `Enable live monitoring for “${this._profile?.name || "this profile"}”? Matching signals can take snapshots and send notifications.` : "Commit the saved draft as a new evaluation rule revision?",
			mode: t === "evaluate" ? "Enable passive evaluation of this committed revision?" : t === "operate" ? "Enable camera capture and notification delivery for this committed rule?" : `Set this rule to ${t}?`,
			restore: "Restore the previous revision as disabled?",
			delete: "Delete this evaluation rule? The editable draft will remain."
		}[e];
		if (window.confirm(i)) {
			this._busy = !0;
			try {
				await this.api("rules", "POST", {
					id: r,
					revision: n?.revision ?? 0,
					draft_revision: this._draft?.revision ?? 0,
					operation: e,
					mode: t,
					confirmed: !0
				}), this._error = "", this._message = t === "operate" ? "Monitoring enabled for the saved profile." : "Evaluation rule updated.", await this.refresh();
			} catch {
				this._error = "Rule update failed. Check validation or refresh a changed revision. The previous rule is preserved.";
			} finally {
				this._busy = !1;
			}
		}
	}
	clearTest() {
		clearTimeout(this._testTimer), this._testEvent = "", this._snapshotCheck = void 0, this._pushResult = "";
	}
	async checkTestSnapshot(e, t) {
		if (this._testEvent === e && this.isConnected) {
			try {
				let { event: t } = await this.api(`events/${encodeURIComponent(e)}`);
				if (this._testEvent !== e || !this.isConnected) return;
				if (!["pending", "capturing"].includes(t.status)) {
					let e = t.frames.length;
					this._snapshotCheck = e ? {
						status: "ready",
						message: `${e} test ${e === 1 ? "frame" : "frames"} saved.`
					} : {
						status: "failed",
						message: "No test frame was saved. Open the test event for the capture result."
					};
					return;
				}
			} catch {}
			this._testEvent === e && this.isConnected && (Date.now() >= t ? this._snapshotCheck = {
				status: "failed",
				message: "The capture is still pending. Open the test event to check its result."
			} : this._testTimer = setTimeout(() => void this.checkTestSnapshot(e, t), 1200));
		}
	}
	async eventTest(e, t = "") {
		if (!this._profile || this._busy || !window.confirm(e === "snapshot" ? "Capture a test snapshot from the primary camera?" : `Submit a labeled test ${e} notification to the selected destination?`)) return;
		this._busy = !0;
		let n = this._profile, r = this._formEpoch, i = this._snapshotCheck?.status === "ready" ? this._testEvent : "";
		e === "snapshot" && (this.clearTest(), this._snapshotCheck = {
			status: "pending",
			message: "Waiting for the test snapshot…"
		});
		try {
			let a = await this.api("event_test", "POST", {
				kind: e,
				target: t,
				profile: n,
				confirmed: !0,
				...e !== "snapshot" && i ? { event_id: i } : {}
			});
			if (r !== this._formEpoch || n !== this._profile) return;
			e === "snapshot" && (this._testEvent = a.event_id, this.checkTestSnapshot(a.event_id, Date.now() + 6e4));
			let o = a.attempts?.at(-1)?.outcome.replaceAll("_", " "), s = o === "submitted" ? `Test ${e} submitted. Check the recipient for delivery.` : `Test ${e}: ${o ?? "no attempt"}.`;
			this._quickSetup ? e !== "snapshot" && (this._pushResult = s) : this._message = e === "snapshot" ? "Test capture queued. Open the test event for its result." : s, this._error = "";
		} catch {
			if (r !== this._formEpoch || n !== this._profile) return;
			e === "snapshot" && (this._snapshotCheck = {
				status: "failed",
				message: "The snapshot request could not be started."
			}), this._error = "Test could not run. Check camera power, capture method and the selected destination.";
		} finally {
			this._busy = !1;
		}
	}
	openPauses(e, t) {
		this._pauseTarget = {
			scope: e,
			id: t
		}, this.go("/pauses");
	}
	openLibraryItem(e, t = "camera") {
		let n = this._formEpoch;
		if (this.newDraft([], "", !1), n === this._formEpoch || !this._profile) return;
		this._libraryEditing = e;
		let r = e?.kind ?? t;
		this._step = r === "camera" ? 2 : 8, e?.kind === "camera" ? (this._profile.cameras = [structuredClone(e.value)], this._profile.primary_camera_id = e.value.ref.id) : e?.kind === "recipient" && (this._profile.notifications = structuredClone(e.value));
	}
	async saveLibrary(e) {
		if (this._busy) return;
		let t = this._libraryEditing, n = this._formEpoch;
		this._busy = !0;
		try {
			let r = await this.api("library", "POST", {
				...e,
				...t ? {
					id: t.id,
					revision: t.revision
				} : {}
			});
			if (n !== this._formEpoch) return;
			t && (this._libraryEditing = r.item, this._dirty = !1), this._message = `Reusable ${e.kind} configuration saved.`, this._error = "", await this.refresh();
		} catch {
			this._error = "Configuration could not be saved. Check the fields and reload if another session updated it.";
		} finally {
			this._busy = !1;
		}
	}
	async deleteLibrary(e) {
		if (window.confirm(`Delete reusable configuration “${e.name}”?`)) try {
			await this.api("library", "DELETE", {
				id: e.id,
				revision: e.revision
			}), await this.refresh();
		} catch {
			this._error = "Configuration could not be deleted. Refresh before retrying.";
		}
	}
	rulesView() {
		return E`<h2>Rules</h2><p>Passive evaluation shows matches. Capture and delivery require separate confirmation.</p>
      <div class="buttons"><button class="primary" @click=${() => this.newDraft()}>${L("playlist-plus")}Create Monitoring Profile</button>
      <a class="action" href=${I("/drafts")} @click=${this.navigate}>${L("file-edit-outline")}Manage profiles</a></div>
      ${this._rules.rules.length ? this._rules.rules.map((e) => {
			let t = this._drafts.find((t) => t.id === e.id);
			return E`<article class="card"><h3>${e.name}</h3>
          <p>Rule revision ${e.revision} · ${e.status.replaceAll("_", " ")} · from draft revision ${e.draft_revision}</p>
          ${t && t.revision !== e.draft_revision ? E`<p>Draft revision ${t.revision} is staged.</p>` : ""}
          <div class="buttons"><a class="action" href=${I(`/wizard/${e.id}`)} @click=${this.navigate}>${L("pencil")}Edit staged draft</a>
          ${e.mode === "evaluate" ? "" : E`<button ?disabled=${this._busy} @click=${() => void this.changeRule("mode", "evaluate", e)}>${L("play")}Enable evaluation</button>`}
          ${e.mode === "operate" ? "" : E`<button ?disabled=${this._busy} @click=${() => void this.changeRule("mode", "operate", e)}>${L("camera-plus")}Enable capture and delivery</button>`}
          ${e.mode === "disabled" ? "" : E`<button ?disabled=${this._busy} @click=${() => void this.changeRule("mode", "disabled", e)}>${L("stop")}Disable evaluation</button>`}
          ${e.mode === "maintenance" ? "" : E`<button ?disabled=${this._busy} @click=${() => void this.changeRule("mode", "maintenance", e)}>${L("wrench")}Enter maintenance</button>`}
          <button @click=${() => this.openPauses("profile", e.id)}>${L("pause")}Pause notifications</button>
          <a class="action" href=${I(`/events/${e.id}`)}>${L("archive-outline")}Open archive</a>
          <button ?disabled=${!e.can_restore || this._busy} @click=${() => void this.changeRule("restore", "disabled", e)}>${L("restore")}Restore previous revision</button>
          <button ?disabled=${this._busy} @click=${() => void this.changeRule("delete", "disabled", e)}>${L("delete-outline")}Delete rule</button></div>
        </article>`;
		}) : E`<p>No committed evaluation rules. Commit a saved draft in Wizard step 12.</p>`}
      <section><h3>Recent evaluation matches</h3><p>This list resets when Home Assistant reloads the integration.</p>
      ${this._rules.recent.length ? this._rules.recent.map((e) => E`<article><p>${this._rules.rules.find((t) => t.id === e.rule_id)?.name ?? "Rule"} · ${e.timestamp} · ${e.camera_ids?.length} camera(s)</p>
        <p>${e.sources?.map((e) => e.label).join(", ")}</p></article>`) : E`<p>No matches in this session.</p>`}</section>`;
	}
	libraryView() {
		return E`<h2>Reusable Configurations</h2>
      <p>Reuse named camera settings and recipient plans in the Wizard. Imported values become part of the draft revision.</p>
      <div class="buttons"><button @click=${() => this.openLibraryItem(void 0, "camera")}>${L("camera-plus")}New camera configuration</button><button @click=${() => this.openLibraryItem(void 0, "recipient")}>${L("account-plus-outline")}New recipient configuration</button></div>
      ${this._library.length ? this._library.map((e) => E`<article class="card"><h3>${e.name}</h3><p>${e.kind} · revision ${e.revision}</p>
      <div class="buttons"><button @click=${() => this.openLibraryItem(e)}>${L("pencil")}Edit configuration</button><button @click=${() => void this.deleteLibrary(e)}>${L("delete-outline")}Delete configuration</button></div></article>`) : E`<p>No reusable configurations.</p>`}`;
	}
	locationsView() {
		let e = /* @__PURE__ */ new Map();
		for (let t of this._drafts) {
			if (!t.site || t.is_template) continue;
			let n = e.get(t.site) ?? [];
			n.push(t), e.set(t.site, n);
		}
		return E`<h2>Locations</h2>${e.size ? [...e].sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => E`
      <section><h3>${e}</h3><div class="buttons">
        <a href=${I(`/health?site=${encodeURIComponent(e)}`)}>Open site health</a>
        <a href=${I(`/events?site=${encodeURIComponent(e)}`)}>Open site archive</a>
      </div><ul>${t.map((e) => E`<li><a href=${I(`/wizard/${e.id}`)} @click=${this.navigate}>${e.name || "Untitled profile"}</a></li>`)}</ul></section>`) : E`<p>Assign a site to a monitoring profile in Wizard step 1.</p>`}`;
	}
	async clone(e, t = !1) {
		try {
			let n = await this.api(`drafts/${e.id}`), r = {
				...n.draft.profile,
				name: `${n.draft.profile.name} (copy)`.slice(0, 120),
				enabled: !1
			}, i = await this.api("drafts", "POST", {
				profile: r,
				step: Be(n.draft.profile) ? H[0] : 1,
				revision: 0,
				is_template: t
			});
			this._dirty = !1, this._profile = void 0, this.go(`/wizard/${i.draft.id}`), await this.refresh();
		} catch {
			this._error = "Copy could not be saved. Refresh the source draft and retry.";
		}
	}
	async removeDraft(e) {
		if (window.confirm(`Delete the disabled ${e.is_template ? "template" : "draft"} “${e.name || "Untitled"}”? No media or device is affected.`)) try {
			await this.api(`drafts/${e.id}`, "DELETE", { revision: e.revision }), await this.refresh();
		} catch {
			this._error = "Deletion failed or the revision changed. Refresh before retrying.";
		}
	}
	clearProfileTest() {
		clearTimeout(this._profileTestTimer), this._profileTest = void 0;
	}
	async testProfile(e) {
		if (this._profileTest?.running || this._busy || !window.confirm(`Test “${e.name || "Untitled profile"}”? This uses the saved settings to capture snapshots and send test alerts to the configured destinations.`)) return;
		let t = {
			id: e.id,
			eventId: "",
			running: !0,
			message: "Starting profile test…"
		};
		this._profileTest = t;
		try {
			let { event_id: n } = await this.api("profile_actions", "POST", {
				id: e.id,
				revision: e.revision,
				operation: "test",
				confirmed: !0
			});
			if (this._profileTest !== t) return;
			this._profileTest = {
				...t,
				eventId: n,
				message: "Testing capture and delivery…"
			}, this.checkProfileTest(n, Date.now() + 12e4);
		} catch (e) {
			if (this._profileTest !== t) return;
			let n = e?.status_code === 409 ? "This profile changed. Refresh discovery before testing again." : "The test could not start. Check the saved camera and capture settings.";
			this._profileTest = {
				...t,
				running: !1,
				message: n
			};
		}
	}
	async checkProfileTest(e, t) {
		let n = this._profileTest;
		if (n?.eventId === e) {
			try {
				let { event: t } = await this.api(`events/${encodeURIComponent(e)}`);
				if (this._profileTest !== n) return;
				if (t.status !== "capturing") {
					let e = t.frames.length, r = e ? `${e} test ${e === 1 ? "snapshot" : "snapshots"} saved` : "No test snapshots saved", i = /* @__PURE__ */ new Map();
					for (let { channel: e, outcome: n } of t.attempts) {
						let t = `${e === "email" ? "Email" : "Push"} ${n.replaceAll("_", " ")}`;
						i.set(t, (i.get(t) ?? 0) + 1);
					}
					let a = [...i].map(([e, t]) => `${e}: ${t}`);
					this._profileTest = {
						...n,
						running: !1,
						message: [`${r} (${t.status.replaceAll("_", " ")})`, ...a.length ? a : ["No notifications attempted"]].join(" · ")
					};
					return;
				}
			} catch {}
			this._profileTest === n && (Date.now() >= t ? this._profileTest = {
				...n,
				running: !1,
				message: "Test result is pending. Open the test event for updates."
			} : this._profileTestTimer = setTimeout(() => void this.checkProfileTest(e, t), 1500));
		}
	}
	async deleteProfile(e, t) {
		if (!this._busy && window.confirm(`Delete “${e.name || "Untitled profile"}”? ${t ? "Its monitoring rule will be removed. " : ""}Saved events and snapshots stay in the archive.`)) {
			this._busy = !0;
			try {
				await this.api("profile_actions", "POST", {
					id: e.id,
					revision: e.revision,
					rule_revision: t?.revision ?? 0,
					operation: "delete",
					confirmed: !0
				}), this._drafts = this._drafts.filter((t) => t.id !== e.id), this._rules = {
					...this._rules,
					rules: this._rules.rules.filter((t) => t.id !== e.id)
				}, this._profileTest?.id === e.id && this.clearProfileTest(), this._error = "", this._message = "Profile deleted. Saved events remain in the archive.", await this.refresh();
			} catch {
				this._error = "Profile deletion could not be confirmed. Refresh discovery to check the current profile.";
			} finally {
				this._busy = !1;
			}
		}
	}
	listDrafts(e = "profiles", t) {
		let n = this._drafts.filter((n) => n.is_template === (e === "templates") && (t === void 0 || n.group === t));
		return E`${n.length ? n.map((e) => {
			let t = this._rules.rules.find((t) => t.id === e.id), n = e.is_template ? "Template" : t?.mode === "operate" ? "Monitoring enabled" : t?.mode === "evaluate" ? "Evaluation only" : t?.mode === "maintenance" ? "Maintenance" : "Disabled draft", r = this._profileTest?.id === e.id ? this._profileTest : void 0;
			return E`<article class="card"><h3>${e.name || "Untitled profile"}</h3>
        <p>${n} · ${e.camera_count} ${e.camera_count === 1 ? "camera" : "cameras"}${t && t.draft_revision !== e.revision ? " · Saved draft has unapplied changes" : ""}${e.group ? ` · ${e.group}` : ""}</p>
        <div class="buttons">${e.is_template ? E`<button class="primary" @click=${() => void this.clone(e)}>${L("playlist-plus")}Use template</button>` : ""}
          ${e.is_template ? "" : E`<button class="primary" ?disabled=${!e.camera_count || !!this._profileTest?.running || this._busy} @click=${() => void this.testProfile(e)}>${L("camera-outline")}Test profile</button>`}
          <a class="action" href=${I(`/wizard/${e.id}`)} @click=${this.navigate}>${L("pencil")}${e.is_template ? "Edit template" : "Edit profile"}</a>
          ${e.is_template ? "" : E`<button ?disabled=${this._busy} @click=${() => void this.deleteProfile(e, t)}>${L("delete-outline")}Delete profile</button>`}</div>
        ${e.is_template ? "" : E`<div role="status">${r?.message ?? ""}</div>
          ${r?.eventId ? E`<a href=${I(`/event/${r.eventId}`)} @click=${this.navigate}>Open test event</a>` : ""}`}
        <details><summary>More options</summary><div class="buttons">
          ${e.is_template ? "" : E`<button @click=${() => void this.clone(e)}>${L("content-copy")}Duplicate profile</button>`}
          <button @click=${() => void this.clone(e, !0)}>${L("content-duplicate")}Copy as template</button>
          ${e.is_template ? E`<button @click=${() => void this.removeDraft(e)}>${L("delete-outline")}Delete template</button>` : ""}</div></details></article>`;
		}) : E`<p>No saved ${e} yet.</p>`}`;
	}
	entityCard(e, t = !1) {
		let n = this._catalog.devices.find((t) => t.id === e.device_id), r = this._catalog.areas.find((t) => t.id === e.area_id);
		return E`<article class="card"><h3>${e.name}</h3><p>${e.entity_id} • ${e.state ?? "No state"} ${e.flags.map((e) => E`<span class="badge">${e}</span>`)}</p>
      <p>${n ? `${n.name} • ${n.manufacturer} ${n.model}` : "No registered device"} • ${e.integration} • ${r?.name ?? "No area"}</p>
      <p class="muted">Registry identity: ${e.id.startsWith("registry:") ? "Stable" : "State-only fallback; renames cannot be tracked"}. Metadata only; device/capture capabilities unverified.</p>
      ${t ? E`<ha-cem-camera-preview .entity=${e} .api=${this.viewApi} .automatic=${this.previewEnabled(e)}></ha-cem-camera-preview>` : ""}
      ${e.domain === "camera" ? E`<div class="buttons"><button class="primary" aria-label=${`Create profile for ${e.name}`} @click=${() => this.newDraft([e.id])}>${L("playlist-plus")}Create profile</button><button @click=${() => {
			this._cameraIds = [e.id], this.go("/related");
		}}>${L("link-variant")}Show related entities</button><button @click=${() => this.openPauses("camera", e.id)}>${L("pause")}Pause notifications</button></div>` : ""}
      <details><summary>Metadata and registered actions</summary><p>${e.category || "No category"} • supported features ${e.supported_features}</p><pre>${JSON.stringify(e.attributes, null, 2)}</pre><p>${e.actions.join(", ") || "No registered domain actions"}. Not executable from this view.</p></details></article>`;
	}
	previewEnabled(e) {
		return this._settings?.preview_cameras?.some((t) => t.id === e.id && t.entity_id === e.entity_id) ?? !1;
	}
	async setAutomaticPreviews(e, t) {
		let n = this._settings;
		if (!n?.preview_cameras || this._updatingPreviews || !e.length || t && !window.confirm(`Confirm that all ${e.length} selected cameras are mains-powered and locally connected. Allow automatic stills while they are visible?`)) return;
		let r = new Map(n.preview_cameras.map((e) => [e.id, e]));
		for (let n of e) t ? r.set(n.id, W(n)) : r.delete(n.id);
		if (r.size > 200) this._error = "Automatic previews support up to 200 cameras. Disable some before adding more.";
		else {
			this._updatingPreviews = !0;
			try {
				this._settings = await this.api("settings", "POST", {
					revision: n.revision,
					values: n.values,
					preview_cameras: [...r.values()]
				}), this._error = "", this._message = t ? `Local power and connection confirmed for ${e.length} camera(s).` : `Confirmation removed for ${e.length} camera(s).`, t && this._previewBatch && this.refreshPreviewBatch(!0);
			} catch {
				this._error = "Automatic preview settings could not be saved. Refresh discovery and try again.";
			} finally {
				this._updatingPreviews = !1;
			}
		}
	}
	camerasView() {
		let e = this._catalog.entities.filter((e) => e.domain === "camera" && `${e.name} ${e.entity_id} ${e.integration}`.toLowerCase().includes(this._query.toLowerCase())), t = e.filter((e) => We(e) && !this.previewEnabled(e)), n = new Set(e.map((e) => e.id)), r = this._settings?.preview_cameras?.filter((e) => !this._query || n.has(e.id)) ?? [];
		return E`<h2>Cameras</h2>
      ${this._settings?.http_snapshots ? E`<a class="action" href=${I("/camera-snapshots")} @click=${this.navigate}>${L("camera-outline")}Camera Snapshots</a>` : ""}
      ${this.search()}
      ${this._settings?.preview_cameras ? E`<details class="preview-settings"><summary>Camera preview sources</summary>
        <p>Previews refresh daily. Local, mains-powered profiles can take a new still. Other cameras use their latest archived frame. Use search to confirm specific local, mains-powered cameras without a profile.</p>
        <div class="buttons"><button type="button" ?disabled=${this._updatingPreviews || !t.length} @click=${() => void this.setAutomaticPreviews(t, !0)}>${L("image-outline")}Confirm matching cameras (${t.length})</button>
        <button type="button" ?disabled=${this._updatingPreviews || !r.length} @click=${() => void this.setAutomaticPreviews(r, !1)}>${L("close")}Remove confirmation (${r.length})</button></div></details>` : ""}
      ${e.length ? J(e.slice(0, this._limit), (e) => e.id, (e) => this.entityCard(e, !0)) : E`<p>No matching cameras discovered. Configure camera providers through Home Assistant; this integration does not scan the network.</p>`}
      ${e.length > this._limit ? E`<button @click=${() => this._limit += 50}>${L("chevron-down")}Show more cameras (${e.length} total matches)</button>` : ""}`;
	}
	search() {
		return E`<label class="field">Search metadata<input type="search" .value=${this._query} @input=${(e) => {
			this._query = e.target.value, this._limit = 50;
		}}></label>`;
	}
	relatedView() {
		let e = this._catalog, t = e.entities.filter((e) => this._cameraIds.includes(e.id)), n = He(e, this._cameraIds);
		return E`<h2>Related Entities</h2><p>Choose cameras to inspect every same-device domain and separately labeled suggestions. Checked sensor references are used only if you create and save a draft.</p>
      <ha-cem-entity-picker title="Cameras to inspect" .rows=${e.entities.filter((e) => e.domain === "camera")} .selected=${t.map(W)} .previewApi=${this.viewApi} .previewCameras=${this._settings?.preview_cameras} @entity-toggle=${(e) => {
			let t = e.detail.id;
			this._cameraIds = this._cameraIds.includes(t) ? this._cameraIds.filter((e) => e !== t) : [...this._cameraIds, t];
		}}></ha-cem-entity-picker>
      <section><h3>All same-device entities (${n.same.length})</h3>${n.same.map((e) => this.entityCard(e))}${n.same.length ? "" : E`<p>No same-device association for the selected references.</p>`}</section>
      <section><h3>Related-device suggestions (${n.suggestions.length})</h3>${n.suggestions.map(({ entity: e, provenance: t }) => E`<div class="entity"><strong>${e.name}</strong> — ${e.entity_id}<p>${t.join("; ")} — suggestion, not same-device</p></div>`)}</section>
      <button class="primary" @click=${() => this.newDraft(this._cameraIds)}>${L("playlist-plus")}Create profile from inspected cameras</button>`;
	}
	recipientsView() {
		return E`<ha-cem-recipient-view .catalog=${this._catalog} .standalone=${!!F()}
      @recipient-select=${(e) => this.startRecipientDraft(e.detail)}></ha-cem-recipient-view>`;
	}
	startRecipientDraft(e) {
		let t = this._catalog?.recipients.find((t) => t.id === e && t.usable);
		if (!t) return;
		let n = R(t), r = this._formEpoch;
		this.newDraft([], "", n === "push"), r !== this._formEpoch && this._profile && (this._profile.notifications.mode = n, this._profile.notifications.recipients = n === "push" ? [e] : [], this._profile.notifications.email_recipients = n === "email" ? [e] : [], this._step = this._quickSetup ? H[0] : 8, this._dirty = !0);
	}
	settingsView() {
		let e = F(), t = e ? E`<p><a href=${`${e}/logs`} download>${L("file-document-outline")}Download current diagnostic log</a></p>` : "";
		if (!this._settingsEdit) return E`<h2>Settings</h2>${t}<p>Defaults are unavailable.</p>`;
		let n = (e, t) => {
			this._settingsEdit = {
				...this._settingsEdit,
				[e]: t
			}, this._settingsDirty = !0;
		};
		return E`<h2>Settings</h2>${t}<p>Defaults apply only to new drafts. Existing drafts retain their explicit saved values. These settings do not enable monitoring.</p><section><div class="grid">
      ${[
			[
				"pause_hours",
				"Default pause hours",
				1,
				24
			],
			[
				"retention_days",
				"New draft retention days",
				1,
				3650
			],
			[
				"offline_seconds",
				"Default offline threshold seconds",
				30,
				86400
			]
		].map(([e, t, r, i]) => E`<label class="field">${t}<input type="number" min=${r} max=${i} .value=${String(this._settingsEdit[e])} @change=${(t) => {
			let r = t.target;
			r.reportValidity() && n(e, Number(r.value));
		}}></label>`)}
      ${[
			["power", [
				"unknown",
				"mains",
				"battery",
				"solar"
			]],
			["connection", [
				"unknown",
				"local_direct",
				"local_hub",
				"cloud",
				"hybrid"
			]],
			["mode", ["quick", "advanced"]]
		].map(([e, t]) => E`<label class="field">Default ${e}<select .value=${this._settingsEdit[e]} @change=${(t) => n(e, t.target.value)}>${t.map((t) => E`<option value=${t} .selected=${this._settingsEdit[e] === t}>${t.replaceAll("_", " ")}</option>`)}</select></label>`)}
      </div><button class="primary" @click=${() => void this.saveSettings()}>${L("content-save-outline")}Save global defaults</button><p><a href=${I("/storage")} @click=${this.navigate}>Manage archive retention and quota</a></p></section>`;
	}
	async saveSettings() {
		if (!this._settings || !this._settingsEdit) return;
		let e = this._settingsEdit;
		try {
			this._settings = await this.api("settings", "POST", {
				revision: this._settings.revision,
				values: e
			}), this._settingsEdit === e && (this._settingsDirty = !1), this._message = this._settingsDirty ? "Submitted defaults saved; later edits remain unsaved." : "Global defaults saved for new disabled drafts.", this._error = "", await this.refresh();
		} catch {
			this._error = "Settings could not be saved. Values may be invalid or another session changed the revision. Your edits remain here.";
		}
	}
	cameraSnapshotsView() {
		return E`<h2>Camera Snapshots</h2>
      <a href=${I("/cameras")} @click=${this.navigate}>← Back to Cameras</a>
      <ha-cem-http-snapshot-discovery .api=${this.viewApi}
        .cameras=${this._catalog.entities.filter((e) => e.domain === "camera")}
        .sources=${this._settings?.http_snapshots ?? []}
        @http-sources-changed=${() => void this.refresh()}></ha-cem-http-snapshot-discovery>`;
	}
	body() {
		let [e = "", t] = this.route.path.split("/").filter(Boolean);
		if (e === "settings") return this.settingsView();
		if (!this._catalog) return E`<p role="status">${this._loading ? "Loading discovery…" : "Discovery is not available. Refresh to retry."}</p>`;
		switch (e) {
			case "cameras": return t === "snapshot-tester" ? this.cameraSnapshotsView() : this.camerasView();
			case "camera-snapshots": return this.cameraSnapshotsView();
			case "related": return this.relatedView();
			case "sensors": return E`<h2>Sensors & external entities</h2><p>All domains are available, including arbitrary external helpers and controls. Selection only stages references for your next profile.</p>
        <ha-cem-entity-picker title="External entities" .rows=${this._catalog.entities} .selected=${this._externalRefs} @entity-toggle=${(e) => {
				let t = e.detail;
				this._externalRefs = this._externalRefs.some((e) => e.id === t.id) ? this._externalRefs.filter((e) => e.id !== t.id) : [...this._externalRefs, W(t)];
			}}></ha-cem-entity-picker>
        <button class="primary" @click=${() => this.newDraft([], "", !1)}>${L("playlist-plus")}Create profile with selected references</button>`;
			case "recipients": return this.recipientsView();
			case "rules": return this.rulesView();
			case "event":
			case "events": {
				let t = this.route.path.split("/").filter(Boolean)[1] ?? "";
				return E`<ha-cem-event-view .api=${this.viewApi} .eventId=${e === "event" ? t : ""} .ruleId=${e === "events" ? t : ""} .generation=${this._catalog.generation}></ha-cem-event-view>`;
			}
			case "library": return this.libraryView();
			case "locations": return this.locationsView();
			case "health": return E`<ha-cem-health-view .api=${this.viewApi} .recipients=${this._catalog.recipients} .generation=${this._catalog.generation}></ha-cem-health-view>`;
			case "storage": return E`<ha-cem-storage-view .api=${this.viewApi} .discoveredCameras=${this._catalog.entities.filter((e) => e.domain === "camera")}></ha-cem-storage-view>`;
			case "drafts": return E`<h2>Monitoring Profiles</h2>${this.listDrafts()}`;
			case "templates": return E`<h2>Reusable templates</h2><p>Templates store references and configuration only. Use a copy to create a disabled profile draft.</p>${this.listDrafts("templates")}`;
			case "groups": {
				let e = new Set(this._drafts.filter((e) => !e.is_template).map((e) => e.group));
				return E`<h2>Groups</h2><p>Named groups come from saved profiles.</p>${[...e].map((e) => E`<section><h3>${e || "Ungrouped"}</h3><button @click=${() => this.newDraft([], e)}>${L("playlist-plus")}Create profile in group</button>${this.listDrafts("profiles", e)}</section>`)}${e.size ? "" : E`<p>No saved groups. Set a group name in the Wizard.</p>`}`;
			}
			case "pauses": return E`<ha-cem-pause-view .api=${this.viewApi} .catalog=${this._catalog} .target=${this._pauseTarget} .generation=${this._catalog.generation} .hours=${this._settings?.values.pause_hours ?? 4}></ha-cem-pause-view>`;
			case "wizard": return this._profile ? E`<ha-cem-wizard .profile=${this._profile} .catalog=${this._catalog} .step=${this._step} .validation=${this._validation} .baseline=${this._baseline} .busy=${this._busy} .isTemplate=${this._draft?.is_template ?? !1} .cameraDefaults=${this._settings?.values}
        .library=${this._library} .libraryEditing=${this._libraryEditing} .replay=${this._replay} .replayBusy=${this._replayBusy} .canApply=${!(!this._draft || this._draft.is_template || this._dirty)} .api=${this.viewApi} .previewCameras=${this._settings?.preview_cameras}
        .quickSetup=${this._quickSetup} .saved=${!(!this._draft || this._dirty)} .snapshotCheck=${this._snapshotCheck} .pushResult=${this._pushResult}
        .httpSnapshots=${this._settings?.http_snapshots}
        .ruleMode=${this._rules.rules.find((e) => e.id === this._draft?.id && e.draft_revision === this._draft?.revision)?.mode}
        .testEvent=${this._testEvent} @test-event=${(e) => void this.eventTest(e.detail.kind, e.detail.target)}
        @profile-change=${(e) => this.editProfile(e.detail)}
        @open-advanced-setup=${() => this.openAdvancedSetup()}
        @enable-quick-profile=${() => {
				if (!this._quickSetup || this._draft?.is_template || !this._validation?.activation_allowed) return;
				let e = this._rules.rules.find((e) => e.id === this._draft?.id);
				this.changeRule("apply", "operate", e);
			}}
        @step-change=${(e) => {
				this._step = e.detail, this._step >= 11 && this.validate();
			}}
        @simulate-rule=${(e) => void this.simulate(e.detail)}
        @clear-replay=${() => {
				this._replay = void 0;
			}}
        @save-resource=${(e) => void this.saveLibrary(e.detail)}
        @commit-rule=${() => {
				let e = this._rules.rules.find((e) => e.id === this._draft?.id);
				this.changeRule("apply", e?.mode ?? "disabled", e);
			}}
        @save-draft=${(e) => void this.save(e.detail.asTemplate)}
        @validate-draft=${() => void this.validate()}
        @cancel-wizard=${() => {
				(!this._dirty || window.confirm("Discard unsaved changes?")) && (this._dirty = !1, this._profile = void 0, this.go("/drafts"));
			}}></ha-cem-wizard>` : E`<p role="status">Loading draft…</p>`;
			case "": return E`<h2>Overview</h2><div class="overview-stats">${[
				[
					this._catalog.entities.filter((e) => e.domain === "camera").length,
					"Cameras",
					"/cameras"
				],
				[
					this._catalog.entities.length,
					"Entities",
					"/sensors"
				],
				[
					this._catalog.recipients.length,
					"Destinations",
					"/recipients"
				],
				[
					this._drafts.filter((e) => !e.is_template).length,
					"Profiles",
					"/drafts"
				]
			].map(([e, t, n]) => E`<a class="stat-card" href=${I(`${n}`)} @click=${this.navigate}><strong>${e}</strong><span>${t}</span></a>`)}</div>
        ${this.listDrafts()}`;
			default: return E`<h2>Page not available</h2><a href=${I("")} @click=${this.navigate}>Back to Overview</a>`;
		}
	}
	navLink([e, t, n], r) {
		return E`<a class="nav-link" href=${I(e ? `/${e}` : "")}
      aria-current=${r === e ? "page" : "false"} @click=${this.navigate}>${L(n)}<span>${t}</span></a>`;
	}
	navGroups(e, t = !1) {
		return E`<div class="nav-groups">${Nt.map(([n, r]) => E`<div class="nav-group"><h3>${n}</h3>${(t ? r.filter(([e]) => !$.some(([t]) => t === e)) : r).map((t) => this.navLink(t, e))}</div>`)}</div>`;
	}
	openMore() {
		this.renderRoot.querySelector("#more-views")?.showModal(), this._moreOpen = !0;
	}
	closeMore() {
		this.renderRoot.querySelector("#more-views[open]")?.close();
	}
	backButton() {
		return E`<button class="icon-button" type="button" aria-label="Back to previous page" title="Back" @click=${this.goBack}>${L("arrow-left")}</button>`;
	}
	previewProgress(e) {
		let t = e.running ? `${e.completed}/${e.total}` : e.failed ? "Failed" : `${e.ready}/${e.total}`, n = e.running ? `${e.completed} of ${e.total} cameras checked` : `${e.ready} of ${e.total} previews available`;
		return E`<div class="preview-progress" role="status" title=${e.failed ? "Thumbnail refresh failed" : n}>
      <span>${L("image-outline")} <span class="progress-label">Stills</span> <strong>${t}</strong></span>
      <progress aria-label="Camera thumbnail refresh progress" .value=${e.completed} max=${Math.max(1, e.total)}></progress>
    </div>`;
	}
	render() {
		if (!this.hass) return E`<main role=${this._error ? "alert" : "status"}>${this._error || "Waiting for Home Assistant…"}</main>`;
		if (!this.hass.user.is_admin) return E`<main role="alert">Administrator access required.</main>`;
		let e = this.route.path.split("/").filter(Boolean)[0] ?? "", t = e === "event" ? "events" : e === "wizard" ? "drafts" : e, n = !!F();
		return E`${n ? "" : E`<header class="native-header">
      ${this.backButton()}
      ${this.narrow ? E`<button class="icon-button" type="button" aria-label="Open sidebar" @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}))}>${L("menu")}</button>` : ""}
      <h1>Camera Event Manager</h1>
    </header>`}
    <div class="shell">
      <nav class="desktop-nav" aria-label="Camera Event Manager views">${this.navGroups(t)}</nav>
      <main id="view-content" tabindex="-1" aria-label="Camera Event Manager content" @click=${this.navigate}>
        <div class="toolbar">
          ${n && e ? this.backButton() : ""}
          ${e === "wizard" ? "" : E`<button type="button" class="primary command" aria-label="Create Monitoring Profile" ?disabled=${!this._catalog} @click=${() => this.newDraft()}>${L("playlist-plus")}<span class="wide-label">Create Monitoring Profile</span><span class="compact-label">New profile</span></button>`}
          <button type="button" class="command" aria-label="Refresh discovery" title=${this._previewBatch ? "Refresh discovery and camera thumbnails" : "Refresh discovery"} ?disabled=${this._manualRefresh} @click=${() => void this.refresh(!0)}>${L("refresh")}<span class="refresh-label">Refresh discovery</span></button>
          ${this._previewBatch ? this.previewProgress(this._previewBatch) : ""}
          <span class="discovery-status" role="status">${this._manualRefresh ? "Refreshing discovery…" : this._refreshFailed ? "Discovery refresh failed" : this._catalog ? "Discovery ready" : "Loading discovery…"}${this._lastRefresh && !this._manualRefresh && !this._refreshFailed ? ` • Refreshed at ${this._lastRefresh}` : ""}${this._dirty ? " • Unsaved draft changes" : ""}</span>
        </div>
        ${this._error ? E`<p class="notice error" role="alert">${this._error}</p>` : ""}${this._message ? E`<p class="notice" role="status">${this._message}</p>` : ""}
        ${this.body()}
      </main>
    </div>
    <nav class="mobile-nav" aria-label="Quick navigation">
      ${$.map((e) => this.navLink(e, t))}
      <button class="more-button" type="button" aria-controls="more-views" aria-haspopup="dialog"
        aria-expanded=${String(this._moreOpen)} ?data-active=${!$.some(([e]) => e === t)}
        @click=${this.openMore}>${L("menu")}More</button>
    </nav>
    <dialog id="more-views" aria-labelledby="more-title" @close=${() => {
			this._moreOpen = !1;
		}}
      @click=${(e) => {
			e.target === e.currentTarget && this.closeMore();
		}}>
      <header class="menu-header"><h2 id="more-title">More views</h2><button class="icon-button" type="button" aria-label="Close views" @click=${this.closeMore}>${L("close")}</button></header>
      <nav aria-label="Additional views">${this.navGroups(t, !0)}</nav>
    </dialog>`;
	}
};
customElements.get("ha-cem-panel") || customElements.define("ha-cem-panel", Pt);
export { Pt as HaCemPanel };
