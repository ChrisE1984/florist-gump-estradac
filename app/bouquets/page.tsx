"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FlowerCard } from "@/components/Flowercard";
import { flowersList } from "@/lib/flowers";
import type { Flowers } from "@/types/flowers";

export default function BouquetsPage() {
  const [bouquet, setBouquet] = useState<Flowers[]>([]);
  const bouquetTotal = bouquet.reduce((total, flower) => total + flower.price, 0);

  const addToBouquet = (flower: Flowers) => {
    setBouquet((currentBouquet) => [...currentBouquet, flower]);
  };

  return (
    <main>
        <p className="mb-4 text-green-900">
          Flowers in your bouquet: {bouquet.length} — Total: ${bouquetTotal.toFixed(2)}
        </p>
        <div className="grid grid-cols-3 gap-4">
            {
        flowersList.map((flower) => (
                <Card key={flower.name}>
                    <CardHeader>
                        <CardTitle>
                        Flower
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <FlowerCard
                            name={flower.name}
                            color={flower.color}
                            price={flower.price}
                            onAddToCart={addToBouquet}
                        />
                    </CardContent>
                </Card>
                ))
            }

        </div>
    </main>
  )
}