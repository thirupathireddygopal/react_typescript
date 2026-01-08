import { createContext, useContext, useState } from "react";
import type { IFamily } from "../features/families/types";

interface SocietyContextType {
    families: IFamily[];
    addFamily: (family: IFamily) => void;
    deleteFamily: (id: number) => void;
}

const SocietyContext = createContext<SocietyContextType | null>(null);

export const SocietyProvider = ({ children }: { children: React.ReactNode }) => {
    const [families, setFamilies] = useState<IFamily[]>([]);

    const addFamily = (family: IFamily) => {
        setFamilies(prev => [...prev, family]);
    };

    const deleteFamily = (id: number) => {
        setFamilies(prev => prev.filter(f => f.id !== id));
    };

    return (
        <SocietyContext.Provider value={{ families, addFamily, deleteFamily }}>
            {children}
        </SocietyContext.Provider>
    );
};

export const useSociety = () => {
    const ctx = useContext(SocietyContext);
    if (!ctx) throw new Error("useSociety must be used inside SocietyProvider");
    return ctx;
};
