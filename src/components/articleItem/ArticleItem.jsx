import Card from "react-bootstrap/Card";
import { MdAccessTime } from "react-icons/md";
import { TiArrowLeft } from "react-icons/ti";
import "./ArticleItem.css";
import { Link } from "react-router-dom";

function ArticleItem({ id, image, title, desc, writter, readingTime }) {
  return (
    <Card>
      <Card.Img variant="top" src={image} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{desc}</Card.Text>

        <Link to={`/article/${id}`}>
          <span className="read-more">
            <span>ادامه مقاله</span>
            <TiArrowLeft size="30px" />
          </span>
        </Link>
      </Card.Body>
      <Card.Footer className="d-flex align-items-center justify-content-between py-2">
        <span>نویسنده: {writter}</span>
        <span>
          <MdAccessTime /> {readingTime} دقیقه
        </span>
      </Card.Footer>
    </Card>
  );
}

export default ArticleItem;
