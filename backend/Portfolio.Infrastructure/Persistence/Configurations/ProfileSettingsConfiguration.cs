using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Portfolio.Domain.Entities;

namespace Portfolio.Infrastructure.Persistence.Configurations;

public class ProfileSettingsConfiguration : IEntityTypeConfiguration<ProfileSettings>
{
    public void Configure(EntityTypeBuilder<ProfileSettings> builder)
    {
        builder.ToTable("ProfileSettings");
        builder.HasKey(p => p.Id);
        builder.Property(p => p.FullName).IsRequired().HasMaxLength(150);
        builder.Property(p => p.JobTitle).IsRequired().HasMaxLength(150);
        builder.Property(p => p.Bio).IsRequired().HasMaxLength(4000);
        builder.Property(p => p.HeroImageUrl).HasMaxLength(500);
        builder.Property(p => p.CvFileUrl).HasMaxLength(500);
        builder.Property(p => p.Email).IsRequired().HasMaxLength(256);
        builder.Property(p => p.Location).HasMaxLength(150);
        builder.Property(p => p.GitHubUrl).HasMaxLength(500);
        builder.Property(p => p.LinkedInUrl).HasMaxLength(500);
    }
}
