import { NextRequest, NextResponse } from 'next/server';
import { transactionService } from '@/lib/services/transactionService';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const transaction = await transactionService.getTransactionById(params.id);

        if (!transaction) {
            return NextResponse.json(
                { error: 'Transaction not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(transaction);
    } catch (error) {
        console.error('Error fetching transaction:', error);
        return NextResponse.json(
            { error: 'Failed to fetch transaction' },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const { status, ...updates } = body;

        const transaction = await transactionService.updateTransactionStatus(
            params.id,
            status,
            updates
        );

        return NextResponse.json(transaction);
    } catch (error) {
        console.error('Error updating transaction:', error);
        return NextResponse.json(
            { error: 'Failed to update transaction' },
            { status: 500 }
        );
    }
}

