[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProductsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetAllProducts()
    {
        var products = _context.Products
            .Include(p => p.SupplierProducts)
                .ThenInclude(sp => sp.Supplier)
            .Select(p => new
            {
                p.Name,
                p.ArticleNumber,
                Suppliers = p.SupplierProducts.Select(sp => new
                {
                    sp.Supplier.Name,
                    sp.PricePerKg
                })
            });

        return Ok(products);
    }

    [HttpGet("search")]
    public IActionResult Search(string name)
    {
        var product = _context.Products
            .Include(p => p.SupplierProducts)
                .ThenInclude(sp => sp.Supplier)
            .Where(p => p.Name.Contains(name))
            .Select(p => new
            {
                p.Name,
                p.ArticleNumber,
                Suppliers = p.SupplierProducts.Select(sp => new
                {
                    sp.Supplier.Name,
                    sp.PricePerKg
                })
            }).ToList();

        if (!product.Any()) return NotFound("Produkten hittades inte.");

        return Ok(product);
    }
}