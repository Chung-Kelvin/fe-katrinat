import Image from "next/image";

export type ProductCardProps = {
    id?: string;
    nameProd?: string;
    price?: number | string;
    imageUrl?: string;
    colors?: string[];
    discount?: number;
    oldPrice?: number | string;
};

export default function ProductCard({
                                        id, nameProd = "Áo hai dây bra nhẹ thoáng", price = "249.000đ",
                                        imageUrl = "/picture.webp", colors
                                    }: ProductCardProps) {

    const props: ProductCardProps = {
        imageUrl: "public/picture.webp"
    }

    return (

        <div className="card-container  items-center gap-3 relative space-y-2">
            {/* IMAGE PRODUCT */}
            <div>
                <Image className="rounded-md" width={270} height={120} src={imageUrl} alt={nameProd}/>
            </div>
            {/* INFOR PRODUCT */}
            <div className="space-y-1">
                <div className="flex items-baseline gap-1"><p
                    className="overflow-x-hidden text-ellipsis text-price-md !font-extrabold lg:text-price-xl">{price}</p>
                </div>
                <h3 className="line-clamp-1 text-body-sm lg:text-body-lg">{nameProd}</h3>
                <div className="no-scrollbar flex gap-2 overflow-x-auto p-[2px]">
                    <div
                        className="size-6 min-w-6 cursor-pointer rounded-full border-white ring-2 border-[1px] ring-border-brand"
                    ></div>
                </div>
            </div>
        </div>
    )
}