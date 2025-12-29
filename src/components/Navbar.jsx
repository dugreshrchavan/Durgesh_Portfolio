  import React, { useState, useEffect, useCallback, useMemo } from "react";
  import { Link, useLocation, useNavigate } from "react-router-dom";
  import { 
    FaBars, FaTimes, FaHome, FaUser, FaTools, 
    FaBriefcase, FaGraduationCap, FaProjectDiagram, 
    FaEnvelope, FaDownload, FaChevronDown, FaSpinner,
    FaCheck, FaExclamationTriangle, FaGoogleDrive, FaFilePdf
  } from "react-icons/fa";
  import PropTypes from 'prop-types';
  import profilePhoto from "../assets/durgesh-photo.jpg";

  // Constants
  const CV_DRIVE_LINK = "https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing";
  const EMAIL_ADDRESS = "durgesh.rc08@gmail.com";
  const CV_FILENAME = 'Durgesh_Chavan_CV.pdf';
  const CV_PATH = '/durgesh_chavan_cv.pdf';

  // Download Status Types
  const DOWNLOAD_STATUS = {
    IDLE: 'idle',
    DOWNLOADING: 'downloading',
    SUCCESS: 'success',
    ERROR: 'error'
  };

  // Custom hook for scroll detection
  const useScrollDetection = (threshold = 50) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > threshold);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);

    return scrolled;
  };

  // Custom hook for click outside detection
  const useClickOutside = (refs, callback) => {
    useEffect(() => {
      const handleClickOutside = (event) => {
        const isOutside = refs.every(ref => 
          ref.current && !ref.current.contains(event.target)
        );
        if (isOutside) {
          callback();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [refs, callback]);
  };

  // Progress bar component
  const ProgressBar = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const updateProgress = () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 
          ? Math.min((window.scrollY / totalHeight) * 100, 100) 
          : 0;
        setProgress(progress);
      };

      window.addEventListener('scroll', updateProgress, { passive: true });
      return () => window.removeEventListener('scroll', updateProgress);
    }, []);

    return (
      <div className="h-1 w-full bg-transparent">
        <div 
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    );
  };

  // Download status indicator component
  const DownloadStatusIndicator = ({ status, message }) => {
    if (!message) return null;

    const statusConfig = {
      [DOWNLOAD_STATUS.DOWNLOADING]: {
        bg: 'bg-blue-500/20 border-blue-500/30',
        icon: <FaSpinner className="animate-spin text-blue-400" />
      },
      [DOWNLOAD_STATUS.SUCCESS]: {
        bg: 'bg-green-500/20 border-green-500/30',
        icon: <FaCheck className="text-green-400" />
      },
      [DOWNLOAD_STATUS.ERROR]: {
        bg: 'bg-red-500/20 border-red-500/30',
        icon: <FaExclamationTriangle className="text-red-400" />
      }
    };

    const config = statusConfig[status] || statusConfig[DOWNLOAD_STATUS.DOWNLOADING];

    return (
      <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-lg shadow-xl backdrop-blur-lg border transition-all duration-300 animate-slideDown ${config.bg}`}>
        <div className="flex items-center space-x-3">
          {config.icon}
          <span className="text-sm text-white font-medium">{message}</span>
        </div>
      </div>
    );
  };

  DownloadStatusIndicator.propTypes = {
    status: PropTypes.string,
    message: PropTypes.string
  };

  const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [showDownloadOptions, setShowDownloadOptions] = useState(false);
    const [downloadStatus, setDownloadStatus] = useState({
      status: DOWNLOAD_STATUS.IDLE,
      message: ""
    });

    const location = useLocation();
    const navigate = useNavigate();
    const scrolled = useScrollDetection(50);

    // Refs for click outside detection
    const profileDropdownRef = React.useRef();
    const downloadOptionsRef = React.useRef();

    // Download functions
    const updateDownloadStatus = useCallback((status, message) => {
      setDownloadStatus({ status, message });
      
      if (status !== DOWNLOAD_STATUS.DOWNLOADING) {
        setTimeout(() => {
          setDownloadStatus({ status: DOWNLOAD_STATUS.IDLE, message: "" });
        }, 3000);
      }
    }, []);

    const downloadLocalCV = useCallback(() => {
      updateDownloadStatus(DOWNLOAD_STATUS.DOWNLOADING, "Preparing your CV...");

      try {
        const link = document.createElement('a');
        link.href = CV_PATH;
        link.download = CV_FILENAME;
        link.rel = 'noopener noreferrer';
        
        const handleDownloadSuccess = () => {
          updateDownloadStatus(DOWNLOAD_STATUS.SUCCESS, "CV download started!");
        };

        // Fallback detection
        setTimeout(handleDownloadSuccess, 1000);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up URL object if created
        if (link.href.startsWith('blob:')) {
          URL.revokeObjectURL(link.href);
        }

      } catch (error) {
        console.error('Download failed:', error);
        updateDownloadStatus(DOWNLOAD_STATUS.ERROR, "Download failed. Trying Google Drive...");
        setTimeout(openGoogleDrive, 2000);
      }
    }, [updateDownloadStatus]);

    const openGoogleDrive = useCallback(() => {
      updateDownloadStatus(DOWNLOAD_STATUS.DOWNLOADING, "Opening Google Drive...");
      
      window.open(CV_DRIVE_LINK, '_blank', 'noopener,noreferrer');
      
      updateDownloadStatus(DOWNLOAD_STATUS.SUCCESS, "Google Drive opened in new tab!");
    }, [updateDownloadStatus]);

    const requestCVByEmail = useCallback(() => {
      const subject = "CV Request - Durgesh Chavan Portfolio";
      const body = `Hello Durgesh,\n\nI visited your portfolio website and would like to request a copy of your CV.\n\nBest regards,`;
      
      const mailtoLink = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      window.open(mailtoLink, '_blank', 'noopener,noreferrer');
      
      updateDownloadStatus(DOWNLOAD_STATUS.SUCCESS, "Email client opened!");
    }, [updateDownloadStatus]);

    // CV download options - defined after the functions they reference
    const cvOptions = useMemo(() => [
      {
        id: "local",
        name: "PDF Download",
        description: "Direct download (Recommended)",
        icon: <FaFilePdf />,
        color: "from-red-500 to-pink-500",
        action: downloadLocalCV
      },
      {
        id: "drive",
        name: "Google Drive",
        description: "View on Google Drive",
        icon: <FaGoogleDrive />,
        color: "from-blue-500 to-cyan-500",
        action: openGoogleDrive
      },
      {
        id: "email",
        name: "Email Request",
        description: "Request via email",
        icon: <FaEnvelope />,
        color: "from-green-500 to-emerald-500",
        action: requestCVByEmail
      }
    ], [downloadLocalCV, openGoogleDrive, requestCVByEmail]);

    useClickOutside(
      [profileDropdownRef, downloadOptionsRef], 
      useCallback(() => {
        setShowProfileDropdown(false);
        setShowDownloadOptions(false);
      }, [])
    );

    const handleDownloadCV = useCallback(() => {
      downloadLocalCV();
      setShowDownloadOptions(false);
    }, [downloadLocalCV]);

    const handleShowOptions = useCallback(() => {
      setShowDownloadOptions(prev => !prev);
    }, []);

    const handleProfileClick = useCallback(() => {
      navigate('/');
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setShowProfileDropdown(false);
    }, [navigate]);

    const handleImageError = (event) => {
      event.target.style.display = 'none';
      const parent = event.target.parentElement;
      if (parent) {
        parent.innerHTML = `
          <div class="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
            <span class="text-sm font-bold text-white">DC</span>
          </div>
        `;
      }
    };

    // Navigation items
    const navItems = useMemo(() => [
      { path: "/", label: "Home", icon: <FaHome /> },
      { path: "/about", label: "About", icon: <FaUser /> },
      { path: "/skills", label: "Skills", icon: <FaTools /> },
      { path: "/experience", label: "Experience", icon: <FaBriefcase /> },
      { path: "/education", label: "Education", icon: <FaGraduationCap /> },
      { path: "/projects", label: "Projects", icon: <FaProjectDiagram /> },
      { path: "/contact", label: "Contact", icon: <FaEnvelope /> },
    ], []);

    const isActive = (path) => location.pathname === path;

    return (
      <>
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-gray-900/95 backdrop-blur-lg shadow-xl" 
            : "bg-gray-900/70 backdrop-blur-md"
        }`}>
          <div className="container mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
              {/* Logo with Profile Photo */}
              <div className="flex items-center space-x-3">
                <div className="relative" ref={profileDropdownRef}>
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center space-x-2 focus:outline-none group"
                    aria-expanded={showProfileDropdown}
                    aria-label="Profile menu"
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur opacity-50 group-hover:opacity-70 transition-opacity"></div>
                      <div className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-gray-800">
                        <img
                          src={profilePhoto}
                          alt="Durgesh Chavan"
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                          onError={handleImageError}
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                    </div>
                    
                    <div className="hidden md:block text-left">
                      <span className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        Durgesh Chavan
                      </span>
                      <div className="flex items-center text-xs text-gray-400">
                        <span>Python Developer</span>
                        <FaChevronDown className={`ml-1 text-xs transition-transform duration-300 ${showProfileDropdown ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                  </button>

                  {/* Profile Dropdown */}
                  {showProfileDropdown && (
                    <div className="absolute left-0 mt-2 w-48 bg-gray-800/95 backdrop-blur-lg rounded-xl shadow-xl border border-gray-700/50 py-2 animate-slideDown">
                      <div className="px-4 py-3 border-b border-gray-700/50">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-full overflow-hidden">
                            <img
                              src={profilePhoto}
                              alt="Durgesh"
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-white">Durgesh Chavan</p>
                            <p className="text-xs text-gray-400">Python Developer</p>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={handleProfileClick}
                        className="w-full px-4 py-3 text-left text-gray-300 hover:bg-gray-700/50 hover:text-white transition-colors flex items-center"
                      >
                        <FaHome className="mr-3" />
                        Go to Home
                      </button>
                      
                      <button
                        onClick={handleDownloadCV}
                        className="w-full px-4 py-3 text-left text-gray-300 hover:bg-gray-700/50 hover:text-white transition-colors flex items-center"
                        disabled={downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING}
                      >
                        <FaDownload className="mr-3" />
                        Download CV
                      </button>
                      
                      <div className="px-4 py-3 border-t border-gray-700/50">
                        <div className="text-xs text-gray-500">
                          CV Last updated: Recently
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Link to="/" className="md:hidden" aria-label="Home">
                  <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Durgesh
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1">
                {navItems.slice(1).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-300 ${
                      isActive(item.path)
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300"
                        : "text-gray-300 hover:text-white hover:bg-gray-800/50"
                    }`}
                    aria-current={isActive(item.path) ? "page" : undefined}
                  >
                    <span>{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
                
                {/* Download CV Button with Options */}
                <div className="relative ml-4" ref={downloadOptionsRef}>
                  <button 
                    onClick={handleDownloadCV}
                    disabled={downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING}
                    className={`px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 ${
                      downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING ? 'opacity-80 cursor-wait' : ''
                    }`}
                  >
                    {downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING ? (
                      <>
                        <FaSpinner className="animate-spin" aria-hidden="true" />
                        <span>Downloading...</span>
                      </>
                    ) : (
                      <>
                        <FaDownload aria-hidden="true" />
                        <span>Download CV</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={handleShowOptions}
                    className="ml-2 px-3 py-2 bg-gray-800/50 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-colors"
                    aria-label="Download options"
                  >
                    <FaChevronDown className={`transition-transform duration-300 ${showDownloadOptions ? 'rotate-180' : ''}`} />
                  </button>

                  {showDownloadOptions && (
                    <div className="absolute right-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-lg rounded-xl shadow-xl border border-gray-700/50 py-2 animate-slideDown">
                      <div className="px-4 py-2 border-b border-gray-700/50">
                        <h3 className="font-semibold text-white">Download Options</h3>
                        <p className="text-xs text-gray-400">Choose your preferred method</p>
                      </div>
                      
                      <div className="py-2">
                        {cvOptions.map((option) => (
                          <button
                            key={option.id}
                            onClick={() => {
                              option.action();
                              setShowDownloadOptions(false);
                            }}
                            className="w-full px-4 py-3 text-left text-gray-300 hover:bg-gray-700/50 transition-colors flex items-center justify-between group"
                          >
                            <div className="flex items-center">
                              <div className={`p-2 rounded-lg bg-gradient-to-br ${option.color} mr-3`}>
                                {option.icon}
                              </div>
                              <div>
                                <div className="font-medium text-white">{option.name}</div>
                                <div className="text-xs text-gray-400">{option.description}</div>
                              </div>
                            </div>
                            <FaChevronDown className="text-xs opacity-0 group-hover:opacity-100 transform -rotate-90" />
                          </button>
                        ))}
                      </div>
                      
                      <div className="px-4 py-2 border-t border-gray-700/50">
                        <p className="text-xs text-gray-500">
                          File size: ~1MB | Format: PDF
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
              <div className="md:hidden mt-4 pb-4 animate-slideDown">
                <div className="bg-gray-800/90 backdrop-blur-lg rounded-xl border border-gray-700/50 p-4">
                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-900/50 rounded-lg">
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-gray-700">
                      <img
                        src={profilePhoto}
                        alt="Durgesh"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-white">Durgesh Chavan</p>
                      <p className="text-sm text-gray-400">Python Developer</p>
                    </div>
                  </div>
                  
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`w-full px-4 py-3 rounded-lg flex items-center space-x-3 mb-2 last:mb-0 transition-all duration-300 ${
                        isActive(item.path)
                          ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300"
                          : "text-gray-300 hover:text-white hover:bg-gray-700/50"
                      }`}
                      aria-current={isActive(item.path) ? "page" : undefined}
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  ))}
                  
                  <div className="mt-4 space-y-3">
                    <button 
                      onClick={handleDownloadCV}
                      disabled={downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING}
                      className={`w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 flex items-center justify-center space-x-2 ${
                        downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING ? 'opacity-80' : ''
                      }`}
                    >
                      {downloadStatus.status === DOWNLOAD_STATUS.DOWNLOADING ? (
                        <>
                          <FaSpinner className="animate-spin" />
                          <span>Downloading...</span>
                        </>
                      ) : (
                        <>
                          <FaDownload />
                          <span>Download CV</span>
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={() => {
                        setShowDownloadOptions(true);
                        setIsOpen(false);
                      }}
                      className="w-full px-6 py-3 bg-gray-800/50 border border-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-700 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>More Options</span>
                      <FaChevronDown className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <ProgressBar />
        </nav>

        <DownloadStatusIndicator 
          status={downloadStatus.status} 
          message={downloadStatus.message} 
        />

        {showDownloadOptions && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-gray-800/95 backdrop-blur-lg rounded-2xl border border-gray-700/50 w-full max-w-md animate-modalIn">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">Download CV</h3>
                    <p className="text-sm text-gray-400">Choose your preferred method</p>
                  </div>
                  <button
                    onClick={() => setShowDownloadOptions(false)}
                    className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-700/50"
                    aria-label="Close modal"
                  >
                    <FaTimes />
                  </button>
                </div>
                
                <div className="space-y-3 mb-6">
                  {cvOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        option.action();
                        setShowDownloadOptions(false);
                      }}
                      className="w-full p-4 bg-gray-900/50 rounded-xl border border-gray-700/50 hover:border-gray-600 transition-all duration-300 flex items-center justify-between group hover:-translate-y-1"
                    >
                      <div className="flex items-center">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${option.color} mr-4`}>
                          {option.icon}
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-white">{option.name}</div>
                          <div className="text-sm text-gray-400">{option.description}</div>
                        </div>
                      </div>
                      <FaChevronDown className="transform -rotate-90 text-gray-400" />
                    </button>
                  ))}
                </div>
                
                <div className="text-xs text-gray-500 text-center">
                  <p>If download doesn't start, check your browser settings or try Google Drive option.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes slideDown {
            from { 
              opacity: 0;
              transform: translateY(-10px);
            }
            to { 
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes modalIn {
            from { 
              opacity: 0;
              transform: scale(0.95) translateY(-20px);
            }
            to { 
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          .animate-slideDown {
            animation: slideDown 0.2s ease-out;
          }
          
          .animate-modalIn {
            animation: modalIn 0.3s ease-out;
          }
        `}</style>
      </>
    );
  };

  Navbar.propTypes = {
    // Add prop types if needed for parent components
  };

  export default Navbar;