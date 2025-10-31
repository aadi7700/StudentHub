import React from 'react';

const Card = ({ title, upvotes, onUpvote, children }) => (
  <div className="card">
    <div className="flex-between">
      <h3>{title}</h3>
      <button onClick={onUpvote}>👍 {upvotes}</button>
    </div>
    <div>{children}</div>
  </div>
);

export default Card;
