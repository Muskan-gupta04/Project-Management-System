import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sending reset link to:", email);
    // TODO: Add forgot-password API logic
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          name="email"
          placeholder="Enter your email"
          className="bg-black/30 text-white placeholder:text-gray-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" className="w-full">Send Reset Link</Button>
      </form>

      <p className="text-sm text-center mt-4 text-gray-300">
        Remember your password?
        <button className="text-blue-500 underline ml-1" onClick={() => navigate('/signin')}>
          Login
        </button>
      </p>
    </>
  );
};

export default ForgotPasswordForm;
