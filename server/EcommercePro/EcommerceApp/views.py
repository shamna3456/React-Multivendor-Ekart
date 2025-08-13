from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from .models import Category,SubCategory,Vendor,Product,Customer,CaroselModel,CartModel,OrderModel,WishList,VendorProductModel,VendorOrder
from .serializers import CategorySerializer,SubCategorySerializer,VendorSerializer,CustomerSerializer,ProductSerializer,CaroselSerializer,UserSerializer,CartSerializer,OrderSerializer,WishlistSerializer,VendorProductSerializer,VendorOrderSerializer
from rest_framework.decorators import action
from django.contrib.auth.models import User
from rest_framework import authentication,permissions
from django.contrib.auth.models import User
from rest_framework import status
from django.core.mail import send_mail,settings
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.viewsets import ViewSet
from rest_framework import filters
from django.db.models import Q

from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication

class UserView(ModelViewSet):
    serializer_class = UserSerializer
    queryset = User.objects.all()
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            User.objects.create_user(**serializer.validated_data)
            return Response(data=serializer.data)
        return Response(data=serializer.errors)

    def list(self, request, *args, **kwargs):
        # Return current user data
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)


        
        
class CategoryView(ModelViewSet):
    serializer_class=CategorySerializer
    queryset=Category.objects.all()
    @action(methods=['POST'],detail=True)
    def add_subcategory(self,request,*args, **kwargs):
        category=Category.objects.get(id=kwargs.get('pk'))
        serializer=SubCategorySerializer(data=request.data)
        
        if serializer.is_valid():
            SubCategory.objects.create(**serializer.validated_data,category=category)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)

class SubcategoryView(ModelViewSet):
    serializer_class=SubCategorySerializer
    queryset=SubCategory.objects.all()
    @action(methods=["POST"],detail=True)
    def add_products(self,request,*args, **kwargs):
        SubCate=SubCategory.objects.get(id=kwargs.get("pk"))
        serializer=ProductSerializer(data=request.data)
        if serializer.is_valid():
            Product.objects.create(**serializer.validated_data,sub_category=SubCate,category=SubCate.category)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
        
class CarosalView(ModelViewSet):
    serializer_class=CaroselSerializer
    queryset=CaroselModel.objects.all()

