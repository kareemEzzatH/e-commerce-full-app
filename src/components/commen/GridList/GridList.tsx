import { memo, type ReactNode } from "react";
import { Container, Row, Col } from "react-bootstrap";

interface GridListProps<T> {
  records: T[];
  renderItem: (record: T) => ReactNode;
}

const GridList = <T extends { id?: number | string }>({
  records,
  renderItem
}: GridListProps<T>) => {
  return (
    <Container>
      <Row>
        {records && records.length > 0
          ? records.map((record, index) => (
            <Col
              key={record.id ?? index}
              xs={6}
              md={3}
              className="d-flex justify-content-center mb-5 mt-2"
            >
              {renderItem(record)}
            </Col>
          ))
          : null}
      </Row>
    </Container>
  );
};

export default memo(GridList) as typeof GridList;
