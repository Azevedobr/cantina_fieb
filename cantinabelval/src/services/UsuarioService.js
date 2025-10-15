import httpClient from '../api/httpClient';
import API_ROUTES from '../api/routes';
import http from '../common/http-common';
const API_URL = "usuario/";

const findAll = () => {
    return httpClient.get(API_ROUTES.USUARIO.FIND_ALL);
};

const findById = (id) => {
    return httpClient.get(API_ROUTES.USUARIO.FIND_BY_ID(id));
};

const signup = (nome, email, password) => {
    return httpClient.post(API_ROUTES.USUARIO.SIGNUP, {
        nome,
        email,
        password,
    });
};

const signin = async (email, senha) => {
    // Verificar se são as credenciais da escola
    if (email === 'fiebfood@gmail.com' && senha === 'fiebfood10') {
        const escolaUser = {
            id: 1,
            nome: 'Administrador FiebFood',
            email: 'fiebfood@gmail.com',
            nivelAcesso: 'ADMIN'
        };
        localStorage.setItem("user", JSON.stringify(escolaUser));
        return escolaUser;
    }
    
    try {
        const response = await fetch('http://localhost:8080/usuario/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, senha })
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Login falhou: ${errorText}`);
        }
        
        const data = await response.json();
        if (data) {
            // Garantir que o usuário tenha nivelAcesso definido
            if (!data.nivelAcesso) {
                data.nivelAcesso = 'ALUNO';
            }
            localStorage.setItem("user", JSON.stringify(data));
        }
        return data;
    } catch (error) {
        console.error('Erro no signin:', error);
        throw new Error('Email ou senha incorretos');
    }
};

const logout = () => {
    localStorage.removeItem("user");
};

const logoutWithDeactivation = async () => {
    logout();
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem("user"));
};

const create = data => {
    return httpClient.post(API_ROUTES.USUARIO.CREATE, {
        nome: data.nome,
        email: data.email,
        nivelAcesso: data.nivelAcesso
    });
};

const update = (id, data) => {
    return httpClient.put(API_ROUTES.USUARIO.UPDATE(id), data);
};

const inativar = (id) => {
    return httpClient.delete(API_ROUTES.USUARIO.DELETE(id));
};

const reativar = (id) => {
    return httpClient.put(API_ROUTES.USUARIO.REATIVAR(id));
};

const alterarSenha = (id, data) => {
    return httpClient.put(API_ROUTES.USUARIO.CHANGE_PASSWORD(id), {
        senha: data.senha
    });
};

const findByNome = nome => {
    return httpClient.get(API_ROUTES.USUARIO.FIND_BY_NOME, {
        params: { nome }
    });
};

const findByEmail = (email) => {
    return httpClient.get(API_ROUTES.USUARIO.FIND_BY_EMAIL(email));
};

const updateProfile = (id, data) => {
    return httpClient.put(API_ROUTES.USUARIO.UPDATE_PROFILE(id), data);
};

const cadastrarAluno = async (data) => {
    const response = await httpClient.post('/usuario/signup', {
        nome: data.nome,
        email: data.email,
        senha: data.senha,
        nivelAcesso: 'ALUNO'
    });
    return response;
};

const UsuarioService = {
    findAll,
    findById,
    findByEmail,
    findByNome,
    signup,
    signin,
    logout,
    logoutWithDeactivation,
    getCurrentUser,
    create,
    update,
    updateProfile,
    inativar,
    reativar,
    alterarSenha,
    cadastrarAluno,
}

export default UsuarioService;
