
// Component for Service Cards
export const ServiceCard = ({ service }) => {
    const [expanded, setExpanded] = React.useState(false);

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                    <div className="mr-4">
                        {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Service Includes:</h4>
                    <ul className="space-y-2">
                        {service.details.slice(0, expanded ? service.details.length : 3).map((detail, idx) => (
                            <li key={idx} className="flex items-start">
                                <span className="text-green-500 mr-2">✓</span>
                                <span className="text-gray-600">{detail}</span>
                            </li>
                        ))}
                    </ul>
                    {service.details.length > 3 && (
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-blue-600 text-sm mt-2 hover:underline"
                        >
                            {expanded ? 'Show less' : `Show ${service.details.length - 3} more`}
                        </button>
                    )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Special Benefits:</h4>
                    <ul className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start">
                                <span className="text-blue-500 mr-2">•</span>
                                <span className="text-blue-700">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="bg-gray-50 px-6 py-4">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300">
                    Learn More
                </button>
            </div>
        </div>
    );
};