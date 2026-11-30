import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Block from './pages/BlockPage/BlockPage';
import Editor from './pages/HomePage/Creator/Creator';
import Getter from './pages/HomePage/Getter/Getter';
import './styles/App.css';

function App() {

  const [blocks, setBlocks] = useState(
    [
      {
        id: 1,
        text: 'text',
        short_url: 'short_url'

      }
    ])
  const [block, setBlock] = useState('')

  const [idBlock, setIdBlock] = useState('')


  return (
    <Routes>
      <Route path="/" element={
        <div className="App">
          <Getter
            idBlock={idBlock}
            setIdBlock={setIdBlock}
          />
          <br />
          <Editor
            blocks={blocks}
            block={block}
            setBlock={setBlock}
            setBlocks={setBlocks}
          />
        </div>
      } />
      <Route path="/:hash_id" element={
        <Block></Block>
      } />
    </Routes>
  );
}

export default App;
