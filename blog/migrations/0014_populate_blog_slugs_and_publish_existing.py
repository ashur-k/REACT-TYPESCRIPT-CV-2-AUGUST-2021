from django.db import migrations
from django.utils.text import slugify


def populate_blog_slugs(apps, schema_editor):
    Blog = apps.get_model("blog", "Blog")
    database = schema_editor.connection.alias

    used_slugs = set()

    blogs = Blog.objects.using(database).order_by("pk")

    for blog in blogs.iterator():
        base_slug = slugify(blog.article_title) or f"blog-{blog.pk}"
        slug = base_slug
        counter = 1

        while slug in used_slugs:
            suffix = f"-{counter}"
            slug = f"{base_slug[: 300 - len(suffix)]}{suffix}"
            counter += 1

        used_slugs.add(slug)

        blog.slug = slug
        blog.is_published = True

        blog.save(update_fields=["slug", "is_published"])


class Migration(migrations.Migration):
    dependencies = [
        ("blog", "0013_blog_is_published_blog_slug_alter_blog_article_title"),
    ]

    operations = [
        migrations.RunPython(
            populate_blog_slugs,
            migrations.RunPython.noop,
        ),
    ]
