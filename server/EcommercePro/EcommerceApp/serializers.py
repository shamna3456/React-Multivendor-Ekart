from rest_framework import serializers
from .models import Category,SubCategory,Vendor,Product,Customer,CaroselModel,CartModel,OrderModel,WishList,VendorProductModel,VendorOrder
from django.contrib.auth.models import User



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["username","password","email","is_staff", "is_superuser"]
        extra_kwargs = {
            'password': {'write_only': True}  # Password can be sent (POST), but won't be shown back in the response (GET)
        }

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
        
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model=Category
        # fields="__all__"
        fields=['id','category_name','image']


class SubCategorySerializer(serializers.ModelSerializer):
    id=serializers.CharField(read_only=True)
    category=CategorySerializer(read_only=True)
    class Meta:
        model=SubCategory
        fields="__all__"



class VendorSerializer(serializers.ModelSerializer):
    user=UserSerializer(read_only=True)
    class Meta:
        model=Vendor
        fields="__all__"


class CustomerSerializer(serializers.ModelSerializer):
    name=UserSerializer(read_only=True)
    class Meta:
        fields="__all__"
        model=Customer


class ProductSerializer(serializers.ModelSerializer):
    sub_category=SubCategorySerializer(read_only=True)
    class Meta:
        fields="__all__"
        model=Product
        extra_kwargs = {
            "Vendor": {"write_only": True, "required": False}
        }

class CaroselSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True)
    class Meta:
        model=CaroselModel
        fields="__all__"


class CartSerializer(serializers.ModelSerializer):
    customer=UserSerializer(read_only=True)
    product=ProductSerializer(read_only=True)
    date=serializers.CharField(read_only=True)
    class Meta:
        model=CartModel
        fields="__all__"

class OrderSerializer(serializers.ModelSerializer):
    product=CartSerializer(read_only=True)
    user=CustomerSerializer(read_only=True)
    date=serializers.DateField(read_only=True)
    class Meta:
        model=OrderModel
        fields="__all__"

class WishlistSerializer(serializers.ModelSerializer):
    product=ProductSerializer(read_only=True)
    date=serializers.CharField(read_only=True)
    user=CustomerSerializer(read_only=True)
    class Meta:
        model=WishList
        fields="__all__"

class VendorProductSerializer(serializers.ModelSerializer):
    Vendor = VendorSerializer(read_only=True)
    class Meta:
        model=VendorProductModel
        fields="__all__"

class VendorViewSerializer(serializers.ModelSerializer):
    user=UserSerializer(read_only=True)
    class Meta:
        fields="__all__"
        model=Vendor
class VendorOrderSerializer(serializers.ModelSerializer):
    vendor=VendorProductSerializer(read_only=True)
    customer=CustomerSerializer(read_only=True)
    class Meta:
        fields="__all__"
        model=VendorOrder