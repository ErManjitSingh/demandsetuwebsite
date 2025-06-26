import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white bg-opacity-60">
      <div className="loader">
        <span className="loader-text">
          loading<span className="dot-ellipsis"></span>
        </span>
        <span className="load"></span>
      </div>
    </div>
  );
};

export default Loader;
