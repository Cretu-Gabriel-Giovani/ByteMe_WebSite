namespace Aplicatie.API.Models
{
  public class RegisterRequest
  {
    public required string Nume { get; set; }
    public required string Email { get; set; }
    public required string Parola { get; set; }
  }
}
