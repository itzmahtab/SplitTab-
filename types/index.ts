import { Category } from "@/app/generated/prisma/enums";
// Re-export Prisma enum so components don't import from @prisma/client directly
export { Category };

export type GroupWithCounts = {
  id: string;
  name: string;
  description: string | null;
  currency: string;
  createdAt: Date;
  _count: {
    members: number;
    expenses: number;
  };
};

export type MemberWithSplits = {
  id: string;
  name: string;
  email: string | null;
  groupId: string;
};

export type ExpenseWithRelations = {
  id: string;
  description: string;
  amount: string;         // Decimal serializes to string in JSON
  date: string;
  category: Category;
  paidBy: {
    id: string;
    name: string;
  };
  splits: {
    id: string;
    amount: string;
    member: {
      id: string;
      name: string;
    };
  }[];
};

export type Balance = {
  memberId: string;
  memberName: string;
  netBalance: number;     // positive = owed money, negative = owes money
};

export type Settlement = {
  from: string;           // member name
  to: string;
  amount: number;
};

export type GroupDetail = {
  id: string;
  name: string;
  description: string | null;
  currency: string;
  members: MemberWithSplits[];
  expenses: ExpenseWithRelations[];
};