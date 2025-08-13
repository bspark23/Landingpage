import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { Avatar, AvatarImage } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

// Add CSS styles for horizontal scrolling animations
const scrollingStyles = `
  @keyframes scrollHorizontal {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  .scroll-container {
    display: flex;
    animation: scrollHorizontal 30s linear infinite;
    width: fit-content;
  }
  
  .scroll-container:hover {
    animation-play-state: paused;
  }
  
  .testimonials-scroll {
    display: inline-flex;
    animation: scrollHorizontal 40s linear infinite;
    width: fit-content;
  }
  
  .testimonials-scroll:hover {
    animation-play-state: paused;
  }
`;

// Inject styles
const styleSheet = document.createElement("style");
styleSheet.textContent = scrollingStyles;
document.head.appendChild(styleSheet);

const gridLines = [
  { type: "horizontal", className: "w-[1440px] h-px top-[646px] left-[67px]" },
  { type: "horizontal", className: "w-[1440px] h-px top-[446px] left-[67px]" },
  { type: "horizontal", className: "w-[1440px] h-px top-[246px] left-[67px]" },
  { type: "vertical", className: "w-px h-[704px] top-0 left-[187px]" },
  { type: "vertical", className: "w-px h-[702px] top-0 left-[387px]" },
  { type: "vertical", className: "w-px h-[700px] top-0 left-[587px]" },
  { type: "vertical", className: "w-px h-[698px] top-0 left-[787px]" },
  { type: "vertical", className: "w-px h-[696px] top-0 left-[987px]" },
  { type: "vertical", className: "w-px h-[694px] top-0 left-[1187px]" },
  { type: "vertical", className: "w-px h-[692px] top-0 left-[1387px]" },
];

const communityCards = [
  {
    position: "top-[304px] left-44",
    cards: [
      { background: "bg-[url(/frame-16.svg)]" },
      { background: "bg-[url(/frame-22.svg)]" },
    ],
  },
  {
    position: "top-[304px] left-[1238px]",
    cards: [
      { background: "bg-[url(/frame-16-5.svg)]" },
      { background: "bg-[url(/frame-22-1.svg)]" },
    ],
  },
  {
    position: "top-[430px] left-[1414px]",
    cards: [
      { background: "bg-[url(/frame-16-2.svg)]" },
      { background: "bg-[url(/frame-22-3.svg)]" },
    ],
  },
  {
    position: "top-[430px] left-0",
    cards: [
      { background: "bg-[url(/frame-16-1.svg)]" },
      { background: "bg-[url(/frame-22-2.svg)]" },
    ],
  },
];

const singleCards = [
  {
    position: "top-[590px] left-[355px]",
    background: "bg-[url(/frame-17.svg)]",
  },
  {
    position: "top-[638px] left-[531px]",
    background: "bg-[url(/frame-18.svg)]",
  },
  {
    position: "top-[638px] left-[883px]",
    background: "bg-[url(/frame-20.svg)]",
  },
  {
    position: "top-[590px] left-[1059px]",
    background: "bg-[url(/frame-21.svg)]",
  },
];

const profileAvatars = [
  { background: "[background:url(..//frame-5-2.png)_50%_50%_/_cover]" },
  { background: "[background:url(..//frame-6-2.png)_50%_50%_/_cover]" },
  { background: "[background:url(..//frame-7-2.png)_50%_50%_/_cover]" },
  { background: "[background:url(..//frame-8-2.png)_50%_50%_/_cover]" },
];

const testimonials = [
  {
    avatar: "[background:url(..//frame-8-2.png)_50%_50%_/_cover]",
    name: "Ada, Frontend Developer",
    handle: "@ada_dev",
    date: "Jul 8",
    content:
      "Since joining The Circle, I've gone from unsure beginner to landing my first tech role, all thanks to the guidance here",
    width: "w-[376px]",
  },
  {
    avatar: "[background:url(..//frame-7-2.png)_50%_50%_/_cover]",
    name: "Fola, Backend Engineer",
    handle: "@folax",
    date: "Jul 10",
    content: "Queen Arit's mentorship is priceless",
    width: "w-[239px]",
  },
  {
    avatar: "[background:url(..//frame-5-2.png)_50%_50%_/_cover]",
    name: "Chika, Product Manager",
    handle: "@c-mgr",
    date: "Jun 10",
    content:
      "I've been in tech for years, but The Circle gave me fresh motivation and a supportive community",
    width: "w-[376px]",
  },
  {
    avatar: "bg-[url(/frame-16-3.svg)]",
    name: "Tolulope, VA",
    handle: "@top_assist",
    date: "May 17",
    content: "Every week I leave with new skills, fresh ideas",
    width: "w-auto",
  },
  {
    avatar: "[background:url(..//frame-6-2.png)_50%_50%_/_cover]",
    name: "Grace, UIUX Designer",
    handle: "@your_designer",
    date: "May 17",
    content:
      "It's rare to find a space where everyone, no matter their level, feels seen, heard, and supported",
    width: "w-[376px]",
  },
];

