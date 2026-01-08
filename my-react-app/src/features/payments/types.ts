export interface Payment {
  id: number;
  description: string;
  amount: number;
  status: "Pending" | "Approved" | "Rejected";
}
