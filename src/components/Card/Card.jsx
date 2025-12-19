import React from 'react'
import style from '../Card/Card.module.scss'
import clsx from 'clsx'
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from 'react-i18next';

const Card = ({ title, subtitle, text }) => {
  const { theme } = useTheme()
  const { t } = useTranslation()

  return (
    <div className={clsx(style.border, theme, style.sizes, style.margin)}>
      <h3 className={style.title}>{title}</h3>
      <h4 className={style.subTitle}>{subtitle}</h4>
      <p className={style.text}>{text}</p>
    </div>
  )
}

export default Card

// - `useTranslation()` импортирован, но не используется, добавить перевод текста внутри карточки. Чтобы было проще, возьми первые 5 объектов из API и добавь в `en.json` и `ru.json` переводы для их заголовков и текстов. 
