# from rest_framework import serializers
# from .models import Prediction

# class PredictionSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Prediction
#         fields = '__all__'
# # 



# myapp/serializers.py
from rest_framework import serializers
from .models import Prediction, UserGuess

class PredictionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Prediction
        fields = "__all__"

class UserGuessSerializer(serializers.ModelSerializer):
    # We add this to show match details instead of just the ID when GETing guesses
    prediction_details = PredictionSerializer(source='prediction', read_only=True)

    class Meta:
        model = UserGuess
        fields = ["id", "user", "prediction", "prediction_details", "guessed_winner", "guessed_at"]
        
        # CRITICAL: This allows the backend to set the user automatically 
        # without requiring it in the Axios POST body.
        read_only_fields = ["user", "guessed_at"]
