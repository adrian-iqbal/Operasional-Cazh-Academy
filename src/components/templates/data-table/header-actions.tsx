"use client";

import {Button} from "@/components/ui/button";
import {
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {DropdownMenu} from "@radix-ui/react-dropdown-menu";
import {FileDown, FileUp, ListFilter, Plus} from "lucide-react";
import {DataTableProps} from "@/types/data-table";
import Search from "@/components/ui/search";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {Label} from "@/components/ui/label";
import {useEffect, useMemo, useState} from "react";
import RangeDate from "@/components/ui/date-picker";
import {format} from "date-fns";
import {ComboBox} from "@/components/ui/combobox";
import {useDebounce} from "use-debounce";

export default function HeaderActions<T>({
                                             addLabel,
                                             actions,
                                             filterData,
                                             actionsData,
                                             isExportLoading = false,
                                             isLoadingFilterData = false,
                                             searchPlaceholder,
                                             data,
                                             title,
                                             setIsLoading,
                                         }: Partial<DataTableProps<T>>) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    const [searchValues, setSearchValues] = useState<Record<string, string>>({});
    const [debouncedSearchValues] = useDebounce(searchValues, 250);

    const currentParams = useMemo(
        () => new URLSearchParams(Array.from(searchParams.entries())),
        [searchParams]
    );

    useEffect(() => {
        // Update URL when debounced search values change
        Object.entries(debouncedSearchValues).forEach(([key, value]) => {
            if (value) {
                currentParams.set(key, value);
            } else {
                currentParams.delete(key);
            }
        });

        if (Object.keys(debouncedSearchValues).length > 0) {
            currentParams.has("page") && currentParams.delete("page");
            router.push("?" + currentParams);
        }
    }, [debouncedSearchValues, currentParams, router, setIsLoading]);

    if (actions?.length === 0) {
        return null;
    }

    return (
        <div className="flex items-center justify-between gap-x-4">
            {title && <h3 className="font-semibold">{title}</h3>}

            <div className="flex flex-col gap-2">
                {actions?.includes("search") && (
                    <Search placeholder={searchPlaceholder}/>
                )}
            </div>

            <div className="ml-auto flex items-center gap-2">
                {(actions?.includes("filter") || actions?.includes("range-date")) && (
                    <DropdownMenu
                        open={isDropdownOpen}
                        onOpenChange={(v) => setIsDropdownOpen(v)}
                    >
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="h-10 gap-1">
                                <ListFilter className="h-3.5 w-3.5"/>
                                <span className="sr-only tablet:not-sr-only tablet:whitespace-nowrap">
                  Filter
                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                            <DropdownMenuSeparator/>
                            <div className="px-2 pb-2">
                                {isLoadingFilterData ? (
                                    <div className="flex h-32 w-full items-center justify-center">
                                        <span
                                            className="h-6 w-6 animate-spin rounded-full border-2 border-primary-foreground/50 border-t-primary"/>
                                    </div>
                                ) : (
                                    <>
                                        {actions?.includes("range-date") && (
                                            <div className="mb-2">
                                                <Label className="text-foreground">Range Date</Label>
                                                <RangeDate
                                                    onValueChange={(date) => {
                                                        if (date?.from && date?.to) {
                                                            currentParams.set(
                                                                "from",
                                                                format(date.from, "yyyy-MM-dd")
                                                            );
                                                            currentParams.set(
                                                                "to",
                                                                format(date.to, "yyyy-MM-dd")
                                                            );
                                                        } else {
                                                            currentParams.delete("from");
                                                            currentParams.delete("to");
                                                        }
                                                    }}
                                                />
                                            </div>
                                        )}
                                        {filterData?.map((filter) => {
                                            return filter.withSearch ? (
                                                <div className="mb-1.5" key={filter.key}>
                                                    <Label
                                                        htmlFor={filter.key}
                                                        className="text-foreground"
                                                    >
                                                        {filter.label}
                                                    </Label>
                                                    <ComboBox
                                                        data={filter.data}
                                                        placeholder={filter.label}
                                                        onSearchChange={(v) => {
                                                            setSearchValues((prev) => ({
                                                                ...prev,
                                                                [filter.searchKey as string]: v,
                                                            }));
                                                        }}
                                                        onSelectedChange={(value) => {
                                                            currentParams.set(
                                                                filter.key as string,
                                                                filter.data.find((d) => d.label === value)?.id ||
                                                                ""
                                                            );
                                                        }}
                                                        initialValue={
                                                            searchParams.get(filter.searchKey as string) ?? ""
                                                        }
                                                    />
                                                </div>
                                            ) : (
                                                <div className="mb-1.5" key={filter.key}>
                                                    <Label
                                                        htmlFor={filter.key}
                                                        className="text-foreground"
                                                    >
                                                        {filter.label}
                                                    </Label>
                                                    <Select
                                                        name={filter.key}
                                                        {...(searchParams.has(filter.key) && {
                                                            defaultValue: searchParams.get(
                                                                filter.key
                                                            ) as string,
                                                        })}
                                                        onValueChange={(v) =>
                                                            currentParams.set(filter.key, v)
                                                        }
                                                    >
                                                        <SelectTrigger className="mt-1 min-w-[180px] text-foreground">
                                                            <SelectValue
                                                                placeholder={"Pilih " + filter.label}
                                                            />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {filter.data?.map((dataFilter) => (
                                                                <SelectItem
                                                                    key={dataFilter?.value}
                                                                    value={dataFilter.value}
                                                                >
                                                                    {dataFilter?.label}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            );
                                        })}
                                    </>
                                )}
                            </div>
                            <DropdownMenuSeparator/>
                            <div className="flex items-center justify-between gap-2 p-1">
                                <Button
                                    className="w-full"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                        setIsLoading?.(true);
                                        router.push(pathname);
                                        setIsDropdownOpen(false);
                                        setSearchValues({});
                                        setTimeout(() => {
                                            setIsLoading?.(false);
                                        }, 500);
                                    }}
                                >
                                    Reset
                                </Button>
                                <Button
                                    className="w-full"
                                    size="sm"
                                    onClick={() => {
                                        setIsLoading?.(true);
                                        currentParams.has("page") && currentParams.delete("page");
                                        router.push("?" + currentParams);
                                        setIsDropdownOpen(false);
                                        setTimeout(() => {
                                            setIsLoading?.(false);
                                        }, 500);
                                    }}
                                >
                                    Terapkan
                                </Button>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
                {actions?.includes("import") && (
                    <Button
                        size="sm"
                        variant="outline"
                        className="h-10 gap-1.5"
                        onClick={() => actionsData?.import?.()}
                    >
                        <FileUp className="h-3.5 w-3.5"/>
                        <span className="sr-only tablet:not-sr-only tablet:whitespace-nowrap">
              Import
            </span>
                    </Button>
                )}
                {data && data?.length > 0 && actions?.includes("export") && (
                    <Button
                        isLoading={isExportLoading}
                        size="sm"
                        variant="outline"
                        className="h-10 gap-1.5"
                        onClick={() => actionsData?.export?.()}
                    >
                        <FileDown className="h-3.5 w-3.5"/>
                        <span className="sr-only tablet:not-sr-only tablet:whitespace-nowrap">
              Export
            </span>
                    </Button>
                )}
                {actions?.includes("add") && (
                    <Button
                        size="sm"
                        className="h-10 gap-1.5"
                        onClick={() => actionsData?.add?.()}
                    >
                        <Plus className="h-3.5 w-3.5"/>
                        <span className="sr-only xl:not-sr-only xl:whitespace-nowrap">
              {addLabel || "Add"}
            </span>
                    </Button>
                )}
            </div>
        </div>
    );
}
