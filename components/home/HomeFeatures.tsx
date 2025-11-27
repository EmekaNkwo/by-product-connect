import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Feature } from "./types";

interface HomeFeaturesProps {
  features: Feature[];
}

export const HomeFeatures: React.FC<HomeFeaturesProps> = ({ features }) => {
  const getIconStyles = (color: string) => {
    const styles: Record<string, { bg: string; text: string }> = {
      blue: { bg: "bg-blue-50", text: "text-blue-600" },
      green: { bg: "bg-green-50", text: "text-green-600" },
      purple: { bg: "bg-purple-50", text: "text-purple-600" },
      primary: { bg: "bg-primary-100", text: "text-primary-600" },
    };
    return styles[color] || styles.primary;
  };

  return (
    <div className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Why Choose Us
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Powerful features designed to streamline your by-product transactions
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const iconStyles = getIconStyles(feature.iconColor);
          return (
            <Card
              key={index}
              className="border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 h-full group hover:-translate-y-2"
            >
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="flex justify-center mb-6">
                  <div
                    className={`p-4 rounded-2xl ${iconStyles.bg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-12 h-12 ${iconStyles.text}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
