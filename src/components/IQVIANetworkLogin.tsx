import { useState } from 'react';
import { ArrowLeft, User, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, Network } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface IQVIANetworkLoginProps {
  onNavigateBack: () => void;
}

export function IQVIANetworkLogin({ onNavigateBack }: IQVIANetworkLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateUsername = (value: string) => {
    if (!value) {
      setUsernameError('Username is required');
      return false;
    }
    if (value.length < 3) {
      setUsernameError('Username must be at least 3 characters');
      return false;
    }
    setUsernameError('');
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('Password is required');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleSignIn = async () => {
    const isUsernameValid = validateUsername(username);
    const isPasswordValid = validatePassword(password);

    if (!isUsernameValid || !isPasswordValid) {
      toast.error('Please fix the errors before signing in', {
        position: 'top-center',
        duration: 3000,
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Sign in successful! Redirecting to IQVIA Network...', {
        position: 'top-center',
        duration: 3000,
      });
      
      // In a real app, this would redirect to the authenticated portal
      setTimeout(() => {
        onNavigateBack();
      }, 2000);
    }, 2000);
  };

  const handleRequestAccess = () => {
    toast.info('Access request form would open here. Please contact your administrator.', {
      position: 'top-center',
      duration: 4000,
    });
  };

  const handleForgotPassword = () => {
    toast.info('Password reset link has been sent to your registered email.', {
      position: 'top-center',
      duration: 4000,
    });
  };

  return (
    <div
      className="min-h-screen flex items-start sm:items-center justify-center p-6 pt-44 sm:pt-6 relative overflow-y-auto"
      style={{
        background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
      }}
    >
      {/* Animated Background Elements */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(120, 190, 32, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 40%)',
        }}
      />

      {/* Top Navigation Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-col gap-3">
        {/* Back Button - Right aligned */}
        <div className="flex justify-end">
          <button
            onClick={onNavigateBack}
            className="flex items-center gap-2 px-4 py-2 rounded-[12px] transition-all backdrop-blur-md"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: '#FFFFFF',
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
        </div>

        {/* Demo Disclaimer - Below Back button on mobile, side by side on larger screens */}
        <div className="flex justify-start sm:absolute sm:top-0 sm:left-0">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/20 backdrop-blur-sm border border-white/40 rounded-lg">
            <AlertCircle className="w-4 h-4 text-white flex-shrink-0" />
            <p
              className="text-[14px] text-white font-medium"
              style={{ fontFamily: 'Noto Sans, sans-serif' }}
            >
              For Demo Purpose Only
            </p>
          </div>
        </div>
      </div>

      {/* Login Card */}
      <div
        className="w-full max-w-md backdrop-blur-xl relative z-10"
        style={{
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          borderRadius: '32px',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow:
            '0 25px 70px rgba(0, 0, 0, 0.3), 0 10px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        }}
      >
        {/* Header Section */}
        <div
          className="p-6 pb-4 text-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(12, 123, 192, 0.05) 0%, rgba(20, 11, 66, 0.05) 100%)',
            borderTopLeftRadius: '32px',
            borderTopRightRadius: '32px',
          }}
        >
          {/* IQVIA Network Icon */}
          

          <h1
            className="mb-1"
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              fontSize: '20px',
              color: '#140B42',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
            }}
          >
            IQVIA Network
          </h1>
          <p
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 400,
              fontSize: '12px',
              color: '#666666',
              lineHeight: '1.5',
            }}
          >
            Sign in to access your secure portal
          </p>
        </div>

        {/* Form Section */}
        <div className="p-6 pt-4">
          {/* Security Notice */}
          <div
            className="mb-4 p-3 rounded-[12px] flex items-start gap-2"
            style={{
              background: 'rgba(12, 123, 192, 0.05)',
              border: '1px solid rgba(12, 123, 192, 0.15)',
            }}
          >
            <AlertCircle className="w-4 h-4 text-[#0C7BC0] flex-shrink-0 mt-0.5" />
            <p
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontSize: '11px',
                fontWeight: 400,
                color: '#666666',
                lineHeight: '1.4',
              }}
            >
              This is a secure Single Sign-On (SSO) portal. Your credentials are encrypted and protected.
            </p>
          </div>

          {/* Username Field */}
          <div className="mb-4">
            <label
              className="block mb-1.5"
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '12px',
                color: '#140B42',
              }}
            >
              Username
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (usernameError) validateUsername(e.target.value);
                }}
                onBlur={() => validateUsername(username)}
                placeholder="Enter your username"
                className="w-full bg-white border-2 rounded-[12px] pl-10 pr-10 py-2.5 text-[13px] text-[#303030] focus:outline-none placeholder:text-[#c1c1c1] transition-all"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  borderColor: usernameError ? '#ef4444' : username && !usernameError ? '#78BE20' : '#dddddd',
                  boxShadow: usernameError
                    ? '0 0 0 3px rgba(239, 68, 68, 0.1)'
                    : username && !usernameError
                    ? '0 0 0 3px rgba(120, 190, 32, 0.1)'
                    : 'none',
                }}
              />
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{
                  color: usernameError ? '#ef4444' : username && !usernameError ? '#78BE20' : '#0C7BC0',
                }}
              />
              {username && !usernameError && (
                <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78BE20]" />
              )}
              {usernameError && (
                <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ef4444]" />
              )}
            </div>
            {usernameError && (
              <p
                className="mt-1.5 flex items-center gap-1"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  color: '#ef4444',
                }}
              >
                <AlertCircle className="w-3 h-3" />
                {usernameError}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-3">
            <label
              className="block mb-1.5"
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '12px',
                color: '#140B42',
              }}
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) validatePassword(e.target.value);
                }}
                onBlur={() => validatePassword(password)}
                placeholder="Enter your password"
                className="w-full bg-white border-2 rounded-[12px] pl-10 pr-10 py-2.5 text-[13px] text-[#303030] focus:outline-none placeholder:text-[#c1c1c1] transition-all"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  borderColor: passwordError ? '#ef4444' : password && !passwordError ? '#78BE20' : '#dddddd',
                  boxShadow: passwordError
                    ? '0 0 0 3px rgba(239, 68, 68, 0.1)'
                    : password && !passwordError
                    ? '0 0 0 3px rgba(120, 190, 32, 0.1)'
                    : 'none',
                }}
              />
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{
                  color: passwordError ? '#ef4444' : password && !passwordError ? '#78BE20' : '#0C7BC0',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#898989] hover:text-[#303030] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError && (
              <p
                className="mt-1.5 flex items-center gap-1"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  color: '#ef4444',
                }}
              >
                <AlertCircle className="w-3 h-3" />
                {passwordError}
              </p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-2 border-[#dddddd] text-[#0C7BC0] focus:ring-2 focus:ring-[#0C7BC0] focus:ring-offset-0 cursor-pointer"
                style={{
                  accentColor: '#0C7BC0',
                }}
              />
              <span
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  color: '#666666',
                }}
              >
                Remember me
              </span>
            </label>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="transition-colors"
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                color: '#0C7BC0',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#140B42';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#0C7BC0';
              }}
            >
              Forgot Password?
            </button>
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSignIn}
            disabled={isLoading}
            className="w-full py-2.5 rounded-[12px] transition-all mt-2 mb-3 flex items-center justify-center gap-2"
            style={{
              background: isLoading
                ? 'rgba(12, 123, 192, 0.5)'
                : 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
              border: 'none',
              color: '#FFFFFF',
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              fontSize: '13px',
              boxShadow: isLoading ? 'none' : '0 8px 24px rgba(12, 123, 192, 0.35)',
              cursor: isLoading ? 'not-allowed' : 'pointer',
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(12, 123, 192, 0.45)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(12, 123, 192, 0.35)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            {isLoading ? (
              <>
                <div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                  style={{ borderTopColor: 'transparent' }}
                />
                <span>Signing in...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#dddddd]" />
            <span
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                color: '#898989',
              }}
            >
              New to IQVIA Network?
            </span>
            <div className="flex-1 h-px bg-[#dddddd]" />
          </div>

          {/* Request Access Button */}
          <button
            onClick={handleRequestAccess}
            className="w-full py-2.5 rounded-[12px] transition-all"
            style={{
              background: 'rgba(12, 123, 192, 0.1)',
              border: '2px solid rgba(12, 123, 192, 0.3)',
              color: '#0C7BC0',
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 600,
              fontSize: '13px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(12, 123, 192, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(12, 123, 192, 0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(12, 123, 192, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(12, 123, 192, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Request Access
          </button>

          {/* Footer Note */}
          <p
            className="mt-4 text-center"
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontSize: '10px',
              fontWeight: 400,
              color: '#898989',
              lineHeight: '1.4',
            }}
          >
            By signing in, you agree to IQVIA's Terms of Service and Privacy Policy. Your data is
            protected with enterprise-grade encryption.
          </p>
        </div>
      </div>
    </div>
  );
}
