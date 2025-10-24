import { PublicKey, Connection } from "@solana/web3.js";
import { AnchorProvider } from "@coral-xyz/anchor";
import { 
  fetchIDL, 
  resolveInstruction, 
  hashInstructionName 
} from "./anchor-helpers";

export interface ValidationResult {
  isValid: boolean;
  message: string;
  instruction?: any;
  discriminator?: string;
}

export class MethodValidator {
  private connection: Connection;
  private provider: AnchorProvider;

  constructor(connection: Connection, provider: AnchorProvider) {
    this.connection = connection;
    this.provider = provider;
  }

  async validateMethod(
    programId: string,
    methodIdentifier: string
  ): Promise<ValidationResult> {
    try {
      const programPubkey = new PublicKey(programId);
      
      // First, try to fetch the IDL to see if it's an Anchor program
      const idl = await fetchIDL(programPubkey, this.provider);
      
      if (!idl) {
        return {
          isValid: false,
          message: "Could not fetch IDL. This might not be an Anchor program or the program ID might be incorrect."
        };
      }

      // Try to resolve the instruction
      const instruction = await resolveInstruction(
        programPubkey,
        methodIdentifier,
        this.provider
      );

      if (instruction) {
        const discriminator = hashInstructionName(instruction.name);
        return {
          isValid: true,
          message: `✅ Valid method found: ${instruction.name}`,
          instruction,
          discriminator
        };
      } else {
        return {
          isValid: false,
          message: `❌ Method "${methodIdentifier}" not found in program. Available methods: ${idl.instructions.map(i => i.name).join(", ")}`
        };
      }
    } catch (error) {
      console.error("Validation error:", error);
      return {
        isValid: false,
        message: `Error validating method: ${error instanceof Error ? error.message : "Unknown error"}`
      };
    }
  }

  async getProgramMethods(programId: string): Promise<string[]> {
    try {
      const programPubkey = new PublicKey(programId);
      const idl = await fetchIDL(programPubkey, this.provider);
      
      if (!idl) return [];
      
      return idl.instructions.map(inst => inst.name);
    } catch (error) {
      console.error("Error fetching program methods:", error);
      return [];
    }
  }
}

// Utility function to create a validator with default connection
export function createValidator(): MethodValidator {
  const { Connection } = require("@solana/web3.js");
  const connection = new Connection("https://mainnet.helius-rpc.com/?api-key=3c5328dc-0cef-49ff-a724-368d377fe468");
  
  const dummyWallet = {
    publicKey: new PublicKey("11111111111111111111111111111111"),
    signTransaction: async (tx: any) => tx,
    signAllTransactions: async (txs: any[]) => txs,
  };
  
  const provider = new AnchorProvider(connection, dummyWallet, {});
  return new MethodValidator(connection, provider);
}