class ProductView(ModelViewSet):
    serializer_class=ProductSerializer
    queryset=Product.objects.all()

        
    @action(methods=["POST"],detail=True,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    def add_to_cart(self,request,*args, **kwargs):
        prod=Product.objects.get(id=kwargs.get("pk"))
        serializer=CartSerializer(data=request.data)
        user=request.user
        # print(user)
        if serializer.is_valid():
            items=CartModel.objects.filter(customer=user,product=prod,status="in-cart")
            if items:
                item_obj=items[0]
                item_obj.quantity+=int(serializer.validated_data.get("quantity"))
                item_obj.save()
                prod.stock-=int(serializer.validated_data.get("quantity"))
                prod.save()
                return Response({"data":serializer.data, "product_name": prod.product_name,"stock":prod.stock})
            else:
                CartModel.objects.create(customer=user,product=prod,**serializer.validated_data)
                prod.stock-=int(serializer.validated_data.get("quantity"))
                prod.save()
                return Response({"data":serializer.data, "product_name": prod.product_name,"stock":prod.stock})
               
        else:
            return Response(data=serializer.errors)
    @action(methods=["POST"],detail=True,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    def add_to_wishlist(self,request,*args, **kwargs):
        product=Product.objects.get(id=kwargs.get("pk"))
        customer=Customer.objects.get(name=request.user)
        check=WishList.objects.filter(product=product,user=customer)
        if check.exists():
            return Response({"msg":"Product already in Whichlist"},status=status.HTTP_202_ACCEPTED)
        
        wish=WishList.objects.create(product=product,user=customer)
        serializer=WishlistSerializer(wish)
        return Response(data=serializer.data)
    @action(methods=["GET"], detail=True, authentication_classes=[authentication.TokenAuthentication], permission_classes=[permissions.IsAuthenticated])
    def is_in_wishlist(self, request, *args, **kwargs):
        product = Product.objects.get(id=kwargs.get("pk"))
        customer = Customer.objects.get(name=request.user)
        exists = WishList.objects.filter(product=product, user=customer).exists()
        return Response({"in_wishlist": exists})
       

class CustomerView(ModelViewSet):
    serializer_class=CustomerSerializer
    queryset=Customer.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    def create(self, request, *args, **kwargs):
        user=request.user
        serializer=CustomerSerializer(data=request.data)
        # print(request.data)
        if serializer.is_valid():
            Customer.objects.create(name=user,**serializer.validated_data)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
    def update(self, request, *args, **kwargs):
        try:
            cust = Customer.objects.get(pk=kwargs["pk"])
        except Customer.DoesNotExist:
            return Response({"error": "Customer not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = CustomerSerializer(cust, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    @action(detail=False, methods=["GET"])
    def myprofile(self, request):
        try:
            cust = Customer.objects.get(name=request.user)
            serializer = CustomerSerializer(cust)
            return Response(serializer.data)
        except Customer.DoesNotExist:
            return Response({"error": "Customer not found"}, status=404)

class CartView(ModelViewSet):
    serializer_class=CartSerializer
    queryset=CartModel
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def list(self,request,*args, **kwargs):
        # print(request.user)
        cart=CartModel.objects.filter(customer=request.user,status="in-cart")
        
        serializer=CartSerializer(cart,many=True)
        return Response(data=serializer.data)
    
    @action(detail=False, methods=["GET"])
    def count(self, request):
        user = request.user
        count = CartModel.objects.filter(customer=user,status="in-cart").count()
        return Response({"count": count})
    

    def update(self, request, *args, **kwargs):
      try:
        cart_item = CartModel.objects.get(id=kwargs.get("pk"))
        new_qty = int(request.data.get("quantity"))
        original_qty = cart_item.quantity
        product = cart_item.product

        # Calculate the change in quantity
        change = new_qty - original_qty

        # Check stock limits
        if change > 0 and product.stock < change:
            return Response({"error": "Not enough stock available"}, status=400)

        # Update stock
        product.stock -= change  # subtract when incrementing cart
        product.save()

        # Save new cart quantity
        cart_item.quantity = new_qty
        cart_item.save()

        return Response({"message": "Cart and stock updated"}, status=200)

      except Exception as e:
        return Response({"error": str(e)}, status=500)

    # @action(methods=["POST"],detail=True,authentication_classes=[authentication.TokenAuthentication],permission_classes=[permissions.IsAuthenticated])
    # def place_order(self, request, *args, **kwargs):
    #     cart=Cart

class OrderView(ModelViewSet):
    serializer_class = OrderSerializer
    queryset = OrderModel.objects.all()
    authentication_classes = [authentication.TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def list(self,request,*args, **kwargs):
        
        customer = Customer.objects.get(name=request.user)
        print(customer)
        order=OrderModel.objects.filter(user=customer,status="order-placed")
        
        serializer=OrderSerializer(order,many=True)
        return Response(data=serializer.data)

    def create(self, request, *args, **kwargs):
        try:
            user = request.user
            customer = Customer.objects.get(name=user)
            delivery_date = request.data.get("delivery_date")

            cart_items = CartModel.objects.filter(customer=user, status="in-cart")

            if not cart_items.exists():
                return Response({"error": "No cart items to place order"}, status=400)

            ordered_products = []  # To collect product names

            for item in cart_items:
                # Create order
                OrderModel.objects.create(
                    product=item,
                    user=customer,
                    quantity=item.quantity,
                    delivery_date=delivery_date
                )
                # Add product details to email list
                ordered_products.append(f"{item.product.product_name} (x{item.quantity})")

                # ✅ Update cart status
                item.status = "order-placed"
                item.save()

            # Compose email message after placing all orders
            product_list = "\n".join(ordered_products)
            message_body = f"""Your order has been placed successfully!

🛍 Products Ordered:
{product_list}

📦 Delivery expected within 5 days.
Thank you for shopping with SNAPNOW!"""

            cust_email = customer.name.email  # Assuming `name` is a FK to `User`
            send_mail(
                subject="SNAPNOW - Order Confirmation",
                message=message_body,
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[cust_email],
                fail_silently=False
            )

            return Response({"message": "Order placed successfully"}, status=status.HTTP_201_CREATED)

        except Exception as e:
            return Response({"error": str(e)}, status=400)
    
class WishlistView(ModelViewSet):
    serializer_class=WishlistSerializer
    queryset=WishList.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def list(self, request, *args, **kwargs):
        cust=Customer.objects.get(name=request.user)
        wish=WishList.objects.filter(user=cust)
        serializer=WishlistSerializer(wish,many=True)
        return Response(data=serializer.data)
    
    @action(methods=["GET"], detail=False, authentication_classes=[authentication.TokenAuthentication], permission_classes=[permissions.IsAuthenticated])
    def count_list(self, request):
        try:
            cust = Customer.objects.get(name=request.user)
        except Customer.DoesNotExist:
            return Response({"count": 0})

        count = WishList.objects.filter(user=cust).count()  
        return Response({"count": count})


class VendorView(ModelViewSet):
    serializer_class=VendorSerializer
    queryset=Vendor.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated] 
    parser_classes = [MultiPartParser, FormParser] 

    def create(self, request, *args, **kwargs):
        user=request.user
        serializer=VendorSerializer(data=request.data)
        if serializer.is_valid():
            Vendor.objects.create(user=user,**serializer.validated_data)
            return Response(data=serializer.data) 
        else:
            return Response(data=serializer.errors)

    def list(self, request, *args, **kwargs):
        user = request.user

        if user.is_superuser:
            # Admin can view all vendors
            queryset = Vendor.objects.all()
        elif user.is_staff:
            # Vendor can only view their own
            queryset = Vendor.objects.filter(user=user)
        else:
            # Optional: prevent customers from accessing
            return Response({"detail": "You are not authorized to view this."}, status=403)

        serializer = VendorSerializer(queryset, many=True)
        return Response(serializer.data)
    @action(detail=True, methods=["PATCH"])
    def update_status(self, request, pk=None):
        vendor = self.get_object()
        status = request.data.get("status")
        if status in ["approved", "rejected"]:
            vendor.status = status
            vendor.save()
            return Response({"message": f"Vendor status updated to {status}"})
        return Response({"error": "Invalid status"}, status=400)

class VendorProductView(ModelViewSet):
    serializer_class=VendorProductSerializer
    queryset=VendorProductModel.objects.all()
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser] 


    def create(self, request, *args, **kwargs):
        user = request.user
        try:
            vendor = Vendor.objects.get(user=user, status="approved")
        except Vendor.DoesNotExist:
            return Response({"error": "You are not an approved vendor."}, status=403)

        serializer = VendorProductSerializer(data=request.data)
        if serializer.is_valid():
            # Save product
            product = VendorProductModel.objects.create(Vendor=vendor, **serializer.validated_data)
            response_serializer = VendorProductSerializer(product)
            return Response(response_serializer.data, status=201)
        else:
            return Response(serializer.errors, status=400)
    def list(self, request, *args, **kwargs):
        vndor=Vendor.objects.get(user=request.user)
        pro=VendorProductModel.objects.filter(Vendor=vndor)
        serializer=VendorProductSerializer(pro,many=True)
        return Response(data=serializer.data)


class ProductSearchView(ViewSet):
    def list(self, request):
        query = request.GET.get('q', '')
        products = Product.objects.filter(
            Q(product_name__icontains=query) |
            Q(description__icontains=query) |
            Q(category__category_name__icontains=query) |
            Q(sub_category__name__icontains=query)
        )
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

class VendorShop(ModelViewSet):
    queryset = VendorProductModel.objects.all()
    serializer_class = VendorProductSerializer

class VendorOrderView(ModelViewSet):
    serializer_class = VendorOrderSerializer
    queryset = VendorOrder.objects.all()

    def create(self, request, *args, **kwargs):
        user = request.user

        try:
            customer = Customer.objects.get(name=user)
        except Customer.DoesNotExist:
            return Response({'error': 'Customer not found'}, status=status.HTTP_404_NOT_FOUND)

        vendor_product_id = request.data.get("vendor_product")
        try:
            vendor_product = VendorProductModel.objects.get(id=vendor_product_id)
        except VendorProductModel.DoesNotExist:
            return Response({'error': 'Vendor product not found'}, status=status.HTTP_404_NOT_FOUND)

        order = VendorOrder.objects.create(
            vendor_product=vendor_product,
            customer=customer,
            payment=request.data.get("payment", "cash on delivery"),
            status="order-placed"
        )
        serializer = self.get_serializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class AdminviewOrder(ModelViewSet):
    serializer_class = OrderSerializer
    queryset = OrderModel.objects.all()

