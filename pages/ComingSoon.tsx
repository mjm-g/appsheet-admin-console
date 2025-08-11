import * as React from 'react';

interface ComingSoonProps {
  pageName: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ pageName }) => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800">Coming Soon</h1>
        <p className="mt-2 text-lg text-gray-600">
          The "{pageName}" page is under construction.
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;