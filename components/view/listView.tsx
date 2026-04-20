import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import type { ReactNode } from 'react'

interface Item {
    id: number
    title: string
    desc: string
}

export interface ListViewProps {
    items: Item[]
    renderItem: (item: Item, index: number) => ReactNode
    title?: string
    description?: string
    emptyState?: ReactNode
    className?: string
    onEdit?: (item: Item, index: number) => void
    onDelete?: (item: Item, index: number) => void
}

export function ListView({
    items,
    renderItem,
    title,
    description,
    emptyState,
    className,
    onEdit,
    onDelete,
}: ListViewProps) {
    return (
        <Card className={className}>
            {(title || description) && (
                <CardHeader>
                    {title ? <CardTitle>{title}</CardTitle> : null}
                    {description ? <CardDescription>{description}</CardDescription> : null}
                </CardHeader>
            )}

            <CardContent>
                {items.length === 0 ? (
                    emptyState ?? <p>No items available.</p>
                ) : (
                    items.map((item, index) => (
                        <div key={index}>
                            {renderItem(item, index)}
                            {(onEdit || onDelete) && (
                                <div className="flex gap-2 mt-2">
                                    {onEdit && <Button variant="outline" size="sm" onClick={() => onEdit(item, index)}>Edit</Button>}
                                    {onDelete && <Button variant="destructive" size="sm" onClick={() => onDelete(item, index)}>Delete</Button>}
                                </div>
                            )}
                            {index < items.length - 1 && <Separator className="my-3" />}
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    )
}