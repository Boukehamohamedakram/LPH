from rest_framework.views import APIView
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from django.core.mail import send_mail
from django.conf import settings

import requests

import logging

logger = logging.getLogger(__name__)


class ContactView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        data = request.data

        nom       = data.get("nom", "").strip()
        email     = data.get("email", "").strip()
        telephone = data.get("telephone", "").strip()
        sujet     = data.get("sujet", "").strip()
        message   = data.get("message", "").strip()

        if not all([nom, email, sujet, message]):
            return Response(
                {"detail": "Champs obligatoires manquants."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        corps = (
            f"Nom       : {nom}\n"
            f"Email     : {email}\n"
            f"Téléphone : {telephone or '—'}\n"
            f"Sujet     : {sujet}\n"
            f"\n"
            f"Message :\n{message}"
        )

        try:
            send_mail(
                subject=f"[Contact] {sujet}",
                message=corps,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.CONTACT_EMAIL],
                fail_silently=False,
            )
            logger.info(f"Message de contact reçu de {email}")
            return Response({"statut": "ok"}, status=status.HTTP_200_OK)

        except Exception as e:
            logger.error(f"Erreur envoi mail contact : {e}")
            return Response(
                {"detail": "Erreur lors de l'envoi du message."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )


class NewsletterSubscribeView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        email = request.data.get("email", "").strip()

        if not email:
            return Response(
                {"detail": "Adresse email manquante."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            res = requests.post(
                f"https://api.mailjet.com/v3/REST/contactslist/{settings.MAILJET_LIST_ID}/managecontact",
                auth=(settings.MAILJET_API_KEY, settings.MAILJET_SECRET_KEY),
                json={
                    "Email": email,
                    "Action": "addnoforce",  # si déjà inscrit et désinscrit, on ne force pas la réinscription
                },
            )

            if res.status_code != 201:
                logger.error(f"Mailjet error {res.status_code}: {res.text}")
                return Response(
                    {"detail": "Erreur lors de l'inscription."},
                    status=status.HTTP_502_BAD_GATEWAY,
                )

            logger.info(f"Newsletter : {email} inscrit")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)

        except Exception as e:
            logger.error(f"Erreur newsletter : {e}")
            return Response(
                {"detail": "Erreur serveur."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )