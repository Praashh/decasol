export function getNonceMessage(nonce: string): string {
	return `Sign this nonce to submit: ${nonce}`;
}
