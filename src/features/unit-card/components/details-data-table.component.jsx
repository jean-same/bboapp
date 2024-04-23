import React, { useState, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { DataTable, Searchbar } from "react-native-paper";
import { SvgXml } from "react-native-svg";
import moment from "moment";

import { EmptyBoxSvg, EmptyBoxContainer, EmptyBoxText } from "./styles";

import { DetailsDataTableContainer } from "./details.styles";

export const DetailsDataTableComponent = ({ data }) => {
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [searchQuery, setSearchQuery] = useState("");

  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("ascending");

  const onChangeSearch = (query) => setSearchQuery(query);

  const filteredData = useMemo(() => {
    let sortedData = data;

    // Apply search filter
    sortedData = sortedData.filter(
      (item) =>
        item.cardNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        moment(item.scannedAt)
          .format("DD-MM-YYYY à HH:mm")
          .includes(searchQuery.toLowerCase())
    );

    // Apply sorting
    if (sortColumn) {
      sortedData.sort((a, b) => {
        const aValue = a[sortColumn];
        const bValue = b[sortColumn];
        if (aValue < bValue) return sortDirection === "ascending" ? -1 : 1;
        if (aValue > bValue) return sortDirection === "ascending" ? 1 : -1;
        return 0;
      });
    }

    return sortedData;
  }, [data, searchQuery, sortColumn, sortDirection]);

  const handleSort = (columnName) => {
    if (sortColumn === columnName) {
      setSortDirection(
        sortDirection === "ascending" ? "descending" : "ascending"
      );
    } else {
      setSortColumn(columnName);
      setSortDirection("ascending");
    }
  };

  const handlePageChange = (page) => setPage(page);

  return (
    <DetailsDataTableContainer>
      <Searchbar
        placeholder="Numéro de carte ou date de scan"
        onChangeText={onChangeSearch}
        value={searchQuery}
        mode="bar"
        style={{ backgroundColor: "#F2F2F2", height: 55 }}
      />
      {filteredData.length === 0 ? (
        <EmptyBoxContainer>
          <SvgXml xml={EmptyBoxSvg} width="120" height="120" />
          <EmptyBoxText>Aucun résultat</EmptyBoxText>
        </EmptyBoxContainer>
      ) : (
        <DataTable>
          <DataTable.Header>
            <DataTable.Title
              textStyle={styles.dataTableTitle}
              style={{ justifyContent: "center" }}
              onPress={() => handleSort("cardNumber")}
              sortDirection={sortColumn === "cardNumber" ? sortDirection : null}
            >
              Numéro de carte
            </DataTable.Title>
            <DataTable.Title
              textStyle={styles.dataTableTitle}
              style={{ justifyContent: "center" }}
              onPress={() => handleSort("scannedAt")}
              sortDirection={sortColumn === "scannedAt" ? sortDirection : null}
            >
              Date de scan
            </DataTable.Title>
          </DataTable.Header>

          {filteredData
            .slice(page * itemsPerPage, (page + 1) * itemsPerPage)
            .map((cardInfo) => (
              <DataTable.Row key={cardInfo.id + cardInfo.cardNumber}>
                <DataTable.Cell style={{ justifyContent: "center" }}>
                  {cardInfo.cardNumber}
                </DataTable.Cell>
                <DataTable.Cell style={{ justifyContent: "center" }}>
                  {moment(cardInfo.scannedAt).format("DD MMM YYYY à HH:mm")}
                </DataTable.Cell>
              </DataTable.Row>
            ))}
          <DataTable.Pagination
            theme={{
              colors: {
                primary: "#000",
                elevation: {
                  level2: "#fff",
                },
              },
            }}
            page={page}
            numberOfPages={Math.ceil(filteredData.length / itemsPerPage)}
            onPageChange={handlePageChange}
            label={`${page * itemsPerPage + 1}-${Math.min(
              (page + 1) * itemsPerPage,
              filteredData.length
            )} of ${filteredData.length}`}
            numberOfItemsPerPage={itemsPerPage}
            onItemsPerPageChange={setItemsPerPage}
            numberOfItemsPerPageList={[2, 4, 6, 8, 10]}
            showFastPaginationControls
            selectPageDropdownLabel={"Ligne par page"}
          />
        </DataTable>
      )}
    </DetailsDataTableContainer>
  );
};

const styles = StyleSheet.create({
  dataTableTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
});
