import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Student } from "../types/Student";

const StudentDetail: React.FC = () => {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setStudent(res.data))
      .catch(() => alert("Không tìm thấy sinh viên!"));
  }, [id]);

  return (
    <div>
      <h2>📘 Thông tin chi tiết sinh viên</h2>
      {student ? (
        <div>
          <p><b>Họ tên:</b> {student.name}</p>
          <p><b>Email:</b> {student.email}</p>
          <p><b>Địa chỉ:</b> {student.address.city}</p>
        </div>
      ) : <p>Đang tải...</p>}
      <Link to="/students">⬅ Quay lại</Link>
    </div>
  );
};

export default StudentDetail;
