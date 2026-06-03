"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { 
  Upload, Download, RotateCcw, Sparkles, Sun, Palette, 
  ArrowRight, Image as ImageIcon 
} from "lucide-react"

export default function SmileSimulationPage() {
  const [image, setImage] = useState<string | null>(null)
  const [showBefore, setShowBefore] = useState(false)
  const [whitening, setWhitening] = useState(0)
  const [brightness, setBrightness] = useState(100)
  const [veneerShade, setVeneerShade] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const originalImageRef = useRef<HTMLImageElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        originalImageRef.current = img
        setImage(event.target?.result as string)
        setShowBefore(false)
        setWhitening(0)
        setBrightness(100)
        setVeneerShade(0)
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  // Apply effects to canvas
  useEffect(() => {
    if (!image || !canvasRef.current || !originalImageRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const img = originalImageRef.current
    canvas.width = img.width
    canvas.height = img.height

    ctx.filter = `brightness(${brightness}%) saturate(${100 + whitening * 0.4}%)`
    ctx.drawImage(img, 0, 0)

    if (whitening > 0) {
      setIsProcessing(true)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      const whiteningFactor = whitening / 100

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255

        if (luminance > 0.55) {
          const factor = whiteningFactor * 0.35
          data[i] = Math.min(255, r + (255 - r) * factor)
          data[i + 1] = Math.min(255, g + (255 - g) * factor)
          data[i + 2] = Math.min(255, b + (255 - b) * factor)
        }
      }
      ctx.putImageData(imageData, 0, 0)
      setIsProcessing(false)
    }

    if (veneerShade > 0) {
      ctx.save()
      ctx.globalAlpha = veneerShade / 300
      ctx.fillStyle = "#f5f5f5"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.restore()
    }
  }, [image, whitening, brightness, veneerShade])

  const handleReset = () => {
    setWhitening(0)
    setBrightness(100)
    setVeneerShade(0)
    setShowBefore(false)
  }

  const handleDownload = () => {
    if (!canvasRef.current) return
    const link = document.createElement("a")
    link.download = "my-smile-simulation.png"
    link.href = canvasRef.current.toDataURL("image/png")
    link.click()
  }

  const applyPreset = (preset: "natural" | "bright" | "hollywood") => {
    if (preset === "natural") {
      setWhitening(25)
      setBrightness(105)
      setVeneerShade(15)
    } else if (preset === "bright") {
      setWhitening(55)
      setBrightness(115)
      setVeneerShade(40)
    } else if (preset === "hollywood") {
      setWhitening(85)
      setBrightness(125)
      setVeneerShade(75)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F7F9FC] to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Real-Time Smile Preview
            </div>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              See Your Future Smile
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Upload a selfie and instantly preview how whitening, veneers, or a full smile makeover could transform your look.
            </p>
          </div>
        </div>
      </section>

      {/* Main Simulator */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            
            {/* Preview Area */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden border-0 shadow-2xl">
                <CardContent className="p-0">
                  {!image ? (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex aspect-[16/10] cursor-pointer flex-col items-center justify-center bg-[#F7F9FC] hover:bg-[#DCEEFF]/40 transition-colors"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                        <Upload className="h-10 w-10 text-primary" />
                      </div>
                      <p className="mt-6 text-xl font-semibold text-[#17324D]">Upload Your Smile Photo</p>
                      <p className="mt-2 text-sm text-[#607388] max-w-xs text-center">
                        Take a clear selfie showing your teeth • JPG or PNG
                      </p>
                      <Button className="mt-6 pointer-events-none" variant="outline">
                        Choose Photo
                      </Button>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10] bg-black overflow-hidden">
                      <canvas
                        ref={canvasRef}
                        className="h-full w-full object-contain"
                      />
                      
                      {/* Before/After Toggle */}
                      <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/70 rounded-full p-1">
                        <Button
                          size="sm"
                          variant={showBefore ? "default" : "ghost"}
                          onClick={() => setShowBefore(true)}
                          className="text-xs px-3 py-1 h-8"
                        >
                          Before
                        </Button>
                        <Button
                          size="sm"
                          variant={!showBefore ? "default" : "ghost"}
                          onClick={() => setShowBefore(false)}
                          className="text-xs px-3 py-1 h-8"
                        >
                          After
                        </Button>
                      </div>

                      {isProcessing && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <div className="text-white text-sm">Processing...</div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Action Buttons */}
              {image && (
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <Button variant="outline" onClick={handleReset}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset All
                  </Button>
                  <Button onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    Download Preview
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Change Photo
                  </Button>
                </div>
              )}
            </div>

            {/* Controls Panel */}
            <div className="space-y-6">
              {/* Presets */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-[#17324D] mb-3">Quick Presets</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => applyPreset("natural")}
                      className="text-xs"
                    >
                      Natural
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => applyPreset("bright")}
                      className="text-xs"
                    >
                      Bright White
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => applyPreset("hollywood")}
                      className="text-xs"
                    >
                      Hollywood
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Adjustment Sliders */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 space-y-6">
                  <h3 className="font-semibold text-[#17324D]">Fine-Tune Your Smile</h3>

                  {/* Whitening */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        Teeth Whitening
                      </Label>
                      <span className="text-sm font-medium text-primary">{whitening}%</span>
                    </div>
                    <Slider
                      value={[whitening]}
                      onValueChange={(v) => setWhitening(v[0])}
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Brightness */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="flex items-center gap-2">
                        <Sun className="h-4 w-4 text-[#D4B583]" />
                        Overall Brightness
                      </Label>
                      <span className="text-sm font-medium text-primary">{brightness}%</span>
                    </div>
                    <Slider
                      value={[brightness]}
                      onValueChange={(v) => setBrightness(v[0])}
                      min={50}
                      max={150}
                      step={1}
                    />
                  </div>

                  {/* Veneer Shade */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="flex items-center gap-2">
                        <Palette className="h-4 w-4 text-[#3A88C9]" />
                        Veneer Intensity
                      </Label>
                      <span className="text-sm font-medium text-primary">
                        {veneerShade === 0 ? "Natural" : veneerShade < 40 ? "Light" : "Bright"}
                      </span>
                    </div>
                    <Slider
                      value={[veneerShade]}
                      onValueChange={(v) => setVeneerShade(v[0])}
                      max={100}
                      step={1}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* CTA Card */}
              <Card className="border-0 bg-gradient-to-br from-[#0D5C9F] to-[#3A88C9] text-white shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold">Love the result?</h3>
                  <p className="mt-2 text-sm text-white/80">
                    This is just a preview. Book a free consultation to see what’s possible for you.
                  </p>
                  <Button 
                    className="mt-4 w-full bg-white text-primary hover:bg-white/90" 
                    asChild
                  >
                    <Link href="/booking">
                      Book Free Consultation
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <div className="text-xs text-center text-[#607388]">
                For demonstration only. Final results depend on your dental condition.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}