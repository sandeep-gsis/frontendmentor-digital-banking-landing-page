import image1 from "@/public/images/image-currency.jpg";
import image2 from "@/public/images/image-restaurant.jpg";
import image3 from "@/public/images/image-plane.jpg";
import image4 from "@/public/images/image-confetti.jpg";
import Image from "next/image";
import Container from "./Container";
import Card from "./Card";

const latestArticlesData = [
  {
    id: 1,
    img: image1,
    author: "Claire Robinson",
    title: "Receive money in any currency with no fees",
    description:
      "The world is getting smaller and we're becoming more mobile. So why should you be forced to only receive money in a single...",
  },
  {
    id: 2,
    img: image2,
    author: "Wilson Hutton",
    title: "Treat yourself without worrying about money",
    description:
      "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you...",
  },
  {
    id: 3,
    img: image3,
    author: "Wilson Hutton",
    title: "Take your Digitalbank card wherever you go",
    description:
      "We want you to enjoy your travels. This is why we don't charge any fees on purchases while you're abroad. We'll even ...",
  },
  {
    id: 4,
    img: image4,
    author: "Claire Robinson",
    title: "Our invite-only Beta accounts are now live!",
    description:
      "After a lot of hard work by the whole team, we're excited to launch our closed beta. It's easy to request an invite through...",
  },
];

const LatestArticle = () => {
  return (
    <Container className="pt-10 lg:pt-14 px-6 py-20 text-center lg:text-left">
      <div>
        <h2 className="text-3xl lg:text-4xl font-light text-blue-950 mb-16 mt-10 tracking-tight">
          Latest Articles
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {latestArticlesData.map((item) => {
          return (
            <Card
              key={item.id}
              image={item.img}
              title={item.title}
              smallCaption={item.author}
              description={item.description}
            />
          );
        })}
      </div>
    </Container>
  );
};

export default LatestArticle;
