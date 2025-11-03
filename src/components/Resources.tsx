import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Sun, Moon, Calendar, Phone, Mail } from "lucide-react";

export default function Resources() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Resources & Information</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to stay connected with our community
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="minyan" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto gap-2 bg-transparent">
              <TabsTrigger value="minyan" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white border-2 py-3">
                Daily Minyan
              </TabsTrigger>
              <TabsTrigger value="shabbat" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white border-2 py-3">
                Shabbat
              </TabsTrigger>
              <TabsTrigger value="holidays" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white border-2 py-3">
                Holidays
              </TabsTrigger>
              <TabsTrigger value="contact" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white border-2 py-3">
                Contact
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="minyan" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-2 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <Sun className="w-6 h-6 text-amber-600" />
                      </div>
                      <CardTitle className="text-2xl">Shacharit</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Sunday - Thursday</span>
                      <span className="text-blue-600 font-bold">7:30 AM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Friday</span>
                      <span className="text-blue-600 font-bold">7:15 AM</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">Location: Hillel Chapel</p>
                  </CardContent>
                </Card>
                
                <Card className="border-2 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-100 rounded-lg">
                        <Moon className="w-6 h-6 text-indigo-600" />
                      </div>
                      <CardTitle className="text-2xl">Mincha/Maariv</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Sunday - Thursday</span>
                      <span className="text-blue-600 font-bold">5:45 PM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Times vary seasonally</span>
                      <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mt-4">Location: Hillel Chapel</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="shabbat" className="mt-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">This Week's Shabbat Times</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                      <p className="text-sm text-gray-600 mb-1">Candle Lighting</p>
                      <p className="text-3xl font-bold text-blue-600">4:32 PM</p>
                      <p className="text-sm text-gray-500 mt-1">Friday, March 15</p>
                    </div>
                    <div className="p-4 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                      <p className="text-sm text-gray-600 mb-1">Havdalah</p>
                      <p className="text-3xl font-bold text-indigo-600">5:35 PM</p>
                      <p className="text-sm text-gray-500 mt-1">Saturday, March 16</p>
                    </div>
                  </div>
                  <div className="space-y-3 mt-6">
                    <h3 className="font-semibold text-lg">Shabbat Services</h3>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Friday Night Services</span>
                      <span className="font-bold text-blue-600">6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Shabbat Morning</span>
                      <span className="font-bold text-blue-600">9:00 AM</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Mincha</span>
                      <span className="font-bold text-blue-600">4:15 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="holidays" className="mt-6">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-blue-600" />
                    <CardTitle className="text-2xl">Upcoming Holidays</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border-2 border-purple-200 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl text-purple-900">Purim</h3>
                      <span className="text-sm bg-purple-200 text-purple-800 px-3 py-1 rounded-full font-medium">
                        March 25-26
                      </span>
                    </div>
                    <p className="text-gray-700 mb-3">Megillah readings, seudah, and mishloach manot</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Fast of Esther</span>
                        <span className="font-medium">March 24</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Night Megillah</span>
                        <span className="font-medium">March 25, 7:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Day Megillah</span>
                        <span className="font-medium">March 26, 9:30 AM</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl text-blue-900">Pesach</h3>
                      <span className="text-sm bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-medium">
                        April 22-30
                      </span>
                    </div>
                    <p className="text-gray-700">Community Seders and holiday programming details coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="contact" className="mt-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Contact BOO Leadership</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h3 className="font-bold text-lg mb-3">President</h3>
                      <p className="font-medium mb-2">Sarah Cohen</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span>president@boo.brandeis.edu</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>(555) 123-4567</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h3 className="font-bold text-lg mb-3">Vice President</h3>
                      <p className="font-medium mb-2">David Goldstein</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span>vp@boo.brandeis.edu</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>(555) 234-5678</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h3 className="font-bold text-lg mb-2">General Inquiries</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <span className="font-medium">info@boo.brandeis.edu</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-3">
                        For questions about events, membership, or getting involved, please reach out to us!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}