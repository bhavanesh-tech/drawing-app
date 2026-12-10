from django.shortcuts import render


def index(request):
    return render(request, 'canvas_app/index.html')
