import json

from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Staff, Student
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_GET, require_POST
from django.core.files.storage import default_storage
from .models import Resource

# ==========================================
# RESOURCE UPLOAD API
# ==========================================

@csrf_exempt
@require_POST
def upload_resource(request):
    title = request.POST.get("title", "").strip()
    subject = request.POST.get("subject", "").strip()
    category = request.POST.get("category", "").strip()
    pdf_file = request.FILES.get("pdf_file")

    if not title or not subject or not category:
        return JsonResponse({
            "success": False,
            "message": "Title, subject, and category are required."
        }, status=400)

    if not pdf_file:
        return JsonResponse({
            "success": False,
            "message": "No PDF file uploaded."
        }, status=400)

    if pdf_file.content_type != "application/pdf":
        return JsonResponse({
            "success": False,
            "message": "Only PDF files are allowed."
        }, status=400)

    resource = Resource.objects.create(
        title=title,
        subject=subject,
        category=category,
        pdf_file=pdf_file
    )

    return JsonResponse({
        "success": True,
        "message": "PDF uploaded successfully.",
        "resource": {
            "id": resource.id,
            "title": resource.title,
            "subject": resource.subject,
            "category": resource.category,
            "url": resource.pdf_file.url
        }
    })


# ==========================================
# RESOURCE LIST API
# ==========================================

@require_GET
def list_resources(request):
    resources = Resource.objects.all().order_by("-uploaded_at")

    data = [
        {
            "id": r.id,
            "title": r.title,
            "subject": r.subject,
            "category": r.category,
            "url": r.pdf_file.url
        }
        for r in resources
    ]

    return JsonResponse({"success": True, "resources": data})


# ==========================================
# RESOURCE DELETE API
# ==========================================

@csrf_exempt
@require_POST
def delete_resource(request, resource_id):
    try:
        resource = Resource.objects.get(id=resource_id)
    except Resource.DoesNotExist:
        return JsonResponse({
            "success": False,
            "message": "Resource not found."
        }, status=404)

    if resource.pdf_file:
        default_storage.delete(resource.pdf_file.name)
    resource.delete()

    return JsonResponse({"success": True, "message": "Resource deleted."})


# ==========================================
# RESOURCE EDIT API
# ==========================================

@csrf_exempt
@require_POST
def edit_resource(request, resource_id):
    try:
        resource = Resource.objects.get(id=resource_id)
    except Resource.DoesNotExist:
        return JsonResponse({
            "success": False,
            "message": "Resource not found."
        }, status=404)

    new_title = request.POST.get("title", "").strip()
    if not new_title:
        return JsonResponse({
            "success": False,
            "message": "Title cannot be empty."
        }, status=400)

    resource.title = new_title
    resource.save()

    return JsonResponse({"success": True, "message": "Resource updated."})


# ==========================================
# HOME PAGE
# ==========================================

# ==========================================
# HOME PAGE
# ==========================================

def home(request):
    return render(request, "index.html")


# ==========================================
# STAFF LOGIN API
# ==========================================

