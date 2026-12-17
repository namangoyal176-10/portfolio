'use client';
import { Printer } from 'lucide-react';
export function PrintButton() {
  return <button className="button secondary no-print" onClick={() => window.print()}><Printer size={18} /> Print or save PDF</button>;
}
