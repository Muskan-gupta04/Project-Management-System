import React from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import ForgotPasswordForm from './ForgotPasswordForm';

const Auth = () => {
  const location = useLocation();

  const renderForm = () => {
    if (location.pathname === '/signup') return <SignUpForm />;
    if (location.pathname === '/forgot-password') return <ForgotPasswordForm />;
    return <LoginForm />;
  };


  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="w-full max-w-md">
        <Card className="bg-white border border-blue-200 shadow-xl rounded-2xl">
          <CardHeader className="pt-2">
            <h2 className="text-center text-3xl font-extrabold text-blue-600">
              Projex
            </h2>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-4">
            {renderForm()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
