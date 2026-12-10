from django.urls import path, include

urlpatterns = [
    path('', include('canvas_app.urls')),
]
