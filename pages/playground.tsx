import gql from "graphql-tag";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { css } from "../styled-system/css";
import { initializeApollo } from "../apollo/client";

const styles = css({
  fontSize: "lg",
  fontFamily: "inter",
  backgroundColor: "red",
});

const ListQuery = gql`
  query ListQuery($id: ID) {
    list(id: $id) {
      name
      status
    }
  }
`;

const List = () => {
  const { data } = useQuery(ListQuery, { variables: { id: 1 } });

  return (
    <div className={styles}>
      <input />
      You're signed in as {data?.list[0]?.name} and you're{" "}
      {data?.list[0]?.status} goto <Link href="/about">static</Link> page.
    </div>
  );
};

export async function getStaticProps() {
  const apolloClient = initializeApollo();

  await apolloClient.query({
    query: ListQuery,
  });

  return {
    props: {
      initialApolloState: apolloClient.cache.extract(),
    },
  };
}

export default List;
