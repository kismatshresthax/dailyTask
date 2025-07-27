import { useMemo, useState, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type OnChangeFn,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { Settings, RotateCcw } from "lucide-react";
import Button from "../Button";
import LoadingSpinner from "../LoadingSpinner";

interface DataTableCheckboxProps {
  showCheckbox: boolean;
  rowIdAccessKey: string;
  allChecked: boolean;
  onCheckAll: () => void;
  onRowCheck: (rowId: any) => void;
  isRowChecked: (rowId: any) => boolean;
  onCheckSetData?: (data: any) => void;
  isKeyNested?: boolean;
  hideCheckbox?: boolean;
}

interface ColumnCustomization {
  showCustomizeColumns?: boolean;
  defaultVisibleColumns?: string[];
  onColumnVisibilityChange?: (columnVisibility: VisibilityState) => void;
  columnVisibility?: VisibilityState;
  storageKey?: string;
  minimumVisibleColumns?: number;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading?: boolean;
  noDataLabel?: string;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  headerSection?: ReactNode;
  checkbox?: DataTableCheckboxProps;
  fitItems?: boolean;
  compressedRow?: boolean;
  columnCustomization?: ColumnCustomization;
}

function getColumnId<T>(col: ColumnDef<T>): string {
  if (typeof col.id === "string") return col.id;
  if ("accessorKey" in col && typeof col.accessorKey === "string")
    return col.accessorKey;
  return "";
}

const getStoredColumnVisibility = (
  storageKey: string
): VisibilityState | null => {
  try {
    const stored = localStorage.getItem(`datatable_columns_${storageKey}`);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const setStoredColumnVisibility = (
  storageKey: string,
  visibility: VisibilityState
): void => {
  try {
    localStorage.setItem(
      `datatable_columns_${storageKey}`,
      JSON.stringify(visibility)
    );
  } catch {
    // Ignored: localStorage might be unavailable or quota exceeded
  }
};

const getStoredDefaultKey = (storageKey: string): string | null => {
  try {
    return localStorage.getItem(`datatable_default_${storageKey}`);
  } catch {
    return null;
  }
};

const setStoredDefaultKey = (storageKey: string, defaultKey: string): void => {
  try {
    localStorage.setItem(`datatable_default_${storageKey}`, defaultKey);
  } catch {
    // Ignored: localStorage might be unavailable or quota exceeded
  }
};

export const DataTable = <T,>({
  columns,
  data,
  isLoading = false,
  noDataLabel = "No Data",
  sorting,
  onSortingChange,
  headerSection,
  checkbox,
  fitItems,
  compressedRow = false,
  columnCustomization,
}: DataTableProps<T>) => {
  const storageKey = columnCustomization?.storageKey;
  const defaultColumnsKey =
    columnCustomization?.defaultVisibleColumns?.join(",") || "all";
  const minimumVisibleColumns = columnCustomization?.minimumVisibleColumns || 2;

  const [internalColumnVisibility, setInternalColumnVisibility] =
    useState<VisibilityState>(() => {
      if (columnCustomization?.columnVisibility) {
        return columnCustomization.columnVisibility;
      }
      if (storageKey) {
        const storedDefaultKey = getStoredDefaultKey(storageKey);
        const storedVisibility = getStoredColumnVisibility(storageKey);
        if (storedVisibility && storedDefaultKey === defaultColumnsKey) {
          return storedVisibility;
        }
      }
      const defaultVisibility: VisibilityState = {};
      if (columnCustomization?.defaultVisibleColumns) {
        columns.forEach((col) => {
          const columnId = getColumnId(col);
          if (columnId) {
            defaultVisibility[columnId] =
              columnCustomization.defaultVisibleColumns!.includes(columnId);
          }
        });
      } else {
        columns.forEach((col) => {
          const columnId = getColumnId(col);
          if (columnId) {
            defaultVisibility[columnId] = true;
          }
        });
      }
      if (storageKey) {
        setStoredDefaultKey(storageKey, defaultColumnsKey);
        setStoredColumnVisibility(storageKey, defaultVisibility);
      }
      return defaultVisibility;
    });

  const [showCustomizePanel, setShowCustomizePanel] = useState(false);
  const [panelPosition, setPanelPosition] = useState({ top: 0, left: 0 });
  const customizePanelRef = useRef<HTMLDivElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const columnVisibility =
    columnCustomization?.columnVisibility ?? internalColumnVisibility;

  const updatePanelPosition = () => {
    if (settingsButtonRef.current) {
      const rect = settingsButtonRef.current.getBoundingClientRect();
      setPanelPosition({
        top: rect.bottom + 8,
        left: rect.right - 300,
      });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        customizePanelRef.current &&
        !customizePanelRef.current.contains(event.target as Node) &&
        settingsButtonRef.current &&
        !settingsButtonRef.current.contains(event.target as Node)
      ) {
        setShowCustomizePanel(false);
      }
    };

    if (showCustomizePanel) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", updatePanelPosition);
      window.addEventListener("resize", updatePanelPosition);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        window.removeEventListener("scroll", updatePanelPosition);
        window.removeEventListener("resize", updatePanelPosition);
      };
    }
  }, [showCustomizePanel]);

  useEffect(() => {
    if (storageKey && columnCustomization?.defaultVisibleColumns) {
      const storedDefaultKey = getStoredDefaultKey(storageKey);
      if (storedDefaultKey !== defaultColumnsKey) {
        const defaultVisibility: VisibilityState = {};
        columns.forEach((col) => {
          const columnId = getColumnId(col);
          if (columnId) {
            defaultVisibility[columnId] =
              columnCustomization.defaultVisibleColumns!.includes(columnId);
          }
        });

        setInternalColumnVisibility(defaultVisibility);
        setStoredDefaultKey(storageKey, defaultColumnsKey);
        setStoredColumnVisibility(storageKey, defaultVisibility);
      }
    }
  }, [
    defaultColumnsKey,
    storageKey,
    columnCustomization?.defaultVisibleColumns,
    columns,
  ]);

  const getVisibleColumnCount = (visibility: VisibilityState): number => {
    return Object.values(visibility).filter(Boolean).length;
  };

  const canUncheckColumn = (columnId: string): boolean => {
    const visibleCount = getVisibleColumnCount(columnVisibility);
    const isCurrentlyVisible = columnVisibility[columnId] ?? false;
    if (!isCurrentlyVisible) {
      return true;
    }
    return visibleCount > minimumVisibleColumns;
  };

  const handleColumnVisibilityChange = (
    updaterOrValue:
      | VisibilityState
      | ((old: VisibilityState) => VisibilityState)
  ) => {
    const newVisibility =
      typeof updaterOrValue === "function"
        ? updaterOrValue(columnVisibility)
        : updaterOrValue;
    const visibleCount = getVisibleColumnCount(newVisibility);
    if (visibleCount < minimumVisibleColumns) {
      return;
    }
    if (columnCustomization?.onColumnVisibilityChange) {
      columnCustomization.onColumnVisibilityChange(newVisibility);
    } else {
      setInternalColumnVisibility(newVisibility);
      if (storageKey) {
        setStoredColumnVisibility(storageKey, newVisibility);
      }
    }
  };

  useEffect(() => {
    if (storageKey && columnCustomization?.columnVisibility) {
      setStoredColumnVisibility(
        storageKey,
        columnCustomization.columnVisibility
      );
    }
  }, [storageKey, columnCustomization?.columnVisibility]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
    },
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: onSortingChange,
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: handleColumnVisibilityChange,
    getRowId: (originalRow: any, index) =>
      checkbox
        ? checkbox.isKeyNested
          ? originalRow?.[checkbox.rowIdAccessKey]
          : originalRow[checkbox.rowIdAccessKey]
        : index,
  });

  const showCheckbox = checkbox?.showCheckbox ?? false;
  const hideCheckbox = checkbox?.hideCheckbox ?? false;
  const showCustomizeColumns =
    columnCustomization?.showCustomizeColumns ?? false;

  const numOfCols =
    table.getVisibleFlatColumns().length + (showCheckbox ? 1 : 0);
  const minHeight = fitItems ? "10vh" : "60vh";

  const loadingElem = useMemo(
    () => (
      <tbody>
        <tr>
          <td colSpan={numOfCols}>
            <div className="h-[42vh]">
              <LoadingSpinner />
            </div>
          </td>
        </tr>
      </tbody>
    ),
    [numOfCols]
  );

  const noDataElem = useMemo(
    () => (
      <tbody>
        <tr>
          <td colSpan={numOfCols}>
            <div className="h-[42vh] flex justify-center items-center w-full">
              <p className="font-bold text-base text-neutral-700">
                {noDataLabel ?? "No Data"}
              </p>
            </div>
          </td>
        </tr>
      </tbody>
    ),
    [numOfCols, noDataLabel]
  );

  const checkedRowBg = "rgba(252,241,234,0.67)";

  const handleResetColumns = () => {
    const defaultVisibility: VisibilityState = {};
    if (columnCustomization?.defaultVisibleColumns) {
      columns.forEach((col) => {
        const columnId = getColumnId(col);
        if (columnId) {
          defaultVisibility[columnId] =
            columnCustomization.defaultVisibleColumns!.includes(columnId);
        }
      });
    } else {
      columns.forEach((col) => {
        const columnId = getColumnId(col);
        if (columnId) {
          defaultVisibility[columnId] = true;
        }
      });
    }
    handleColumnVisibilityChange(defaultVisibility);
  };

  const customizeColumnsPanel = showCustomizeColumns && (
    <div className="relative">
      <button
        ref={settingsButtonRef}
        onClick={() => {
          updatePanelPosition();
          setShowCustomizePanel(!showCustomizePanel);
        }}
        className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        title="Customize Columns"
      >
        <Settings className="w-4 h-4 text-gray-500" />
      </button>
      {showCustomizePanel &&
        createPortal(
          <div
            ref={customizePanelRef}
            className="bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col"
            style={{
              position: "fixed",
              top: `${Math.max(
                10,
                Math.min(panelPosition.top, window.innerHeight - 400)
              )}px`,
              left: `${Math.max(
                10,
                Math.min(panelPosition.left, window.innerWidth - 310)
              )}px`,
              width:
                window.innerWidth < 768
                  ? `${window.innerWidth - 20}px`
                  : "300px",
              maxWidth: "90vw",
              height:
                window.innerHeight < 600
                  ? `${window.innerHeight - 40}px`
                  : "auto",
              maxHeight:
                window.innerHeight < 600
                  ? `${window.innerHeight - 40}px`
                  : "80vh",
              zIndex: 50,
              boxShadow:
                "0 20px 50px -10px rgba(0, 0, 0, 0.25), 0 10px 20px -5px rgba(0, 0, 0, 0.1)",
            }}
          >
            {/* Fixed Header */}
            <div className="p-4 border-b border-gray-100 flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-gray-800">
                  Customize Columns
                </h3>
                <button
                  onClick={handleResetColumns}
                  className="text-xs text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1 transition-colors"
                  title="Reset to default"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
              <div className="p-2 bg-[#fcf1ea] rounded-lg">
                <p className="text-xs text-orange-500 font-semibold">
                  At least {minimumVisibleColumns} columns must remain visible
                </p>
              </div>
            </div>

            {/* Scrollable Content Area */}
            <div
              className="flex-1 overflow-y-auto p-4"
              style={{
                minHeight: "150px",
                maxHeight:
                  window.innerHeight < 600
                    ? `${window.innerHeight - 200}px`
                    : "calc(80vh - 380px)",
              }}
            >
              <div className="space-y-2">
                {table.getAllColumns().map((column) => {
                  const columnId = column.id;
                  const isVisible = column.getIsVisible();
                  const columnHeader =
                    typeof column.columnDef.header === "string"
                      ? column.columnDef.header
                      : columnId;
                  const isDisabled = isVisible && !canUncheckColumn(columnId);
                  return (
                    <div key={columnId} className="flex items-center py-2 px-1">
                      <input
                        type="checkbox"
                        id={`column-${columnId}`}
                        checked={isVisible}
                        disabled={isDisabled}
                        onChange={(e) => {
                          if (!isDisabled) {
                            column.toggleVisibility(e.target.checked);
                          }
                        }}
                        className={`text-orange-500 border-gray-300 rounded focus:outline-none focus:ring-0 brand-checkbox flex-shrink-0 ${
                          isDisabled ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                        style={{ outline: "none", boxShadow: "none" }}
                      />
                      <label
                        htmlFor={`column-${columnId}`}
                        className={`ml-3 text-sm cursor-pointer select-none font-medium flex-1 ${
                          isDisabled
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-gray-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="break-words pr-2">
                            {columnHeader}
                          </span>
                          {isDisabled && (
                            <span className="text-xs text-gray-400 whitespace-nowrap">
                              (required)
                            </span>
                          )}
                        </div>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="p-4 border-t border-gray-100 flex-shrink-0 bg-gray-50 rounded-b-xl">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-xs text-gray-500 text-center sm:text-left">
                  {getVisibleColumnCount(columnVisibility)} of {columns.length}{" "}
                  columns visible
                </span>
                <Button onClick={() => setShowCustomizePanel(false)}>
                  Done
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );

  return (
    <div className="rounded-2xl bg-white items-stretch">
      {headerSection}

      <div className="p-6 overflow-x-auto" style={{ minHeight: minHeight }}>
        <table className="min-w-full divide-y divide-gray-200 font-medium">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {showCheckbox && !hideCheckbox ? (
                  <th>
                    <CheckBox
                      checked={checkbox?.allChecked}
                      onChange={() => checkbox?.onCheckAll()}
                    />
                  </th>
                ) : (
                  <th></th>
                )}

                {headerGroup.headers.map((header, index) => {
                  const isLastColumn = index === headerGroup.headers.length - 1;
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      className={`py-3 text-left text-xs font-medium text-gray-500 cursor-pointer`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {{
                            asc: " 🔼",
                            desc: " 🔽",
                          }[header.column.getIsSorted() as string] ?? null}
                        </span>
                        {isLastColumn && showCustomizeColumns && (
                          <div
                            className="ml-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {customizeColumnsPanel}
                          </div>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          {isLoading ? (
            loadingElem
          ) : !data.length ? (
            noDataElem
          ) : (
            <tbody className="divide-y divide-gray-200">
              {table.getRowModel().rows.map((row) => {
                const isRowChecked = checkbox
                  ? checkbox.isRowChecked(row.id)
                  : false;
                const rowBg = isRowChecked ? checkedRowBg : "transparent";

                return (
                  <tr
                    key={row.id}
                    style={{ backgroundColor: rowBg }}
                    className="transition-colors duration-200"
                  >
                    {showCheckbox ? (
                      <td>
                        <CheckBox
                          checked={isRowChecked}
                          onChange={() => {
                            checkbox?.onRowCheck(row.id);
                            checkbox?.onCheckSetData?.(row.original);
                          }}
                        />
                      </td>
                    ) : (
                      <td></td>
                    )}

                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className={`${
                          compressedRow ? "py-1.5" : "py-5"
                        }  whitespace-nowrap`}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

// @ts-ignore
function CheckBox({ checked, onChange }) {
  return (
    <div className="flex items-center pl-4">
      <input
        checked={checked}
        onChange={onChange}
        id="data-table-checkbox"
        type="checkbox"
        className="brand-checkbox"
      />
    </div>
  );
}
