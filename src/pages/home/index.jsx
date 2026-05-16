// Comente seu código, entenda de alma oq cada coisa esta fazendo -- ok
//veja sobre o handle update e os controlled inputs -- ok
//veja a lista de projetos sobre componentização, mescle isso com css responsivo com flex

import {
  //importando meus style-component
  Container, // ->Chamando minha variávevel que contém meu codigo css
  Content,
  MainTitle,
  FormCard,
  InputContainer,
  CardInput,
  Label,
  Input,
  TextArea,
  CardTextArea,
  ColorInput,
  AddButton,
  NotesContainer,
  NotesTitle,
  NotesGrid,
  NoteCard,
  NoteHeader,
  NoteTag,
  NoteText,
  NoteFooter,
  ActionButton,
} from "./styles.js";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";

/*
  Aqui estou carregando minha interface JSX. Os Components React são apenas uma função que possuem um return que serve para devolver a interface que vai ser gerada pelo react.
  Os () são colocados apenas para legibilidade do código, ele indica que aqui tem um bloco de código, ele ajuda apenas a perceber isso, por isso o código roda até sem colocar os ()
  Mas é melhor colocar, ajuda quando o código ficar grande. É bem interessante pq quando a gente carrega os componentes, o react praticamente faz: document.createElement(), 
  quando ele interpreta a nossa interface usando o return, ele praticamente interpreta oq deve ser criado e cria, bem interessante!


*/
//Criando meu component Home, ele é uma função, precisa ser chamada, ele tem um return()
function Home() {
  const storage = "NotesApp"; //criando uma variável apenas para guardar o nome do meu storage, porque caso eu precise mudar o nome do storage no futuro, é só mudar aqui e pronto

  //inicializando meu state, recuperando os dados 'antigos' sempre que a página recarregar
  const [notes, setNotes] = useState(() => {
    //Esse é meu state, todo o código roda em volta disso.

    /*
      Para inicializar o meu state assim que a página carrega, ele vai chamar a arrow function que é um callback, vai ao meu storage, verifica se já tem dados guardados, 
      e se tiver, ele retorna essas informações, sem nunca sobreescrever nada, que era o problema que eu tinha nos códigos anteriores!
    */

    //Pegando os dados em uma variável separada para ficar mais fácil de verificar
    let data = localStorage.getItem(storage);

    //Quando o localstorage esta vazio/não existe, o js retorna null, então é só verificar
    return data === null ? [] : JSON.parse(data);
    //Se data não tiver nada, então a localstorage esta vazia e possivelmente meu state está vazio, então aqui eu defino ele como uma array [], pois ele é uma array de objetos
    //se a data tiver algum dado, o js converte a string json em um array list de objetos notes
  });

  // console.log(notes);

  /*
    Capturando os dados com o hook useRef
    O Uso do useRef é praticamente fazer isso: document.querySelector() só que do jeito react.
    É o jeito react de selecionar elements dom / html porém no react, usando ele a gente pega um element e armazena ele em uma variável que não causa re renderizações de imediato
    mas os dados dependendo de onde forem usados, podem causar.
    o useRef retorna SEMPRE um objeto 'current', e através dele a gente pode acessar as informações do nosso element, mas abaixo a gente vê algo assim:
    title.current.value -> Ou seja, meu objeto de nome title que que contém uma propriedade chamada current que armazena o HTML Element que nesses casos abaixo, todos são inputs,
    logo por serem inputs, eles tem a propriedade value, que é aonde fica o valor dos inputs que podemos acessar diretamente pelo useRef. 
  */
  const title = useRef();
  const color = useRef();
  const note = useRef();

  function createNote() {
    //Criando o esqueleto da nota

    //Aqui estou fazendo uma validação básica dos inputs
    if (title.current.value.trim() == "" || note.current.value.trim() == "")
      //basicamente estou verificando se um dos inputs está vazio seim ou não, se sim ele alerta ao usuário que deve preencher todos campos
      //Ele verifica os dois, se um dos deles estiver vazio, ele alert, se não ele continua normal para a próximo passo do código
      return alert("Preencha todos os campos");

    /*
        Essa é estrutura do meu objeto note, lembra que la no state eu defini que caso o localstorage fosse null o state seria uma array vazia?, pronto, foi pra receber esse cara
        se o state não fosse uma array vazia, assim que o setState fosse chamado, o JS iria substituir/sobreescrever os valores lá dentro, pois ele só vai conseguir receber UM valor,
        por isso eu defini ele como uma array, ai agora ele pode receber vários notes. 
      */
    let data = {
      id: Date.now(), //criando um id único improvisado (eu nunca tinha pensado nisso, genial demais )
      //Capturando os dados dos inputs
      title: title.current.value,
      note: note.current.value,
      color: color.current.value,
    };

    // console.log(data);

    //inserindo nova nota
    setNotes((prev) => {
      /*
        Aqui temos uma função callback, porque? porque a gente quer passar um código assim que setState for chamado. O react só consegue entender 2 maneiras de passar
        um valor para o state, usando sim ou o não o prev(prev pode ter qualquer nome, pois o que o react retorna são os dados do state anterior, o nome do parâmetro não tem importância)
        ou usando passando o parametro prev ( ou qualquer nome variavel. Que o react reconhece a tipologia e ve que é uma função), ou simplesmente passando o novo valor para o state.
        o paramentro prev ou qualquer outro nome sempre vai retornar os dados do state anterior e o js/react sabe disso, reconhece isso. 
      */
      return [...prev, data]; //lembra? meu state é uma array, então eu retorno uma nova array que possui os dados antigos e os novos para não ter um sobreescrita de dados e perder os antigos dados
      /*
        Como é estamos usando um callback que é uma função, precisamos passar um return pois se não, o react faz todo o trabalho mas se minha função não tem return, os dados nunca são
        lançados ou "vistos".
        Nesse caso estou definindo meu state como uma array que deve fazer um cópia (spread operator -> '...') do state antigo (que foi retornado pelo react e está na variável prev) e adicionar os valores
        da variável data que é possivelmente uma nova nota definida pelo usuário.
        Diferente do fazemos com um banco de dados real, aqui a gente copia os dados antigos e "mescla" com os novos ao invés de só inserir como fazemos em um banco de dados.
      */
    });
  }

  function deleteNote(id) {
    /*
      A função delete não é exatamente um delete kkkk, esta mais para tirar o pase de um dado kkkkk.
      Pensa comigo: eu quero tirar só um dado da minha array, e como não estamos em um banco de dados e o js tem a maravilhosa função filter, então eu quero todos os meus dados,
      menos a nota que possui tall id, essa é a lógica praticamente, eu percorro minha array state, verifico cada um dos dados, os que forem diferentes do id passado, ele salva em uma
      nova array que aqui foi definido como data. Após o filter analisar todos, ele devolve apenas os dados que não passaram na condição, o que está certo pois eles são diferentes
      dos dados que eu quero que sejam "excluidos".
    */

    //capturando a data aonde a nota não foi "acolhida"
    let data = notes.filter((note) => note.id !== id);

    // Após os dados terem sido testados e armazenados, podemos inserir diretamente no no state Notes, pois como não estou add nada só "retirando", então é só sobreescrever:
    setNotes(data); //lembra que eu falei que o state só tem 2 jeitos de "definir dados"? ou é usando o parâmetro prev ou inserindo diretamente
  }

  useEffect(() => {
    /*
      O useEffect já é uma função, porém ele tem dois parêmtros, um callback que sempre é executado quando o código carrega, e o segundo parâmetro é o que praticamete vai 
      definir o que ele vai fazer ou quem ele está observando. Lembrando que o useEffect pode disparar re-renderização, por isso ele é tão poderoso
    */

    //atualização automática do localstorage, porque? Eu poderia colocar isso no final de cada função CRUD, mas decidi "centralizar" a atualização do state aqui no effect,
    //pois ele sempre é chamdo após cada re-renderização, logo então fica fácil de atualizar os dados automaticamente:
    // state muda-> react causa re-render->effect dispara -> atualiza o locaStorage
    localStorage.setItem(storage, JSON.stringify(notes));
    // console.log(notes);
  }, [notes]); //Aqui já podemos ver que ele tem meu state como algo a se observar, sempre que mudar, o react dispara re-render, e após renderizar useEffet dispara o seu código interno

  //A Função mais legal desse projeto!
  function updateHandle(e, id, field) {
    /*
      Aqui nos conhecemos mais sobre o conceito "controlled inputs".
      Nos parâmetros da função estamos recebendo o e (eventos), o id (da nota) e o field ('indice' da propriedade do objeto note), por que?
      Porque lembre-se, nosso state é uma array de objetos, então precisamos achar a nota exata dentro dessa array, para isso nós pegamos o id que é único pra cada nota,
      depois precisamos saber qual campo/input foi alterado, porque cada input meio equivale pra um propriedade do objeto, então precisamos passar, pq se não o js não vai
      saber oq ele deve alterar dentro do nosso objeto, portando para isso nós recebemos via parâmetro o 'field' objeto:{field:"string"}. Mas também, fora isso, precisamos saber
      qual input disparou o evento, por isso nós invocamos a propriedade 'e'(pode ser qualquer outro nome), mas o mais importante é que quando criamos um callback em um atributo de evento
      no html, com js, ele tem disponível a chamada do objeto e=event (evento), nesse caso como esta atualizando automaticamente, é o onChange.
    */

    console.log(e.target.value);
    //O map cria uma nova array enquanto procura com condições e faz modificações que foi escrito, ele ja ta criando a nova array enquanto percorre
    let notesunique = notes.map((note) => {
      //buscado no meu array de objetos a nota que tem o id que foi informado via parâmetro
      if (note.id === id) {
        //comparando as notas
        return {
          //se ele achar a nota que queremos atualizar, ele vai usar o spread comparator para fazer uma cópia da nota que é um objeto
          ...note,
          //precisa colocar [] pq se não o js entende que o nome field vai ser chamado de indice field
          //com [] a gente diz field é variável e vai dá o nome correto
          [field === "titlenota" ? "title" : "note"]: e.target.value,
          //Lembra que a gente recebe o field via parametro pra saber qual propriedade do objeto note vai ser modificado? é aqui
        };
      } else {
        /*
          Isso é muito IMPORTANTE!!!
          Se a nota não tiver o id parecido com o id fornecido, ele deve retornar a nota, pq o map ele cria uma nova array, então se não retornarmos as notas que não passaram
          na condição, ele meio que joga fora, e isso não pode acontecer, pq ainda são dados do usuário importantes!
        */
        return note; //nota que não teve o id matched, retorna para ao armazenamento
      }
    });

    //Depois do map ter percorrido toda array de objetos, ter encontrado o objeto específico e ter seus valores atualizados, pegamos a lista gerada pelo map e inserimos no state
    //que agora sim está atualizado. Toda essa função update acontece tão rápido que nem parece que tudo isso está acontecendo, e essa é magia do JS e React
    setNotes(notesunique);
    //Toda vez que uma alteração é detectada, o react percebe que o state está mudando e dispara re-renders e automaticamente sincroniza com o localstorage, fazendo com
    //que os dados sempre fiquem atualizados
  }

  // Porque fazer esse comentário, pq uma função não é só uma função, ela tem um corpo, uma lógica, um passo o passo a ser seguido, vc tem que dizer oq ela vai fazer
  //Funções é isso, vc vai dizer oq ela tem que fazer que vai ser útil, por isso é importante compreender a lógica da função

  return (
    <Container>
      <Content>
        <MainTitle>React Notes</MainTitle>

        {/* Cadastro da nota */}
        <FormCard>
          <InputContainer>
            <Label>Título da Nota</Label>

            <Input type="text" ref={title} placeholder="Digite o título" />
          </InputContainer>

          <InputContainer>
            <Label>Conteúdo</Label>

            <TextArea ref={note} placeholder="Digite sua anotação..." />
          </InputContainer>

          <InputContainer>
            <Label>Cor da Nota</Label>

            <ColorInput ref={color} type="color" />
          </InputContainer>

          <AddButton type="button" onClick={createNote}>
            + Adicionar Nota
          </AddButton>
        </FormCard>

        {/* Lista de notas */}
        <NotesContainer>
          <NotesTitle>
            {notes.length <= 0 ? "Notas Salvas" : " Crie a primeira nota!"}
          </NotesTitle>

          <NotesGrid>
            {notes.map((note) => {
              return (
                <NoteCard key={note.id} themeColor={note.color}>
                  <NoteHeader>
                    <CardInput
                      onChange={(e) => {
                        updateHandle(e, note.id, "titlenota");
                      }}
                      value={note.title}
                    />
                  </NoteHeader>

                  <NoteText>
                    <CardTextArea
                      onChange={(e) => {
                        updateHandle(e, note.id, "descnota");
                      }}
                      //Isso é o que chamamos de controlled inputs, quando o react detém o controle dos dados do input
                      value={note.note}
                    />
                  </NoteText>

                  <NoteFooter>
                    <ActionButton
                      onClick={() => {
                        deleteNote(note.id);
                      }}
                    >
                      🗑️
                    </ActionButton>
                  </NoteFooter>
                </NoteCard>
              );
            })}
          </NotesGrid>
        </NotesContainer>
      </Content>
    </Container>
  );
}

export default Home;
