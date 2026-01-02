from django.core.management.base import BaseCommand
from myapp.models import Prediction
from datetime import date, timedelta

class Command(BaseCommand):
    help = 'Populate predictions for multiple days'

    def handle(self, *args, **options):
        days_before = 3
        days_after = 3
        today = date.today()

        for i in range(-days_before, days_after + 1):
            match_day = today + timedelta(days=i)
            if not Prediction.objects.filter(match_date=match_day).exists():
                Prediction.objects.create(
                    match_date=match_day,
                    home_team=f"Team {chr(65 + i % 26)}",
                    away_team=f"Team {chr(90 - i % 26)}",
                    predicted_winner=f"Team {chr(65 + i % 26)}",
                    win_probability=0.5 + (i % 2) * 0.25
                )

        self.stdout.write(self.style.SUCCESS('Predictions populated successfully!'))
