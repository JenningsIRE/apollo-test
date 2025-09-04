export const resolvers = {
  Query: {
    viewer() {
      return { id: 1, name: "John Smith", status: "cached" };
    },
    list(_, args) {
      const users = [
        { id: 1, name: "John Smith", status: "cached" },
        { id: 2, name: "John ", status: "cached" },
      ];
      return args.id ? users.filter((user) => `${user.id}` === args.id) : users;
    },
  },
};
