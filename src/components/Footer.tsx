import { Mail, Phone, MapPin, Globe, Facebook, Twitter, Instagram, Linkedin, Code } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 sm:py-8 lg:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 lg:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <h4 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                KhadevraX
              </h4>
            </div>
            <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Solusi teknologi terdepan untuk kebutuhan digital bisnis Anda. 
              Kami menghadirkan inovasi dan kualitas terbaik dalam setiap project.
            </p>
          </div>
          
          <div>
            <h5 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4">Layanan</h5>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
              <li><Link href="#services" className="hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">AI & Machine Learning</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Thesis Solutions</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4">Tautan Cepat</h5>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
              <li><Link href="/tracking" className="hover:text-white transition-colors">Track Project</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-6 sm:mt-8 lg:mt-12 pt-4 sm:pt-6 lg:pt-8 text-center text-gray-400">
          <p className="text-xs sm:text-sm">&copy; 2023 KhadevraX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}