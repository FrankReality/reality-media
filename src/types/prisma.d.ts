declare module "@prisma/client" {
  export class PrismaClient {
    constructor(options?: any);
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
    $queryRaw(query: any, ...values: any[]): Promise<any>;
    $executeRaw(query: any, ...values: any[]): Promise<any>;
    admin: any;
    service: any;
    portfolioItem: any;
    blogPost: any;
    product: any;
    booking: any;
    quotation: any;
    testimonial: any;
    media: any;
    contactMessage: any;
    siteSettings: any;
  }
}
