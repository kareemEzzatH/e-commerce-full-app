import useRegister from "@hooks/useRegister";
import { Navigate } from "react-router-dom";
import { Button, Form, Row, Col, Spinner } from "react-bootstrap";
import Heading from "@components/commen/Heading/Heading";
import Input from "@components/forms/Input/Input";
const styles = {
  row: { justifyContent: "center", marginTop: "10%" } as const,
  submitButton: { color: "white" } as const,
};

export default function Register() {
  const { register, handleSubmit, onBlurHandler, errors, loading, error, emailStatusAvailability, onFormSubmit, accessToken } = useRegister()
  if (accessToken) {
    return <Navigate to='/' />
  }
  return (
    <>
      <Heading title="User Registration" />
      <Row style={styles.row}>
        <Col xs={12} md={6}>
          <Form onSubmit={handleSubmit(onFormSubmit)}>
            <Input
              label="firstName"
              type="text"
              register={register}
              name="firstName"
              error={errors.firstName?.message}
            />
            <Input
              label="lastName"
              type="text"
              register={register}
              name="lastName"
              error={errors.lastName?.message}
            />
            <Input
              label="email"
              type="email"
              register={register}
              name="email"
              disabled={emailStatusAvailability === 'checking' ? true : false}
              error={errors.email?.message
                ? errors.email.message
                : emailStatusAvailability === "notAvailable"
                  ? "This email is already in use."
                  : emailStatusAvailability === "failed"
                    ? "Error from the server."
                    : ""
              }
              onBlur={onBlurHandler}
              formText={emailStatusAvailability === 'checking' ? "we are checking your email is availabel or not" : ''}
              succeded={emailStatusAvailability === 'available' ? "your email is available" : ''}
            />
            <Input
              label="password"
              type="password"
              register={register}
              name="password"
              error={errors.password?.message}
            />
            <Input
              label="confirmPassword"
              type="password"
              register={register}
              name="confirmPassword"
              error={errors.confirmPassword?.message}
            />

            <Button variant="info" type="submit" style={styles.submitButton}
              disabled={emailStatusAvailability === 'checking' ? true : false || loading === 'pending' ? true : false}>
              {loading === 'pending' ?
                <>
                  <Spinner size="sm" style={{ marginRight: '2px' }} />
                  <span style={{ marginLeft: '4px' }}>loading please wait</span>
                </>
                : "Submit"
              }

            </Button>
            {error && <p style={{ color: 'red', marginTop: '5px' }}>{error}</p>}
          </Form>
        </Col>
      </Row>
    </>
  );
}
