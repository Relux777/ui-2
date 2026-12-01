export default function MacBookSectionComponent() {
    return (
        <div className="flex-1">
            <div className={[
                "h-460 w-70% ",
                "p-2 overflow-hidden m-auto br-t-16",
                "bg-[linear-gradient(180deg,#5f5f66_0%,#2e2e33_45%,#4b4b52_55%,#1c1c20_100%)] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)]",
                "border-3",
                ].join(" ")}>
                <div className="relative h-full br-t-16 p-10 overflow-y-auto scrollbar-none bg-background ">
123
                </div>
            </div>
            <div className={[
                "h-14 br-t-4",
                "bg-[linear-gradient(160deg,#2b2b33,#0f0f12)]",
                ].join(" ")}>
                <div className="w-100 h-7 br-b-8 m-auto bg-[linear-gradient(135deg,#4f4f4f,#2d2c2b)]"></div>
            </div>
            <div className={[
                "h-8 br-b-8",
                "bg-gradient-dark",
                ].join(" ")}>
            </div>
        </div>
    )
}