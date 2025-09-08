import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";
import Footer from "@/components/Footer";
import whoIAmImage from "@/assets/imtiyaz.png";
import myStoryImage from "@/assets/my-story.jpg";
import transformationImage from "@/assets/author.jpeg";
import startupJourneyImage from "@/assets/book.png";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <Section id="who-i-am" title="Who I Am" className="bg-section-bg" imageSrc={whoIAmImage} imageAlt="Imtiyaz Khan - Freedom Coach and Startup Mentor">
          <p className="text-lg leading-relaxed">
           As a Freedom Coach, I help professionals create a second source of income—without quitting their jobs—by turning their knowledge and skills into opportunities. I also mentor startups to scale their products, services, and businesses 10x.
          </p>
        </Section>

        <Section id="my-story" title="My Story" imageSrc={myStoryImage} imageAlt="Journey from village to tech leader">
          <div className="space-y-6">
            <p>
              I was born into a humble middle-class family in a small village. There was no high school in my village, 
              so I walked 6 kilometers daily—back and forth—to a nearby village just to attend school. After completing my high school, 
              I moved to a small town for senior secondary education, and later to a nearby city for graduation.
            </p>
            <p>
              For a middle-class boy like me, even going to a city felt like a big dream. And that dream came true when I enrolled in a BCA program. 
              My elder brother had hoped I'd become a doctor, but due to financial constraints, we had to settle for a path we barely understood at the time. 
              In fact, we were so unsure about BCA that I also pursued a BA in parallel—just to be safe.
            </p>
            <p>
              But when I completed my BCA, I was lost. I had no plan. No direction.
            </p>
            <p>
              Yet, I believe that when you truly want something from the heart, the universe begins to guide you. I wanted to pursue MCA, 
              but again, money became a barrier. So, with the help of a friend, I moved to Delhi—another dream for me. 
              There, we decided to enroll in an M.Sc. (CS) correspondence course and took up part-time jobs to survive.
            </p>
            <p>
              Believe it or not, I completed my BCA without ever owning a computer. Even during my dot net course in Delhi, 
              I couldn't practice due to the lack of a machine. Eventually, after some part-time work, we saved enough to buy our first computer. 
              My friend was learning PHP and MySQL, and I joined him. That decision changed everything.
            </p>
            <p>
              I dove deep into PHP and MySQL, learning day and night. Within 3 months, I mastered CRUD operations and fell in love with programming. 
              My passion was born.
            </p>
            <p>
              Then came my first interview—with 197 Communications, now known as Paytm. I solved 7 out of 10 questions but couldn't complete the 3 programming ones. 
              I still remember the HR's words: "You did well, Imtiyaz, but I can't offer you the job because you didn't attempt any of the programming questions."
            </p>
            <p>
              I wasn't disappointed—I was hopeful. I was just one step away. That moment gave me the belief that my journey was about to begin.
            </p>
            <p>
              My struggles didn't end there. I didn't speak fluent English. I used to call for job opportunities from STD booths using numbers from newspaper ads. 
              I traveled in overcrowded Blue Line buses, often pushed around by rude conductors. Many times, I got lost searching for interview addresses.
            </p>
            <p>
              Still, the dream of becoming a tech leader burned in me. After endless interviews, I finally landed my first job—for ₹2,500 per month. 
              Yes, just ₹2.5k! That job came after facing countless rejections—but every rejection built my strength and resilience.
            </p>
            <p>
              With my first salary, I bought a Motorola phone—an unforgettable moment of joy. That feeling, when you earn and buy something for yourself, 
              is indescribable.
            </p>
            <p>
              As I grew in my career, reporting to TLs (Team Leads), I dreamt of becoming one myself—then a Manager, Director, even VP. 
              And I kept going. Yes, I made mistakes—starting with a low salary, sticking too long with one technology, 
              staying in the same company for years, lacking guidance. I fell often, faced corporate politics, and struggled—but I always stood up with confidence and courage.
            </p>
            <p className="font-semibold text-primary">
              And guess what? I turned all those dreams into reality.
            </p>
            <p>
              I served as a Senior Technology Leader and became a published author of "Startup Journey: How to Build, Grow, and Scale a Product?"
            </p>
            <p>
              From a village boy walking miles to school to becoming a senior tech leader and author—the journey was never easy. 
              But I made it, because I dared to dream and worked relentlessly to make it real.
            </p>
            <p className="font-semibold">
              Most people start their careers without a dream, without goals—and that's why they end up with random outcomes. 
              If you want meaningful results, start with a dream.
            </p>
            <p>
              This is just a glimpse of my journey. If you feel inspired, want to chat more, or wish to learn from my experiences, 
              I'd love to connect. Just say hi on social media—I'm just one message away.
            </p>
          </div>
        </Section>

        <Section id="realization" title="Realization" className="bg-section-bg">
          <div className="space-y-6">
            <p>
              I am a software professional and I was working in the corporate for the last 17 years as a software professional. 
              Then suddenly one day I was laid off from my job. I was shocked and worried for 3 days because having a good skill set and experience I was on the road. 
              I was not worried because I was laid off but I was worried that having good set of skills and a good experience I was nothing.
            </p>
            <p>
              That day I promised and determined that I will do something great based on my experience and skills and I joined a business coaching program. 
              I paid 5 lacs for that single program to learn how to start a business based on my experience and skills.
            </p>
          </div>
        </Section>

        <Section id="self-development" title="Self-Development">
          <div className="space-y-6">
            <p>
              I noted down all the skills I have and guess what? I found not 1, 2 or 3 but around 25 skills I know. 
              Apart from that I started learning new and high paying skills like copy writing, DevOps, Sales, Marketing, Funnel Building and Funnel Automation.
            </p>
            <p>
              I invested around 7 lacs on my self-development to learn new skills. I learned the following new skills:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-8">
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Content Creation</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Video Creation & Editing</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">AI Tools</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Canva</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Book Reading</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">KineMaster Video Editing</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Goal Orientation</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">AWS & Cloud Technologies</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Vision & Mission Clarity</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">DevOps Skills</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Positive Mindset</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Book Writing & Publishing</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Webinar Concepts</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Personal Brand Building</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Confidence Building</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Lead Generation</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Entrepreneurship Skills</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Copy Writing</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Marketing & Sales</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Leadership Skills</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Funnel Building</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Digital Products</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Digital Marketing</h4>
              </div>
              <div className="bg-accent p-4 rounded-lg">
                <h4 className="font-semibold text-accent-foreground">Sales Strategies</h4>
              </div>
            </div>
          </div>
        </Section>

        <Section id="transformation" title="Transformation" className="bg-section-bg" imageSrc={transformationImage} imageAlt="Personal and professional transformation">
          <div className="space-y-6">
            <p>
              Oh God my life transformed after that. Everything happens for good. When I was laid off I was upset and a lot of negative thoughts were in my mind 
              but after 5-6 months I was a totally different person. I learned about how to stay positive in every situation, 
              increased my mental toughness and started believing in myself.
            </p>
            <p>
              I went deeper into the concepts of life, relationships and spirituality. I found the answer for which I was looking for many years. 
              Why we middle-class people still in the same class from years because it's due to our own mentality and thinking. 
              I understood that it will take time to make people understand that why you are still in middle class. 
              People still not ready to understand and transform. But I will keep continue and stuck with my vision and mission to helping middle-class people.
            </p>
            <p className="font-semibold text-primary">
              Earlier I was a corporate slave of 9-to-5 but now I was having a bigger dreams, plans, vision and mission to transform the life of professionals.
            </p>
          </div>
        </Section>

        <Section id="startup-journey" title="My Book" imageSrc={startupJourneyImage} imageAlt="Startup journey and book writing success">
          <div className="space-y-6">
            <p>
              Within just 6 months I have written my book titled "Startup Journey: How to Build, Grow and Scale a Product". 
              That was my first success after laid off. The situation most of the people sit and cry I was writing my book every day and night. 
              Seriously, I was enjoying my book writing journey. It was really a nice experience not only for me but also for my family.
            </p>
            <p>
              The day I launched my book with my parents I felt proud for my parents and that was one of the greatest day in my life. 
              The moment and feelings were priceless in front of around 70-80 people. That day I understood that the success is not slave of rich people 
              anyone can achieve it but most of the middle-class people think that success is only slave of rich people.
            </p>
          </div>
        </Section>

        <Section id="mbax-program" title="How MBAx Program Was Born" className="bg-section-bg">
          <div className="space-y-6">
            <p>
              I am software professional. I have around 17 years of working experience in software and web development. 
              Being a middle class person there was a dream of becoming a TL, EM and Director or VP a senior leader one day and God gave me a chance to prove me. 
              I proved myself for every step to grow. I worked almost 11 years in startups and wrote a book titled "Startup Journey: How to Build, Grow and Scale a Product". 
              I was earning decent around 50L in a year as a Senior Director of Engineering in one of a startup.
            </p>
            <p>
              Then suddenly something happened... One day I got a call from company HR that today is your last working day please come and submit your laptop. 
              I was shocked. Without any warning or notice. I was on the road in just seconds.
            </p>
            <p>
              I was upset 2-3 days and started thinking what I can do other than this job. I pick up a notepad and started writing my knowledge and skills whatever I can do. 
              I found about 20-25 skills which I supposed to do.
            </p>
            
            <div className="bg-primary/10 p-6 rounded-lg">
              <h4 className="text-xl font-semibold mb-4 text-primary">Why It's named MBAx?</h4>
              <p>
                I named it MBAx - Mastering in Business Action and Execution because most of the people do MBAs and get a degree but still they are doing jobs.
              </p>
              <p className="mt-4">
                Do you know why? It's due to our education system. Our education system just teaches us theoretical knowledge not practical with its execution 
                that's why most of the people don't know how to start a business.
              </p>
            </div>

            <p>
              There is a myth in people's mind that to start a business it need a lot of money like 10L, 15L or 20L. 
              No my friend. It's a myth only. To start a business you need nothing just a positive mindset.
            </p>
            
            <div className="bg-accent p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-3 text-accent-foreground">You don't need:</h4>
              <ul className="space-y-2">
                <li>• MBA degree</li>
                <li>• 10L, 15L or 20L investment</li>
                <li>• A big team</li>
              </ul>
              <p className="mt-4 font-semibold">You just need a positive mindset!</p>
            </div>

            <p>
              So, I designed this program so that everybody can benefit from it and I can help a lot of people. 
              Ultimately, I want to change your class from a middle class to a higher class.
            </p>
            
            <div className="bg-primary/10 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-3 text-primary">So that you don't need to think...</h4>
              <ul className="space-y-2">
                <li>• To spend money to purchase anything</li>
                <li>• You don't need to think to visit any place in the world</li>
                <li>• You don't need to think or wait for a holiday or weekends to enjoy with your kids and family</li>
                <li>• <strong>So that you can feel every day is Sunday for you</strong></li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="how-mbax-works" title="How MBAx Works">
          <div className="space-y-6">
            <p>
              Yes, there is a process how you can do it. But don't worry I will help you how you can do it steps by step.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Find Your Niche</h4>
                <p>How you can find what problem you can solve - how to find your niche?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Position Yourself</h4>
                <p>How to position yourself and tell people that I am solving this problem?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Build Framework</h4>
                <p>How you can build your own framework or steps to solve that problem?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Create Program</h4>
                <p>How you can build your program and process to achieve this?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Scale to Many</h4>
                <p>How you can reach one to many to solve the problem?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Price & Sell</h4>
                <p>How you can price the solution and sell to the people?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Build Funnel</h4>
                <p>How you can build a funnel so that people start connecting with you?</p>
              </div>
              
              <div className="bg-card p-6 rounded-lg border">
                <h4 className="font-semibold text-lg mb-3 text-primary">Automate System</h4>
                <p>How you automate the entire system which can keep generating money to you while you are sleeping.</p>
              </div>
            </div>
            
            <Link to="https://mbax.imtiyazkhan.in/" className="block">
              <div
                className="bg-primary text-primary-foreground p-8 rounded-2xl text-center 
                          cursor-pointer transform transition-all duration-300 ease-in-out
                          hover:scale-105 hover:shadow-2xl 
                          hover:bg-gradient-to-r hover:from-primary hover:to-secondary"
              >
                {/* Title */}
                <h3 className="text-3xl font-bold mb-2 transition-colors duration-300">
                  Ready to Transform Your Life?
                </h3>

                {/* Subtitle */}
                <h4 className="text-xl font-semibold mb-6 text-secondary-foreground transition-colors duration-300">
                  🚀 Join MBAx Business Development Classes to Execute Your Business Idea
                </h4>

                {/* Body */}
                <p className="text-lg mb-4 transition-colors duration-300">
                  Remember, the MBAx Business Development Program will teach you the reverse strategy to build a startup. 
                  Stop chasing investors — with MBAx, you solve first, earn next, and seek funding later.
                </p>

                <p className="font-medium transition-colors duration-300">
                  If your idea is already earning money by solving a problem, then investors will be more keen to trust you and fund you.
                </p>
              </div>
          </Link>


          </div>
        </Section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