const navigationItems = [
  { label: "Community", hasDropdown: true },
  { label: "Mentorship", hasDropdown: false },
  { label: "Products", hasDropdown: true },
  { label: "Events", hasDropdown: false },
  { label: "About", hasDropdown: false },
];

const shadowCards = [
  {
    position: "top-[720px] left-44",
    className:
      "w-40 h-[110px] shadow-[0px_-4px_8px_#0000000d,-2px_0px_4px_#0000000d]",
  },
  {
    position: "top-[798px] left-[355px]",
    className: "w-40 h-8 shadow-[0px_-4px_8px_1px_#0000000d]",
  },
  {
    position: "top-[798px] left-[707px]",
    className: "w-40 h-8 shadow-[0px_-4px_8px_1px_#0000000d]",
  },
  {
    position: "top-[798px] left-[1059px]",
    className: "w-40 h-8 shadow-[0px_-4px_8px_1px_#0000000d]",
  },
  {
    position: "top-[720px] left-[1238px]",
    className:
      "w-40 h-[110px] shadow-[0px_-4px_8px_#0000000d,2px_0px_4px_#0000000d]",
  },
];

export const QueenAritCircle = (): JSX.Element => {
  return (
    <main className="bg-white grid justify-items-center [align-items:start] w-screen">
      <div className="bg-white overflow-hidden w-[1440px] h-[1024px] relative">
        <section className="left-[-67px] absolute w-[1574px] h-[830px] top-0">
          <div className="left-0 absolute w-[1574px] h-[830px] top-0">
            {gridLines.map((line, index) => (
              <img
                key={`grid-line-${index}`}
                className={`${line.className} absolute object-cover`}
                alt="Grid line"
                src={
                  line.type === "horizontal" ? "/line-11.svg" : "/line-2.svg"
                }
              />
            ))}

            {communityCards.map((cardGroup, groupIndex) => (
              <div
                key={`card-group-${groupIndex}`}
                className={`flex flex-col w-40 items-start gap-4 absolute ${cardGroup.position}`}
              >
                {cardGroup.cards.map((card, cardIndex) => (
                  <Card
                    key={`card-${groupIndex}-${cardIndex}`}
                    className={`${card.background} relative self-stretch w-full h-48 rounded-lg bg-cover bg-[50%_50%] border-0`}
                  >
                    <CardContent className="p-0" />
                  </Card>
                ))}
              </div>
            ))}

            {singleCards.map((card, index) => (
              <Card
                key={`single-card-${index}`}
                className={`absolute w-40 h-48 ${card.position} rounded-lg ${card.background} bg-cover bg-[50%_50%] border-0`}
              >
                <CardContent className="p-0" />
              </Card>
            ))}

            <Card className="absolute w-40 h-48 top-[590px] left-[707px] bg-[#eae2e2] rounded-lg overflow-hidden border-0">
              <CardContent className="p-0">
                <img
                  className="absolute w-40 h-48 top-0 left-0 object-cover"
                  alt="Y abah x"
                  src="/y8-4abah-400x400-1.png"
                />
              </CardContent>
            </Card>

            <div className="absolute top-[220px] left-[657px] overflow-hidden w-[126px] h-12">
              <div className="scroll-container">
                {[...profileAvatars, ...profileAvatars].map((avatar, index) => (
                  <Avatar
                    key={`avatar-${index}`}
                    className={`relative w-12 h-12 ${index > 0 ? "ml-[-16px]" : ""} rounded-[900000000px] border-2 border-solid border-white ${avatar.background} flex-shrink-0`}
                  >
                    <AvatarImage src="" />
                  </Avatar>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 absolute top-[462px] left-[775px] bg-white rounded-lg border border-solid border-[#fe507929] h-auto hover:bg-gray-50"
            >
              <span className="relative w-fit mt-[-1.00px] [font-family:'DM_Sans',Helvetica] font-bold text-[#fe5079] text-sm tracking-[0] leading-[normal]">
                See Upcoming Programs
              </span>
            </Button>

            <p className="absolute w-[732px] top-[387px] left-[421px] [font-family:'DM_Sans',Helvetica] font-normal text-[#0a0a0aa3] text-base text-center tracking-[0] leading-[normal]">
              Join a vibrant community of techies at every career stage,
              learning, building, and growing together. Grow from learning to
              earning with guidance from Queen Arits and other experts in your
              field.
            </p>

            <h1 className="absolute top-[199px] left-[368px] [font-family:'Urbanist',Helvetica] font-semibold text-transparent text-7xl text-center tracking-[0] leading-[normal]">
              <span className="text-[#fe5079]">Connect,</span>
              <span className="text-neutral-950">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Grow, Build,{" "}
                <br />
                And Thrive Together
              </span>
            </h1>
          </div>

          <Button className="absolute top-[462px] left-[592px] inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#fe5079] rounded-lg h-auto hover:bg-[#e04569]">
            <span className="relative w-fit [font-family:'DM_Sans',Helvetica] font-bold text-white text-sm tracking-[0] leading-[normal]">
              Join the Circle
            </span>
            <img
              className="relative w-5 h-5"
              alt="Mynaui arrow down"
              src="/mynaui-arrow-down.svg"
            />
          </Button>

          {shadowCards.map((shadowCard, index) => (
            <div
              key={`shadow-card-${index}`}
              className={`absolute ${shadowCard.position} ${shadowCard.className} bg-white rounded-[8px_8px_0px_0px]`}
            />
          ))}
        </section>

        <section className="absolute w-[1440px] h-[58px] top-[910px] left-0 overflow-hidden">
          <div className="testimonials-scroll">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <article
                key={`testimonial-${index}`}
                className="inline-flex items-start gap-2 relative flex-[0_0_auto] mx-6"
              >
                <Avatar
                  className={`relative w-12 h-12 rounded-[900000000px] ${testimonial.avatar.includes("url(/frame-16-3.svg)") ? "bg-[url(/frame-16-3.svg)] bg-cover bg-[50%_50%]" : testimonial.avatar}`}
                >
                  <AvatarImage src="" />
                </Avatar>
                <div
                  className={`flex flex-col ${testimonial.width} items-start gap-1 relative`}
                >
                  <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'DM_Sans',Helvetica] font-normal text-transparent text-sm tracking-[0] leading-[normal]">
                      <span className="font-semibold text-neutral-950">
                        {testimonial.name}{" "}
                      </span>
                      <span className="text-[#0a0a0aa3] text-xs">
                        {testimonial.handle}
                      </span>
                    </div>
                    <div className="relative w-[3px] h-[3px] bg-[#0a0a0aa3] rounded-[8999999488px]" />
                    <time className="relative w-fit [font-family:'DM_Sans',Helvetica] font-normal text-[#0a0a0aa3] text-xs tracking-[0] leading-[normal]">
                      {testimonial.date}
                    </time>
                  </div>
                  <p className="relative self-stretch [font-family:'DM_Sans',Helvetica] font-normal text-[#0a0a0aa3] text-sm tracking-[0] leading-[normal]">
                    {testimonial.content}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <header className="fixed w-[1440px] h-24 top-0 left-0 bg-white shadow-[0px_2px_4px_#0000000a] z-50">
          <div className="inline-flex items-center gap-[269px] relative top-6 left-12">
            <img
              className="relative w-12 h-12 rounded-lg object-cover"
              alt="Queen arit circle"
              src="/queen-arit-circle-1.png"
            />

            <nav className="inline-flex items-center gap-12 relative flex-[0_0_auto]">
              {navigationItems.map((item, index) => (
                <div
                  key={`nav-item-${index}`}
                  className={`${item.hasDropdown ? "inline-flex items-center gap-1" : ""} relative flex-[0_0_auto]`}
                >
                  <span className="relative w-fit [font-family:'DM_Sans',Helvetica] font-medium text-neutral-950 text-base tracking-[0] leading-[normal] cursor-pointer hover:text-[#fe5079] transition-colors">
                    {item.label}
                  </span>
                  {item.hasDropdown && (
                    <ChevronDownIcon className="relative w-6 h-6" />
                  )}
                </div>
              ))}
            </nav>

            <Button className="relative flex-[0_0_auto] inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#fe5079] rounded-lg h-auto hover:bg-[#e04569]">
              <span className="relative w-fit [font-family:'DM_Sans',Helvetica] font-bold text-white text-sm tracking-[0] leading-[normal]">
                Join the Circle
              </span>
              <img
                className="relative w-5 h-5"
                alt="Mynaui arrow down"
                src="/mynaui-arrow-down.svg"
              />
            </Button>
          </div>
        </header>
      </div>
    </main>
  );
};
