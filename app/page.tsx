import VideoIntro from "@/components/VideoIntro";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <VideoIntro />

      {/* About */}
      <section id="about" className="px-8 py-24">
        <h2 className="text-5xl font-bold mb-8">About Me</h2>

        <p className="max-w-4xl text-xl text-gray-300 leading-relaxed">
          I am Greeshma Kancharla, an aspiring Data Analyst passionate about
          transforming raw data into meaningful insights. I enjoy working with
          Power BI, Python, SQL, Excel, and Machine Learning to solve real-world
          business problems through data-driven decision making.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 py-24 bg-zinc-950">
        <h2 className="text-5xl font-bold mb-12">Skills</h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="border border-white/10 p-6 rounded-xl">
            <h3 className="font-bold text-xl mb-4">Data Analytics</h3>
            <p>Power BI<br />Excel<br />SQL</p>
          </div>

          <div className="border border-white/10 p-6 rounded-xl">
            <h3 className="font-bold text-xl mb-4">Programming</h3>
            <p>Python<br />Pandas<br />NumPy</p>
          </div>

          <div className="border border-white/10 p-6 rounded-xl">
            <h3 className="font-bold text-xl mb-4">Machine Learning</h3>
            <p>Scikit-Learn<br />Regression<br />Classification</p>
          </div>

          <div className="border border-white/10 p-6 rounded-xl">
            <h3 className="font-bold text-xl mb-4">Visualization</h3>
            <p>Power BI<br />Matplotlib<br />Dashboards</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 py-24">
        <h2 className="text-5xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="text-2xl font-bold">
              Sales Dashboard using Power BI
            </h3>
            <p className="mt-4 text-gray-400">
              Interactive dashboard with KPIs, sales trends,
              and business performance metrics.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="text-2xl font-bold">
              Customer Churn Prediction
            </h3>
            <p className="mt-4 text-gray-400">
              Machine Learning model built using Python
              to predict customer retention.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="text-2xl font-bold">
              IPL Data Analysis
            </h3>
            <p className="mt-4 text-gray-400">
              Exploratory Data Analysis using Python,
              Pandas and Matplotlib.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="text-2xl font-bold">
              Student Performance Analytics
            </h3>
            <p className="mt-4 text-gray-400">
              Dashboard and analytics project focused
              on academic performance trends.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="px-8 py-24 bg-zinc-950">
        <h2 className="text-5xl font-bold mb-12">Education</h2>

        <div className="border border-white/10 rounded-xl p-8">
          <h3 className="text-3xl font-bold">B.Tech Student</h3>

          <p className="mt-4 text-gray-400">
            Focused on Data Analytics, Business Intelligence,
            Python Programming and Machine Learning.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="px-8 py-24">
        <h2 className="text-5xl font-bold mb-12">
          Certifications
        </h2>

        <div className="space-y-4 text-xl">
          <p>• Cisco Virtual Internship</p>
          <p>• Business Intelligence using Power BI</p>
          <p>• Machine Learning Fundamentals</p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="px-8 py-24 bg-zinc-950">
        <h2 className="text-5xl font-bold mb-12">
          Experience
        </h2>

        <div className="border border-white/10 rounded-xl p-8">
          <h3 className="text-2xl font-bold">
            Virtual Internship Experience
          </h3>

          <p className="mt-4 text-gray-400">
            Worked on Business Intelligence, Data Analysis,
            Dashboard Development and Machine Learning projects.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-24">
        <h2 className="text-5xl font-bold mb-12">
          Contact
        </h2>

        <div className="space-y-4 text-xl">
          <p>Email: greeshmakancharla10@gmail.com</p>
          <p>GitHub: github.com/greeshmakancharla10-ship-it</p>
          <p>LinkedIn: linkedin.com/in/greeshma-kancharla-68a65032a

            Who you</p>
        </div>
      </section>
    </main>
  );
}