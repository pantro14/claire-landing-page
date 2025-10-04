import Link from 'next/link';
import { Logo } from '@/components/icons/logo';

export function Footer() {
    return (
        <footer className="bg-background border-t">
            <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <Logo className="h-6 w-auto" />
                </div>
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Clair-E. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
