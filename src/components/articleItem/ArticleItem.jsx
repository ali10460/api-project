import Card from "react-bootstrap/Card";
import { MdAccessTime } from "react-icons/md";
import { TiArrowLeft } from "react-icons/ti";
import "./ArticleItem.css";

function ArticleItem({ image, title, desc, writter, readingTime }) {
  return (
    <Card>
      <Card.Img variant="top" src={image} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{desc}</Card.Text>

        <span className="read-more">
          <span>ادامه مقاله</span>
          <TiArrowLeft size="30px" />
        </span>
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
