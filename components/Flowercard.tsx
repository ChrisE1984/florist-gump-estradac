"use client"

import { Button } from "./ui/button";

interface FlowerCardProps {
    name: string;
    color: string;
    price: number;
    onAddToCart: (flower: { name: string; color: string; price: number }) => void;
}

export function FlowerCard({ name, color, price, onAddToCart }: FlowerCardProps) {
  const handleCart = () => onAddToCart({ name, color, price });
    return(
        <article>
            <h2 className="text-xl font-bold text-green-500">{name}</h2>
            <p className=" text-lg text-green-900">{color}</p>
            <p className="text-sm text-green-500">${price.toFixed(2)}</p>
            <Button onClick={handleCart}>Add to Bouquet</Button>
        </article>
    );
}