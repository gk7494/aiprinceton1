export default function Card({ title, description, image, link }) {
    return (
      <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
        {image && (
          <img 
            className="w-full h-48 object-cover"
            src={image}
            alt={title}
          />
        )}
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">{title}</div>
          <p className="text-gray-700 text-base">
            {description}
          </p>
        </div>
        {link && (
          <div className="px-6 pt-4 pb-2">
            <a 
              href={link}
              className="text-blue-500 hover:text-blue-700"
            >
              Learn More →
            </a>
          </div>
        )}
      </div>
    )
  }