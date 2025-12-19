import React, { useEffect, useState } from "react";
import style from "../Content/Content.module.scss";
import Card from "../Card/Card";
import axios from "axios";
import { useTheme } from "../../hooks/useTheme";
import clsx from "clsx";
import { useTranslation } from 'react-i18next';

const Content = () => {
  const [data, setData] = useState([]);

  const { theme } = useTheme()

  const { t } = useTranslation()

  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(
        `https://dummyjson.com/posts`
      );
      setData(response.data.posts);
      console.log(response);
    };

    getData();
  }, []);

  return (
    <body className={clsx(style.bgc, theme)}>
      <div className={style.container}>
        <h1 className={style.title}>{t('welcome')}</h1>
        <h3 className={style.subTitle} style={{ marginBottom: '20px' }}>
          {t('subtitle')}
        </h3>
        <div className="Cards" style={{ display: "flex", gap: "10px", flexWrap: 'wrap' }}>
          {data.map((card) => (
            <Card
              key={card.id}
              title={card.title}
              subtitle={card.id}
              text={card.body}
            />
          ))}
        </div>
      </div>
    </body>
  );
};

export default Content;


// - Используется `<body>` внутри React-компонента — это запрещено.