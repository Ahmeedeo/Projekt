public class AppDbContext : DbContext
{
    public DbSet<Supplier> Suppliers { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<SupplierProduct> SupplierProducts { get; set; }

    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<SupplierProduct>()
            .HasKey(sp => new { sp.SupplierId, sp.ProductId });

        modelBuilder.Entity<SupplierProduct>()
            .HasOne(sp => sp.Supplier)
            .WithMany(s => s.SupplierProducts)
            .HasForeignKey(sp => sp.SupplierId);

        modelBuilder.Entity<SupplierProduct>()
            .HasOne(sp => sp.Product)
            .WithMany(p => p.SupplierProducts)
            .HasForeignKey(sp => sp.ProductId);
    }

    public static void Seed(AppDbContext context)
    {
        if (!context.Suppliers.Any())
        {
            var supplier1 = new Supplier
            {
                Name = "Bak & Gott AB",
                Address = "Bagerivägen 1",
                ContactPerson = "Anna",
                PhoneNumber = "070-1234567",
                Email = "anna@bakgott.se"
            };

            var product1 = new Product
            {
                ArticleNumber = "001",
                Name = "Vetemjöl"
            };

            context.Suppliers.Add(supplier1);
            context.Products.Add(product1);
            context.SaveChanges();

            context.SupplierProducts.Add(new SupplierProduct
            {
                SupplierId = supplier1.Id,
                ProductId = product1.Id,
                PricePerKg = 12.50m
            });

            context.SaveChanges();
        }
    }
}