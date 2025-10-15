import React, { useEffect, useState } from "react";
import axios from "axios";
import type { News } from "../types/News";

const NewsApp: React.FC = () => {
  const [newsList, setNewsList] = useState<News[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setNewsList(res.data.results))
      .catch(() => alert("Lỗi khi tải tin tức!"));
  }, []);

  return (
    <div>
      <h2>📰 Tin tức vũ trụ</h2>
      {newsList.map((n) => (
        <div key={n.id} style={{ marginBottom: "20px", borderBottom: "1px solid gray" }}>
          <img src={n.image_url} alt={n.title} width={300} />
          <h3>{n.title}</h3>
          <p>{n.summary}</p>
          <p><b>Ngày đăng:</b> {new Date(n.published_at).toLocaleDateString()}</p>
          <a href={n.url} target="_blank">Đọc bản gốc</a>
        </div>
      ))}
    </div>
  );
};

export default NewsApp;
