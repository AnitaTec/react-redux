import { connect } from "react-redux";
import { setFilter } from "./redux/actions";
import styles from "./styles/Filter.module.css";

function Filter({ filter, setFilter }) {
  return (
    <div className={styles.filter}>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Search users..."
      />
    </div>
  );
}

const mapStateToProps = (state) => ({
  filter: state.filter,
});

export default connect(mapStateToProps, { setFilter })(Filter);
