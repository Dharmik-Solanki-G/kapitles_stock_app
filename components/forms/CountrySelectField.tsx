'use client'

import React, { useMemo, useState } from 'react'
import countryList from 'react-select-country-list'
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label";
import { Controller, Control, FieldError, FieldValues, Path } from "react-hook-form";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

// --- Helper to get Flag Emoji from Country Code ---
const getCountryFlag = (countryCode: string) => {
    if (!countryCode) return "";
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
}

interface CountryOption {
    value: string;
    label: string;
}

interface CountrySelectProps<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    label?: string;
    placeholder?: string;
    helperText?: string; // Added helper text prop
    error?: FieldError;
}

const CountrySelectField = <T extends FieldValues>({
                                                       control,
                                                       name,
                                                       label = "Country",
                                                       placeholder = "Select Country",
                                                       helperText = "Helps us show market data and news relevant to you.",
                                                       error
                                                   }: CountrySelectProps<T>) => {
    const [open, setOpen] = useState(false)

    // Memoize the country list
    const options: CountryOption[] = useMemo(() => countryList().getData(), [])

    return (
        <div className="space-y-2 flex flex-col">
            <Label htmlFor={name} className="text-white font-medium">
                {label}
            </Label>

            <Controller
                name={name}
                control={control}
                rules={{ required: "Please select a country" }}
                render={({ field }) => (
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={open}
                                className={cn(
                                    "w-full justify-between h-12 rounded-md border-gray-700 bg-[#1a1a1a] text-white hover:bg-[#2a2a2a] hover:text-white transition-colors",
                                    !field.value && "text-muted-foreground"
                                )}
                            >
                                <span className="flex items-center gap-2 truncate">
                                    {field.value ? (
                                        <>
                                            <span className="text-xl">
                                                {getCountryFlag(field.value)}
                                            </span>
                                            {options.find((country) => country.value === field.value)?.label}
                                        </>
                                    ) : (
                                        placeholder
                                    )}
                                </span>
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-[#1a1a1a] border-gray-700 text-white">
                            <Command className="bg-transparent">
                                <CommandInput placeholder="Search country..." className="text-white" />
                                <CommandList className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600">
                                    <CommandEmpty>No country found.</CommandEmpty>
                                    <CommandGroup>
                                        {options.map((country) => (
                                            <CommandItem
                                                value={country.label}
                                                key={country.value}
                                                onSelect={() => {
                                                    field.onChange(country.value)
                                                    setOpen(false)
                                                }}
                                                className="text-white aria-selected:bg-[#2a2a2a] cursor-pointer flex items-center gap-2 py-2"
                                            >
                                                <span className="text-xl">{getCountryFlag(country.value)}</span>
                                                {country.label}
                                                <Check
                                                    className={cn(
                                                        "ml-auto h-4 w-4",
                                                        country.value === field.value ? "opacity-100" : "opacity-0"
                                                    )}
                                                />
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </PopoverContent>
                    </Popover>
                )}
            />

            {/* Helper Text and Error Message */}
            <div className="space-y-1">
                {helperText && !error && (
                    <p className="text-sm text-gray-400">
                        {helperText}
                    </p>
                )}
                {error && <p className="text-sm text-red-500">{error.message}</p>}
            </div>
        </div>
    )
}

export default CountrySelectField