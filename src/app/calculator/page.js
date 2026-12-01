import { redirect } from 'next/navigation';

export default function CalculatorRootRedirect() {
  redirect('/calculators');
}
