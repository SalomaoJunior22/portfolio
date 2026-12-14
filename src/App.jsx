
import { useEffect, useState } from 'react'

const trilhas = [
  { capa: 'JS', nome: 'JavaScript Basics', texto: 'University of California, Davis · dez/2026', link: 'https://coursera.org/verify/VDH82K1U7U15' },
  { capa: 'Py', nome: 'Data Collection and Processing with Python', texto: 'University of Michigan · dez/2026', link: 'https://coursera.org/verify/98DZMCGT3R1V' },
  { capa: 'Py', nome: 'Python Basics', texto: 'University of Michigan · nov/2026', link: 'https://coursera.org/verify/X2MNSXG9HKGN' },
]

const projetos = [
  { capa: '⚡️', nome: 'Buscador de Pokémon', texto: 'Busca dados na PokeAPI. React e Tailwind CSS.', link: 'https://github.com/SalomaoJunior22/buscador-pokemon' },
  { capa: '🎬', nome: 'Catálogo de Filmes', texto: 'Várias páginas com React Router e Tailwind CSS.', link: 'https://github.com/SalomaoJunior22/filmes-app' },
  { capa: '✅', nome: 'Gerenciador de Tarefas', texto: 'Lista de tarefas com useState e useEffect.', link: 'https://github.com/SalomaoJunior22/gerenciador-tarefas' },
]

const menu = [
  { id: 'sobre', nome: 'Sobre' },
  { id: 'formacao', nome: 'Formação' },
  { id: 'projetos', nome: 'Projetos' },
  { id: 'contato', nome: 'Contato' },
]

// o que fica NÍTIDO em cada situação
const nitidos = {
  inicio: ['perfil', 'sobre', 'contato'],
  sobre: ['perfil', 'sobre'],
  formacao: ['formacao'],
  projetos: ['projetos', 'contato'],
  contato: ['contato'],
}

function Cartao({ capa, nome, texto, link }) {
  return (
    <a className="cartao vidro" href={link} target="_blank" rel="noreferrer">
      <span className="capa">{capa}</span>
      <span>
        <strong>{nome}</strong>
        <small>{texto}</small>
      </span>
    </a>
  )
}

export default function App() {
  const [foco, setFoco] = useState('inicio')

  // devolve a classe de desfoque quando a área não está em destaque
  const classe = (area) =>
    !foco || nitidos[foco].includes(area) ? 'area' : 'area desfocado'

  function irPara(evento, id) {
    evento.preventDefault()
    setFoco(id)
    const secao = document.getElementById(id)
    const centralizar =
      (id === 'formacao' || id === 'projetos') &&
      secao.offsetHeight < window.innerHeight
    secao.scrollIntoView({ behavior: 'smooth', block: centralizar ? 'center' : 'start' })
  }

  // animação de entrada
  useEffect(() => {
    const observador = new IntersectionObserver((itens) => {
      itens.forEach((item) => {
        if (item.isIntersecting) item.target.classList.add('visivel')
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.revelar').forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])

  // tira o desfoque quando a pessoa navega por conta própria
  useEffect(() => {
    function limpar(evento) {
      if (!evento.target.closest('nav')) setFoco(null)
    }
    const eventos = ['wheel', 'pointerdown', 'touchmove', 'keydown']
    eventos.forEach((e) => window.addEventListener(e, limpar))
    return () => eventos.forEach((e) => window.removeEventListener(e, limpar))
  }, [])

  return (
    <>
      <nav className="vidro">
        {menu.map((m) => (
          <a key={m.id} href={`#${m.id}`} className={foco === m.id ? 'ativo' : ''} onClick={(e) => irPara(e, m.id)}>
            {m.nome}
          </a>
        ))}
      </nav>

      <main>
        <header className="revelar">
          <div className={classe('perfil')}>
            <img src="/foto.jpg" alt="Foto de Salomão Junior" />
            <h1>Salomão Junior</h1>
            <p>Estudante de Engenharia de Software</p>
          </div>
        </header>

        <section id="sobre" className="revelar">
          <div className={classe('sobre')}>
            <h2>Sobre mim</h2>
            <p className="caixa vidro">
              Me chamo Salomão Junior, tenho 19 anos e sou estudante do 1º período
              de Engenharia de Software. Não vivo sem música, amo cantar e sou
              apaixonado por carros. Desejo um dia trabalhar para o exterior, e
              também sonho em ser produtor musical.
            </p>
          </div>
        </section>

        <section id="formacao" className="revelar">
          <div className={classe('formacao')}>
            <h2>Formação</h2>
            {trilhas.map((t) => <Cartao key={t.nome} {...t} />)}
          </div>
        </section>

        <section id="projetos" className="revelar">
          <div className={classe('projetos')}>
            <h2>Projetos</h2>
            {projetos.map((p) => <Cartao key={p.nome} {...p} />)}
          </div>
        </section>

        <section id="contato" className="revelar">
          <div className={classe('contato')}>
            <h2>Contato</h2>
            <div className={foco === 'contato' ? 'botoes iluminado' : 'botoes'}>
              <a className="botao" href="https://github.com/SalomaoJunior22" target="_blank" rel="noreferrer">GitHub</a>
              <a className="botao" href="mailto:salomaoj289@gmail.com">Enviar e-mail</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
