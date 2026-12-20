from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.views.generic import TemplateView

urlpatterns = [
    path("nested_admin/", include("nested_admin.urls")),
    path(settings.ADMIN_URL, admin.site.urls),
    path("", TemplateView.as_view(template_name="index.html")),
    path("api/", include("base.urls")),
    path("api/", include("blog.urls")),
    path("api/", include("work_projects.urls")),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
