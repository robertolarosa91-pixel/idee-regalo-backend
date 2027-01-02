//#region ../idee-regalo/src/lib/santa.js
var e = 120, t = (t) => String(t ?? "").replace(/[\p{C}\s]+/gu, " ").trim().slice(0, e);
function n(e, t) {
	let n = t >>> 0;
	return e.map((e) => (n = Math.imul(n ^ n >>> 15, 739982445) + 2654435769 >>> 0, e ^ n >>> 24));
}
var r = (e) => Uint8Array.from(atob(e.replaceAll("-", "+").replaceAll("_", "/")), (e) => e.charCodeAt(0));
function i(e) {
	try {
		let i = r(e.replace(/^#/, ""));
		if (i.length < 6 || i.length > 2e3) return null;
		let a = new DataView(i.buffer).getUint32(0), o = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(n(i.slice(4), a)));
		if (!Array.isArray(o) || o.length !== 6) return null;
		let [s, c, l, u, d, f] = o.map(t);
		return c && l ? {
			title: s,
			giver: c,
			receiver: l,
			budget: u,
			when: d,
			note: f
		} : null;
	} catch {
		return null;
	}
}
//#endregion
//#region sito/pagina.js
var a = (e) => document.getElementById(e);
function o(e, t, ...n) {
	let r = Object.assign(document.createElement(e), t);
	return r.append(...n.filter(Boolean)), r;
}
var s = (e) => `immagini/oggetti/${e}.webp`, c = (e, t) => t && o("div", {}, o("dt", { textContent: e }), o("dd", { textContent: t }));
function l({ title: e, text: t, name: n = "", image: r, reveal: i = !1, details: o = [] }) {
	a("title").textContent = e, a("text").textContent = t, a("name").textContent = n, a("picture").src = r, a("reveal").hidden = !i, a("after").hidden = !n, a("details").replaceChildren(...o.filter(Boolean));
}
function u() {
	let e = i(location.hash);
	if (!e) {
		l({
			title: "Questo link non funziona",
			text: "È incompleto: chiedi a chi ha fatto il sorteggio di mandartelo di nuovo.",
			image: "immagini/babbo.webp"
		});
		return;
	}
	let { title: t, giver: n, receiver: r, budget: o, when: u, note: d } = e, f = () => l({
		title: `Ciao ${n}!`,
		text: `${t ? `Partecipi a «${t}». ` : ""}Tocca il pulsante per scoprire a chi fai il regalo. È un segreto: guarda da solo!`,
		image: "immagini/babbo.webp",
		reveal: !0
	}), p = () => {
		l({
			title: `${n}, farai il regalo a`,
			text: "",
			name: r,
			image: s("pacco"),
			details: [
				c("Quanto spendere", o),
				c("Quando", u),
				c("Un messaggio per tutti", d)
			]
		});
		let e = a("secret");
		e.classList.remove("appear"), e.getBoundingClientRect(), e.classList.add("appear"), a("name").focus();
	};
	a("reveal").onclick = p, a("hide").onclick = f, f();
}
window.addEventListener("hashchange", u), u();
//#endregion
