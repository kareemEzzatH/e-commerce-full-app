import useLogin from "@hooks/useLogin"
import {Navigate} from 'react-router-dom';
import Button from 'react-bootstrap/Button';


import Form from 'react-bootstrap/Form';
import { Row, Col, Alert, Spinner,  } from 'react-bootstrap';

import Heading from '@components/commen/Heading/Heading';
import Input from '@components/forms/Input/Input';



function Login() {
const {searchParam,handleSubmit,onFormSubmit,register,errors,loading,error,accessToken}=useLogin()
 if (accessToken) {
          return <Navigate to='/'/>
        }


  return (
    <>
      <Heading title="User Login" />

      <Row style={{ justifyContent: "center", marginTop: "10%"  }}>
        <Col xs={12} md={6}>
        {searchParam.get('massege')==="acount_created"&&<Alert variant='success'>
          your acount has been succesfuly created</Alert>}
          <Form onSubmit={handleSubmit(onFormSubmit)}>


          <Input
          label="email"
          type="email"
          register={register}
          name="email"
          error={errors.email?.message}
          />
          <Input
          label="password"
          type="password"
          register={register}
          name="password"
          error={errors.password?.message}
          />


            <Button variant="info" type="submit" style={{ color: "white" }} disabled={loading==='pending'?true:false}>
              {loading==='pending'?<>
                <Spinner size='sm'/>
                <span style={{marginLeft:'5px'}}>loading....</span>
              </>:'Submit'}

            </Button>
            {error&&<p style={{color:'red'}}>{error}</p>}
          </Form>
        </Col>
      </Row>
    </>
  );
}

export default Login
