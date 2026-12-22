import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return( <div className={styles.container}>
  <Image src="/next.svg" alt="Next.js Logo" width={180} height={37} />;
  <h1 className={styles.title}>Hello, buddy Next.js!</h1>;
  </div>
  );
}
