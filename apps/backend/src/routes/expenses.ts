import express, { Request, Response } from 'express';

const router = express.Router();

// Get all expenses
router.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    expenses: [
      {
        id: '1',
        merchant: 'Uber',
        amount: 45.50,
        category: 'Transportation',
        date: new Date().toISOString(),
        status: 'APPROVED'
      },
      {
        id: '2',
        merchant: 'Lunch Meeting',
        amount: 125.00,
        category: 'Food',
        date: new Date().toISOString(),
        status: 'PENDING'
      }
    ]
  });
});

// Create expense
router.post('/', (req: Request, res: Response) => {
  const { merchant, amount, category } = req.body;
  res.json({
    success: true,
    expense: {
      id: '3',
      merchant,
      amount,
      category,
      date: new Date().toISOString(),
      status: 'DRAFT'
    }
  });
});

// Get expense by ID
router.get('/:id', (req: Request, res: Response) => {
  res.json({
    success: true,
    expense: {
      id: req.params.id,
      merchant: 'Sample Expense',
      amount: 100,
      category: 'Business',
      date: new Date().toISOString(),
      status: 'PENDING'
    }
  });
});

// Update expense
router.put('/:id', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Expense updated',
    expense: req.body
  });
});

// Delete expense
router.delete('/:id', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Expense deleted'
  });
});

export default router;
