import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Bookmark } from "lucide-react"

const blogPosts: Record<string, {
  title: string
  content: string
  image: string
  category: string
  author: string
  authorImage: string
  date: string
  readTime: string
}> = {
  "complete-guide-hollywood-smile": {
    title: "The Complete Guide to Hollywood Smile: Everything You Need to Know",
    content: `
      <p>A Hollywood smile has become synonymous with perfect, white, beautifully aligned teeth that you often see on celebrities and movie stars. But achieving this look is no longer reserved for the rich and famous. With advances in cosmetic dentistry, anyone can achieve their dream smile.</p>

      <h2>What is a Hollywood Smile?</h2>
      <p>A Hollywood smile typically involves a combination of dental procedures designed to create a flawless, natural-looking smile. The most common treatments include porcelain veneers, teeth whitening, dental crowns, and sometimes orthodontic work.</p>

      <h2>The Process</h2>
      <p>The journey to your Hollywood smile begins with a comprehensive consultation. Our specialists use digital smile design technology to show you exactly how your new smile will look before any treatment begins.</p>

      <h3>Step 1: Consultation and Planning</h3>
      <p>During your initial visit, we will take digital scans, photographs, and X-rays of your teeth. Using advanced software, we will design your new smile, taking into account your facial features, skin tone, and personal preferences.</p>

      <h3>Step 2: Preparation</h3>
      <p>If veneers are part of your treatment plan, a small amount of enamel will be removed from your teeth to make room for the veneers. Temporary veneers may be placed while your permanent ones are being crafted.</p>

      <h3>Step 3: Final Placement</h3>
      <p>Once your custom veneers are ready, they will be carefully bonded to your teeth. The entire process typically takes 2-3 weeks from start to finish.</p>

      <h2>Maintaining Your Hollywood Smile</h2>
      <p>With proper care, your Hollywood smile can last 15-20 years or more. This includes regular brushing, flossing, and dental checkups, as well as avoiding habits that could damage your veneers.</p>

      <h2>Is a Hollywood Smile Right for You?</h2>
      <p>A Hollywood smile is ideal for those who want to address multiple cosmetic concerns at once, including discoloration, chips, gaps, and minor misalignment. During your consultation, we will help determine the best treatment plan for your unique needs.</p>
    `,
    image: "/images/blog/smile-confidence.jpg",
    category: "Cosmetic Dentistry",
    author: "Dr. Ahmad Al-Khatib",
    authorImage: "/images/doctors/dr-ahmad.jpg",
    date: "May 10, 2026",
    readTime: "8 min read",
  },
  "daily-habits-oral-health": {
    title: "5 Daily Habits for Better Oral Health",
    content: `
      <p>Good oral health is the foundation of a beautiful smile. Here are five simple daily habits that can dramatically improve your dental health.</p>

      <h2>1. Brush Properly Twice a Day</h2>
      <p>Use a soft-bristled brush and fluoride toothpaste. Brush for at least two minutes, making sure to clean all surfaces of your teeth and your tongue.</p>

      <h2>2. Floss Daily</h2>
      <p>Flossing removes plaque and food particles from between teeth where your toothbrush cannot reach. Make it a non-negotiable part of your routine.</p>

      <h2>3. Stay Hydrated</h2>
      <p>Water helps wash away food particles and bacteria. It also helps maintain saliva production, which is essential for oral health.</p>

      <h2>4. Limit Sugary Foods and Drinks</h2>
      <p>Sugar feeds the bacteria that cause tooth decay. When you do consume sugary items, try to brush afterward or at least rinse your mouth with water.</p>

      <h2>5. Visit Your Dentist Regularly</h2>
      <p>Professional cleanings and checkups every six months can catch problems early and keep your smile healthy for life.</p>
    `,
    image: "/images/blog/oral-health.jpg",
    category: "Oral Health",
    author: "Dr. Sarah Mansour",
    authorImage: "/images/doctors/dr-sarah.jpg",
    date: "May 8, 2026",
    readTime: "5 min read",
  },
}

const relatedPosts = [
  {
    title: "Understanding Dental Implants",
    image: "/images/services/dental-implants.jpg",
    slug: "understanding-dental-implants",
  },
  {
    title: "The Latest in Dental Technology",
    image: "/images/blog/dental-technology.jpg",
    slug: "dental-technology-2026",
  },
]

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts[slug]

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative">
        <div className="aspect-[21/9] max-h-[500px] w-full overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17324D] via-[#17324D]/50 to-transparent" />
        </div>
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-6 lg:px-8">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
            <div className="mt-4 inline-flex items-center rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-white">
              {post.category}
            </div>
            <h1 className="mt-4 text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 overflow-hidden rounded-full">
                  <img src={post.authorImage} alt={post.author} className="h-full w-full object-cover" />
                </div>
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 border-b border-border pb-6 mb-8">
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>

          <article 
            className="prose prose-lg max-w-none prose-headings:text-[#17324D] prose-p:text-[#607388] prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Box */}
          <Card className="mt-12 border-0 bg-[#F7F9FC]">
            <CardContent className="flex items-center gap-6 p-6">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
                <img src={post.authorImage} alt={post.author} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-sm text-[#607388]">Written by</p>
                <h3 className="text-lg font-semibold text-[#17324D]">{post.author}</h3>
                <p className="mt-1 text-sm text-[#607388]">
                  Specialist in {post.category} with over 15 years of experience in transforming smiles.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Posts */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-[#17324D]">Related Articles</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link key={related.slug} href={`/blog/${related.slug}`} className="group">
                  <Card className="overflow-hidden border-0 shadow-md transition-all hover:shadow-lg">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-[#17324D] group-hover:text-primary transition-colors">
                        {related.title}
                      </h4>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Card className="mt-12 border-0 bg-gradient-to-r from-[#0D5C9F] to-[#3A88C9] text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold">Ready to Transform Your Smile?</h3>
              <p className="mt-2 text-white/80">
                Book a free consultation with our specialists today.
              </p>
              <Button size="lg" className="mt-6 bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/booking">
                  Book Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
