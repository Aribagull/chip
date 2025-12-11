import React, { useState } from 'react';
import { UserPlus, Snowflake } from 'lucide-react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Checkbox from '../../components/ui/Checkbox';
import Button from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const NewCustomer: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    services: [] as string[],
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => {
      if (checked) return { ...prev, services: [...prev.services, name] };
      else return { ...prev, services: prev.services.filter(s => s !== name) };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('New Customer Submission:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <Card className="max-w-md w-full text-center py-12 bg-[#1b2231]/90 text-white border border-white/20 rounded-lg">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-600/20 mb-4">
            <UserPlus className="h-6 w-6 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Aboard!</h2>
          <p className="text-gray-300 mb-6">
            Thank you for your interest. A representative will contact you shortly to discuss your refrigeration needs.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline">Back to Form</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Back to Home Button */}
      <div className="w-full max-w-[1200px] mb-8 px-4 mt-32 flex justify-start">
        <button
          onClick={() => navigate("/")}
          className="bg-transparent flex items-center gap-2 text-white border border-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-white/10"
        >
          <Snowflake /> Back to Home
        </button>
      </div>

      <div className="max-w-2xl w-full mt-5 mb-20">
        <Card className="bg-[#1b2231]/90 text-white p-10 border border-white/20 rounded-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-white">New Customer Registration</h1>
            <p className="mt-2 text-gray-300">Tell us about your business and needs</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="name"
                name="name"
                label="Full Name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="bg-black/20 text-white placeholder-gray-400 border border-white/30"
                labelClassName="text-white"
              />
              <Input
                id="company"
                name="company"
                label="Company Name"
                required
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Acme Cold Storage"
                className="bg-black/20 text-white placeholder-gray-400 border border-white/30"
                labelClassName="text-white"
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email Address"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                className="bg-black/20 text-white placeholder-gray-400 border border-white/30"
                labelClassName="text-white"
                
              />
              <Input
                id="phone"
                name="phone"
                type="tel"
                label="Phone Number"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="(555) 123-4567"
                className="bg-black/20 text-white placeholder-gray-400 border border-white/30"
                labelClassName="text-white"
              />
            </div>

            <div className="border-t border-white/20 pt-6">
              <label className="block text-sm font-medium text-white mb-3">Interested Services</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-200">
                <Checkbox
                  id="srv-monitoring"
                  name="Temperature Monitoring"
                  label="Temperature Monitoring"
                  onChange={handleCheckboxChange}
                  textClassName="text-white"
                />
                <Checkbox
                  id="srv-maintenance"
                  name="Preventive Maintenance"
                  label="Preventive Maintenance"
                  onChange={handleCheckboxChange}
                  textClassName="text-white"
                />
                <Checkbox
                  id="srv-sales"
                  name="Sales & Installation"
                  label="Sales & Installation"
                  onChange={handleCheckboxChange}
                  textClassName="text-white"
                />
                <Checkbox
                  id="srv-repair"
                  name="Repair Services"
                  label="Repair Services"
                  onChange={handleCheckboxChange}
                  textClassName="text-white"
                />
              </div>
            </div>

            <div className="border-t border-white/20 pt-4">
              <label htmlFor="message" className="block text-sm font-medium text-white mb-1">
                Additional Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm bg-black/20 text-white placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="How can we help you?"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth size="lg">Submit Registration</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default NewCustomer;
