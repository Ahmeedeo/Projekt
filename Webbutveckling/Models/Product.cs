public class Product
{
    public int Id { get; set; }
    public string ArticleNumber { get; set; }
    public string Name { get; set; }
    public ICollection<SupplierProduct> SupplierProducts { get; set; }
}