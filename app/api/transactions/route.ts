import { NextRequest, NextResponse } from 'next/server';
import { transactionService } from '@/lib/services/transactionService';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const filters: any = {};

        if (searchParams.get('processorId')) {
            filters.processorId = searchParams.get('processorId');
        }
        if (searchParams.get('buyerId')) {
            filters.buyerId = searchParams.get('buyerId');
        }
        if (searchParams.get('status')) {
            filters.status = searchParams.get('status');
        }
        if (searchParams.get('paymentStatus')) {
            filters.paymentStatus = searchParams.get('paymentStatus');
        }

        const transactions = await transactionService.getTransactions(filters);

        return NextResponse.json(transactions);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        return NextResponse.json(
            { error: 'Failed to fetch transactions' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const transaction = await transactionService.createTransaction(body);

        return NextResponse.json(transaction, { status: 201 });
    } catch (error) {
        console.error('Error creating transaction:', error);
        return NextResponse.json(
            { error: 'Failed to create transaction' },
            { status: 500 }
        );
    }
}

