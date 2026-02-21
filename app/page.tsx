import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-primary-50/30">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary-100/30 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-32">
          <div className="text-center">
            {/* App Icon */}
            <div className="mx-auto w-24 h-24 mb-8 rounded-3xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-2xl shadow-primary-500/30 flex items-center justify-center animate-float">
              <svg className="w-14 h-14 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
              </svg>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Birthday Alerts
              <span className="block text-gradient">& Countdown</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Never forget a birthday again! Smart reminders with countdowns, notifications, and contacts import.
            </p>
            
            {/* App Store Button */}
            <a
              href="https://apps.apple.com/no/app/birthday-alerts-countdown/id6753296931"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-xl transform hover:-translate-y-1"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-70">Download on the</div>
                <div className="text-lg font-semibold">App Store</div>
              </div>
            </a>
            
            {/* Price tag */}
            <p className="mt-4 text-sm text-gray-500">
              One-time purchase: <span className="font-semibold text-gray-700">29,00 kr</span>
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 lg:py-28 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            How It <span className="text-primary-600">Works</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="glass-card rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Import Contacts</h3>
              <p className="text-gray-600">Simply import birthdays from your phone contacts with one tap. We make it effortless.</p>
            </div>
            
            {/* Step 2 */}
            <div className="glass-card rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Set Countdowns</h3>
              <p className="text-gray-600">See exactly how many days, hours, and minutes until each birthday.</p>
            </div>
            
            {/* Step 3 */}
            <div className="glass-card rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Get Notified</h3>
              <p className="text-gray-600">Receive smart reminders so you never miss celebrating with friends and family.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Amazing <span className="text-primary-600">Features</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="glass-card rounded-3xl p-8 flex gap-6 hover:scale-[1.02] transition-transform duration-300">
              <div className="w-14 h-14 shrink-0 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Birthday Reminders</h3>
                <p className="text-gray-600">Get notified on time so you never miss a birthday. Set custom alerts for each contact.</p>
              </div>
            </div>
            
            {/* Feature 2 */}
            <div className="glass-card rounded-3xl p-8 flex gap-6 hover:scale-[1.02] transition-transform duration-300">
              <div className="w-14 h-14 shrink-0 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Countdown Timer</h3>
                <p className="text-gray-600">See the days, hours, and minutes left until each birthday. Always be prepared!</p>
              </div>
            </div>
            
            {/* Feature 3 */}
            <div className="glass-card rounded-3xl p-8 flex gap-6 hover:scale-[1.02] transition-transform duration-300">
              <div className="w-14 h-14 shrink-0 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Contacts Import</h3>
                <p className="text-gray-600">Automatically add birthdays from your phone contacts. Simple, fast, and reliable.</p>
              </div>
            </div>
            
            {/* Feature 4 */}
            <div className="glass-card rounded-3xl p-8 flex gap-6 hover:scale-[1.02] transition-transform duration-300">
              <div className="w-14 h-14 shrink-0 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Notifications</h3>
                <p className="text-gray-600">Custom alerts so you get reminded when it matters. Choose when and how to be notified.</p>
              </div>
            </div>
            
            {/* Feature 5 */}
            <div className="glass-card rounded-3xl p-8 flex gap-6 hover:scale-[1.02] transition-transform duration-300 md:col-span-2">
              <div className="w-14 h-14 shrink-0 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Simple & Elegant Design</h3>
                <p className="text-gray-600">Focused on ease of use with no clutter. Beautiful Apple aesthetics with glass-morphism elements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-primary-50/20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">
            See It In <span className="text-primary-600">Action</span>
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Beautiful, intuitive design that makes birthday tracking a joy.
          </p>
          
          <div className="flex justify-center gap-6 overflow-x-auto pb-4 px-4">
            {/* Mockup Card 1 */}
            <div className="shrink-0">
              <div className="w-64 h-[500px] bg-gradient-to-br from-primary-100 to-primary-200 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Mockup Screen 1 */}
                  <div className="p-4 h-full flex flex-col">
                    <div className="text-center mb-4">
                      <div className="text-xs text-gray-400 mb-1">Today</div>
                      <div className="text-2xl font-bold text-gray-900">Feb 21</div>
                    </div>
                    <div className="bg-primary-50 rounded-2xl p-4 mb-3">
                      <div className="text-xs text-primary-600 mb-1">UPCOMING</div>
                      <div className="font-semibold text-gray-900">Sarah's Birthday</div>
                      <div className="text-primary-600 text-sm">3 days left</div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4 mb-3">
                      <div className="font-semibold text-gray-900">John's Birthday</div>
                      <div className="text-gray-500 text-sm">12 days left</div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <div className="font-semibold text-gray-900">Emma's Birthday</div>
                      <div className="text-gray-500 text-sm">25 days left</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mockup Card 2 */}
            <div className="shrink-0">
              <div className="w-64 h-[500px] bg-gradient-to-br from-primary-100 to-primary-200 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Mockup Screen 2 */}
                  <div className="p-4 h-full flex flex-col">
                    <div className="text-center mb-4">
                      <div className="text-xs text-gray-400 mb-1">COUNTDOWN</div>
                      <div className="text-2xl font-bold text-gray-900">Sarah Johnson</div>
                      <div className="text-primary-600">Feb 24, 2026</div>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-primary-600 mb-2">03</div>
                        <div className="text-gray-500 text-sm uppercase tracking-wider">Days</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      <div className="bg-gray-50 rounded-xl p-2 text-center">
                        <div className="text-lg font-bold text-gray-900">12</div>
                        <div className="text-xs text-gray-500">Hours</div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-2 text-center">
                        <div className="text-lg font-bold text-gray-900">45</div>
                        <div className="text-xs text-gray-500">Min</div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-2 text-center">
                        <div className="text-lg font-bold text-gray-900">30</div>
                        <div className="text-xs text-gray-500">Sec</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mockup Card 3 */}
            <div className="shrink-0">
              <div className="w-64 h-[500px] bg-gradient-to-br from-primary-100 to-primary-200 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Mockup Screen 3 */}
                  <div className="p-4 h-full flex flex-col">
                    <div className="text-center mb-4">
                      <div className="text-xs text-gray-400 mb-1">NOTIFICATIONS</div>
                      <div className="text-xl font-bold text-gray-900">Settings</div>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                        <span className="text-gray-700">Reminders</span>
                        <div className="w-10 h-6 bg-primary-500 rounded-full">
                          <div className="w-5 h-5 bg-white rounded-full ml-5 shadow"></div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                        <span className="text-gray-700">Day Before</span>
                        <div className="w-10 h-6 bg-primary-500 rounded-full">
                          <div className="w-5 h-5 bg-white rounded-full ml-5 shadow"></div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                        <span className="text-gray-700">Same Day</span>
                        <div className="w-10 h-6 bg-primary-500 rounded-full">
                          <div className="w-5 h-5 bg-white rounded-full ml-5 shadow"></div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                        <span className="text-gray-700">Sound</span>
                        <div className="w-10 h-6 bg-gray-300 rounded-full">
                          <div className="w-5 h-5 bg-white rounded-full shadow"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Never Miss a Birthday?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Download now and start celebrating the people who matter.
          </p>
          
          <a
            href="https://apps.apple.com/no/app/birthday-alerts-countdown/id6753296931"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl shadow-primary-600/30 hover:shadow-xl transform hover:-translate-y-1"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <div className="text-left">
              <div className="text-xs opacity-70">Download on the</div>
              <div className="text-lg font-semibold">App Store</div>
            </div>
          </a>
          
          <p className="mt-6 text-sm text-gray-500">
            Requires iOS 17.0+ • One-time purchase: 29,00 kr
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Birthday Alerts & Countdown. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
