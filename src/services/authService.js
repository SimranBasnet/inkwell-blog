import api from './api';

export const loginAPI = async ({ email, password}) => {

    await new Promise ((r) => setTimeout (r, 600));
    
    const mockUsers = [
        { id : 1, name : 'Ram' , email : 'ram123@gmail.com' , password: 'password'},
        { id : 2, name  : 'Shyam', email : 'admin@gmail.com' , password : 'adminadmin'},
    ];

    const found = mockUsers.find(
        (u) => u.email === email && u.password === password);

        if (!found) {
            throw new Error ('Invalid email or password');
        }

        const { password : _removed, ...user } = found;

        const token = '194c8a72fff4ac159980e7480cc46f3246f7aee50080860d24f7cb860994928a.'+
        btoa(JSON.stringify({ sub : user.id , name: user.name , exp : Date.now() + 86400000}));

    return { user , token } ; 
};

export const registerAPI = async ({name , email, password}) => {
    await new Promise ((r) => setTimeout(r, 600));

    const taken = [ 'ram123@gmail.com' , 'admin@gamil.com' ];
    if (taken.includes(email)) {
        throw new Error ('Email is already registered');
    };
    const user = {id:Date.now(), name, email};
    const token  =  '194c8a72fff4ac159980e7480cc46f3246f7aee50080860d24f7cb860994928a.'+
        btoa(JSON.stringify({ sub : user.id , name: user.name , exp : Date.now() + 86400000}));

    return { user , token };
};

export const logoutAPI = async () => {
    await new Promise((r) => setTimeout (r, 200));
    return true;
}