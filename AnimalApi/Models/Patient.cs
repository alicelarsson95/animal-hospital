namespace AnimalApi.Models;

public class Patient
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Species { get; set; }
    public required int Age { get; set; }
    public required string OwnerName { get; set; }
}
