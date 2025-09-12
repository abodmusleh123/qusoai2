import Image from "next/image";
import Link from "next/link";

type FeatureCardProps = {
  image: string;
  title: string;
  description: string;
};

export default function FeatureCard({ title, description, image }: FeatureCardProps) {
  return (
    <Link href="/" className="bg-white rounded-xl w-[380px] h-[120px] grid grid-cols-2  justify-center  shadow-md hover:shadow-xl  p-2 transition overflow-hidden">
      
    <div className="">
    <h3 className="w-auto font-semibold">{title}</h3>
 
  <p className="text-gray-600 text-sm mt-1">{description}</p>
</div>

    <div className="">
      <img src={image} alt="subway"
       className=" w-[200px] h-[100px] object-cover"></img>
    </div>

      
    </Link>

  );
}
