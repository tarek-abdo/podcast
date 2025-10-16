import Link from 'next/link';
import { Header } from '@/components/Header';

export default function NotFound() {
  return (
    <div>
      <Header />
      <div className="max-w-3xl mx-auto py-10 px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Episode Not Found</h1>
        <p className="text-gray-600 mb-6">
          The episode you're looking for doesn't exist or may have been removed.
        </p>
        <Link 
          href="/episodes" 
          className="inline-block bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          View All Episodes
        </Link>
      </div>
    </div>
  );
}
