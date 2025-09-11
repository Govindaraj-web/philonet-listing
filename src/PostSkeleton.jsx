import React from "react";
import "./Listing.css";

const PostSkeleton = () => {
  return (
    <div className="post skeleton" style={{width:"900px"}}>
      {/* Header */}
      <div className="post-header">
        <div className="avatar skeleton-box"></div>
        <div className="pro-near">
          <div className="skeleton-box skeleton-line name"></div>
          <div className="skeleton-box skeleton-line meta"></div>
        </div>
        <div className="skeleton-box skeleton-btn"></div>
        <div className="skeleton-box skeleton-icon"></div>
      </div>

      {/* Text */}
      <div className="skeleton-box skeleton-line full"></div>
      {/* <div className="skeleton-box skeleton-line half"></div> */}

      {/* Quote */}
      <div className="skeleton-box skeleton-quote"></div>

      {/* Image Card */}
      <div className="skeleton-box skeleton-img"></div>

      {/* Actions */}
      <div className="post-actions">
        <div className="skeleton-box skeleton-btn"></div>
        <div className="skeleton-box skeleton-btn"></div>
        <div className="skeleton-box skeleton-btn"></div>
      </div>
    </div>
  );
};

export default PostSkeleton;
