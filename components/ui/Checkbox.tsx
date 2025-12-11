import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  textClassName?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, id, className = '', textClassName = '', ...props }) => {
  return (
    <div className="flex items-center">
      <input
        id={id}
        type="checkbox"
        className={`h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer ${className}`}
        {...props}
      />
       <label
        htmlFor={id}
        className={`ml-2 block text-sm font-medium cursor-pointer ${textClassName}`} 
      >
        {label}
      </label>
    </div>
  );
};

export default Checkbox;