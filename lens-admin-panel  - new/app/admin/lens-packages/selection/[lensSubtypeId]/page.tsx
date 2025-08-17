"use client"
import { useRouter, useParams } from "next/navigation"
import LensPackageSelectionDialog from "@/components/lens-package-selection-dialog"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function LensPackageSelectionPage() {
  const router = useRouter()
  const params = useParams()
  const lensSubtypeId = params.lensSubtypeId as string

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex items-center gap-4 p-4 border-b">
        <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-bold">Choose your lens package</h1>
      </div>
      <div className="flex-1 p-4">
        <div className="w-full max-w-2xl mx-auto">
          <LensPackageSelectionDialog lensSubtypeId={lensSubtypeId} />
        </div>
      </div>
    </div>
  )
}
