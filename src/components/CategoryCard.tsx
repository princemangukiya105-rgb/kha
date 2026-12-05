import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryItem } from '../data/categories';

interface CategoryCardProps {
  category: CategoryItem;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/shop?category=${category.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#38251D]/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B95632]/35 hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#F0E3D2]">
        <img
          src={category.image}
          alt={category.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-[#38251D] group-hover:text-[#B95632] transition-colors">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#38251D]/72 leading-relaxed">
          {category.shortDescription}
        </p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B95632]">
          <span>Explore</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};
