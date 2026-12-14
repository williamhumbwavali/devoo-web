import { Suspense } from 'react';
import Link from 'next/link';
import Brand from '@/components/Brand';
import ResetForm from './ResetForm';

export default function ResetPasswordPage() { return <main className="auth-page grid min-h-screen place-items-center px-4"><div className="w-full max-w-md"><Link href="/login"><Brand /></Link><div className="mt-7"><Suspense fallback={<div className="card p-8">A validar o link…</div>}><ResetForm /></Suspense></div></div></main>; }
