import { Request, Response } from 'express';
import { prisma } from '../utils/db';
import { AuthRequest } from '../middlewares/auth';

export const getChallans = async (req: Request, res: Response): Promise<void> => {
  try {
    const challans = await prisma.challan.findMany({
      include: { customer: true, items: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(challans);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch challans' });
  }
};

export const getChallanById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const challan = await prisma.challan.findUnique({
      where: { id },
      include: { customer: true, items: true }
    });
    if (!challan) {
      res.status(404).json({ error: 'Challan not found' });
      return;
    }
    res.json(challan);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch challan' });
  }
};

export const createChallan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { customerId, items, status } = req.body;
    // items: Array<{ productId: string, quantity: number }>

    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    // Validation for items and stock
    let totalQty = 0;
    const challanItemsData: any[] = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        res.status(404).json({ error: `Product ${item.productId} not found` });
        return;
      }
      if (status === 'CONFIRMED' && product.currentStock < item.quantity) {
        res.status(400).json({ error: `Insufficient stock for product: ${product.name}` });
        return;
      }

      totalQty += item.quantity;
      challanItemsData.push({
        productSnapshot: product, // Store snapshot of the product
        quantity: item.quantity,
      });
    }

    // Start a transaction
    const challan = await prisma.$transaction(async (tx) => {
      const newChallan = await tx.challan.create({
        data: {
          challanNo: `CHL-${Date.now()}`,
          customerId,
          totalQty,
          status: status || 'DRAFT',
          createdBy: req.user!.id,
          items: {
            create: challanItemsData
          }
        },
        include: { items: true }
      });

      if (status === 'CONFIRMED') {
        // Reduce stock and log movement
        for (const item of items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { currentStock: { decrement: item.quantity } }
          });
          await tx.stockMovement.create({
            data: {
              productId: item.productId,
              quantity: item.quantity,
              type: 'OUT',
              reason: `Challan Confirmed: ${newChallan.challanNo}`,
              createdBy: req.user!.id
            }
          });
        }
      }
      return newChallan;
    });

    res.status(201).json(challan);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create challan' });
  }
};
