import { useCallback, useMemo } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Category } from "@components/eCommerce";
import ProductCard from "@components/eCommerce/Product/ProductCard";
import { GridList, Heading } from "@components/commen";
import Loading from "@components/feedback/Loading/Loading";
import useCategories from "@hooks/useCategories";
import { useAppSelector } from "../store/hooks";
import type { Product as ProductType } from "models/Product";

const Home = () => {
  const { loading: categoriesLoading, error: categoriesError, records: categories } = useCategories();

  // Combine selectors to reduce re-renders
  const { records, cartItems, wishListItems, accessToken } = useAppSelector((state) => ({
    records: state.Products.records,
    cartItems: state.cart.items,
    wishListItems: state.wishList.itemsId,
    accessToken: state.auth.accessToken,
  }));

  // Memoize products with cart and wishlist info (limit to first 8 for featured section)
  const productsFullInfo = useMemo(() =>
    records.slice(0, 8).map((product) => ({
      ...product,
      quntity: cartItems[product.id] ?? 0,
      isLiked: wishListItems.includes(product.id),
      isAuth: !!accessToken,
    })),
    [records, cartItems, wishListItems, accessToken]
  );

  const renderCategory = useCallback((category: typeof categories[0]) => (
    <Category {...category} />
  ), []);

  const renderProduct = useCallback((product: ProductType) => (
    <ProductCard {...product} />
  ), []);

  return (
    <>
      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "80px 0",
        marginBottom: "50px"
      }}>
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
                Welcome to Our Store
              </h1>
              <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
                Discover amazing products at unbeatable prices. Shop the latest trends and find everything you need.
              </p>
              <Link to="/categories">
                <Button
                  variant="light"
                  size="lg"
                  style={{
                    padding: "12px 40px",
                    fontWeight: "600",
                    borderRadius: "25px"
                  }}
                >
                  Shop Now
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Categories Section */}
      <Container style={{ marginBottom: "60px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Heading title="Shop by Category" />
          <p style={{ color: "#666", fontSize: "1.1rem" }}>
            Browse our wide selection of categories
          </p>
        </div>

        <Loading loading={categoriesLoading} error={categoriesError} type="categories">
          <GridList
            records={categories.slice(0, 4)}
            renderItem={renderCategory}
          />
        </Loading>

        {categories.length > 4 && (
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <Link to="/categories">
              <Button variant="outline-primary" size="lg">
                View All Categories
              </Button>
            </Link>
          </div>
        )}
      </Container>

      {/* Featured Products Section */}
      {productsFullInfo.length > 0 && (
        <div style={{ backgroundColor: "#f8f9fa", padding: "60px 0" }}>
          <Container>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <Heading title="Featured Products" />
              <p style={{ color: "#666", fontSize: "1.1rem" }}>
                Check out our handpicked selection of amazing products
              </p>
            </div>

            <GridList
              records={productsFullInfo as ProductType[]}
              renderItem={renderProduct}
            />

            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <Link to="/categories">
                <Button variant="primary" size="lg">
                  Explore More Products
                </Button>
              </Link>
            </div>
          </Container>
        </div>
      )}

      {/* Call to Action Section */}
      <Container style={{ padding: "60px 0" }}>
        <div style={{
          background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          borderRadius: "15px",
          padding: "50px",
          textAlign: "center",
          color: "white"
        }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
            Join Our Community
          </h2>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
            Sign up today and get exclusive deals and offers!
          </p>
          <Link to="/register">
            <Button
              variant="light"
              size="lg"
              style={{
                padding: "12px 40px",
                fontWeight: "600",
                borderRadius: "25px",
                marginRight: "15px"
              }}
            >
              Sign Up
            </Button>
          </Link>
          <Link to="/login">
            <Button
              variant="outline-light"
              size="lg"
              style={{
                padding: "12px 40px",
                fontWeight: "600",
                borderRadius: "25px"
              }}
            >
              Login
            </Button>
          </Link>
        </div>
      </Container>
    </>
  );
};

export default Home;
