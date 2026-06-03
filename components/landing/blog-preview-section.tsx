import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    slug: "complete-guide-hollywood-smile",
    title: "The Complete Guide to Hollywood Smile: Everything You Need to Know",
    excerpt: "Discover what goes into creating the perfect Hollywood smile, from veneers to whitening treatments, and how to maintain your results for years to come.",
    category: "Cosmetic Dentistry",
    author: "Dr. Ahmad Al-Khatib",
    date: "May 10, 2026",
    readTime: "8 min read",
    image: "/images/blog/smile-confidence.jpg",
    featured: true,
  },
  {
    id: 2,
    slug: "daily-habits-oral-health",
    title: "5 Daily Habits for Better Oral Health",
    excerpt: "Simple changes to your daily routine that can dramatically improve your dental health and prevent common problems.",
    category: "Oral Health",
    author: "Dr. Sarah Mansour",
    date: "May 8, 2026",
    readTime: "5 min read",
    image: "/images/blog/oral-health.jpg",
    featured: false,
  },
  {
    id: 3,
    slug: "understanding-dental-implants",
    title: "Understanding Dental Implants: A Patient Guide",
    excerpt: "Everything you need to know about dental implants, from candidacy to recovery and long-term care.",
    category: "Implants",
    author: "Dr. Sarah Mansour",
    date: "May 5, 2026",
    readTime: "7 min read",
    image: "/images/services/dental-implants.jpg",
    featured: false,
  },
  {
    id: 4,
    slug: "dental-technology-2026",
    title: "The Latest in Dental Technology: 2026 Update",
    excerpt: "Explore cutting-edge dental technologies transforming patient care, from 3D imaging to AI diagnostics.",
    category: "Technology",
    author: "Dr. Omar Haddad",
    date: "May 2, 2026",
    readTime: "6 min read",
    image: "/images/blog/dental-technology.jpg",
    featured: false,
  },
]

export function BlogPreviewSection() {
  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <section className="bg-[#F7F9FC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm">
            Dental Insights
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#17324D] sm:text-4xl">
            Latest from Our Blog
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#607388]">
            Expert advice, treatment guides, and oral health tips from our dental specialists.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Featured Post */}
          {featuredPost && (
            <Card className="group overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:row-span-2">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="bg-[#DCEEFF] text-primary hover:bg-[#DCEEFF]">
                  {featuredPost.category}
                </Badge>
                <h3 className="mt-4 text-xl font-semibold text-[#17324D] transition-colors group-hover:text-primary">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[#607388]">{featuredPost.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-sm text-[#607388]">
                  <div className="flex items-center gap-1.5">
                    <User className="h-4 w-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Regular Posts */}
          <div className="space-y-6">
            {regularPosts.map((post) => (
              <Card 
                key={post.id} 
                className="group overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardContent className="flex gap-5 p-5">
                  <div className="hidden h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:block">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1">
                    <Badge variant="secondary" className="bg-[#DCEEFF]/50 text-primary hover:bg-[#DCEEFF]">
                      {post.category}
                    </Badge>
                    <h3 className="mt-2 font-semibold text-[#17324D] transition-colors group-hover:text-primary">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <div className="mt-2 flex items-center gap-3 text-xs text-[#607388]">
                      <span>{post.author}</span>
                      <span>|</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-primary/20 bg-white px-8 font-semibold text-[#17324D] hover:bg-[#DCEEFF]/30"
            asChild
          >
            <Link href="/blog">
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}