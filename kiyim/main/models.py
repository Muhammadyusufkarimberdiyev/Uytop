
from django.db import models


class User(models.Model):
    full_name = models.CharField(max_length=150, blank=False)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name


class PropertyType(models.Model):
    name = models.CharField(max_length=50, blank=False)
    description = models.TextField(max_length=200, blank=True)

    def __str__(self):
        return self.name


class Properties(models.Model):
    owner_id = models.ForeignKey(User, on_delete=models.CASCADE)
    property_type_id = models.ForeignKey(PropertyType, on_delete=models.CASCADE)

    title = models.CharField(max_length=200, blank=False)
    description = models.TextField(max_length=1000, blank=True)

    LISTING_TYPE = [
        ('Rent', 'Ijara'),
        ('Sale', 'Sotuv'),
    ]

    listing_type = models.CharField(
        max_length=10,
        choices=LISTING_TYPE
    )

    price = models.DecimalField(max_digits=12, decimal_places=2)
    city = models.CharField(max_length=100, blank=False)
    district = models.CharField(max_length=100, blank=False)
    address = models.CharField(max_length=255, blank=False)

    area = models.DecimalField(max_digits=10, decimal_places=2)
    rooms = models.IntegerField(default=1)
    bedrooms = models.IntegerField(default=1)
    bathrooms = models.IntegerField(default=1)
    floor = models.IntegerField(default=1)
    total_floors = models.IntegerField(default=1)

    STATUS = [
        ('Pending', 'Kutilmoqda'),
        ('Approved', 'Tasdiqlangan'),
        ('Rejected', 'Rad etilgan'),
    ]

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default='Pending'
    )

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Property_images(models.Model):
    property_id = models.ForeignKey(
        Properties,
        on_delete=models.CASCADE
    )

    image_url = models.CharField(max_length=1000, blank=True)
    is_main = models.BooleanField(default=False)

    def __str__(self):
        return self.property_id.title


class Amenities(models.Model):
    name = models.CharField(max_length=100, blank=False)

    def __str__(self):
        return self.name


class Property_amenities(models.Model):
    property_id = models.ForeignKey(
        Properties,
        on_delete=models.CASCADE
    )

    amenity_id = models.ForeignKey(
        Amenities,
        on_delete=models.CASCADE
    )


class Favorites(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    property_id = models.ForeignKey(
        Properties,
        on_delete=models.CASCADE
    )

    created_at = models.DateTimeField(auto_now_add=True)


class Messages(models.Model):
    sender_id = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='sent_messages'
    )

    receiver_id = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='received_messages'
    )

    property_id = models.ForeignKey(
        Properties,
        on_delete=models.CASCADE
    )

    message = models.TextField(max_length=1000)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)


class Reviews(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    property_id = models.ForeignKey(
        Properties,
        on_delete=models.CASCADE
    )

    rating = models.IntegerField(default=5)
    comment = models.TextField(max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
