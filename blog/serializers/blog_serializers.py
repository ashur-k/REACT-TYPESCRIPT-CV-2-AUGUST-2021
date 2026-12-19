from rest_framework import serializers

from blog.models.blog_block import BlogBlockImage

from ..models import Blog, BlogBlock, BlogPresentation


class BlogPresentationSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPresentation
        fields = (
            "id",
            "template",
            "configuration",
        )


class BlogBlockImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogBlockImage
        fields = (
            "id",
            "image",
            "alt_text",
            "caption",
            "icon",
            "position",
        )


class BlogBlockSerializer(serializers.ModelSerializer):
    images = BlogBlockImageSerializer(many=True, read_only=True)

    class Meta:
        model = BlogBlock
        fields = (
            "id",
            "block_type",
            "position",
            "is_disabled",
            "title",
            "content",
            "image",
            "configuration",
            "images",
        )


class BlogArticleSerializer(serializers.ModelSerializer):
    presentation = BlogPresentationSerializer(read_only=True)
    blocks = BlogBlockSerializer(many=True, read_only=True)
    published_at = serializers.DateTimeField(
        format="%d %B %Y",
        allow_null=True,
        read_only=True,
    )

    class Meta:
        model = Blog
        fields = (
            "id",
            "slug",
            "is_legacy",
            "article_title",
            "published_at",
            "article_overview",
            "banner_image_path",
            "is_banner_image_visible",
            "category",
            "requirements",
            "presentation",
            "blocks",
        )


class BlogListSerializer(serializers.ModelSerializer):
    presentation = serializers.SerializerMethodField()
    published_at = serializers.DateTimeField(
        format="%d %B %Y",
        allow_null=True,
        read_only=True,
    )

    class Meta:
        model = Blog
        fields = (
            "id",
            "slug",
            "is_legacy",
            "article_title",
            "article_overview",
            "published_at",
            "banner_image_path",
            "category",
            "presentation",
        )

    def get_presentation(self, obj):
        presentation = getattr(obj, "presentation", None)

        if presentation is None:
            return {
                "template": "legacy",
                "label": "Legacy Blog",
            }

        return {
            "template": presentation.template,
            "label": presentation.get_template_display(),
        }
