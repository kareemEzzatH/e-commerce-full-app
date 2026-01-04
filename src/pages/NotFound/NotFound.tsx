
import { Link } from "react-router-dom";
import { LottieHandler } from "../../components/feedback";
import styles from "./style.module.css";

const NotFound = () => {

  return (
    <div className={styles.container} >
      <LottieHandler type="notFound" />
      <Link to="/" replace={true}>
        How about going back to safty
      </Link>
    </div>
  );
};

export default NotFound;
