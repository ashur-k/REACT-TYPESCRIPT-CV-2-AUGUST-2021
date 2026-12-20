from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response

from ..models import Blog
from ..serializers import BlogListSerializer, BlogSerializer


@api_view(["GET"])
def getBlogs(request):
    blogs = Blog.objects.filter(is_published=True)
    serializer = BlogListSerializer(blogs, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def getBlog(request, slug):
    blogs = Blog.objects.all()

    if not (request.user.is_authenticated and request.user.is_staff):
        blogs = blogs.filter(is_published=True)

    blog = get_object_or_404(blogs, slug=slug)

    serializer = BlogSerializer(blog, many=False)
    return Response(serializer.data)
