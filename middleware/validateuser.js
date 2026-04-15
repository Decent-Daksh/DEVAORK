const validateuser = (req, res, next)=>{
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
        next();
    } else {
        res.redirect('/');
    }
}

module.exports = validateuser;