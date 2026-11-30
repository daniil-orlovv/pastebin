import classes from './SelectTtl.module.css'

const SelectTtl = ( { dateTtl, setDateTtl, timeTtl, setTimeTtl }) => {
  return (
    <div className={classes.ttl}>
        <label className={classes.ttl__label}>Дата и время удаления</label>
        <div className={classes.ttl__row}>
            <input
            type="date"
            value={dateTtl}
            onChange={e => setDateTtl(e.target.value)}
            min="2026-01-01"
            max="2026-12-31"
            >
            </input>
            <input
                type="time"
                value={timeTtl}
                onChange={e => setTimeTtl(e.target.value)}
                min="00:00"
                max="23:59"
            >
            </input>
        </div>
    </div>
  )
}

export default SelectTtl