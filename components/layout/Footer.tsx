import {Mail, MapPin, Phone} from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-theme-bg-inverse">
            <div className="mx-auto space-y-8 px-3 py-11 pb-[88px] lg:mx-auto lg:max-w-screen-2xl lg:p-12">
                <div className="flex flex-col gap-8 lg:flex-row-reverse lg:justify-around">
                    <div className="flex flex-col lg:col-span-2">
                        <div>
                            <p className="text-label-lg text-theme-surface">YODY XIN CHÀO 💖</p>
                            <p className="text-large-content-md pb-4 pt-2 text-theme-surface">Chúng tôi luôn quý trọng
                                và tiếp thu mọi ý kiến đóng góp từ khách hàng, nhằm không ngừng cải thiện và nâng tầm
                                trải nghiệm dịch vụ cũng như chất lượng sản phẩm.</p>
                            <div className="flex gap-2">
                                <div className="text-field-wrapper space-y-1 w-full">
                                    <div
                                        className="flex items-center border border-border-primary rounded-full bg-theme-bg has-[:hover]:border-border-secondary has-[:focus]:border-border-brand focus-within:!border-border-brand has-[:disabled]:border-border-secondary has-[:disabled]:bg-theme-surface has-[:disabled]:text-theme-text-secondary data-[error=true]:border-border-negative [&amp;_input]:text-placeholder-md h-[34px] gap-2 px-4 py-2"
                                        data-error="false"><span className="size-4 min-w-4"><svg
                                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon"
                                        className="size-4 text-theme-text"><path stroke-linecap="round"
                                                                                 stroke-linejoin="round"
                                                                                 d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"></path></svg></span><input
                                        className="size-full border-none bg-transparent outline-none" data-error="false"
                                        id=":rt:" placeholder="Nhập địa chỉ email của bạn"/></div>
                                </div>
                                <button
                                    className="justify-center focus-visible:ring-ring inline-flex items-center gap-2 whitespace-nowrap rounded-rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 bg-brand-surface text-theme-text hover:bg-brand-surface-hover [&amp;_svg]:text-theme-text h-[34px] px-4 py-2 text-label-md [&amp;_svg]:size-4 min-w-20 lg:min-w-[143px]"
                                    aria-label="Send">Gửi
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-8 lg:flex-row">
                        <div className="flex flex-col gap-4 lg:min-w-[515px] lg:flex-row">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 lg:w-[161px]">
                                    <Phone size={48}/>
                                    <div className="space-y-[2px]"><p
                                        className="text-body-md text-theme-surface-secondary">Hotline</p><a
                                        rel="noreferrer" href="tel:18002086" target="_blank"><p
                                        className="text-label-lg break-words text-theme-surface">1800 2086</p></a>
                                        <div className="space-y-1"><p
                                            className="text-theme-text-secondary text-body-md">Bấm phím 1 để được tư vấn
                                            mua hàng</p><p className="text-theme-text-secondary text-body-md">Bấm phím 2
                                            để góp ý, khiếu nại</p></div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Mail size={24}/>
                                    <div className="space-y-[2px]"><p
                                        className="text-body-md text-theme-surface-secondary">Email</p><a
                                        rel="noreferrer" href="mailto:chamsockhachhang@yody.vn" target="_blank"><p
                                        className="text-label-lg break-words text-theme-surface">chamsockhachhang@yody.vn</p>
                                    </a></div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin size={24}/>
                                    <div className="space-y-[2px]"><p
                                        className="text-body-md text-theme-surface-secondary">Địa chỉ</p><a
                                        rel="noreferrer" href="https://maps.app.goo.gl/JM9QivNaWDvqLxhZ6"
                                        target="_blank"><p
                                        className="text-label-lg break-words text-theme-surface">Đường An Định - Phường
                                        Việt Hoà - TP Hải Phòng</p></a></div>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>

                <p className="text-body-md text-theme-surface-secondary">Trang web này được bảo vệ bởi reCAPTCHA của
                    Google. <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer"
                               className="underline">Chính sách quyền riêng tư</a> và <a
                        href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline">Điều
                        khoản dịch vụ</a> của Google được áp dụng.</p>

                <div className="lg:flex lg:justify-between lg:gap-[69px] lg:items-center">
                    <div><p className="text-label-lg text-theme-surface">@ CÔNG TY CỔ PHẦN THỜI TRANG YODY</p><p
                        className="text-large-content-md mb-4 mt-2 text-theme-surface">Mã số doanh nghiệp: 0801206940.
                        Giấy chứng nhận đăng ký doanh nghiệp do Sở Kế hoạch và Đầu tư TP Hải Dương cấp lần đầu ngày
                        04/03/2017</p></div>
                    <div className="flex gap-5"><a rel="noreferrer"
                                                   href="https://www.dmca.com/Protection/Status.aspx?ID=d3a2c2c5-a581-451b-b7ff-ff08fee58d6a&amp;refurl=https://yody.vn"
                                                   target="_blank"><img alt="footer-image" className="h-10 w-[80px]"
                                                                        loading="lazy" width="80px" height="40px"
                                                                        src="https://buggy.yodycdn.com/images/assets/footer_dmca.webp"/></a><a
                        rel="noreferrer" href="http://online.gov.vn/Home/WebDetails/44085?AspxAutoDetectCookieSupport=1"
                        target="_blank"><img alt="footer-image" className="h-10 w-[105.5px]" loading="lazy"
                                             width="105.5px" height="40px"
                                             src="https://buggy.yodycdn.com/images/assets/footer_bct.webp"/></a></div>
                </div>
            </div>
        </footer>
    )
}