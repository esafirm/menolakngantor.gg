import React from 'react';
import { MapPin, Calendar, Clock, Github, Linkedin, ExternalLink, Coffee, Code, Users, Youtube, Play } from 'lucide-react';

const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@menolakngantor?si=Cz0JcRuhknGcTRv8';

const YOUTUBE_HIGHLIGHTS = [
  {
    id: 'oLnKqSZL40E',
    title: 'Gender Bender Influencer',
    views: '2.4K views',
  },
  {
    id: 'dmdxw5tnAT4',
    title: 'Hiburan dulu folks, biar tidak tegang di hari Selasa',
    views: '1.3K views',
  },
  {
    id: '-W3ofOdrTlM',
    title: 'Salah satu poin dari buku Psychology of Money',
    views: '563 views',
  },
  {
    id: 'o8pQdDexFL8',
    title: 'Dibayarin Kantor vs Bayar Sendiri: Realita Developer Indonesia Pakai AI Tools',
    views: '268 views',
  },
  {
    id: 'FVTYDV2HZGI',
    title: 'Target Pensiun Gue Nih #developerterpercaya',
    views: '825 views',
  },
  {
    id: 'ePH-43G23SE',
    title: 'Apakah AI Akan Menggantikan Software Engineer?',
    views: '157 views',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <header className="bg-white shadow-sm pt-12 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="w-48 h-48 mb-8 rounded-full bg-white border-4 border-gray-100 p-2 shadow-lg overflow-hidden flex items-center justify-center">
          <img src="/logo.jpg" alt="Menolak Ngantor Logo" className="max-w-full max-h-full object-contain" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Menolak Ngantor
        </h1>
        <p className="text-xl sm:text-2xl text-yellow-600 font-semibold mb-6">
          Lessons • Journey to FIRE • Android Dev
        </p>
        <div className="inline-flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-full font-medium text-sm sm:text-base">
          <Code size={20} />
          <span>build • learn • live</span>
        </div>
        <p className="mt-8 max-w-2xl text-gray-600 leading-relaxed">
          Welcome to Menolak Ngantor (Refusing to go to the office)! A community of remote workers, tech enthusiasts, and individuals on their journey to Financial Independence, Retire Early (FIRE). We share lessons, talk about Android development, and embrace the remote work lifestyle.
        </p>
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-medium text-sm sm:text-base transition-colors"
        >
          <Youtube size={20} />
          <span>Subscribe on YouTube</span>
        </a>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* WFC Events Section */}
        <section className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          <div className="bg-yellow-50 px-8 py-6 border-b border-yellow-100 flex items-center space-x-3">
            <Coffee className="text-yellow-600 w-8 h-8" />
            <h2 className="text-2xl font-bold text-gray-900">Work From Cafe (WFC) Events</h2>
          </div>
          <div className="p-8">
            <p className="text-gray-600 mb-8 leading-relaxed">
              We regularly host WFC sessions where community members gather at local cafes to work together, network, and share knowledge. It's a great way to break the isolation of remote work, meet like-minded people, and enjoy some good coffee!
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-4 text-gray-900 font-semibold">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                  <h3>Next Meetup</h3>
                </div>
                <div className="space-y-3 text-sm text-gray-600">
                  <p className="flex items-start space-x-2">
                    <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Every Thursday, 10:00 AM - 4:00 PM</span>
                  </p>
                  <p className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Various cafes around the city (Check our Instagram for the weekly location!)</span>
                  </p>
                </div>
                <a href="https://www.instagram.com/menolakngantor" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center text-sm font-medium text-yellow-600 hover:text-yellow-700">
                  Follow for updates <ExternalLink className="ml-1 w-4 h-4" />
                </a>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-4 text-gray-900 font-semibold">
                  <Users className="w-5 h-5 text-yellow-600" />
                  <h3>Why Join Us?</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                  <li>Boost productivity in a new environment</li>
                  <li>Networking with other developers & remote workers</li>
                  <li>Impromptu knowledge sharing sessions</li>
                  <li>Accountability partners</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* YouTube Highlights Section */}
        <section className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          <div className="bg-red-50 px-8 py-6 border-b border-red-100 flex items-center space-x-3">
            <Youtube className="text-red-600 w-8 h-8" />
            <h2 className="text-2xl font-bold text-gray-900">YouTube Highlights</h2>
          </div>
          <div className="p-8">
            <p className="text-gray-600 mb-8 leading-relaxed">
              Catch up on our latest videos and shorts covering FIRE, Android development, and life outside the office. Watch more on our channel!
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {YOUTUBE_HIGHLIGHTS.map((video) => (
                <a
                  key={video.id}
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-gray-50 rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-video bg-gray-200">
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                        <Play className="text-white w-5 h-5 ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="mt-2 text-xs text-gray-500">{video.views}</p>
                  </div>
                </a>
              ))}
            </div>

            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700"
            >
              Watch more on YouTube <ExternalLink className="ml-1 w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Organizer Section */}
        <section className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          <div className="bg-gray-900 px-8 py-6 border-b border-gray-800 flex items-center space-x-3">
            <Code className="text-white w-8 h-8" />
            <h2 className="text-2xl font-bold text-white">Meet the Organizer</h2>
          </div>
          <div className="p-8 sm:flex sm:items-start sm:space-x-8">
            <div className="mb-6 sm:mb-0 flex-shrink-0 mx-auto sm:mx-0 w-32 h-32 bg-gray-200 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img src="https://ui-avatars.com/api/?name=Organizer&background=facc15&color=fff&size=256" alt="Organizer" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Android Developer & FIRE Enthusiast</h3>
              <p className="text-yellow-600 font-medium mb-4">Founder of Menolak Ngantor</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Passionate about building Android applications, learning continuously, and navigating the journey towards Financial Independence, Retire Early (FIRE). Started this community to connect with others who share the vision of building, learning, and living life on their own terms.
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="#" className="flex items-center space-x-2 text-gray-500 hover:text-gray-900 transition-colors">
                  <Github className="w-5 h-5" />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </a>
                <a href="https://www.instagram.com/menolakngantor" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-500 hover:text-pink-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">Instagram</span>
                </a>
                <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors">
                  <Youtube className="w-5 h-5" />
                  <span className="text-sm font-medium">YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-auto">
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <Youtube className="w-5 h-5" />
          <span className="text-sm font-medium">Subscribe on YouTube</span>
        </a>
        <p className="mt-4">© {new Date().getFullYear()} Menolak Ngantor. All rights reserved.</p>
        <p className="mt-2 text-sm">build • learn • live</p>
      </footer>
    </div>
  );
}

export default App;
