import { Request } from "express";
export declare const CategoryServices: {
    createNewCategoryIntoDb: (req: Request) => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
    }>;
    getAllCategoryIntoDb: () => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
    }[]>;
    getCategoryByIdIntoDb: (categoryId: string) => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
    }>;
    updateCategoryIntoDb: (req: Request) => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
    }>;
    deleteCategoryIntoDb: (req: Request) => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
    }>;
};
//# sourceMappingURL=category.service.d.ts.map