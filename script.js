// PERSONAGENS
fetch("https://anapioficeandfire.com/api/characters?page=1&pageSize=10")
  .then(res => res.json())
  .then(dados => {
    const secao = document.getElementById("personagens")

    dados.forEach(p => {
       secao.innerHTML += `
          <div>
            <h3>${p.name}</h3>
            <p>Cultura: ${p.culture || "Desconhecida"}</p>
            <p>Nascimento: ${p.born || "Desconhecido"}</p>
          </div>
        `
    })
  })

// 🏰 CASAS
fetch("https://anapioficeandfire.com/api/houses?page=1&pageSize=10")
  .then(res => res.json())
  .then(dados => {
    const secao = document.getElementById("casas")

    dados.forEach(c => {
      secao.innerHTML += `
        <div>
          <h3>${c.name}</h3>
          <p>Região: ${c.region || "Desconhecida"}</p>
          <p>Palavras: ${c.words || "Sem lema"}</p>
        </div>
      `
    })
  })

// 📚 LIVROS
fetch("https://anapioficeandfire.com/api/books")
  .then(res => res.json())
  .then(dados => {
    const secao = document.getElementById("livros")

    dados.forEach(l => {
      secao.innerHTML += `
        <div>
          <h3>${l.name}</h3>
          <p>Autor: ${l.authors}</p>
          <p>Lançamento: ${l.released.slice(0, 10)}</p>
        </div>
      `
    })
  })