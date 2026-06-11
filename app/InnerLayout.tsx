"use client"

import React, { PropsWithChildren, Suspense } from "react"
import { NextThemesProvider } from "@/components/providers"
import { ReduxProvider } from "@/redux"
import { UseEffects } from "@/hooks"
import { Navbar } from "@/components/layouts"

export const InnerLayout = ({ children }: PropsWithChildren) => {
    return (
        <Suspense>
            <NextThemesProvider
                attribute="class"
                defaultTheme="dark"
                enableSystem={true}
                storageKey="fe-theme"
            >
                <ReduxProvider>
                    <UseEffects />
                    <Navbar />
                    <main className="min-h-screen">
                        {children}
                    </main>
                </ReduxProvider>
            </NextThemesProvider>
        </Suspense>
    )
}
