import React from "react";

const SlowComponent = async () => {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return <div>Slow Component</div>;
};

export default SlowComponent;
