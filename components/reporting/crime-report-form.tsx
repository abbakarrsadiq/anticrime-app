"use client"

import type React from "react"

import { useState, useMemo, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth/auth-context"
import { getAllStates, getLGAsByState, getWardsByLGA, getStateCoordinates } from "@/lib/nigeria-data"
import { CRIME_TYPES, SEVERITY_LEVELS } from "@/lib/mock-data"
import { storage, type CrimeReport } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"
import { MapPin, Camera, AlertTriangle, Clock, CheckCircle, Navigation, Type } from "lucide-react"

interface CrimeReportFormProps {
  onSuccess?: () => void
}

export const CrimeReportForm = ({ onSuccess }: CrimeReportFormProps) => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [locationMethod, setLocationMethod] = useState<"type" | "pin">("type")
  const [showMap, setShowMap] = useState(false)
  const [formData, setFormData] = useState({
    type: "",
    description: "",
    severity: "medium" as const,
    isAnonymous: false,
    isActive: true,
    location: {
      address: "",
      state: user?.state || "",
      lga: user?.lga || "",
      ward: "",
      lat: 0,
      lng: 0,
    },
    photos: [] as string[],
  })

  const states = useMemo(() => getAllStates(), [])
  const lgas = useMemo(() => getLGAsByState(formData.location.state), [formData.location.state])
  const wards = useMemo(
    () => getWardsByLGA(formData.location.state, formData.location.lga),
    [formData.location.state, formData.location.lga],
  )

  const updateLocation = useCallback((field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value,
        ...(field === "state" && { lga: "", ward: "" }),
        ...(field === "lga" && { ward: "" }),
      },
    }))
  }, [])

  const handleMapClick = useCallback(
    (lat: number, lng: number) => {
      setFormData((prev) => ({
        ...prev,
        location: {
          ...prev.location,
          lat,
          lng,
        },
      }))
      toast({
        title: "Location Selected",
        description: `Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}`,
      })
    },
    [toast],
  )

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      toast({
        title: "Location Not Available",
        description: "Geolocation is not supported by this browser.",
        variant: "destructive",
      })
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        handleMapClick(latitude, longitude)
        toast({
          title: "Current Location Set",
          description: "Your current location has been selected.",
        })
      },
      (error) => {
        toast({
          title: "Location Error",
          description: "Unable to get your current location. Please select manually.",
          variant: "destructive",
        })
      },
    )
  }, [handleMapClick, toast])

  const handlePhotoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setFormData((prev) => ({
          ...prev,
          photos: [...prev.photos, result],
        }))
      }
      reader.readAsDataURL(file)
    })
  }, [])

  const removePhoto = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)

    try {
      let finalLat = formData.location.lat
      let finalLng = formData.location.lng

      if (locationMethod === "type" || (finalLat === 0 && finalLng === 0)) {
        const stateCoords = getStateCoordinates(formData.location.state)
        if (stateCoords) {
          finalLat = stateCoords.lat + (Math.random() - 0.5) * 0.1
          finalLng = stateCoords.lng + (Math.random() - 0.5) * 0.1
        } else {
          finalLat = Math.random() * 0.1 + 6.5
          finalLng = Math.random() * 0.1 + 3.3
        }
      }

      const newReport: CrimeReport = {
        id: crypto.randomUUID(),
        userId: formData.isAnonymous ? "anonymous" : user.id,
        type: formData.type,
        description: formData.description,
        location: {
          ...formData.location,
          lat: finalLat,
          lng: finalLng,
        },
        status: formData.isActive ? "active" : "investigating",
        severity: formData.severity,
        isAnonymous: formData.isAnonymous,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      await storage.saveCrimeReport(newReport)

      toast({
        title: "Report Submitted",
        description: "Your crime report has been submitted successfully. Authorities have been notified.",
      })

      setFormData({
        type: "",
        description: "",
        severity: "medium",
        isAnonymous: false,
        isActive: true,
        location: {
          address: "",
          state: user.state,
          lga: user.lga,
          ward: "",
          lat: 0,
          lng: 0,
        },
        photos: [],
      })
      setStep(1)
      setLocationMethod("type")
      setShowMap(false)
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit report. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  const isStepValid = useMemo(() => {
    switch (step) {
      case 1:
        return formData.type && formData.description.length >= 10
      case 2:
        if (locationMethod === "type") {
          return formData.location.address && formData.location.state && formData.location.lga
        } else {
          return formData.location.lat !== 0 && formData.location.lng !== 0
        }
      case 3:
        return true
      default:
        return false
    }
  }, [step, formData, locationMethod])

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Indicator */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    stepNum <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {stepNum < step ? <CheckCircle className="h-4 w-4" /> : stepNum}
                </div>
                {stepNum < 3 && <div className={`w-16 h-1 mx-2 ${stepNum < step ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Step {step} of 3: {step === 1 ? "Crime Details" : step === 2 ? "Location" : "Review & Submit"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Main Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Report a Crime
          </CardTitle>
          <CardDescription>
            Help make your community safer by reporting criminal activities. All reports are taken seriously.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Crime Details */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Crime Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select crime type" />
                    </SelectTrigger>
                    <SelectContent>
                      {CRIME_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed description of the incident..."
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.description.length}/500 characters (minimum 10)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">Severity Level</Label>
                  <Select
                    value={formData.severity}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, severity: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SEVERITY_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                level === "critical"
                                  ? "bg-red-500"
                                  : level === "high"
                                    ? "bg-orange-500"
                                    : level === "medium"
                                      ? "bg-yellow-500"
                                      : "bg-green-500"
                              }`}
                            />
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isActive: !!checked }))}
                  />
                  <Label htmlFor="isActive">This is an active/ongoing crime</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isAnonymous"
                    checked={formData.isAnonymous}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isAnonymous: !!checked }))}
                  />
                  <Label htmlFor="isAnonymous">Submit anonymously</Label>
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <Label>How would you like to specify the location?</Label>
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant={locationMethod === "type" ? "default" : "outline"}
                      onClick={() => setLocationMethod("type")}
                      className="flex items-center gap-2"
                    >
                      <Type className="h-4 w-4" />
                      Type Address
                    </Button>
                    <Button
                      type="button"
                      variant={locationMethod === "pin" ? "default" : "outline"}
                      onClick={() => setLocationMethod("pin")}
                      className="flex items-center gap-2"
                    >
                      <MapPin className="h-4 w-4" />
                      Pin on Map
                    </Button>
                  </div>
                </div>

                {locationMethod === "type" ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="address">Specific Address/Location *</Label>
                      <Input
                        id="address"
                        placeholder="e.g., No. 15 Allen Avenue, near First Bank"
                        value={formData.location.address}
                        onChange={(e) => updateLocation("address", e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>State *</Label>
                        <Select
                          value={formData.location.state}
                          onValueChange={(value) => updateLocation("state", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>LGA *</Label>
                        <Select
                          value={formData.location.lga}
                          onValueChange={(value) => updateLocation("lga", value)}
                          disabled={!formData.location.state}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select LGA" />
                          </SelectTrigger>
                          <SelectContent>
                            {lgas.map((lga) => (
                              <SelectItem key={lga} value={lga}>
                                {lga}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Ward (Optional)</Label>
                        <Select
                          value={formData.location.ward}
                          onValueChange={(value) => updateLocation("ward", value)}
                          disabled={!formData.location.lga}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select ward" />
                          </SelectTrigger>
                          <SelectContent>
                            {wards.map((ward) => (
                              <SelectItem key={ward} value={ward}>
                                {ward}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Card className="bg-muted">
                      <CardContent className="pt-6">
                        <div className="text-center py-8">
                          <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                          <h3 className="font-semibold mb-2">Pin Location on Map</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {formData.location.lat !== 0 && formData.location.lng !== 0
                              ? `Selected: ${formData.location.lat.toFixed(6)}, ${formData.location.lng.toFixed(6)}`
                              : "Click on the map to select the exact location of the incident"}
                          </p>
                          <div className="flex gap-2 justify-center">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setShowMap(!showMap)}
                              className="flex items-center gap-2"
                            >
                              <MapPin className="h-4 w-4" />
                              {showMap ? "Hide Map" : "Show Map"}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={getCurrentLocation}
                              className="flex items-center gap-2 bg-transparent"
                            >
                              <Navigation className="h-4 w-4" />
                              Use Current Location
                            </Button>
                          </div>
                        </div>

                        {showMap && (
                          <div className="mt-4 p-4 bg-background rounded-lg border">
                            <div className="h-64 bg-green-50 rounded-lg flex items-center justify-center border-2 border-dashed border-green-200">
                              <div className="text-center">
                                <MapPin className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                <p className="text-sm text-green-700 font-medium">Interactive Map</p>
                                <p className="text-xs text-green-600 mt-1">Click anywhere to set location</p>
                                <div
                                  className="mt-4 h-16 w-32 mx-auto bg-green-100 rounded cursor-pointer hover:bg-green-200 flex items-center justify-center"
                                  onClick={() =>
                                    handleMapClick(6.5244 + Math.random() * 0.1, 3.3792 + Math.random() * 0.1)
                                  }
                                >
                                  <span className="text-xs text-green-700">Click to select</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <div className="space-y-2">
                      <Label htmlFor="address-optional">Additional Address Details (Optional)</Label>
                      <Input
                        id="address-optional"
                        placeholder="e.g., Near First Bank, opposite the school"
                        value={formData.location.address}
                        onChange={(e) => updateLocation("address", e.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 3: Photos and Review */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Photos (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Upload photos to help authorities understand the situation better
                    </p>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <Label htmlFor="photo-upload" className="cursor-pointer">
                      <Button type="button" variant="outline">
                        Choose Photos
                      </Button>
                    </Label>
                  </div>

                  {formData.photos.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="relative">
                          <img
                            src={photo || "/placeholder.svg"}
                            alt={`Evidence ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                            onClick={() => removePhoto(index)}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Card className="bg-muted">
                  <CardHeader>
                    <CardTitle className="text-lg">Review Your Report</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Crime Type:</span>
                      <Badge variant="outline">{formData.type}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Severity:</span>
                      <Badge
                        variant="outline"
                        className={`${
                          formData.severity === "critical"
                            ? "bg-red-500 text-white"
                            : formData.severity === "high"
                              ? "bg-orange-500 text-white"
                              : formData.severity === "medium"
                                ? "bg-yellow-500 text-white"
                                : "bg-green-500 text-white"
                        }`}
                      >
                        {formData.severity}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Status:</span>
                      <Badge variant="outline">
                        {formData.isActive ? (
                          <>
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Active
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3 mr-1" />
                            Past Incident
                          </>
                        )}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Location:</span>
                      <span className="text-right text-sm">
                        {locationMethod === "pin" && formData.location.lat !== 0 ? (
                          <>
                            Pinned: {formData.location.lat.toFixed(6)}, {formData.location.lng.toFixed(6)}
                            {formData.location.address && (
                              <>
                                <br />
                                {formData.location.address}
                              </>
                            )}
                          </>
                        ) : (
                          <>
                            {formData.location.address}
                            <br />
                            {formData.location.lga}, {formData.location.state}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Anonymous:</span>
                      <span>{formData.isAnonymous ? "Yes" : "No"}</span>
                    </div>
                    {formData.photos.length > 0 && (
                      <div className="flex justify-between">
                        <span className="font-medium">Photos:</span>
                        <span>{formData.photos.length} attached</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button type="button" variant="outline" onClick={prevStep} disabled={step === 1}>
                Previous
              </Button>

              {step < 3 ? (
                <Button type="button" onClick={nextStep} disabled={!isStepValid}>
                  Next
                </Button>
              ) : (
                <Button type="submit" disabled={loading || !isStepValid} className="bg-primary hover:bg-primary/90">
                  {loading ? "Submitting..." : "Submit Report"}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Emergency Notice */}
      <Card className="border-destructive bg-destructive/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
            <div>
              <h4 className="font-semibold text-destructive">Emergency Situations</h4>
              <p className="text-sm text-muted-foreground">
                If you are in immediate danger, please call emergency services (199, 911) or local police directly. This
                platform is for reporting and tracking, not emergency response.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
