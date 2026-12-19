from django.contrib.postgres.fields import ArrayField
from django.db import models
from django.utils.text import slugify


class Blog(models.Model):
    class Meta:
        verbose_name_plural = "Blogs"

    article_title = models.CharField(
        max_length=300, null=False, blank=False, unique=True
    )
    article_overview = models.TextField(null=True, blank=True)
    banner_image_path = models.ImageField(null=True, blank=True)
    is_banner_image_visible = models.BooleanField(default=True)
    category = ArrayField(models.CharField(max_length=200, null=True, blank=True))
    is_legacy = models.BooleanField(default=False)
    requirements = ArrayField(models.CharField(max_length=200))
    slug = models.SlugField(max_length=300, null=True, blank=True, unique=True)
    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.article_title)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.article_title


class BlogSection(models.Model):
    class Meta:
        verbose_name_plural = "Blog Sections"
        ordering = ("id",)

    article_title = models.ForeignKey(
        Blog, on_delete=models.CASCADE, verbose_name="Blog"
    )
    title = models.CharField(max_length=100, null=False, blank=False)
    paragraph = models.TextField(null=True, blank=True)
    image_path = models.ImageField(null=True, blank=True)

    def __str__(self):
        return self.title


class BlogReadingLink(models.Model):
    class Meta:
        verbose_name_plural = "Blog Reading Links"
        ordering = ("id",)

    section_title = models.ForeignKey(BlogSection, on_delete=models.CASCADE)
    link_title = models.CharField(max_length=100, null=False, blank=False)
    link_url = models.URLField(max_length=200, null=False, blank=False)

    def __str__(self):
        return self.section_title.title + " - " + self.link_title


class BlogSectionImage(models.Model):
    class Meta:
        verbose_name_plural = "Blog Section Images"
        ordering = ("id",)

    section_title = models.ForeignKey(BlogSection, on_delete=models.CASCADE)
    image_title = models.CharField(max_length=100, null=False, blank=False)
    number_of_image = models.IntegerField(default=0)
    image_path = models.ImageField(null=True, blank=True)

    def __str__(self):
        return self.section_title.title + " - " + self.image_title


class BlogSectionCodeSnippet(models.Model):
    class Meta:
        verbose_name_plural = "Code Snippets"
        ordering = ("id",)

    section_title = models.ForeignKey(BlogSection, on_delete=models.CASCADE)
    code_title = models.CharField(max_length=100, null=False, blank=False)
    code_snippet = models.TextField(null=True, blank=True)

    def __str__(self):
        return self.section_title.title + " - " + self.code_title


class BlogSectionTerminalCommand(models.Model):
    class Meta:
        verbose_name_plural = "Terminal Commands"
        ordering = ("id",)

    section_title = models.ForeignKey(BlogSection, on_delete=models.CASCADE)
    command_title = models.CharField(max_length=100, null=False, blank=False)
    command_icon = models.CharField(max_length=100, null=False, blank=False)
    command = models.TextField(null=True, blank=True)

    def __str__(self):
        return self.section_title.title + " - " + self.command_title
