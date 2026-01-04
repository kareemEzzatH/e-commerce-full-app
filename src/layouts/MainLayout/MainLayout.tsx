import { Container } from 'react-bootstrap';
import { Header, Footer } from '@components/commen/index';
import styles from './style.module.css';
import { Outlet } from 'react-router-dom';
import { Suspense } from 'react';

export default function MainLayout() {
  return (
    <Container className={styles.container}>
      <Header />
      <div className={styles.wrapper}>
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </Container>
  );
}