@csrf_exempt
def staff_login(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Email and password are required."
            }, status=400)

        try:
            staff = Staff.objects.get(
                email=email,
                password=password
            )

        except Staff.DoesNotExist:
            return JsonResponse({
                "success": False,
                "message": "Invalid email or password."
            }, status=401)

        return JsonResponse({
            "success": True,
            "message": "Staff login successful.",
            "staff": {
                "id": staff.id,
                "staff_id": staff.staff_id,
                "name": staff.staff_id,
                "email": staff.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)


# ==========================================
# STUDENT LOGIN API
# ==========================================

@csrf_exempt
def student_login(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Email and password are required."
            }, status=400)

        try:
            student = Student.objects.get(
                email=email,
                password=password
            )

        except Student.DoesNotExist:
            return JsonResponse({
                "success": False,
                "message": "Invalid email or password."
            }, status=401)

        return JsonResponse({
            "success": True,
            "message": "Student login successful.",
            "student": {
                "id": student.id,
                "student_id": student.student_id,
                "name": student.student_id,
                "email": student.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)

        # ==========================================
# WEBSITE PAGES
# ==========================================

def home(request):
    return render(request, "index.html")


def staff_login_page(request):
    return render(request, "staff-login.html")


def student_login_page(request):
    return render(request, "student-login.html")


def staff_dashboard(request):
    return render(request, "staff-dashboard.html")


def student_dashboard(request):
    return render(request, "student-dashboard.html")

# ==========================================
# STUDENT SIGNUP PAGE
# ==========================================

def student_signup_page(request):
    return render(request, "student-signup.html")


# ==========================================
# STUDENT SIGNUP API
# ==========================================

@csrf_exempt
def student_signup(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        student_id = data.get("student_id", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not student_id or not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Student ID, email, and password are required."
            }, status=400)

        if Student.objects.filter(email=email).exists():
            return JsonResponse({
                "success": False,
                "message": "An account with this email already exists."
            }, status=409)

        if Student.objects.filter(student_id=student_id).exists():
            return JsonResponse({
                "success": False,
                "message": "This Student ID is already registered."
            }, status=409)

        student = Student.objects.create(
            student_id=student_id,
            email=email,
            password=password
        )

        return JsonResponse({
            "success": True,
            "message": "Account created successfully.",
            "student": {
                "id": student.id,
                "student_id": student.student_id,
                "email": student.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)

    # ==========================================
# STAFF SIGNUP PAGE
# ==========================================

def staff_signup_page(request):
    return render(request, "staff-signup.html")


# ==========================================
# STAFF SIGNUP API
# ==========================================

@csrf_exempt
def staff_signup(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        staff_id = data.get("staff_id", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not staff_id or not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Staff ID, email, and password are required."
            }, status=400)

        if Staff.objects.filter(email=email).exists():
            return JsonResponse({
                "success": False,
                "message": "An account with this email already exists."
            }, status=409)

        if Staff.objects.filter(staff_id=staff_id).exists():
            return JsonResponse({
                "success": False,
                "message": "This Staff ID is already registered."
            }, status=409)

        staff = Staff.objects.create(
            staff_id=staff_id,
            email=email,
            password=password
        )

        return JsonResponse({
            "success": True,
            "message": "Account created successfully.",
            "staff": {
                "id": staff.id,
                "staff_id": staff.staff_id,
                "email": staff.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)

    # ==========================================
# STAFF SIGNUP PAGE
# ==========================================

def staff_signup_page(request):
    return render(request, "staff-signup.html")


# ==========================================
# STAFF SIGNUP API
# ==========================================

@csrf_exempt
def staff_signup(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        staff_id = data.get("staff_id", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not staff_id or not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Staff ID, email, and password are required."
            }, status=400)

        if Staff.objects.filter(email=email).exists():
            return JsonResponse({
                "success": False,
                "message": "An account with this email already exists."
            }, status=409)

        if Staff.objects.filter(staff_id=staff_id).exists():
            return JsonResponse({
                "success": False,
                "message": "This Staff ID is already registered."
            }, status=409)

        staff = Staff.objects.create(
            staff_id=staff_id,
            email=email,
            password=password
        )

        return JsonResponse({
            "success": True,
            "message": "Account created successfully.",
            "staff": {
                "id": staff.id,
                "staff_id": staff.staff_id,
                "email": staff.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)


    # ==========================================
# STAFF SIGNUP PAGE
# ==========================================

def staff_signup_page(request):
    return render(request, "staff-signup.html")


# ==========================================
# STAFF SIGNUP API
# ==========================================

@csrf_exempt
def staff_signup(request):

    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST requests are allowed."
        }, status=405)

    try:
        data = json.loads(request.body)

        staff_id = data.get("staff_id", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not staff_id or not email or not password:
            return JsonResponse({
                "success": False,
                "message": "Staff ID, email, and password are required."
            }, status=400)

        if Staff.objects.filter(email=email).exists():
            return JsonResponse({
                "success": False,
                "message": "An account with this email already exists."
            }, status=409)

        if Staff.objects.filter(staff_id=staff_id).exists():
            return JsonResponse({
                "success": False,
                "message": "This Staff ID is already registered."
            }, status=409)

        staff = Staff.objects.create(
            staff_id=staff_id,
            email=email,
            password=password
        )

        return JsonResponse({
            "success": True,
            "message": "Account created successfully.",
            "staff": {
                "id": staff.id,
                "staff_id": staff.staff_id,
                "email": staff.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data."
        }, status=400)