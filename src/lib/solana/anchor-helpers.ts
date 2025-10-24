import { createHash } from "crypto";
import type { Idl } from "@coral-xyz/anchor";
import { AnchorProvider, Program, setProvider } from "@coral-xyz/anchor";
import { type Connection, PublicKey } from "@solana/web3.js";

/**
 * Hashes an instruction name to its SHA-256 discriminator (first 8 bytes as hex).
 * @param instructionName The instruction name (e.g., "create_user")
 * @returns The discriminator as a hex string (e.g., "0x1f8a7d6c6e4a8b9f")
 */
export function hashInstructionName(instructionName: string): string {
	const hash = createHash("sha256").update(instructionName).digest("hex");
	return "0x" + hash.substring(0, 16); // First 8 bytes (16 hex chars)
}

/**
 * Fetches the IDL for a given program ID from the Solana network.
 * @param programId The public key of the Anchor program
 * @param connection The Solana connection instance
 * @returns The IDL object or null if not found
 */
export async function fetchIDL(
	programId: PublicKey,
	provider: any,
): Promise<Idl | null> {
	try {
		const idl = await Program.fetchIdl(programId, provider);
		return idl;
	} catch (error) {
		console.error("Failed to fetch IDL:", error);
		return null;
	}
}

/**
 * Finds an instruction in the IDL by its name.
 * @param idl The IDL object
 * @param instructionName The instruction name
 * @returns The instruction object or null if not found
 */
export function findInstructionByName(idl: Idl, instructionName: string): any {
	return idl.instructions.find((inst) => inst.name === instructionName) || null;
}

/**
 * Converts a discriminator hex string to a byte array.
 * @param discriminator The discriminator as hex (e.g., "0x1f8a7d6c6e4a8b9f")
 * @returns The byte array
 */
function discriminatorToBytes(discriminator: string): number[] {
	const hex = discriminator.startsWith("0x")
		? discriminator.slice(2)
		: discriminator;
	const bytes: number[] = [];
	for (let i = 0; i < hex.length; i += 2) {
		bytes.push(parseInt(hex.substring(i, i + 2), 16));
	}
	return bytes;
}

/**
 * Finds an instruction in the IDL by its discriminator.
 * @param idl The IDL object
 * @param discriminator The discriminator as hex string
 * @returns The instruction object or null if not found
 */
export function findInstructionByDiscriminator(
	idl: Idl,
	discriminator: string,
): any {
	const discBytes = discriminatorToBytes(discriminator);
	return (
		idl.instructions.find((inst) => {
			return inst.discriminator && arraysEqual(inst.discriminator, discBytes);
		}) || null
	);
}

/**
 * Checks if two arrays are equal.
 * @param a First array
 * @param b Second array
 * @returns True if equal
 */
function arraysEqual(a: number[], b: number[]): boolean {
	return a.length === b.length && a.every((val, index) => val === b[index]);
}

/**
 * Resolves an instruction by user input (name or discriminator) for a given program.
 * First tries to match by discriminator (hashed from input), then by name as fallback.
 * @param programId The public key of the Anchor program
 * @param userInput The user-provided instruction name or discriminator
 * @param connection The Solana connection instance
 * @returns The resolved instruction or null if not found
 */
export async function resolveInstruction(
	programId: PublicKey,
	userInput: string,
	provider: any,
): Promise<any> {
	const discriminator = hashInstructionName(userInput);
	const idl = await fetchIDL(programId, provider);
	if (!idl) return null;

	// First try by discriminator
	let inst = findInstructionByDiscriminator(idl, discriminator);
	if (inst) return inst;

	// Fallback to name
	return findInstructionByName(idl, userInput);
}

/**
 * Checks if a Solana program is owned by the specified user (i.e., if the user's wallet is the upgrade authority).
 * @param programId The public key of the program
 * @param userWalletAddress The user's wallet public key
 * @param connection The Solana connection instance
 * @returns True if the user owns the program, false otherwise
 */
export async function isProgramOwnedByUser(
	programId: PublicKey,
	userWalletAddress: PublicKey,
	connection: Connection,
): Promise<boolean> {
	try {
		const programAccount = await connection.getAccountInfo(programId);
		if (!programAccount) return false;

		// Extract program data account pubkey (offset 4-35 in program account data)
		const programDataAccount = new PublicKey(
			programAccount.data.subarray(4, 36),
		);

		const programDataInfo = await connection.getAccountInfo(programDataAccount);
		if (!programDataInfo) return false;

		// Extract upgrade authority pubkey (offset 4-35 in program data account)
		const upgradeAuthority = new PublicKey(
			programDataInfo.data.subarray(4, 36),
		);

		return upgradeAuthority.equals(userWalletAddress);
	} catch (error) {
		console.error("Error checking program ownership:", error);
		return false;
	}
}

// NOTE: This does not work in devnet -> IDL fetching doesn't work on devnet because the Anchor IDL program (responsible for storing and serving IDLs on-chain) is only deployed on mainnet, not devnet.
// An example function that shows the flow of how to validate if the instruction is a anchor program and the instructionName exists in that program
// If you want to check this function by running it, simply paste this in your terminal
// bun -e "(async () => { const { testFn } = await import('./src/lib/solana/anchor-helpers.ts'); console.log('Result:', await testFn()); })()"
export async function testFn(): Promise<boolean> {
  const programId = new PublicKey(
    "SW1TCH7qEPTdLsDHRgPuMQjbQxKdH2aBStViMFnt64f" // Switchboard program on mainnet
  );
  const instructionName = "aggregatorAddJob";

  // Connect to mainnet
  const { Connection } = await import("@solana/web3.js");
  // const connection = new Connection("<MAINNET_RPC_URL>");
  const connection = new Connection(process.env.RPC_URL!);
  // We will use users wallet here, anchor provider needs a wallet to create a provider
  const dummyWallet = {
    publicKey: new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
    signTransaction: async (tx: any) => tx,
    signAllTransactions: async (txs: any[]) => txs,
  };
  const provider = new AnchorProvider(connection, dummyWallet, {});
  setProvider(provider);

  // Fetch program's IDL from program ID
  const idl = await Program.fetchIdl(programId);
  console.log("IDL fetched:", !!idl);
  if (idl)
    console.log(
      "Instructions:",
      idl.instructions.map((i) => i.name),
    );
  if (!idl) return false; // Not an Anchor program or IDL not found

  // Check if user owns the program they are interacting with 
//   const userWallet = dummyWallet.publicKey;
//   const isOwned = await isProgramOwnedByUser(programId, userWallet, connection);
//   if (!isOwned) {
//   	throw new Error("You do not own this program.");
//   }

  // Check if instruction name exists in fetched program's IDL
  const instruction = await resolveInstruction(
    programId,
    instructionName,
    provider,
  );
  return instruction !== null;
}
