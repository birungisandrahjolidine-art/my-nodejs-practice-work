// Checks if a user is logged in
const isAuthenticated = (req,res,next) =>{
    if(req.isAuthenticated()){
        return next();
    }
    res.redirect('/login')
}
// checks if a logged in user is a manager
const isManager = (req,res,next) =>{
    if(req.isAuthenticated() &&req.user.role ==="stockmanager"){
        return next();
    }
    res.status(403).send('Access denied:you are not a stockmanager')
}
//  checs if is admin
const isAdmin = (req,res,next) =>{
    if(req.isAuthenticated() &&req.user.role ==="admin"){
        return next();
    }
    res.status(403).send('Access denied:you are not a admin')
}

// checks if is salesattendant
const isAttendant = (req,res,next) =>{
    if(req.isAuthenticated() &&req.user.role ==="salesattendant"){
        return next();
    }
    res.status(403).send('Access denied:you are not a salesattendant')
}
module.exports ={isAuthenticated,isAdmin,isManager,isAttendant}