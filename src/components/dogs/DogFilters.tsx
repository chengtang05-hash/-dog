import { Button } from "@/components/ui/button";

export function DogFilters() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold mb-4">Filters</h3>
                <div className="space-y-4">
                    <div>
                        <h4 className="text-sm font-medium mb-2">Breed</h4>
                        <div className="space-y-2">
                            {["Golden Retriever", "Labrador", "Beagle", "Poodle", "Bulldog", "Mixed Breed"].map((breed) => (
                                <label key={breed} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span>{breed}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2">Age</h4>
                        <div className="space-y-2">
                            {["Puppy (< 1 year)", "Young (1-3 years)", "Adult (3-8 years)", "Senior (8+ years)"].map((age) => (
                                <label key={age} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span>{age}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2">Size</h4>
                        <div className="space-y-2">
                            {["Small", "Medium", "Large", "Extra Large"].map((size) => (
                                <label key={size} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span>{size}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-2">Gender</h4>
                        <div className="space-y-2">
                            {["Male", "Female"].map((gender) => (
                                <label key={gender} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span>{gender}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Button className="w-full">Apply Filters</Button>
            <Button variant="outline" className="w-full">Reset</Button>
        </div>
    );
}
