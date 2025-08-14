"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase } from "@/lib/supabase/client"
import { Loader2, CheckCircle } from "lucide-react"

interface FormData {
  firstName: string
  lastName: string
  rollNumber: string
  department: string
  specialization: "Regular" | "IDP" | "IDDMP"
  yearOfStudy: string
  specificTopics: string
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    rollNumber: "",
    department: "",
    specialization: "Regular",
    yearOfStudy: "",
    specificTopics: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError("")
  }

  const validateForm = () => {
    const required = ["firstName", "lastName", "rollNumber", "department", "yearOfStudy"]
    for (const field of required) {
      if (!formData[field as keyof FormData]) {
        setError(`${field.replace(/([A-Z])/g, " $1").toLowerCase()} is required`)
        return false
      }
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setError("")

    try {
      const { error: insertError } = await supabase.from("registrations").insert([
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          roll_number: formData.rollNumber,
          department: formData.department,
          specialization: formData.specialization,
          year_of_study: formData.yearOfStudy,
          specific_topics: formData.specificTopics || null,
        },
      ])

      if (insertError) {
        throw insertError
      }

      setIsSuccess(true)
      setFormData({
        firstName: "",
        lastName: "",
        rollNumber: "",
        department: "",
        specialization: "Regular",
        yearOfStudy: "",
        specificTopics: "",
      })
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
            <h3 className="text-xl font-semibold text-green-800">Registration Successful!</h3>
            <p className="text-green-700">
              Thank you for registering for Quiz Heist! We'll see you at the CSE Seminar Hall on January 24th.
            </p>
            <Button onClick={() => setIsSuccess(false)} className="bg-green-600 hover:bg-green-700">
              Register Another Person
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full mx-auto bg-white/95 backdrop-blur-sm shadow-xl border-0 h-[950px] flex flex-col" style={{ maxWidth: '600px' }}>
      <CardHeader className="text-center pb-8 pt-10">
        <CardTitle className="text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
          Quiz Heist Registration
        </CardTitle>
        <p className="text-lg text-gray-600 mt-3">Join the ultimate quiz challenge!</p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-center px-8">
        <form onSubmit={handleSubmit} className="space-y-7">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-base">{error}</div>
          )}

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-3">
              <Label htmlFor="firstName" className="text-base font-medium">
                First Name *
              </Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="h-11 text-base"
                placeholder="John"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="lastName" className="text-base font-medium">
                Last Name *
              </Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="h-11 text-base"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="rollNumber" className="text-base font-medium">
              Roll Number *
            </Label>
            <Input
              id="rollNumber"
              value={formData.rollNumber}
              onChange={(e) => handleInputChange("rollNumber", e.target.value)}
              className="h-11 text-base"
              placeholder="CS21B001"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="department" className="text-base font-medium">
              Department *
            </Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => handleInputChange("department", e.target.value)}
                className="h-11 text-base"
                placeholder="Computer Science"
              />
          </div>

          <div className="space-y-4">
            <Label className="text-base font-medium">Specialization *</Label>
            <RadioGroup
              value={formData.specialization}
              onValueChange={(value) => handleInputChange("specialization", value)}
              className="flex flex-row space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Regular" id="regular" />
                <Label htmlFor="regular" className="text-base">
                  Regular
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="IDP" id="idp" />
                <Label htmlFor="idp" className="text-base">
                  IDP
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="IDDMP" id="iddmp" />
                <Label htmlFor="iddmp" className="text-base">
                  IDDMP
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label htmlFor="yearOfStudy" className="text-base font-medium">
              Year of Study *
            </Label>
            <Input
              id="yearOfStudy"
              value={formData.yearOfStudy}
              onChange={(e) => handleInputChange("yearOfStudy", e.target.value)}
              className="h-11 text-base"
              placeholder="3rd Year"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="specificTopics" className="text-base font-medium">
              Specific Topics/Questions
            </Label>
            <Textarea
              id="specificTopics"
              value={formData.specificTopics}
              onChange={(e) => handleInputChange("specificTopics", e.target.value)}
              className="min-h-[80px] resize-none text-base"
              placeholder="Any specific topics you'd like to see in the quiz..."
            />
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-semibold py-3 h-12 text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Registering...
                </>
              ) : (
                "Register for Quiz Heist"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
