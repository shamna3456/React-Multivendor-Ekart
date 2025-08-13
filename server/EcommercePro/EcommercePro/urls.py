"""ekartProject URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path,include
from EcommerceApp import views
from rest_framework.authtoken import views as authview
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter

router=DefaultRouter()
router.register('user',views.UserView,basename='user_crud')
router.register('category',views.CategoryView,basename='category_crud')
router.register('carosel',views.CarosalView,basename='carosel_crud')
router.register('subcategory',views.SubcategoryView,basename='sub_crud')
router.register('product',views.ProductView,basename='product_crud')
router.register('customer',views.CustomerView,basename='customer_crud')
router.register('cart',views.CartView,basename='cart_crud')
router.register('place',views.OrderView,basename='order_crud')
router.register('wish',views.WishlistView,basename='wish_crud')
router.register('vendor',views.VendorView,basename='vendor_crud')
router.register('vendor_product',views.VendorProductView,basename='vendorProduct_crud')
router.register('search_product',views.ProductSearchView,basename='searchProduct_crud')
router.register("venpro",views.VendorShop,basename="second")
router.register("venorder",views.VendorOrderView,basename="vendor_order")
router.register("admOrder",views.AdminviewOrder,basename="admin_order")




urlpatterns = [
    path('admin/', admin.site.urls),
    path('token',authview.obtain_auth_token),
    path('',include(router.urls))
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

