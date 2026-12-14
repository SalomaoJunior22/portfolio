
import { useEffect } from 'react'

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

function Secao({ id, titulo, children }) {
  return (
    <section id={id} className="revelar">
      <h2>{titulo}</h2>
      {children}
    </section>
  )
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
  // mostra cada seção quando ela aparece na tela
  useEffect(() => {
    const observador = new IntersectionObserver((itens) => {
      itens.forEach((item) => {
        if (item.isIntersecting) item.target.classList.add('visivel')
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.revelar').forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])

  return (
    <>
      <nav className="vidro">
        <a href="#sobre">Sobre</a>
        <a href="#formacao">Formação</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>

      <main>
        <header className="revelar">
          <img src="/foto.jpg" alt="Foto de Salomão Junior" />
          <h1>Salomão Junior</h1>
          <p>Estudante de Engenharia de Software</p>
        </header>

        <Secao id="sobre" titulo="Sobre mim">
          <p className="caixa vidro">
            Me chamo Salomão Junior, tenho 19 anos, e sou estudante do 1º período de Engenharia de Software. Não vivo sem música,
            amo cantar e sou apaixonado por carros. desejo um dia um dia trabalhar para o
            exterior, e também sonho em ser produtor musical.
          </p>
        </Secao>

        <Secao id="formacao" titulo="Formação">
          {trilhas.map((t) => <Cartao key={t.nome} {...t} />)}
        </Secao>

        <Secao id="projetos" titulo="Projetos">
          {projetos.map((p) => <Cartao key={p.nome} {...p} />)}
        </Secao>

        <Secao id="contato" titulo="Contato">
          <div className="botoes">
            <a className="botao" href="https://github.com/SalomaoJunior22" target="_blank" rel="noreferrer">GitHub</a>
            <a className="botao" href="mailto:salomaoj289@gmail.com">Enviar e-mail</a>
          </div>
        </Secao>
      </main>
    </>
  )
}
