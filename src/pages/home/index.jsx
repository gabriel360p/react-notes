import {
  Container,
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

function Home() {
  const storage = "NotesApp";

  //inicializando meu state, recuperando os dados 'antigos' sempre que a página recarregar
  const [notes, setNotes] = useState(() => {
    let data = localStorage.getItem(storage);
    return data === null ? [] : JSON.parse(data);
  });

  console.log(notes);

  //Capturando os dados
  const title = useRef();
  const color = useRef();
  const note = useRef();

  function createNote() {
    //Criando o esqueleto da nota

    if (title.current.value.trim() == "" || note.current.value.trim() == "")
      return alert("Preencha todos os campos");

    let data = {
      id: Date.now(),
      title: title.current.value,
      note: note.current.value,
      color: color.current.value,
    };

    console.log(data);

    //inserindo nova nota
    setNotes((prev) => {
      return [...prev, data];
    });
  }

  function deleteNote(id) {
    //capturando a data aonde a nota não foi "acolhida"
    let data = notes.filter((note) => note.id != id);

    //inserindo os dados aonde a nota não pertecence mais
    setNotes(data);
  }

  useEffect(() => {
    //atualização automática do localstorage
    localStorage.setItem(storage, JSON.stringify(notes));
    console.log(notes);
  }, [notes]);

  function updateHandle(e, id, field) {
    console.log(e.target.value);
    let notesunique = notes.map((note) => {
      if (note.id === id) {
        return {
          ...note,
          //precisa colocar [] pq se não o js entende que o nome field vai ser chamado de indice field
          //com [] a gente diz field é variável e vai dá o nome correto
          [field === "titlenota" ? "title" : "note"]: e.target.value,
        };
      }
      return note;
    });

    setNotes(notesunique);
  }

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
            {notes.lenght <= 0 ? "Notas Salvas" : " Crie a primeira nota!"}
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
