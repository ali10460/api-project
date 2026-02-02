import MyNavbar from "../../components/navbar/MyNavbar";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./AddArticle.css";
import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";

function AddArticle() {
  const [formData, setFormDate] = useState({});

  const resetFormData = () => {
    setFormDate({
      title: "",
      desc: "",
      writter: "",
      image: "",
      category: "",
      readingTime: "",
    });
  };

  const addArticleHandler = () => {
    axios
      .post("http://localhost:120/articles", formData)
      .then((response) => {
        if (response.status === 201) {
          Swal.fire({
            title: "مقاله جدید با موفقیت اضافه شد",
            timer: 1500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
        }
      })
      .catch((error) => {
        Swal.fire({
          title: "مقاله ساخته نشد",
          timer: 1500,
          icon: "error",
          timerProgressBar: true,
          showConfirmButton: false,
        });
      });
    resetFormData();
  };

  const formHandler = (e) => {
    setFormDate({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <MyNavbar />
      <div className="formContainer">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>عنوان مقاله</Form.Label>
            <Form.Control
              required
              value={formData.title}
              name="title"
              onChange={formHandler}
              type="text"
              placeholder="عنوان مقاله را وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>توضیح کوتاه</Form.Label>
            <Form.Control
              required="required"
              value={formData.desc}
              type="text"
              name="desc"
              onChange={formHandler}
              placeholder="یک توضیح کوتاه درباره مقاله وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>نویسنده مقاله</Form.Label>
            <Form.Control
              required
              type="text"
              value={formData.writter}
              name="writter"
              onChange={formHandler}
              placeholder="اسم نویسنده مقاله را وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>موضوع مقاله</Form.Label>
            <Form.Control
              required
              type="text"
              value={formData.category}
              name="category"
              onChange={formHandler}
              placeholder="موضوغ مقاله را وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>عکس مقاله</Form.Label>
            <Form.Control
              required
              type="text"
              value={formData.image}
              name="image"
              onChange={formHandler}
              placeholder=" آدرس عکس مقاله را وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>مدت زمان خواندن</Form.Label>
            <Form.Control
              value={formData.readingTime}
              required
              name="readingTime"
              onChange={formHandler}
              type="number"
            />
          </Form.Group>

          <Button
            onClick={addArticleHandler}
            variant="outline-success"
            type="button"
          >
            ساخت مقاله
          </Button>
        </Form>
      </div>
    </>
  );
}

export default AddArticle;
