import ProductCard, {ProductCardProps} from "@/components/ui/card-product";
import {ChevronLeft, ChevronRight} from "lucide-react";

type GroupCardProps = {
    products: ProductCardProps[]
}

export default function GroupCardProduct({products}: GroupCardProps) {
    return (
        <>
            {/*<Image*/}
            {/*    className=" object-cover" loading="lazy"*/}
            {/*    fill*/}
            {/*    src={"https://buggy.yodycdn.com/images/home-collection-product-dt/09da82fc7dfdaea568441eed9cf9947a.webp?width=2688&amp;height=360"}*/}
            {/*    alt={"home-product"}/>*/}

            <div className="flex gap-3">
                {
                    products.map((item: ProductCardProps) => (
                        <ProductCard
                            key={item.id}
                            nameProd={item.nameProd}
                            price={item.price}
                            imageUrl={item.imageUrl}
                            colors={item.colors}
                        />
                    ))
                }
            </div>
            <div className="hidden items-center justify-center gap-4 lg:flex">
                <button
                    className="rounded-full justify-center focus-visible:ring-ring inline-flex items-center gap-2 whitespace-nowrap rounded-rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 border border-border-primary bg-theme-bg text-theme-text hover:bg-theme-surface-hover [&amp;_svg]:text-theme-text h-11 text-label-md [&amp;_svg]:size-5 p-3"
                    aria-label="Previous">
                    <span
                        className="focus-visible:ring-ring inline-flex items-center gap-2 whitespace-nowrap rounded-rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 size-5 min-w-5">
                        <ChevronLeft size={20} color="#111928"/>
                    </span>
                </button>
                <p className="text-theme-text text-body-xl w-8 text-center">1/3</p>
                <button
                    className="rounded-full justify-center focus-visible:ring-ring inline-flex items-center gap-2 whitespace-nowrap rounded-rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 border border-border-primary bg-theme-bg text-theme-text hover:bg-theme-surface-hover [&amp;_svg]:text-theme-text h-11 text-label-md [&amp;_svg]:size-5 p-3"
                    aria-label="Next"><span
                    className="focus-visible:ring-ring inline-flex items-center gap-2 whitespace-nowrap rounded-rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 size-5 min-w-5">
                    <ChevronRight size={20} color="#111928"/>
                </span>
                </button>
            </div>
        </>
    )
}