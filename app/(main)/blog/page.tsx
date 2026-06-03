import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowRight, Tag } from "lucide-react"

const featuredPost = {
  id: 1,
  title: "The Complete Guide to Hollywood Smile: Everything You Need to Know",
  excerpt: "Discover what goes into creating the perfect Hollywood smile, from veneers to whitening treatments, and how to maintain your results for years to come.",
  image: "/images/blog/smile-confidence.jpg",
  category: "Cosmetic Dentistry",
  author: "Dr. Ahmad Al-Khatib",
  date: "May 10, 2026",
  readTime: "8 min read",
  slug: "complete-guide-hollywood-smile",
}

const blogPosts = [
  {
    id: 2,
    title: "5 Daily Habits for Better Oral Health",
    excerpt: "Simple changes to your daily routine that can dramatically improve your dental health and prevent common problems.",
    image: "/images/blog/oral-health.jpg",
    category: "Oral Health",
    author: "Dr. Sarah Mansour",
    date: "May 8, 2026",
    readTime: "5 min read",
    slug: "daily-habits-oral-health",
  },
  {
    id: 3,
    title: "Understanding Dental Implants: A Patient Guide",
    excerpt: "Everything you need to know about dental implants, from candidacy to recovery and long-term care.",
    image: "/images/services/dental-implants.jpg",
    category: "Implants",
    author: "Dr. Sarah Mansour",
    date: "May 5, 2026",
    readTime: "7 min read",
    slug: "understanding-dental-implants",
  },
  {
    id: 4,
    title: "The Latest in Dental Technology: 2026 Update",
    excerpt: "Explore cutting-edge dental technologies transforming patient care, from 3D imaging to AI diagnostics.",
    image: "/images/blog/dental-technology.jpg",
    category: "Technology",
    author: "Dr. Omar Haddad",
    date: "May 2, 2026",
    readTime: "6 min read",
    slug: "dental-technology-2026",
  },
  {
    id: 5,
    title: "Invisalign vs Traditional Braces: Which is Right for You?",
    excerpt: "A comprehensive comparison of clear aligners and traditional braces to help you make the best choice.",
    image: "/images/services/orthodontics.jpg",
    category: "Orthodontics",
    author: "Dr. Omar Haddad",
    date: "April 28, 2026",
    readTime: "6 min read",
    slug: "invisalign-vs-braces",
  },
  {
    id: 6,
    title: "How to Overcome Dental Anxiety",
    excerpt: "Practical tips and techniques to manage dental fear and make your visits comfortable and stress-free.",
    image: "/images/about/clinic-interior.jpg",
    category: "Patient Care",
    author: "Dr. Layla Nasser",
    date: "April 25, 2026",
    readTime: "5 min read",
    slug: "overcome-dental-anxiety",
  },
  {
    id: 7,
    title: "Children and Dental Health: A Parent Guide",
    excerpt: "Essential tips for parents to ensure their children develop healthy dental habits from an early age.",
    image: "/images/services/pediatric-dentistry.jpg",
    category: "Pediatric",
    author: "Dr. Layla Nasser",
    date: "April 22, 2026",
    readTime: "6 min read",
    slug: "children-dental-health",
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D5C9F] to-[#17324D] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Dental Health Blog
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Expert insights, tips, and news about dental health, treatments,
              and the latest advancements in dentistry.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <Link href={`/blog/${featuredPost.slug}`} className="group block">
            <Card className="overflow-hidden border-0 shadow-xl transition-all hover:shadow-2xl">
              <div className="grid md:grid-cols-2">
                <div className="aspect-[16/10] md:aspect-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="flex flex-col justify-center p-8">
                  <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[#D4B583]/10 px-3 py-1 text-xs font-medium text-[#D4B583]">
                    <Tag className="h-3 w-3" />
                    Featured
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-[#17324D] group-hover:text-primary transition-colors lg:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 text-[#607388]">{featuredPost.excerpt}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#607388]">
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
                  <Button className="mt-6 w-fit" asChild>
                    <span>
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </span>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </Link>

          {/* Blog Grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <Card className="h-full overflow-hidden border-0 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-5">
                    <div className="inline-flex items-center gap-1 rounded-full bg-[#DCEEFF]/50 px-3 py-1 text-xs font-medium text-primary">
                      {post.category}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-[#17324D] group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#607388] line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-[#607388]">
                      <span>{post.author}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" className="border-2 border-primary/20">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
