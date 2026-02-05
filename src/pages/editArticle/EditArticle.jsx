import axios, { formToJSON } from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MyNavbar from "../../components/navbar/MyNavbar";
import { Button, Form } from "react-bootstrap";
import Swal from "sweetalert2";
function EditArticle() {
  const [articleData, setArticleData] = useState({});
  const articleId = useParams().articleId;

  useEffect(() => {
    axios
      .get(`http://localhost:120/articles/${articleId}`)
      .then((response) => setArticleData(response.data));
  }, []);

  const editArticleHandler = () => {
    axios.put(`http://localhost:120/articles/${articleId}`, articleData);
    Swal.fire({
      title: "ویرایش با موفقیت انجام شد",
      timer: "1500",
      timerProgressBar: true,
      showConfirmButton: false,
    });
  };

  const formHandler = (e) => {
    setArticleData({ ...articleData, [e.target.name]: e.target.value });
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
              value={articleData.title}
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
              value={articleData.desc}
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
              value={articleData.writter}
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
              value={articleData.category}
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
              value={articleData.image}
              name="image"
              onChange={formHandler}
              placeholder=" آدرس عکس مقاله را وارد کنید "
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>مدت زمان خواندن</Form.Label>
            <Form.Control
              value={articleData.readingTime}
              required
              name="readingTime"
              onChange={formHandler}
              type="number"
            />
          </Form.Group>

          <Button onClick={editArticleHandler} variant="success" type="button">
            ویرایش مقاله
          </Button>
        </Form>
      </div>
    </>
  );
}

export default EditArticle;
