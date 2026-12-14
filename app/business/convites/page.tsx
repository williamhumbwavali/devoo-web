import { Suspense } from 'react';
import InviteResponse from './InviteResponse';
export default function InvitationsPage(){return <Suspense fallback={<div className="card">A carregar convites…</div>}><InviteResponse/></Suspense>}
