//#region node_modules/.nitro/vite/services/ssr/assets/vizzionpay-CAwTaQDH.js
var VIZZIONPAY_API = "https://app.vizzionpay.com.br/api/v1/gateway";
var VIZZIONPAY_3DS_SDK = {
	src: "https://app.vizzionpay.com.br/sdk/v1/1.0.0/3ds.js",
	integrity: "sha384-MnuCKMva2/ZY14UXBhisMhe42LC5iWechvPVYX9fgCKPskuZeqEBwKbPWPHYYq+5"
};
var digits = (s) => s.replace(/\D/g, "");
var reais = (cents) => Math.round(cents) / 100;
function vizzionHeaders(publicKey, secretKey) {
	return {
		"x-public-key": publicKey,
		"x-secret-key": secretKey
	};
}
function phoneForGateway(phone) {
	let d = digits(phone);
	if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
	return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
}
function baseCharge(order, input, identifier, callbackUrl) {
	const { customer, address, tracking = {} } = input;
	const utm = Object.fromEntries([
		"utm_source",
		"utm_medium",
		"utm_campaign",
		"utm_content",
		"utm_term"
	].filter((k) => tracking[k]).map((k) => [k, tracking[k]]));
	return {
		identifier,
		amount: reais(order.totals.total),
		...order.totals.shipping > 0 ? { shippingFee: reais(order.totals.shipping) } : {},
		...order.totals.discount > 0 ? { discount: reais(order.totals.discount) } : {},
		client: {
			name: customer.name,
			email: customer.email,
			phone: phoneForGateway(customer.phone),
			document: digits(customer.document)
		},
		products: order.products.map((p) => ({
			id: p.code,
			name: p.name,
			quantity: p.quantity,
			price: reais(p.unit_price),
			physical: true
		})),
		...callbackUrl ? { callbackUrl } : {},
		metadata: {
			provider: "Croca",
			orderId: identifier,
			entrega: `${address.street}, ${address.number}${address.complement ? ` - ${address.complement}` : ""} - ${address.district}, ${address.city}/${address.state.toUpperCase()} - CEP ${digits(address.zipcode)}`,
			...utm
		}
	};
}
function pixReceiveBody(order, input, identifier, callbackUrl) {
	return baseCharge(order, input, identifier, callbackUrl);
}
function cardReceiveBody(order, input, identifier, callbackUrl, card, installments, ip) {
	const base = baseCharge(order, input, identifier, callbackUrl);
	const zip = digits(input.address.zipcode);
	return {
		...base,
		clientIp: ip || "0.0.0.0",
		installments,
		client: {
			...base.client,
			address: {
				country: "BR",
				zipCode: `${zip.slice(0, 5)}-${zip.slice(5)}`,
				state: input.address.state.toUpperCase(),
				city: input.address.city,
				neighborhood: input.address.district,
				street: input.address.street,
				number: input.address.number,
				...input.address.complement ? { complement: input.address.complement } : {}
			}
		},
		card: {
			number: digits(card.number),
			owner: card.holderName,
			expiresAt: `${card.expiryYear}-${card.expiryMonth}`,
			cvv: digits(card.cvv)
		}
	};
}
function screenStatus(status) {
	const s = String(status || "PENDING").toUpperCase();
	if (s === "COMPLETED" || s === "PAID" || s === "APPROVED") return "PAID";
	if (s === "EXPIRED" || s === "CANCELED" || s === "CANCELLED") return "CANCELLED";
	if (s === "FAILED" || s === "REJECTED" || s === "REFUNDED" || s === "CHARGED_BACK" || s === "ERROR") return "FAILED";
	return "PENDING";
}
function cardOutcome(res) {
	const s = String(res.status || "").toUpperCase();
	const t = String(res.transactionStatus || "").toUpperCase();
	if (t === "COMPLETED") return "PAID";
	if (res.needThreeDs === true) return "NEEDS_3DS";
	if ([
		"FAILED",
		"REJECTED",
		"CANCELED",
		"CANCELLED"
	].includes(s) || [
		"FAILED",
		"EXPIRED",
		"REFUNDED",
		"CHARGED_BACK"
	].includes(t)) return "FAILED";
	return "PENDING";
}
function phoneIntl(phone) {
	return `+55 ${phoneForGateway(phone).replace(/[()]/g, "")}`;
}
function threeDsParams(card, address, customer) {
	const zip = digits(address.zipcode);
	return {
		card: {
			number: digits(card.number),
			holderName: card.holderName,
			expiration: {
				month: Number(card.expiryMonth),
				year: Number(card.expiryYear)
			}
		},
		billingAddress: {
			street: address.street,
			number: address.number,
			neighborhood: address.district,
			city: address.city,
			regionCode: address.state.toUpperCase(),
			country: "BRA",
			postalCode: `${zip.slice(0, 5)}-${zip.slice(5)}`
		},
		customer: {
			name: customer.name,
			email: customer.email,
			document: digits(customer.document),
			phone: phoneIntl(customer.phone)
		}
	};
}
//#endregion
export { pixReceiveBody as a, vizzionHeaders as c, cardReceiveBody as i, VIZZIONPAY_API as n, screenStatus as o, cardOutcome as r, threeDsParams as s, VIZZIONPAY_3DS_SDK as t };
