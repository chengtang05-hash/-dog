export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container mx-auto py-10 px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <span className="text-xl font-bold text-primary">🐾 DogLove</span>
                        <p className="mt-4 text-sm text-muted-foreground">
                            Connecting loving families with dogs in need of a forever home.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Adopt</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Available Dogs</li>
                            <li>Success Stories</li>
                            <li>Adoption Process</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Community</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Volunteer</li>
                            <li>Events</li>
                            <li>Blog</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Email: hello@doglove.com</li>
                            <li>Phone: (555) 123-4567</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} DogLove Adoption Platform. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
