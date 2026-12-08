import { Mail, Send } from 'lucide-react'

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#09090f] py-24 text-white"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
          Get In Touch
        </p>

        <h2 className="text-3xl font-bold sm:text-5xl">
          Let's work <span className="text-red-400">together</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-400">
          Have a project idea or want to connect? Feel free to send me an email.
          I'd love to hear from you.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 font-semibold transition hover:bg-violet-400"
        >
          <Mail size={19} />
          Contact Me
          <Send size={17} />
        </a>
      </div>
    </section>
  )
}

export default Contact