
import { NextResponse } from 'next/server';

export async function GET() {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));

    // Randomize usage/latency slightly to make it look alive
    const getRandomLatency = () => Math.floor(Math.random() * 50) + 20;

    return NextResponse.json({
        status: 'operational', // overall status
        last_updated: new Date().toISOString(),
        components: [
            { id: 'api', name: 'sys_api', status: 'operational', latency: getRandomLatency() },
            { id: 'db', name: 'sys_db', status: 'operational', latency: getRandomLatency() + 10 },
            { id: 'auth', name: 'sys_auth', status: 'operational', latency: getRandomLatency() },
            { id: 'payment', name: 'sys_payment', status: 'operational', latency: getRandomLatency() + 100 },
        ]
    });
}
