const users = [
  { id: 1, username: 'guestAdmin', password: 'guest123', role: 'guestAdmin' },
  { id: 2, username: 'mainAdmin', password: 'main123', role: 'mainAdmin' },
];

const authenticateUser = (username, password) => {
  const user = users.find(u => u.username === username);
  if (!user) return false;

  // Check if password matches
  return user; // Simple password check (no hashing)
};
function Login(req,resp)
{
  const { username, password } = req.body;
  let mainAdmin=0
  let guestAdmin=0
  console.log(username,password)
roles={
  mainAdmin:0,
  guestAdmin:0
}
  // Authenticate user
  const isAuthenticated = authenticateUser(username, password);
  console.log(isAuthenticated.role)
  if(isAuthenticated.username=="mainAdmin")
  {
    mainAdmin=1
  }
  else{
    guestAdmin=1
  }
  if (isAuthenticated.username==username && isAuthenticated.password==password) {
    resp.json({ success: true, message: 'Login successful' ,mainAdmin:mainAdmin,guestAdmin:guestAdmin});
  } else {
    resp.json({ success: false, message: 'Invalid credentials' });
  }
}
module.exports=Login