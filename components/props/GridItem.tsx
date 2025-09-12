import React from "react";

interface GridItemProps {
  title: string;
  description?: string;
  image?: string;
  span?: string; // لتحديد col-span
}

const GridItem: React.FC<GridItemProps> = ({ title, description, image, span }) => {
  return (
    <div className={`${span || ""} bg-[#0D9488] rounded-4xl overflow-hidden`}>
      {image ? (
        <div className="grid grid-cols-2">
          
          <div className="flex flex-col justify-center p-4">
            <p className="text-3xl mb-2">{title}</p>
            {description && <p>{description}</p>}
          </div>
          <img
            src={image}
            alt={title}
            className="w-full h-[400px] object-cover rounded-4xl"
          />
        </div>
      ) : (
        <p className="p-4">{title}</p>
      )}
    </div>
  );
};

export default GridItem;
