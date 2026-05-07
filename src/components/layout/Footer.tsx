import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Globe, ChevronRight } from 'lucide-react';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';

const Footer = () => {
  return (
    <footer className="bg-footer text-white pt-32 pb-12 relative overflow-hidden">
      {/* Massive Decorative Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02]">
        <span className="text-[25vw] font-black uppercase tracking-tighter leading-none text-white">LUNA</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-8">
            <div className="w-40 h-16 relative">
              <Image 
                src="/logo-luna.png" 
                alt="Luna Spa Logo" 
                fill
                className="object-contain"
              />
            </div>
            <p className="text-white/50 font-light leading-relaxed text-sm">
              Nâng tầm vẻ đẹp tự nhiên, khẳng định phong cách riêng với các giải pháp làm đẹp tiên tiến và an toàn nhất.
            </p>
            <div className="flex gap-4 mt-4">
              {[
                { icon: FacebookIcon, href: '#' },
                { icon: InstagramIcon, href: '#' },
                { icon: YoutubeIcon, href: '#' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="w-10 h-10 border border-white/10 rounded-xl flex items-center justify-center text-white/40 hover:bg-primary hover:text-white hover:border-primary transition-all duration-500"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary mb-10">Dịch vụ & Bảng giá</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Bảng giá', href: '/bang-gia' },
                { name: 'Đào tạo Spa', href: '#' },
                { name: 'Dịch vụ chăm sóc da', href: '#' },
                { name: 'Dịch vụ điều trị da', href: '#' },
                { name: 'Dịch vụ phun xăm', href: '#' }
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/40 hover:text-white text-[13px] font-light transition-all flex items-center gap-2 group">
                    <ChevronRight size={14} className="text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary mb-10">Hỗ trợ khách hàng</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Điều khoản dịch vụ', href: '#' },
                { name: 'Chính sách bảo mật', href: '#' },
                { name: 'Chính sách vận chuyển', href: '#' },
                { name: 'Chính sách đổi trả & hoàn tiền', href: '#' },
                { name: 'Phương thức thanh toán', href: '#' }
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/40 hover:text-white text-[13px] font-light transition-all flex items-center gap-2 group">
                    <ChevronRight size={14} className="text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col gap-8">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Thông tin liên hệ</h4>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <MapPin size={18} className="text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Địa chỉ</p>
                  <p className="text-xs text-white/60 font-light leading-relaxed">20-24 Đ. Lê Lợi, TT. Phước Bửu, Hồ Tràm, Hồ Chí Minh</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={18} className="text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Điện thoại</p>
                  <a href="tel:0372139539" className="text-sm font-bold text-white hover:text-primary transition-colors">0372 139 539</a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={18} className="text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Email</p>
                  <a href="mailto:hotro@lunaspaxuyenmoc.com" className="text-xs text-white/60 hover:text-white transition-colors">hotro@lunaspaxuyenmoc.com</a>
                </div>
              </div>
              <div className="flex gap-4">
                <Globe size={18} className="text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Website</p>
                  <p className="text-xs text-white/60">Lunaspaxuyenmoc.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock size={18} className="text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Giờ làm việc</p>
                  <p className="text-xs text-white/60 font-light">08:00 AM – 20:00 PM (Thứ 2 - Thứ 6)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
            &copy; {new Date().getFullYear()} LUNA SPA XUYÊN MỘC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/10 font-bold">Powered by</span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black italic">HuyBoon.Tech</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
