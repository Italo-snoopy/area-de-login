import './style.css'
import Trash from '../../assets/delete1.svg'
import api from '../../services/api'
import { useEffect, useState, useRef } from 'react'

function Home() {
  const [users, setUsers] = useState([])  // estado para armazenar usuários

  const inputName = useRef() 
  const inputAge = useRef() 
  const inputEmail = useRef() 

  // Buscar usuários
  async function getUsers() {
    const response = await api.get('/users')
    setUsers(response.data)   // atualiza o estado com os dados da API
  }

  // Criar usuário
  async function createUsers() {
    await api.post('/users', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    // Atualiza lista após criar
    getUsers()
  }

  // Deletar usuário
  async function deleteUsers(id) {
    await api.delete(`/users/${id}`)
    // Atualiza lista após deletar
    getUsers()
  }

  // chama getUsers quando o componente carregar
  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type='text' ref={inputName}/>
        <input placeholder="Idade" name="idade" type='number' ref={inputAge}/>
        <input placeholder="Email" name="email" type='email' ref={inputEmail}/>
        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="Excluir" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Home
