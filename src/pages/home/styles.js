import styled from "styled-components";

//exportando minha variável Container que recebe o objeto styled e a chamada da função .div`a crase é usada para substituir o "", pois aqui a gente insere código css
// então com "aspas" normais,ia ser muito difícil trabalhar, a crase permite essa libertade a mais, possibilitanto o css multilinha `
export const Container = styled.div`
  min-height: 100vh;
  background: #0f172a;
  display: flex;
  justify-content: center;
  padding: 40px 20px;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 900px;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const MainTitle = styled.h1`
  color: #f8fafc;
  font-size: 3rem;
  margin-bottom: 40px;
`;

export const FormCard = styled.div`
  width: 100%;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 20px;
  padding: 32px;

  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Label = styled.label`
  color: #cbd5e1;
  font-size: 0.95rem;
`;

export const Input = styled.input`
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 16px;
  color: #f8fafc;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`;

export const TextArea = styled.textarea`
  min-height: 140px;
  resize: none;

  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 16px;
  color: #f8fafc;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`;

export const ColorInput = styled.input`
  width: 80px;
  height: 50px;
  border: none;
  background: transparent;
  cursor: pointer;
`;

export const AddButton = styled.button`
  background: #3b82f6;
  border: none;
  border-radius: 14px;
  padding: 16px;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #2563eb;
  }
`;

export const NotesContainer = styled.div`
  width: 100%;
  margin-top: 50px;
`;

export const NotesTitle = styled.h2`
  color: #f8fafc;
  margin-bottom: 24px;
`;

export const NotesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

  gap: 24px;
`;

export const NoteCard = styled.div`
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 18px;
  padding: 22px;

  display: flex;
  flex-direction: column;
  gap: 18px;

  transition: 0.2s;

  background-color: ${(props) => props.themeColor};

  &:hover {
    transform: translateY(-4px);
  }
`;

export const NoteHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  /* background-color: rebeccapurple; */

  h3 {
    color: #f8fafc;
  }
`;
export const CardInput = styled.input`
  width: 100%;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 16px;
  color: #f8fafc;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`;
export const NoteTag = styled.div`
  width: 18px;
  height: 18px;
  border-radius: 50%;
`;

export const NoteText = styled.div`
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CardTextArea = styled.textarea`
  width: 100%;
  min-height: 180px;
  resize: none;

  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 16px;
  color: #f8fafc;
  outline: none;
`;

export const NoteFooter = styled.div`
  display: flex;
  align-items: center;

  small {
    color: #64748b;
  }
`;

export const ActionButton = styled.button`
  width: 40px;
  height: 40px;

  border: none;
  border-radius: 10px;

  background: #334155;
  color: white;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #ef4444;
  }
`;
