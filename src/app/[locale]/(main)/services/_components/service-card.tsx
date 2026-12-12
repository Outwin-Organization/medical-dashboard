import { getTranslations } from 'next-intl/server';

interface ServiceCardProps {
    service: {
        id: string;
        icon: React.ComponentType<any>;
        key?: string;
    };
}

export default async function ServiceCard({ service }: ServiceCardProps) {
    const tItems = await getTranslations('services.items');
    const Icon = service.icon;

    return (
        <div
            className="group relative flex h-full min-h-full flex-col bg-card rounded-2xl p-7 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500 border border-border/30 hover:-translate-y-1.5 overflow-hidden"
        >
            {/* Hover accent background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="relative z-10 flex flex-1 items-start gap-4">
                <div className="shrink-0 p-3 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                    <Icon className="w-6 h-6 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col">
                    <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors duration-350">
                        {tItems(`${service.id}.title` as any)}
                    </h3>
                    <p className="flex-1 text-sm text-muted-foreground leading-relaxed">
                        {tItems(`${service.id}.description` as any)}
                    </p>
                </div>
            </div>
        </div>
    );
}
