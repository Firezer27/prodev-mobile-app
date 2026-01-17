import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },

  /* Search Section */
  searchGroup: {
    backgroundColor: "white",
    padding: 16,
  },

  searchFormGroup: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 30,
    paddingHorizontal: 16,
    height: 56,
  },

  searchControlGroup: {
    flex: 1,
  },

  searchFormText: {
    fontSize: 14,
    color: "#777",
  },

  searchControl: {
    fontSize: 16,
    color: "#000",
  },

  searchButton: {
    backgroundColor: "#34967C",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },

  /* Filters */
  filterGroup: {
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    columnGap: 20,
  },

  filterContainer: {
    alignItems: "center",
    width: 64,
  },

  /* Listings */
  listingContainer: {
    paddingHorizontal: 16,
    marginTop: 10,
  },

  paginationContainer: {
    alignItems: "center",
    marginVertical: 30,
  },

  showMoreButton: {
    backgroundColor: "#34967C",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 30,
  },

  showMoreButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export { styles };
