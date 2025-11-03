import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">About BOO</h3>
            <p className="text-blue-100 text-sm leading-relaxed">
              The Brandeis Orthodox Organization is dedicated to fostering a vibrant Torah-Halakhic community on campus.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Events Calendar</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Get Involved</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Resources</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>Brandeis University</li>
              <li>415 South Street</li>
              <li>Waltham, MA 02453</li>
              <li className="pt-2">
                <a href="mailto:info@boo.brandeis.edu" className="hover:text-white transition-colors">
                  info@boo.brandeis.edu
                </a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Stay Updated</h3>
            <p className="text-blue-100 text-sm mb-3">Subscribe to our newsletter for weekly updates</p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-200"
              />
              <Button className="bg-white text-blue-900 hover:bg-blue-50">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center text-sm text-blue-100">
          <p>&copy; {new Date().getFullYear()} Brandeis Orthodox Organization. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}