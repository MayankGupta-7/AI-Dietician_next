




import Image from "next/image";

export default function TeamPage() {
  const teamMembers = [
    {
      name: "Sumit Gupta",
      role: "Founder & Backend Developer",
      image: "/images/next.svg",
      github: "https://github.com/sumitgupta",
      linkedin: "https://linkedin.com/in/sumitgupta"
    },
    {
      name: "Mayank Gupta",
      role: "Frontend Developer",
      image: "/images/mayank.jpg",
      github: "https://github.com/mayankgupta",
      linkedin: "https://linkedin.com/in/mayankgupta"
    },
    {
      name: "Siddhant Behera",
      role: "hehe",
      image: "/images/vercel.svg",
      github: "#",
      linkedin: "#"
    },
    {
      name: "XYZ",
      role: "Unknown",
      image: "/images/file.svg",
      github: "#",
      linkedin: "#"
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Meet Our Team</h1>

      <div className="grid gap-8 md:grid-cols-3">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-black rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition"
          >
            <Image
              src={member.image || "/images/default.jpg"}
              alt={member.name}
              width={128}
              height={128}
              className="rounded-full object-cover mb-4 border-4 border-gray-300"
            />
            <h2 className="text-xl font-semibold text-white">{member.name}</h2>
            <p className="text-gray-400 mb-4">{member.role}</p>

            <div className="flex space-x-4">
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                GitHub
              </a>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
