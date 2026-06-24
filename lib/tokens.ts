import { prisma } from "./prisma";

export async function deductToken(userId: string): Promise<boolean> {
  const balance = await prisma.tokenBalance.findUnique({ where: { userId } });
  if (!balance) return false;

  const available = (balance.included - balance.used) + balance.purchased;
  if (available <= 0) return false;

  const remainingIncluded = balance.included - balance.used;
  if (remainingIncluded > 0) {
    await prisma.tokenBalance.update({
      where: { userId },
      data: { used: { increment: 1 } }
    });
  } else {
    await prisma.tokenBalance.update({
      where: { userId },
      data: { purchased: { decrement: 1 } }
    });
  }

  return true;
}
