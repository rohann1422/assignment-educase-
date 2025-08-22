import React, { useState } from 'react';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-end min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-sm p-8 pb-12 bg-white rounded-3xl shadow-xl flex flex-col justify-end min-h-[500px]">
        <div className="flex flex-col items-start space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">Welcome to PopX</h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,
          </p>
          <div className="w-full space-y-4 pt-6">
            <button onClick={() => onNavigate('createAccount')} className="w-full py-3 rounded-lg font-semibold text-white bg-purple-600 transition-colors duration-200 ease-in-out hover:bg-purple-700">
              Create Account
            </button>
            <button onClick={() => onNavigate('login')} className="w-full py-3 rounded-lg font-semibold text-purple-600 bg-purple-200 transition-colors duration-200 ease-in-out hover:bg-purple-300">
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LoginPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-8">
      <div className="w-full max-w-sm">
        <div className="flex items-center mb-6">
          <button onClick={() => onNavigate('landing')} className="p-2 mr-4 rounded-full hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Signin to your PopX account</h1>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,
        </p>
        <div className="w-full space-y-6">
          <div className="relative">
            <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
            />
          </div>
          <div className="relative">
            <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
            />
          </div>
          <button className="w-full py-3 rounded-lg font-semibold text-white bg-gray-400 cursor-not-allowed">
            Login
          </button>
          <button onClick={() => onNavigate('accountSettings')} className="w-full text-center text-sm text-purple-600 mt-2 hover:underline">
            Skip Login
          </button>
        </div>
      </div>
    </div>
  );
};

const CreateAccountPage = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-8">
        <div className="w-full max-w-md">
            <div className="flex items-center mb-6">
                <button onClick={() => onNavigate('landing')} className="p-2 mr-4 rounded-full hover:bg-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Create your PopX account</h1>
            <div className="w-full space-y-6">
                <div className="relative">
                    <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
                        Full Name<span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Marry Doe"
                        className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                    />
                </div>
                <div className="relative">
                    <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
                        Phone number<span className="text-red-500">*</span>
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Marry Doe"
                        className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                    />
                </div>
                <div className="relative">
                    <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
                        Email address<span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Marry Doe"
                        className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                    />
                </div>
                <div className="relative">
                    <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
                        Password<span className="text-red-500">*</span>
                    </label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Marry Doe"
                        className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                    />
                </div>
                <div className="relative">
                    <label className="text-sm text-purple-600 absolute -top-2.5 left-4 bg-white px-1">
                        Company name
                    </label>
                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Marry Doe"
                        className="w-full p-3 pt-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-gray-800 mb-2">Are you an Agency?<span className="text-red-500">*</span></label>
                    <div className="flex space-x-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="isAgency"
                                value="yes"
                                checked={formData.isAgency === 'yes'}
                                onChange={handleChange}
                                className="form-radio text-purple-600"
                            />
                            <span>Yes</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name="isAgency"
                                value="no"
                                checked={formData.isAgency === 'no'}
                                onChange={handleChange}
                                className="form-radio text-purple-600"
                            />
                            <span>No</span>
                        </label>
                    </div>
                </div>
                <button onClick={() => onNavigate('accountSettings')} className="w-full py-3 rounded-lg font-semibold text-white bg-purple-600 transition-colors duration-200 ease-in-out hover:bg-purple-700">
                    Create Account
                </button>
            </div>
        </div>
    </div>
);
};

const AccountSettingsPage = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-8">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl flex flex-col items-center p-8">
        <div className="flex items-center self-start mb-6">
          <button onClick={() => onNavigate('landing')} className="p-2 mr-4 rounded-full hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
        </div>
        <div className="flex items-center space-x-4 w-full">
          <div className="relative">
            <img 
              src="https://placehold.co/80x80/6A5ACD/FFFFFF?text=MD" 
              alt="Profile" 
              className="w-20 h-20 rounded-full object-cover border-4 border-purple-200"
            />
            <div className="absolute bottom-0 right-0 p-1 bg-purple-600 rounded-full border-2 border-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 17.02l-2.42-2.42c-.4-.4-.95-.6-1.52-.6H13.8l-1.3-1.3c-.4-.4-.95-.6-1.52-.6H5.42c-.57 0-1.12.2-1.52.6L.48 17.02c-.4.4-.62.94-.62 1.52s.22 1.12.62 1.52l2.42 2.42c.4.4.95.6 1.52.6H10.2l1.3 1.3c.4.4.95.6 1.52.6h6.86c.57 0 1.12-.2 1.52-.6l2.42-2.42c.4-.4.62-.94.62-1.52s-.22-1.12-.62-1.52zM12 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM12 11c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold">Marry Doe</h2>
            <p className="text-gray-500">Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-6 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        <div className="w-full mt-6 border-t border-dashed border-gray-300"></div>
      </div>
    </div>
  );
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'createAccount':
        return <CreateAccountPage onNavigate={handleNavigate} />;
      case 'accountSettings':
        return <AccountSettingsPage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      {renderPage()}
    </div>
  );
};

export default App;
