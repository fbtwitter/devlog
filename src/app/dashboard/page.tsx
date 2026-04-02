import {
    Code,
    Sparkles,
    Terminal,
    StickyNote,
    Link as LinkIcon,
    File,
    Image,
    Star,
    Pin,
    FolderOpen,
    Hash,
    Layers,
    Heart,
    type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockItemTypes, mockCollections, mockItems } from "@/lib/mock-data";

const iconMap: Record<string, LucideIcon> = {
    Code,
    Sparkles,
    Terminal,
    StickyNote,
    Link: LinkIcon,
    File,
    Image,
};

function getItemType(typeId: string) {
    return mockItemTypes.find((t) => t.id === typeId);
}

// --- Stats ---

const totalItems = mockItemTypes.reduce((sum, t) => sum + t.count, 0);
const totalCollections = mockCollections.length;
const favoriteItems = mockItems.filter((i) => i.isFavorite).length;
const favoriteCollections = mockCollections.filter((c) => c.isFavorite).length;

const stats = [
    { label: "Items", value: totalItems, icon: Layers, color: "#3b82f6" },
    {
        label: "Collections",
        value: totalCollections,
        icon: FolderOpen,
        color: "#8b5cf6",
    },
    { label: "Favorites", value: favoriteItems, icon: Heart, color: "#ec4899" },
    {
        label: "Fav Collections",
        value: favoriteCollections,
        icon: Star,
        color: "#f97316",
    },
];

// --- Derived data ---

const recentCollections = mockCollections.slice(0, 6);
const pinnedItems = mockItems.filter((i) => i.isPinned);
const recentItems = [...mockItems]
    .sort(
        (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 10);

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Header + Stats */}
            <div>
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    {stats.map((stat) => (
                        <span
                            key={stat.label}
                            className="flex items-center gap-1.5 text-sm text-muted-foreground"
                        >
                            <stat.icon
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: stat.color }}
                            />
                            <span className="font-medium text-foreground">
                                {stat.value}
                            </span>
                            {stat.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* Collections */}
            <section>
                <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Collections
                </h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {recentCollections.map((collection) => (
                        <Card
                            key={collection.id}
                            className="group cursor-pointer transition-colors hover:bg-accent/50"
                        >
                            <CardContent className="p-3">
                                <div className="mb-1 flex items-center gap-2">
                                    <FolderOpen className="h-4 w-4 shrink-0 text-muted-foreground" />
                                    <span className="text-sm font-medium">
                                        {collection.name}
                                    </span>
                                    {collection.isFavorite && (
                                        <Star className="ml-auto h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                                    )}
                                </div>
                                <p className="mb-1.5 line-clamp-1 text-xs-plus text-muted-foreground">
                                    {collection.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        {collection.typeIds.map((typeId) => {
                                            const type = getItemType(typeId);
                                            if (!type) return null;
                                            const Icon =
                                                iconMap[type.icon] ?? Code;
                                            return (
                                                <Icon
                                                    key={typeId}
                                                    className="h-3 w-3"
                                                    style={{
                                                        color: type.color,
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                        {collection.itemCount} items
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Pinned Items */}
            {pinnedItems.length > 0 && (
                <section>
                    <h2 className="mb-3 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        <Pin className="h-3.5 w-3.5" />
                        Pinned Items
                    </h2>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {pinnedItems.map((item) => {
                            const type = getItemType(item.itemTypeId);
                            const Icon = type
                                ? (iconMap[type.icon] ?? Code)
                                : Code;
                            return (
                                <Card
                                    key={item.id}
                                    className="group cursor-pointer transition-colors hover:bg-accent/50"
                                    style={{
                                        borderLeftWidth: "3px",
                                        borderLeftColor: type?.color,
                                    }}
                                >
                                    <CardContent className="p-3">
                                        <div className="mb-1 flex items-center gap-2">
                                            <Icon
                                                className="h-4 w-4 shrink-0"
                                                style={{ color: type?.color }}
                                            />
                                            <span className="truncate text-sm font-medium">
                                                {item.title}
                                            </span>
                                            {item.isFavorite && (
                                                <Star className="ml-auto h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                                            )}
                                        </div>
                                        <p className="mb-1.5 line-clamp-1 text-xs-plus text-muted-foreground">
                                            {item.description}
                                        </p>
                                        <div className="flex flex-wrap gap-1">
                                            {item.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="secondary"
                                                    className="px-1.5 py-0 text-2xs"
                                                >
                                                    <Hash className="mr-0.5 h-2.5 w-2.5" />
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Recent Items */}
            <section>
                <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Recent Items
                </h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {recentItems.map((item) => {
                        const type = getItemType(item.itemTypeId);
                        const Icon = type ? (iconMap[type.icon] ?? Code) : Code;
                        return (
                            <Card
                                key={item.id}
                                className="group cursor-pointer transition-colors hover:bg-accent/50"
                                style={{
                                    borderLeftWidth: "3px",
                                    borderLeftColor: type?.color,
                                }}
                            >
                                <CardContent className="p-3">
                                    <div className="mb-1 flex items-center gap-2">
                                        <Icon
                                            className="h-4 w-4 shrink-0"
                                            style={{ color: type?.color }}
                                        />
                                        <span className="truncate text-sm font-medium">
                                            {item.title}
                                        </span>
                                        {item.isFavorite && (
                                            <Star className="ml-auto h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                                        )}
                                    </div>
                                    {item.content && (
                                        <pre className="mb-1.5 line-clamp-3 whitespace-pre-wrap rounded-sm bg-muted/50 px-2 py-1.5 font-mono text-2xs text-muted-foreground">
                                            {item.content}
                                        </pre>
                                    )}
                                    <div className="flex flex-wrap gap-1">
                                        {item.tags.map((tag) => (
                                            <Badge
                                                key={tag}
                                                variant="secondary"
                                                className="px-1.5 py-0 text-2xs"
                                            >
                                                <Hash className="mr-0.5 h-2.5 w-2.5" />
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
