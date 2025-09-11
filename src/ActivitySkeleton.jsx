import React from "react";
import "./Listing.css";

const ActivitySkeleton = () => {
  return (
    <div className="activity-card skeleton" style={{width:"300px"}}>
      <div className="activity-thumb skeleton-box"></div>
      <div className="activity-details">
        <div className="skeleton-box skeleton-line activity-title"></div>
        <div className="activity-prof">
          <div className="activity-avatar skeleton-box"></div>
          <div className="skeleton-box skeleton-line activity-user"></div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySkeleton;
