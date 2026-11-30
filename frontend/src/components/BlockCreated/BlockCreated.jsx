import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './BlockCreated.module.css'

function BlockCreated({ hashId, onReset }) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}/${hashId}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={classes.BlockCreated}>
      <div className={classes.BlockCreated__block}>
        <h3>Блок создан</h3>
        <input
            className={classes.BlockCreated__input}
            type="text"
            value={link}
            readOnly
            onFocus={(e) => e.target.select()}
        />
      </div>
      <div className={classes.BlockCreated__btns}>
        <button
            onClick={copy}>{copied ? 'Скопировано' : 'Скопировать'}
        </button>
        <button onClick={() => navigate(`/${hashId}`)}>
            Открыть
        </button>
        <button onClick={onReset}>
            Создать ещё
        </button>
      </div>
    </div>
  );
}

export default BlockCreated;