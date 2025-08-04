$(document).ready(function () {
  // Banner Slider
  $('.banner-slider').slick({
    dots: false,
    arrows: true,
     prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="bi bi-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="bi bi-chevron-right"></i></button>',
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    fade: true,
    speed: 500,
    cssEase: 'linear'
  });

  // Category Card Slider
  $('.card-slider').slick({
    dots: false,
    arrows: true,
    prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="bi bi-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="bi bi-chevron-right"></i></button>',
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          dots: true,
    arrows: false
        }
      }
    ]
  });

  // Best Seller Slider
  $('.slider-best').slick({
    dots: false,
    arrows: true,
    prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="bi bi-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="bi bi-chevron-right"></i></button>',
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 300,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
             dots: true,
    arrows: false
        }
      }
    ]
  });

  // Testimonial Slider
  $('.testi-sec-silder').slick({
    dots: false,
    arrows: true,
    prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="bi bi-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="bi bi-chevron-right"></i></button>',
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
           dots: true,
    arrows: false
        }
      }
    ]
  });

  // Product Details Gallery
  $('.product-gallery').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    loap:true,
    asNavFor: '.slider-nav'
  });
  $('.slider-nav').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.product-gallery',
    focusOnSelect: true
  });
$(document).ready(function () {
  const visibleQtyInput = $('.quantity-box input[name="quantity"]');
  const hiddenQtyInput = $('#product-quantity');
  const variantSelect = $('#variant-selector');
  const variantHiddenInput = $('#product-variant-id');

  // Initial sync on load
  hiddenQtyInput.val(visibleQtyInput.val());

  // + / - buttons update visible and hidden quantity
  $('.qty-plus').click(function () {
    let current = parseInt(visibleQtyInput.val()) || 1;
    visibleQtyInput.val(current + 1).trigger('change');
  });

  $('.qty-minus').click(function () {
    let current = parseInt(visibleQtyInput.val()) || 1;
    if (current > 1) {
      visibleQtyInput.val(current - 1).trigger('change');
    }
  });

  // Sync changes in visible input to hidden input
  visibleQtyInput.on('input change', function () {
    hiddenQtyInput.val($(this).val());
  });

  // Sync variant select (if exists)
  variantSelect.on('change', function () {
    variantHiddenInput.val($(this).val());
  });

  // Buy Now Button – Go to cart with correct quantity
  $('#buy-now-btn').on('click', function () {
    const variantId = variantHiddenInput.val();
    const qty = hiddenQtyInput.val() || 1;

    window.location.href = `/cart/${variantId}:${qty}`;
  });
});
  // Quantity buttons
$(document).ready(function () {
  const visibleQtyInput = $('.quantity-box input[name="quantity"]');
  const hiddenQtyInput = $('#product-quantity');
  const variantSelect = $('#variant-selector');
  const variantHiddenInput = $('#product-variant-id');

  // Initial sync
  hiddenQtyInput.val(visibleQtyInput.val());

  // Remove any previous bindings to avoid duplicates
  $('.qty-plus').off('click').on('click', function () {
    let current = parseInt(visibleQtyInput.val()) || 1;
    visibleQtyInput.val(current + 1).trigger('input');
  });

  $('.qty-minus').off('click').on('click', function () {
    let current = parseInt(visibleQtyInput.val()) || 1;
    if (current > 1) {
      visibleQtyInput.val(current - 1).trigger('input');
    }
  });

  // Ensure syncing visible → hidden is numeric
  visibleQtyInput.off('input change').on('input change', function () {
    let value = parseInt($(this).val()) || 1;
    $(this).val(value);
    hiddenQtyInput.val(value);
  });

  // Variant selector sync
  variantSelect.off('change').on('change', function () {
    variantHiddenInput.val($(this).val());
  });

  // Buy Now
  $('#buy-now-btn').off('click').on('click', function () {
    const variantId = variantHiddenInput.val();
    const qty = parseInt(hiddenQtyInput.val()) || 1;
    window.location.href = `/cart/${variantId}:${qty}`;
  });
});

  // Prevent cart icon from being hijacked by other scripts
  document.querySelectorAll('a.go-to-cart').forEach(link => {
    link.addEventListener('click', function (e) {
      e.stopImmediatePropagation();
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  // Contact form validation
  const form = document.querySelector('form[action^="/contact"]');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    let valid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
      const errorContainer = field.parentElement.querySelector('.field-error');
      field.classList.remove('is-invalid');
      errorContainer.textContent = '';

      const value = field.value.trim();
      const name = field.getAttribute('name');

      if (!value) {
        errorContainer.textContent = 'This field is required.';
        field.classList.add('is-invalid');
        valid = false;
        return;
      }

      if (name === 'contact[email]' && !value.match(/^\S+@\S+\.\S+$/)) {
        errorContainer.textContent = 'Please enter a valid email address.';
        field.classList.add('is-invalid');
        valid = false;
        return;
      }

      if (name === 'contact[phone]' && !value.match(/^\d{10}$/)) {
        errorContainer.textContent = 'Enter a valid 10-digit phone number.';
        field.classList.add('is-invalid');
        valid = false;
        return;
      }
    });

    if (!valid) e.preventDefault();
  });

  // Wishlist functionality
  const wishlistKey = 'my-wishlist';

  function getWishlist() {
    return JSON.parse(localStorage.getItem(wishlistKey)) || [];
  }

  function saveWishlist(wishlist) {
    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
  }

  function toggleWishlist(handle) {
    let wishlist = getWishlist();
    if (wishlist.includes(handle)) {
      wishlist = wishlist.filter(h => h !== handle);
    } else {
      wishlist.push(handle);
    }
    saveWishlist(wishlist);
    updateIcons();
  }

  function updateIcons() {
    const wishlist = getWishlist();
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      const handle = btn.dataset.productHandle;
      const icon = btn.querySelector('i');
      if (wishlist.includes(handle)) {
        icon.classList.remove('bi-heart');
        icon.classList.add('bi-heart-fill');
      } else {
        icon.classList.add('bi-heart');
        icon.classList.remove('bi-heart-fill');
      }
    });
  }

  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const handle = this.dataset.productHandle;
      toggleWishlist(handle);
    });
  });

  updateIcons();
});


$(document).on('click', '.add-to-cart-and-go', function (e) {
  e.preventDefault();

  const variantId = $(this).data('variant-id');

  $.ajax({
    type: 'POST',
    url: '/cart/add.js',
    data: {
      quantity: 1,
      id: variantId
    },
    dataType: 'json',
    success: function () {
      window.location.href = '/cart';
    },
    error: function (err) {
      alert('Failed to add to cart.');
      console.error(err);
    }
  });
});
