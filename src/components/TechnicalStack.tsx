const STACK_GROUPS = [
  {
    number: "01",
    title: "Programming Languages",
    thaiTitle: "ภาษาด้านคอมพิวเตอร์",
    items: ["Python", "JavaScript", "HTML5", "CSS3", "SQL"],
  },
  {
    number: "02",
    title: "Frameworks, Libraries & Databases",
    thaiTitle: "เฟรมเวิร์ก ไลบรารี และฐานข้อมูล",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "FastAPI",
      "Three.js",
      "Azure SQL Database",
    ],
  },
  {
    number: "03",
    title: "Tools & Technologies",
    thaiTitle: "เครื่องมือและเทคโนโลยี",
    items: [
      "Git",
      "GitHub Actions",
      "Microsoft Azure",
      "Wazuh",
      "Google Gemini API",
      "ESP32 / IoT",
      "Blynk IoT",
    ],
  },
  {
    number: "04",
    title: "Software",
    thaiTitle: "โปรแกรมที่ใช้",
    items: [
      "Visual Studio Code",
      "VMware Workstation",
      "Kali Linux",
      "Wireshark",
      "Burp Suite",
    ],
  },
];

export default function TechnicalStack() {
  return (
    <dl className="border-t border-paper/12">
      {STACK_GROUPS.map(({ number, title, thaiTitle, items }) => (
        <div
          key={title}
          className="grid gap-4 border-b border-paper/12 py-6 sm:grid-cols-[4rem_20rem_1fr] sm:gap-8 sm:px-4"
        >
          <span className="hidden font-mono text-xs text-mute sm:block">
            {number}
          </span>
          <dt>
            <p className="text-base font-medium text-paper">{title}</p>
            <p className="mt-1 font-thai text-sm text-mute">{thaiTitle}</p>
          </dt>
          <dd className="flex flex-wrap gap-x-1 gap-y-2 font-mono text-[13px] text-paper/80">
            {items.map((item, i) => (
              <span key={item} className="whitespace-nowrap">
                <span className="cursor-default px-1 transition-colors duration-200 hover:bg-paper hover:text-ink">
                  {item}
                </span>
                {i < items.length - 1 && (
                  <span aria-hidden className="text-paper/25">
                    {" "}
                    /
                  </span>
                )}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
