import gql from "graphql-tag";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { initializeApollo } from "../apollo/client";
import { css } from "../styled-system/css";
import Header from "../components/header/header";
import { DropDown } from "../components/dropdown/Dropdown";

const bodyStyle = css({
  backgroundColor: "#f0f2f5",
  minHeight: "100vh",
  fontFamily: "system-ui, sans-serif",
});

const mainStyle = css({ margin: "0 16px", padding: "16px" });

const ViewerQuery = gql`
  query ViewerQuery {
    viewer {
      id
      name
      status
    }
  }
`;

const Index = () => {
  const {
    data: { viewer },
  } = useQuery(ViewerQuery);

  return (
    <div className={bodyStyle}>
      <Header />
      <main className={mainStyle}>
        <div>
          You're signed in as {viewer.name} and you're {viewer.status} goto{" "}
          <Link href="/about">static</Link> page.
        </div>
        <DropDown />
      </main>
    </div>
  );
};

export async function getStaticProps() {
  const apolloClient = initializeApollo();

  await apolloClient.query({
    query: ViewerQuery,
  });

  return {
    props: {
      initialApolloState: apolloClient.cache.extract(),
    },
  };
}

export default Index;
