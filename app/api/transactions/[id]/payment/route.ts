import { NextRequest, NextResponse } from 'next/server';
import { transactionService } from '@/lib/services/transactionService';

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const { paymentStatus, paymentDate, paymentMethod } = body;

        if (!paymentStatus) {
            return NextResponse.json(
                { error: 'paymentStatus is required' },
                { status: 400 }
            );
        }

        const transaction = await transactionService.updatePaymentStatus(
            params.id,
            paymentStatus,
            paymentDate ? new Date(paymentDate) : undefined,
            paymentMethod
        );

        return NextResponse.json(transaction);
    } catch (error) {
        console.error('Error updating payment status:', error);
        return NextResponse.json(
            { error: 'Failed to update payment status' },
            { status: 500 }
        );
    }
}

