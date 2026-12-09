// This wrapper forwards rejected async controller promises to error middleware.
const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};

export default asyncHandler;
