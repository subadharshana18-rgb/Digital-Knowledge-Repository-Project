from django.urls import path
from . import views

urlpatterns = [
        path(
        "student/signup/",
        views.student_signup_page,
        name="student-signup-page"
    ),
        path(
        "staff/signup/",
        views.staff_signup_page,
        name="staff-signup-page"
    ),

    path(
        "api/staff-signup/",
        views.staff_signup,
        name="staff-signup-api"
    ),

    path(
        "api/student-signup/",
        views.student_signup,
        name="student-signup-api"
    ),

    # Website pages
    path("", views.home, name="home"),

    path(
        "staff/",
        views.staff_login_page,
        name="staff-page"
    ),

    path(
        "student/",
        views.student_login_page,
        name="student-page"
    ),

    path(
        "staff-dashboard/",
        views.staff_dashboard,
        name="staff-dashboard"
    ),

    path(
        "student-dashboard/",
        views.student_dashboard,
        name="student-dashboard"
    ),

    # Backend APIs
    path(
        "api/staff-login/",
        views.staff_login,
        name="staff-login-api"
    ),

    path(
        "api/student-login/",
        views.student_login,
        name="student-login-api"
    ),

    # Resource APIs
    path(
        "api/resources/upload/",
        views.upload_resource,
        name="upload-resource"
    ),

    path(
        "api/resources/list/",
        views.list_resources,
        name="list-resources"
    ),

    path(
        "api/resources/delete/<int:resource_id>/",
        views.delete_resource,
        name="delete-resource"
    ),

    path(
        "api/resources/edit/<int:resource_id>/",
        views.edit_resource,
        name="edit-resource"
    ),

]