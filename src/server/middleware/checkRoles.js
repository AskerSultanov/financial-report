var checkRoles = (roles) => {
  return (req, res, next) => {
    console.log(req.payload.role)
    if (!roles?.includes(req.payload.role)) {
      return res.sendStatus(403);
    }

    next();
  };
};

export default checkRoles;
