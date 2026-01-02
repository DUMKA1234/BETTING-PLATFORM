# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import PredictionViewSet

# router = DefaultRouter()
# router.register(r'predictions', PredictionViewSet, basename='predictions')

# urlpatterns = [
#     path('', include(router.urls)),
# ]



# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import (
#     PredictionViewSet,
#     UserGuessViewSet,
#     login_view,
#     logout_view,
#     csrf
# )

# router = DefaultRouter()
# router.register("predictions", PredictionViewSet, basename="predictions")
# router.register("user-guesses", UserGuessViewSet, basename="user-guesses")

# urlpatterns = [
#     path("csrf/", csrf),
#     path("login/", login_view),
#     path("logout/", logout_view),
#     path("", include(router.urls)),
# ]



from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PredictionViewSet,
    UserGuessViewSet,
    login_view,
    logout_view,
    csrf
)

router = DefaultRouter()
# Registering ViewSets
router.register(r"predictions", PredictionViewSet, basename="predictions")
router.register(r"user-guesses", UserGuessViewSet, basename="user-guesses")

urlpatterns = [
    # Static paths first
    path("csrf/", csrf, name="csrf"),
    path("login/", login_view, name="login"),
    path("logout/", logout_view, name="logout"),
    
    # Router paths last
    path("", include(router.urls)),
]