"use client"

import type React from "react"

import { useState, useMemo, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth/auth-context"
import { getAllStates, getLGAsByState, getWardsByLGA } from "@/lib/nigeria-data"
import { storage, type AreaReview } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"
import { Star, MessageSquare } from "lucide-react"

interface AreaReviewFormProps {
  onSuccess?: () => void
}

export const AreaReviewForm = ({ onSuccess }: AreaReviewFormProps) => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    rating: 5,
    comment: "",
    category: "safety" as const,
    location: {
      address: "",
      state: user?.state || "",
      lga: user?.lga || "",
      ward: "",
      lat: 0,
      lng: 0,
    },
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)

    try {
      const newReview: AreaReview = {
        id: crypto.randomUUID(),
        userId: user.id,
        location: {
          ...formData.location,
          lat: formData.location.lat || Math.random() * 0.1 + 6.5,
          lng: formData.location.lng || Math.random() * 0.1 + 3.3,
        },
        rating: formData.rating,
        comment: formData.comment,
        category: formData.category,
        createdAt: new Date(),
      }

      await storage.saveAreaReview(newReview)

      toast({
        title: "Review Submitted",
        description: "Thank you for helping the community stay informed!",
      })

      // Reset form
      setFormData({
        rating: 5,
        comment: "",
        category: "safety",
        location: {
          address: "",
          state: user.state,
          lga: user.lga,
          ward: "",
          lat: 0,
          lng: 0,
        },
      })
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Review an Area
        </CardTitle>
        <CardDescription>
          Share your experience about the safety and conditions of an area to help others make informed decisions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="address">Area/Location *</Label>
            <Input
              id="address"
              placeholder="e.g., Victoria Island, Computer Village, etc."
              value={formData.location.address}
              onChange={(e) => updateLocation("address", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>State *</Label>
              <Select value={formData.location.state} onValueChange={(value) => updateLocation("state", value)}>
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

          <div className="space-y-2">
            <Label>Safety Rating</Label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                  className="p-1"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= formData.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {formData.rating === 1
                  ? "Very Unsafe"
                  : formData.rating === 2
                    ? "Unsafe"
                    : formData.rating === 3
                      ? "Neutral"
                      : formData.rating === 4
                        ? "Safe"
                        : "Very Safe"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value as any }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="safety">Safety & Security</SelectItem>
                <SelectItem value="infrastructure">Infrastructure</SelectItem>
                <SelectItem value="general">General Experience</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment">Your Review *</Label>
            <Textarea
              id="comment"
              placeholder="Share your experience about this area. What should people know about safety, accessibility, or general conditions?"
              value={formData.comment}
              onChange={(e) => setFormData((prev) => ({ ...prev, comment: e.target.value }))}
              rows={4}
              required
            />
            <p className="text-xs text-muted-foreground">{formData.comment.length}/500 characters</p>
          </div>

          <Button
            type="submit"
            disabled={loading || !formData.comment.trim() || !formData.location.address}
            className="w-full"
          >
            {loading ? "Submitting Review..." : "Submit Review"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
