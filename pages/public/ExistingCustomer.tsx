import React, { useState } from 'react';
import { LifeBuoy } from 'lucide-react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const ExistingCustomer: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    requestType: '',
    description: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Existing Customer Request:', formData);
    setSubmitted(true);
  };

  const requestTypes = [
    { value: 'repair', label: 'Equipment Repair' },
    { value: 'maintenance', label: 'Preventive Maintenance' },
    { value: 'tech_support', label: 'Technical Support' },
    { value: 'billing', label: 'Billing Question' },
    { value: 'other', label: 'Other' },
  ];

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
        <Card className="max-w-md w-full text-center py-12">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
            <LifeBuoy className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Received</h2>
          <p className="text-gray-600 mb-6">
            We have received your service request. Our team has been notified and will be in touch shortly.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another Request</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Existing Customer Support</h1>
          <p className="mt-2 text-gray-600">Submit a service or support request</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="name"
                name="name"
                label="Contact Name"
                required
                value={formData.name}
                onChange={handleInputChange}
              />
              <Input
                id="company"
                name="company"
                label="Company Name"
                required
                value={formData.company}
                onChange={handleInputChange}
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email Address"
                required
                value={formData.email}
                onChange={handleInputChange}
              />
              <Input
                id="phone"
                name="phone"
                type="tel"
                label="Phone Number"
                required
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            <Select
              id="requestType"
              name="requestType"
              label="Request Type"
              options={requestTypes}
              required
              value={formData.requestType}
              onChange={handleInputChange}
            />

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Issue Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={5}
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Please describe the issue or service needed..."
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth size="lg">Submit Request</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ExistingCustomer;