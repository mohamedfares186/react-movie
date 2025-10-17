import { Client, Databases, Query } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;
const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);
const database = new Databases(client);

const updateSearchCount = async (searchTerm, movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.equal("search_term", searchTerm),
    ]);

    if (result.documents && result.documents.length > 0) {
      const record = result.documents[0];
      // update the existing record with incremented count
      await database.updateDocument(DATABASE_ID, TABLE_ID, record.$id, {
        count: record.count + 1,
      });
    } else {
      // create a new record for the search term
      await database.createDocument(DATABASE_ID, TABLE_ID, "unique()", {
        search_term: searchTerm,
        count: 1,
        movie_id: movie?.id?.toString() || "N/A",
        poster_url: `https://image.tmdb.org/t/p/w500/${
          movie?.poster_path || "N/A"
        }`,
      });
    }
  } catch (error) {
    console.error("Appwrite error updating search count: ", {
      message: error.message,
      code: error.code,
      response: error.response,
    });
  }
};

const getSearchCount = async () => {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
    Query.limit(5),
    Query.orderDesc("count")
  ])

  return result.documents;
  } catch (error) {
    console.error("Appwrite error getting search count: ", {
      message: error.message,
      code: error.code,
      response: error.response,
    });
  }
};

export { updateSearchCount, getSearchCount };
