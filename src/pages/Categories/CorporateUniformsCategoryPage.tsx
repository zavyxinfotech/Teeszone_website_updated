import React from 'react';
import { CategoryPage } from './CategoryPage';

export const CorporateUniformsCategoryPage: React.FC<{ onOpenQuote?: () => void }> = ({
  onOpenQuote,
}) => <CategoryPage forcedSlug="corporate-uniforms" onOpenQuote={onOpenQuote} />;

export default CorporateUniformsCategoryPage;
