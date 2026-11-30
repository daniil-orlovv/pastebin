import classes from './Getter.module.css'
import { useNavigate } from 'react-router-dom';

function Getter({ idBlock, setIdBlock }) {

  const navigate = useNavigate();
  const path = `/${idBlock}`;

  return (
    <div className={classes.Getter}>
        <h3>Найти блок</h3>
        <form className={classes.Getter__form} action="">
            <input
              value={idBlock}
              onChange={e => setIdBlock(e.target.value)}
              className={classes.Getter__input}
              placeholder='Введите hash_id блока...'
              type="text"
            />
            <button
              type='button'
              onClick={() => navigate(path)}>
              Перейти
            </button>
        </form>
    </div>
  )
}

export default Getter