from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response

from ..models import Blog
from ..serializers import BlogArticleSerializer


@api_view(["GET"])
def getBlogArticles(request):
    blogs = (
        Blog.objects.filter(is_published=True, presentation__isnull=False)
        .prefetch_related("blocks", "blocks__images")
        .select_related("presentation")
        .order_by("id")
    )

    serializer = BlogArticleSerializer(blogs, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def getBlogArticle(request, slug):
    blogs = Blog.objects.filter(presentation__isnull=False)

    if not (request.user.is_authenticated and request.user.is_staff):
        blogs = blogs.filter(is_published=True)

    blog = get_object_or_404(
        blogs.select_related("presentation").prefetch_related(
            "blocks",
            "blocks__images",
        ),
        slug=slug,
    )

    serializer = BlogArticleSerializer(blog)
    return Response(serializer.data)
