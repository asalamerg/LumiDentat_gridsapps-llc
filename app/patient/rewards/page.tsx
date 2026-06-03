"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Gift, Star, Trophy, Clock, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

const rewardBalance = {
  total: 2450,
  lifetime: 5200,
  redeemed: 2750,
  valueInCurrency: 245,
}

const milestones = [
  { points: 1000, reward: "10% Off Next Visit", achieved: true },
  { points: 2500, reward: "Free Whitening Touch-up", achieved: false },
  { points: 5000, reward: "Free Cleaning Session", achieved: false },
  { points: 10000, reward: "VIP Status + 20% Off All Services", achieved: false },
]

const rewards = [
  {
    id: 1,
    title: "10% Off Any Treatment",
    points: 1000,
    description: "Get 10% discount on any dental treatment",
    icon: Gift,
  },
  {
    id: 2,
    title: "Free Teeth Whitening",
    points: 2500,
    description: "Professional in-office whitening treatment",
    icon: Sparkles,
  },
  {
    id: 3,
    title: "Free Dental Cleaning",
    points: 3000,
    description: "Complete professional cleaning session",
    icon: Star,
  },
  {
    id: 4,
    title: "VIP Membership",
    points: 10000,
    description: "Lifetime VIP status with exclusive benefits",
    icon: Trophy,
  },
]

const transactions = [
  { id: 1, type: "earn", points: 50, description: "Completed Appointment - Checkup", date: "May 10, 2026" },
  { id: 2, type: "earn", points: 100, description: "Completed Treatment - Whitening", date: "May 5, 2026" },
  { id: 3, type: "redeem", points: -500, description: "Redeemed - 5% Discount", date: "April 28, 2026" },
  { id: 4, type: "earn", points: 200, description: "Completed Treatment - Veneers", date: "April 20, 2026" },
  { id: 5, type: "earn", points: 50, description: "Referral Bonus - New Patient", date: "April 15, 2026" },
]

const nextMilestone = milestones.find(m => !m.achieved)
const progressToNext = nextMilestone 
  ? Math.min(100, (rewardBalance.total / nextMilestone.points) * 100)
  : 100

export default function PatientRewardsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#17324D]">Rewards Program</h1>
        <p className="mt-1 text-[#607388]">Earn points with every visit and redeem them for exclusive rewards</p>
      </div>

      {/* Balance Card */}
      <Card className="border-0 bg-gradient-to-br from-[#D4B583] to-[#C9A66B] text-white shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-white/80">Your Balance</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-bold">{rewardBalance.total.toLocaleString()}</span>
                <span className="text-lg">points</span>
              </div>
              <p className="mt-2 text-sm text-white/80">
                Worth ${rewardBalance.valueInCurrency} in rewards
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <Star className="h-8 w-8" />
            </div>
          </div>

          {/* Progress to Next Milestone */}
          {nextMilestone && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span>Progress to {nextMilestone.reward}</span>
                <span>{rewardBalance.total} / {nextMilestone.points}</span>
              </div>
              <Progress value={progressToNext} className="mt-2 h-2 bg-white/20" />
              <p className="mt-2 text-xs text-white/70">
                {nextMilestone.points - rewardBalance.total} more points to unlock
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-[#607388]">Lifetime Earned</p>
            <p className="mt-1 text-2xl font-bold text-[#17324D]">{rewardBalance.lifetime.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-[#607388]">Total Redeemed</p>
            <p className="mt-1 text-2xl font-bold text-[#17324D]">{rewardBalance.redeemed.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-[#607388]">Current Value</p>
            <p className="mt-1 text-2xl font-bold text-primary">${rewardBalance.valueInCurrency}</p>
          </CardContent>
        </Card>
      </div>

      {/* Available Rewards */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg text-[#17324D]">Redeem Your Points</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {rewards.map((reward) => {
              const canRedeem = rewardBalance.total >= reward.points
              return (
                <div 
                  key={reward.id}
                  className={`flex items-center gap-4 rounded-xl border p-4 transition-colors ${
                    canRedeem ? "border-primary/20 bg-[#DCEEFF]/30 hover:bg-[#DCEEFF]/50" : "border-border bg-[#F7F9FC] opacity-60"
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    canRedeem ? "bg-primary/10 text-primary" : "bg-muted text-[#607388]"
                  }`}>
                    <reward.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#17324D]">{reward.title}</h3>
                    <p className="text-xs text-[#607388]">{reward.description}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${canRedeem ? "text-primary" : "text-[#607388]"}`}>
                      {reward.points.toLocaleString()}
                    </p>
                    <p className="text-xs text-[#607388]">points</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Points History */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg text-[#17324D]">Points History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    tx.type === "earn" ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                  }`}>
                    {tx.type === "earn" ? <Star className="h-5 w-5" /> : <Gift className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-[#17324D]">{tx.description}</p>
                    <p className="text-xs text-[#607388]">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-semibold ${tx.type === "earn" ? "text-green-600" : "text-orange-600"}`}>
                  {tx.points > 0 ? "+" : ""}{tx.points}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* How to Earn */}
      <Card className="border-0 bg-[#DCEEFF]/30 shadow-md">
        <CardContent className="p-6">
          <h3 className="font-semibold text-[#17324D]">How to Earn Points</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">1</div>
              <div>
                <p className="font-medium text-[#17324D]">Complete Appointments</p>
                <p className="text-xs text-[#607388]">Earn 50 points per visit</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">2</div>
              <div>
                <p className="font-medium text-[#17324D]">Get Treatments</p>
                <p className="text-xs text-[#607388]">Earn bonus points on treatments</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">3</div>
              <div>
                <p className="font-medium text-[#17324D]">Refer Friends</p>
                <p className="text-xs text-[#607388]">Earn 50 points per referral</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="border-0 bg-gradient-to-r from-[#0D5C9F] to-[#3A88C9] text-white">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <h3 className="text-lg font-semibold">Want to Earn More Points?</h3>
            <p className="mt-1 text-sm text-white/80">Book your next appointment and earn 50+ points</p>
          </div>
          <Button className="bg-white text-primary hover:bg-white/90" asChild>
            <Link href="/booking">
              Book Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
