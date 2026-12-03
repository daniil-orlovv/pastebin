import { useState } from 'react'
import SelectTtl from '../../../components/inputs/SelectTtl';
import classes from './Creator.module.css';
import BlockCreated from '../../../components/BlockCreated/BlockCreated';

const Creator = ({blocks, block, setBlocks, setBlock}) => {

  const [loading, setLoading] = useState(false);
  const [dateTtl, setDateTtl] = useState('')
  const [timeTtl, setTimeTtl] = useState('')
  const [created, setCreated] = useState(null);

  function formatTtl(dateStr, timeStr) {
    if (!dateStr) return null; // срок не выбран

    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year} ${timeStr || '00:00'}`;
  }

  const dateTimeTtl = formatTtl(dateTtl, timeTtl)
  const [error, setError] = useState('');
  console.log(dateTimeTtl)

  const submit = async (event) => {
    event.preventDefault();

    if (!block.trim()) {
      setError('Введите текст');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://192.168.1.77:8080/api/blocks/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: block,
          ttl: dateTimeTtl ?? '',
        }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const result = await response.json();

      setBlock('');
      setCreated({ hash_id: result.hash_id });
    } catch (err) {
      console.error(err);
      setError('Не удалось создать блок, попробуйте ещё раз');
    } finally {
      setLoading(false);
    }
  };

  if (created) {
    return (
      <BlockCreated
        hashId={created.hash_id}
        onReset={() => setCreated(null)}
      />
    );
  }

  return (
    <form className={classes.form} onSubmit={submit}>
        <textarea
          value={block}
          onChange={e => setBlock(e.target.value)}
          className={classes.textarea}
          placeholder='Введите текст'
        />
        <div className={classes.form_inputs}>
          <button
            type='submit'
            disabled={loading || !block.trim()}
          >
            {loading ? 'Создаём...' : 'Создать'}
          </button>
          <SelectTtl
            dateTtl={dateTtl}
            setDateTtl={setDateTtl}
            timeTtl={timeTtl}
            setTimeTtl={setTimeTtl}
          >

          </SelectTtl>
        </div>
        {error && <p className={classes.error}>{error}</p>}
    </form>
  )
}

export default Creator