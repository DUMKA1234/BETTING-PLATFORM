# from django.db import models

# class Prediction(models.Model):
#     match_date = models.DateField()
#     home_team = models.CharField(max_length=100)
#     away_team = models.CharField(max_length=100)
#     predicted_winner = models.CharField(max_length=100)
#     win_probability = models.DecimalField(max_digits=5, decimal_places=2)

#     def __str__(self):
#         return f"{self.home_team} vs {self.away_team} ({self.match_date})"


# 
from django.db import models
from django.contrib.auth.models import User

class Prediction(models.Model):
    match_date = models.DateField()
    home_team = models.CharField(max_length=100)
    away_team = models.CharField(max_length=100)
    # The winner suggested by your algorithm/expert
    predicted_winner = models.CharField(max_length=100)
    
    # ✅ FIX: Added null, blank, and default to prevent IntegrityErrors
    win_probability = models.FloatField(null=True, blank=True, default=0.0)

    class Meta:
        # Sort matches by date (Newest at the top)
        ordering = ['-match_date']

    def __str__(self):
        return f"{self.home_team} vs {self.away_team} ({self.match_date})"

class UserGuess(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="guesses")
    prediction = models.ForeignKey(Prediction, on_delete=models.CASCADE, related_name="user_guesses")
    guessed_winner = models.CharField(max_length=100)
    guessed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        # Prevents a user from guessing twice on the same match
        unique_together = ("user", "prediction")

    def __str__(self):
        return f"{self.user.username} -> {self.guessed_winner}"