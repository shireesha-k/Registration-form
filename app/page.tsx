import Image from "next/image"
import RegistrationForm from "@/components/registration-form"
import SocialLinks from "@/components/social-links"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-orange-900">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-4">
        <div className="grid lg:grid-cols-2  max-w-6xl mx-auto">
          {/* Left Side - Event Poster + Social Links */}
          <div className="flex items-start justify-center pt-4">
            <div className="w-full max-w-md flex flex-col items-center justify-start space-y-4">
              {/* Event Poster */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-white p-1 rounded-lg">
                  <Image
                    src="/quiz-heist-poster.jpg"
                    alt="Quiz Heist Event Poster"
                    width={600}
                    height={800}
                    className="rounded-md shadow-2xl object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="w-full">
                <SocialLinks />
              </div>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="flex items-start justify-center pt-4">
            <div className="w-full max-w-lg flex items-start justify-center">
              <RegistrationForm />
            </div>
          </div>
        </div>

        {/* Event Details Footer */}
        <div className="mt-6 text-center">
          <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-2">Quiz Heist</h2>
            <p className="text-orange-200 mb-4">Steal the answers, bag the cash!</p>
            <div className="grid md:grid-cols-3 gap-4 text-white">
              <div>
                <h3 className="font-semibold text-orange-300">Date & Time</h3>
                <p className="text-sm">August 24, 2025</p>
                <p className="text-sm">4:00 PM - 6:00 PM</p>
              </div>
              <div>
                <h3 className="font-semibold text-orange-300">Venue</h3>
                <p className="text-sm">CSE Seminar Hall</p>
              </div>
              <div>
                <h3 className="font-semibold text-orange-300">Registration Fee</h3>
                <p className="text-sm">Free</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
