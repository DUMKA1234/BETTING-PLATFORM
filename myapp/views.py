# from rest_framework import viewsets, permissions
# from django.utils import timezone
# from datetime import timedelta
# from .models import Prediction
# from .serializers import PredictionSerializer

# class PredictionViewSet(viewsets.ReadOnlyModelViewSet):
#     serializer_class = PredictionSerializer
#     permission_classes = [permissions.AllowAny]

#     def get_queryset(self):
#         today = timezone.localdate()
#         yesterday = today - timedelta(days=1)
#         tomorrow = today + timedelta(days=1)

#         date_filter = self.request.query_params.get('date', 'today')

#         if date_filter == 'yesterday':
#             return Prediction.objects.filter(match_date=yesterday)

#         if date_filter == 'tomorrow':
#             return Prediction.objects.filter(match_date=tomorrow)

#         # default = today
#         return Prediction.objects.filter(match_date=today)






# from django.contrib.auth import authenticate, login, logout
# from django.http import JsonResponse
# from django.views.decorators.csrf import ensure_csrf_cookie

# from rest_framework import viewsets, permissions, status
# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import AllowAny, IsAuthenticated
# from rest_framework.response import Response

# from .models import Prediction, UserGuess
# from .serializers import PredictionSerializer, UserGuessSerializer


# # ----------------------
# # Predictions (read-only)
# # ----------------------
# class PredictionViewSet(viewsets.ReadOnlyModelViewSet):
#     serializer_class = PredictionSerializer
#     permission_classes = [permissions.AllowAny]

#     def get_queryset(self):
#         from django.utils import timezone
#         from datetime import timedelta

#         today = timezone.localdate()
#         date_filter = self.request.query_params.get("date", "today")

#         if date_filter == "yesterday":
#             return Prediction.objects.filter(match_date=today - timedelta(days=1))
#         elif date_filter == "tomorrow":
#             return Prediction.objects.filter(match_date=today + timedelta(days=1))
#         return Prediction.objects.filter(match_date=today)


# # ----------------------
# # User guesses (requires login)
# # ----------------------
# class UserGuessViewSet(viewsets.ModelViewSet):
#     serializer_class = UserGuessSerializer
#     permission_classes = [IsAuthenticated]

#     def get_queryset(self):
#         return UserGuess.objects.filter(user=self.request.user)

#     def perform_create(self, serializer):
#         serializer.save(user=self.request.user)


# # ----------------------
# # Login endpoint
# # ----------------------
# @api_view(["POST"])
# @permission_classes([AllowAny])
# def login_view(request):
#     username = request.data.get("username")
#     password = request.data.get("password")

#     if not username or not password:
#         return Response(
#             {"detail": "Username and password required"},
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     user = authenticate(username=username, password=password)

#     if user is None:
#         return Response(
#             {"detail": "Invalid credentials"},
#             status=status.HTTP_401_UNAUTHORIZED
#         )

#     login(request, user)  # session login
#     return Response({"detail": "Login successful"}, status=status.HTTP_200_OK)


# # ----------------------
# # Logout endpoint
# # ----------------------
# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def logout_view(request):
#     logout(request)
#     return Response(
#         {"detail": "Logout successful"},
#         status=status.HTTP_200_OK
#     )


# # ----------------------
# # CSRF endpoint
# # ----------------------
# @ensure_csrf_cookie
# def csrf(request):
#     return JsonResponse({"detail": "CSRF cookie set"})



from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils.decorators import method_decorator
from django.utils import timezone
from datetime import timedelta

from rest_framework import viewsets, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.authentication import SessionAuthentication, BasicAuthentication

from .models import Prediction, UserGuess
from .serializers import PredictionSerializer, UserGuessSerializer

# ---------------------------------------------------------
# 1. Predictions ViewSet (Public Access)
# ---------------------------------------------------------
class PredictionViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Handles listing matches for Yesterday, Today, and Tomorrow.
    URL: /api/predictions/?date=today
    """
    serializer_class = PredictionSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        today = timezone.localdate()
        date_filter = self.request.query_params.get("date", "today")

        if date_filter == "yesterday":
            return Prediction.objects.filter(match_date=today - timedelta(days=1))
        elif date_filter == "tomorrow":
            return Prediction.objects.filter(match_date=today + timedelta(days=1))
        
        # Default to today
        return Prediction.objects.filter(match_date=today)


# ---------------------------------------------------------
# 2. User Guess ViewSet (Protected Access)
# ---------------------------------------------------------
class UserGuessViewSet(viewsets.ModelViewSet):
    """
    Handles submitting and retrieving user guesses.
    Requires Session Authentication and CSRF Token.
    """
    serializer_class = UserGuessSerializer
    permission_classes = [IsAuthenticated]
    # These classes ensure Django looks for the session cookie and CSRF header
    authentication_classes = [SessionAuthentication, BasicAuthentication]

    def get_queryset(self):
        # Only return guesses belonging to the logged-in user
        return UserGuess.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically associate the guess with the logged-in user
        serializer.save(user=self.request.user)


# ---------------------------------------------------------
# 3. Authentication Views
# ---------------------------------------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def login_view(request):
    """
    Standard Login that establishes a session.
    """
    username = request.data.get("username")
    password = request.data.get("password")
    
    user = authenticate(username=username, password=password)
    
    if user is not None:
        login(request, user)  # Creates the sessionid cookie
        return Response({"detail": "Login successful"}, status=status.HTTP_200_OK)
    
    return Response(
        {"detail": "Invalid username or password"}, 
        status=status.HTTP_401_UNAUTHORIZED
    )

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """
    Clears the user session.
    """
    logout(request)
    return Response({"detail": "Logout successful"}, status=status.HTTP_200_OK)


# ---------------------------------------------------------
# 4. CSRF Token Initialization
# ---------------------------------------------------------

@ensure_csrf_cookie
def csrf(request):
    """
    Ensures the 'csrftoken' cookie is sent to the React frontend.
    """
    from django.middleware.csrf import get_token
    get_token(request)  # Force generation of token
    return JsonResponse({"detail": "CSRF cookie set"})