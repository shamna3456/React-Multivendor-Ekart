from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Category(models.Model):
    category_name=models.CharField(max_length=50)
    image=models.ImageField(upload_to='category',null=True)

class SubCategory(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    name = models.CharField(max_length=100,null=True)
    image=models.ImageField(upload_to='subCategory')


class Customer(models.Model):
    name=models.ForeignKey(User,on_delete=models.CASCADE)
    phone_num=models.CharField(max_length=10)
    image=models.ImageField(upload_to='user_image',blank=True)
    gender=models.CharField(max_length=30,default="male")
    address=models.CharField(max_length=100)
    pincode=models.CharField(max_length=10)
    landmark=models.CharField(max_length=50)
    district=models.CharField(max_length=20)


class Vendor(models.Model):
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    name=models.CharField(max_length=50,unique=True)
    phone_num=models.CharField(max_length=10,unique=True)
    gender=models.CharField(max_length=30)
    address=models.CharField(max_length=100)
    shop_name = models.CharField(max_length=100)
    product_name=models.CharField(max_length=30,default="none")
    place=models.CharField(max_length=50)
    district=models.CharField(max_length=20)
    gst=models.CharField(max_length=20)
    logo = models.ImageField(upload_to='vendor_logo',blank=True,null=True) 
    date=models.DateTimeField(auto_now_add=True)
    status=models.CharField(max_length=50,default="pending")   

class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, null=True)
    sub_category=models.ForeignKey(SubCategory,on_delete=models.CASCADE,null=True)
    Vendor=models.ForeignKey(Vendor,on_delete=models.CASCADE,null=True)
    brand=models.CharField(max_length=100,null=True)
    product_name=models.CharField(max_length=50)
    description=models.CharField(max_length=300,null=True)
    size=models.CharField(max_length=20,null=True)
    image1=models.ImageField(upload_to='product')
    image2=models.ImageField(upload_to='product' ,null=True,blank=True)
    price=models.DecimalField(max_digits=10,decimal_places=2)
    gender=models.CharField(max_length=20,blank=True,null=True)
    stock=models.PositiveIntegerField()

class VendorProductModel(models.Model):
    Vendor=models.ForeignKey(Vendor,on_delete=models.CASCADE,null=True)
    brand=models.CharField(max_length=100,null=True)
    product_name=models.CharField(max_length=50)
    description=models.CharField(max_length=300,null=True)
    size=models.CharField(max_length=20,null=True)
    image1=models.ImageField(upload_to='product')
    image2=models.ImageField(upload_to='product' ,null=True,blank=True)
    price=models.DecimalField(max_digits=10,decimal_places=2)
    gender=models.CharField(max_length=20,blank=True,null=True)
    stock=models.PositiveIntegerField() 

class CaroselModel(models.Model):
    image=models.ImageField(upload_to="carosel")
    decription=models.CharField(max_length=300,blank=True,null=True)

class CartModel(models.Model):
    product=models.ForeignKey(Product,on_delete=models.CASCADE)
    customer=models.ForeignKey(User,on_delete=models.CASCADE)
    quantity=models.PositiveIntegerField()
    status=models.CharField(max_length=50,default="in-cart")
    date=models.DateField(auto_now_add=True)

class OrderModel(models.Model):
    product=models.ForeignKey(CartModel,on_delete=models.CASCADE)
    user=models.ForeignKey(Customer,on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField() 
    payment=models.CharField(max_length=20,default="cash on delivery")
    status=models.CharField(max_length=20,default="order-placed")
    date=models.DateField(auto_now_add=True)
    delivery_date=models.CharField(max_length=50)

class WishList(models.Model):
    product=models.ForeignKey(Product,on_delete=models.CASCADE)
    date=models.DateField(auto_now_add=True)
    user=models.ForeignKey(Customer,on_delete=models.CASCADE)


class VendorOrder(models.Model):
    vendor_product=models.ForeignKey(VendorProductModel,on_delete=models.CASCADE)
    customer=models.ForeignKey(Customer,on_delete=models.CASCADE)
    payment=models.CharField(max_length=20,default="cash on delivery")
    status=models.CharField(max_length=20,default="order-placed")
    date=models.DateField(auto_now_add=True)
    delivery_date=models.CharField(max_length=50,null=True)