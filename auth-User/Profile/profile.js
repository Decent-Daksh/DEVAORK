function logout(){
    localStorage.removeItem('devaork-authtoken');
    window.location.href = '/login';
}