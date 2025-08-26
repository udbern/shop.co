"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/stores/cart";

const DEFAULT_SIZES = ["S", "M", "L", "XL"];
const DEFAULT_COLORS = ["Black", "White", "Blue", "Red"];

export default function DetailClient({ product }) {
	const dispatch = useDispatch();
	const gallery = useMemo(() => {
		const imgs = [product.image, product.image, product.image, product.image].filter(Boolean);
		return imgs.slice(0, 4);
	}, [product]);

	const [activeIdx, setActiveIdx] = useState(0);
	const [size, setSize] = useState(DEFAULT_SIZES[0]);
	const [color, setColor] = useState(DEFAULT_COLORS[0]);
	const [qty, setQty] = useState(1);

	const onAdd = () => {
		dispatch(addToCart({ productId: product.id, size, color, quantity: qty }));
	};

	const onBuy = () => {
		onAdd();
		window.location.href = "/cart";
	};

	return (
		<div className="max-w-6xl mx-auto py-10 px-4">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				<div className="flex gap-4">
					<div className="hidden sm:flex flex-col gap-3 w-20">
						{gallery.map((src, i) => (
							<button key={i} onClick={() => setActiveIdx(i)} className={`relative w-20 h-20 rounded-lg overflow-hidden border ${activeIdx === i ? "border-black" : "border-gray-200"}`}>
								<Image src={src} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
							</button>
						))}
					</div>
					<div className="relative flex-1 aspect-[4/5] rounded-xl overflow-hidden border">
						<Image src={gallery[activeIdx]} alt={product.name} fill className="object-cover" />
					</div>
				</div>

				<div className="flex flex-col gap-6">
					<div>
						<h1 className="text-3xl font-bold">{product.name}</h1>
						<p className="mt-2 text-gray-600">High-quality product crafted for comfort and style.</p>
						<div className="mt-3 flex items-center gap-2">
							<span className="text-xl font-bold text-black">{product.price}</span>
							{product.originalPrice && (
								<span className="text-base text-gray-500 line-through">{product.originalPrice}</span>
							)}
							{product.discount && (
								<span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
									-{product.discount}%
								</span>
							)}
						</div>
					</div>

					<div className="flex flex-col gap-4">
						<div>
							<label className="block text-sm font-medium mb-1">Color</label>
							<div className="flex flex-wrap gap-2">
								{DEFAULT_COLORS.map((c) => (
									<button key={c} onClick={() => setColor(c)} className={`px-3 py-2 rounded-full border text-sm ${color === c ? "border-black" : "border-gray-300"}`}>{c}</button>
								))}
							</div>
						</div>
						<div>
							<label className="block text-sm font-medium mb-1">Size</label>
							<div className="flex flex-wrap gap-2">
								{DEFAULT_SIZES.map((s) => (
									<button key={s} onClick={() => setSize(s)} className={`px-3 py-2 rounded-full border text-sm ${size === s ? "border-black" : "border-gray-300"}`}>{s}</button>
								))}
							</div>
						</div>
						<div className="flex items-center gap-3">
							<div className="flex items-center border rounded-full">
								<button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center">-</button>
								<span className="w-12 text-center">{qty}</span>
								<button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 flex items-center justify-center">+</button>
							</div>
							<button onClick={onAdd} className="flex-1 bg-black text-white py-3 rounded-full font-medium">Add to Cart</button>
							<button onClick={onBuy} className="flex-1 border border-black text-black py-3 rounded-full font-medium">Buy Now</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
} 