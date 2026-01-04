import Loading from "@components/feedback/Loading/Loading";

import { Heading } from "@components/commen";
import { Table, Modal, Button } from "react-bootstrap";

import ProductInfo from "@components/eCommerce/ProductInfo/ProductInfo";
import useOrders from "@hooks/useOrders";

const Orders = () => {
  const {
    show,
    selectedProducts,
    loading,
    error,
    orderList,
    handleClose,
    handleSelectedProducts,
  } = useOrders();

  return (
    <div>
      <Loading type="products" loading={loading} error={error}>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Modal heading</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedProducts.map((el) => (
              <ProductInfo
                key={el.id}
                title={el.title}
                price={el.price}
                img={el.img}
                direction="column"
                style={{ marginTop: "5px" }}
                quantity={el.quntity}
              />
            ))}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleClose}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>

        <Heading title="Orders" />
        <Table striped bordered hover>
          <thead>
            {orderList.map((el) => (
              <tr key={el.id}>
                <th>#{el.id}</th>
                <th>
                  {el.items.length}
                  {"/"}
                  <span onClick={() => handleSelectedProducts(el.id)}>
                    products details
                  </span>
                </th>
                <th>{el.subTotalPrice}</th>
              </tr>
            ))}
          </thead>
          <tbody></tbody>
        </Table>
      </Loading>
    </div>
  );
};

export default Orders;
