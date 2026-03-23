// Define this in your Amplify backend (data/resource.ts)
export type ContractStatus =
  | "DRAFT"
  | "PENDING_SIGNATURES"
  | "ACTIVE"
  | "COMPLETED"
  | "DISPUTED";

export interface ContractRecord {
  id: string;
  title: string;
  clauses: string;
  providerId: string;
  clientId: string;
  witnessIds: string[]; // Exactly 2
  status: ContractStatus;
  solanaHash?: string; // Anchored on-chain
  mediaUrl?: string; // S3 bucket link for the Work-Tok video
  createdAt: string;
}
