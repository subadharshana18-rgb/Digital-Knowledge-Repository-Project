from django.db import models


class Student(models.Model):
    student_id = models.CharField(max_length=50, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)

    def __str__(self):
        return self.student_id


class Staff(models.Model):
    staff_id = models.CharField(max_length=50, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)

    def __str__(self):
        return self.staff_id


class Resource(models.Model):
    title = models.CharField(max_length=200)
    subject = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    pdf_file = models.FileField(upload_to='resources/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title