"use client"

import Image from "next/image"
import { QRCodeSVG } from "qrcode.react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/JPlO3NzxSBf9LkG9uYspoA"
const INSTAGRAM_LINK = "https://www.instagram.com/datascienceclubjntuh?igsh=MXRjbm4zdWdsZm1iag=="
const LINKEDIN_LINK = "https://www.linkedin.com/company/data-science-student-club/posts/?feedView=all"
const QR_CODE_LINK = "https://www.jntuhdatascienceclub.in/"

export default function SocialLinks() {
  return (
    <div className="space-y-2 h-full flex flex-col justify-center">
      {/* Connect with Us Section */}
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-0">
        <CardHeader className="text-center pb-1">
          <CardTitle className="text-base font-bold text-gray-800">Connect with Us</CardTitle>
          <p className="text-xs text-gray-600">Join our community for updates and discussions</p>
        </CardHeader>

        <CardContent className="pb-2">
          <div className="flex justify-center space-x-2">
            <a
              href={WHATSAPP_GROUP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-1 p-1 rounded-lg hover:bg-green-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Image
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  width={16}
                  height={16}
                  className="filter brightness-0 invert"
                />
              </div>
              <span className="text-xs font-medium text-gray-700">WhatsApp</span>
            </a>

            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-1 p-1 rounded-lg hover:bg-pink-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Image
                  src="/instagram.png"
                  alt="Instagram"
                  width={16}
                  height={16}
                  className="filter brightness-0 invert"
                />
              </div>
              <span className="text-xs font-medium text-gray-700">Instagram</span>
            </a>

            <a
              href={LINKEDIN_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-1 p-1 rounded-lg hover:bg-blue-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Image
                  src="/linkedin.png"
                  alt="LinkedIn"
                  width={16}
                  height={16}
                  className="filter brightness-0 invert"
                />
              </div>
              <span className="text-xs font-medium text-gray-700">LinkedIn</span>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* QR Code Section */}
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-0">
        <CardHeader className="text-center pb-1">
          <CardTitle className="text-sm font-bold text-gray-800">Visit Our Website</CardTitle>
          <p className="text-xs text-gray-600">Scan to see our Website</p>
        </CardHeader>

        <CardContent className="flex justify-center pb-2">
          <div className="bg-white p-1 rounded-lg shadow-inner">
            <QRCodeSVG
              value={QR_CODE_LINK}
              size={100}
              level="M"
              includeMargin={true}
              fgColor="#000000"
              bgColor="#ffffff"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
