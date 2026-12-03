import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import classes from './BlockPage.module.css';

function Block() {
  const { hash_id } = useParams();
  const navigate = useNavigate();
  const [blockData, setBlockData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  async function removeBlock() {
    if (!window.confirm('Удалить блок? Это действие нельзя отменить.')) return;

    setDeleting(true);
    try {
      const response = await fetch(
        `http://192.168.1.77:8080/api/blocks/delete/${hash_id}`,
        { method: 'POST' },
      );

      if (response.status === 404 || response.status === 422) {
        setError('Блок не найден или ссылка некорректна');
        return;
      }
      if (!response.ok) {
        setError('Не удалось удалить блок');
        return;
      }

      navigate('/');
    } catch {
      setError('Сервер недоступен, попробуйте позже');
    } finally {
      setDeleting(false);
    }
  }

  useEffect(() => {
    if (!hash_id) return;

    const controller = new AbortController();

    async function fetchBlock() {
      setLoading(true);
      setError('');
      setBlockData(null);

      try {
        const response = await fetch(
          `http://localhost:8000/api/blocks/get/${hash_id}`,
          { method: 'POST', signal: controller.signal },
        );

        if (response.status === 404 || response.status === 422) {
          setError('Блок не найден или ссылка некорректна');
          return;
        }
        if (!response.ok) {
          setError('Не удалось загрузить блок');
          return;
        }

        setBlockData(await response.json());
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError('Сервер недоступен, попробуйте позже');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchBlock();
    return () => controller.abort();
  }, [hash_id]);

  if (loading) return <div className={classes.Block}><p>Загрузка...</p></div>;

  if (error) {
    return (
      <div className={classes.Block}>
        <p className={classes.Block__error}>{error}</p>
        <button onClick={() => navigate('/')}>На главную</button>
      </div>
    );
  }

  if (!blockData) return null;

  return (
    <div className={classes.Block}>
      <h1 className={classes.Block__title}>
        Блок: <code>{hash_id}</code>
      </h1>

      <p className={classes.Block__p}>{blockData.text}</p>

      <div className={classes.Block__under}>
        <div className={classes.Block__actions}>
          <button onClick={() => navigate('/')}>Создать ещё</button>
          <button
            className={classes.Block__danger}
            onClick={removeBlock}
            disabled={deleting}
          >
            {deleting ? 'Удаляем...' : 'Удалить'}
          </button>
        </div>
        <div className={classes.Block__meta}>
          <span>Просмотры: {blockData.views}</span>
          <span>Удаление: {blockData.ttl ?? 'без удаления'}</span>
        </div>
      </div>
    </div>
  );
}

export default Block;