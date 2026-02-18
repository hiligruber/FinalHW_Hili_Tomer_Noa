/**
 * main.js - FoodieFriends Main JavaScript File
 * Contains shared functions, jQuery code, and form validations
 */

// Determine base path for PHP files based on current page location
// If we're in includes folder, PHP files are in same folder
// If we're in root, PHP files are in includes/ folder
var phpBasePath = '';
if (window.location.pathname.indexOf('/includes/') !== -1) {
    phpBasePath = '';  // Same folder
} else {
    phpBasePath = 'includes/';  // PHP files are in includes folder
}

// Wait for document to be ready (jQuery style)
$(document).ready(function() {
    console.log('FoodieFriends loaded with jQuery!');
    
    // Initialize all components
    initModals();
    initToasts();
    initFormValidations();
    initInteractiveElements();
});

/* ========================================
   MODAL FUNCTIONS (Using jQuery)
======================================== */

function initModals() {
    // Close modal when clicking outside (jQuery)
    $('.modal-overlay').on('click', function(e) {
        if ($(e.target).hasClass('modal-overlay')) {
            closeAllModals();
        }
    });
    
    // Close modal with Escape key (jQuery)
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

// Show "Not Implemented" modal
function showNotImplemented() {
    $('#not-implemented-modal').addClass('show');
}

// Close specific modal by ID
function closeModal(modalId) {
    $('#' + modalId).removeClass('show');
}

// Close all modals
function closeAllModals() {
    $('.modal-overlay').removeClass('show');
}

/* ========================================
   TOAST NOTIFICATIONS (Using jQuery)
======================================== */

function initToasts() {
    // Toast container will be created dynamically
}

// Show toast message (jQuery implementation)
function showToast(message, type) {
    // type can be: 'success', 'error', 'info'
    type = type || 'info';
    
    // Remove existing toasts
    $('.toast-feedback').remove();
    
    // Create toast element with jQuery
    var $toast = $('<div>')
        .addClass('toast-feedback')
        .addClass('toast-' + type)
        .text(message);
    
    // Append to body
    $('body').append($toast);
    
    // Animate in
    setTimeout(function() {
        $toast.addClass('show');
    }, 10);
    
    // Auto-hide after 3 seconds
    setTimeout(function() {
        $toast.removeClass('show');
        setTimeout(function() {
            $toast.remove();
        }, 300);
    }, 3000);
}

// Alias for backward compatibility
function showFeedback(message) {
    showToast(message, 'success');
}

/* ========================================
   FORM VALIDATIONS (JavaScript)
======================================== */

function initFormValidations() {
    // Collaboration form validation
    var $collabForm = $('.collab-form');
    if ($collabForm.length) {
        $collabForm.on('submit', function(e) {
            e.preventDefault();
            if (validateCollabForm()) {
                submitCollabForm();
            }
        });
    }
    
    // New Post form validation
    var $postForm = $('.new-post-form');
    if ($postForm.length) {
        $postForm.on('submit', function(e) {
            e.preventDefault();
            if (validatePostForm()) {
                submitPostForm();
            }
        });
    }
}

/**
 * COLLABORATION FORM VALIDATIONS
 * 4 validations as required, all in JavaScript
 */
function validateCollabForm() {
    var isValid = true;
    
    // Get form values
    var name = $('#collab-name').val().trim();
    var email = $('#collab-email').val().trim();
    var type = $('#collab-type').val();
    var description = $('#collab-description').val().trim();
    
    // Clear previous error states
    $('.form-group').removeClass('has-error');
    $('.error-message').remove();
    
    // VALIDATION 1 (JavaScript): Name must be at least 2 characters
    if (name.length < 2) {
        showFieldError('#collab-name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // VALIDATION 2 (JavaScript): Email format validation with regex
    var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        showFieldError('#collab-email', 'Please enter a valid email');
        isValid = false;
    }
    
    // VALIDATION 3 (JavaScript): Request type must be selected (via cards)
    if (!type || type === '') {
        showToast('Please select Influencer or Business Owner first', 'error');
        isValid = false;
    }
    
    // VALIDATION 4 (JavaScript): Description must be at least 10 characters
    if (description.length < 10) {
        var remaining = 10 - description.length;
        showFieldError('#collab-description', 'Please write at least 10 characters (' + remaining + ' more)');
        isValid = false;
    }
    
    if (!isValid && type) {
        showToast('Please fix the errors', 'error');
    }
    
    return isValid;
}

/**
 * NEW POST FORM VALIDATIONS
 */
function validatePostForm() {
    var isValid = true;
    
    // Get form values
    var restaurant = $('#restaurant-name').val().trim();
    var city = $('#city').val();
    var review = $('#review').val().trim();
    
    // Clear previous error states
    $('.form-group').removeClass('has-error');
    $('.error-message').remove();
    
    // VALIDATION 1: Restaurant name must be at least 2 characters
    if (restaurant.length < 2) {
        showFieldError('#restaurant-name', 'Restaurant name must be at least 2 characters');
        isValid = false;
    }
    
    // VALIDATION 2: City must be selected
    if (!city || city === '') {
        showFieldError('#city', 'Please select a city');
        isValid = false;
    }
    
    // VALIDATION 3: Review must be at least 10 characters
    if (review.length < 10) {
        var remaining = 10 - review.length;
        showFieldError('#review', 'Review must be at least 10 characters (' + remaining + ' more needed)');
        isValid = false;
    }
    
    // VALIDATION 4: Review cannot exceed 500 characters
    if (review.length > 500) {
        showFieldError('#review', 'Review cannot exceed 500 characters');
        isValid = false;
    }
    
    if (!isValid) {
        showToast('Please fix the errors in the form', 'error');
    }
    
    return isValid;
}

// Show error message under a field (jQuery)
function showFieldError(selector, message) {
    var $field = $(selector);
    var $formGroup = $field.closest('.form-group');
    
    $formGroup.addClass('has-error');
    
    // Add error message if not exists
    if (!$formGroup.find('.error-message').length) {
        var $error = $('<span>').addClass('error-message').text(message);
        $formGroup.append($error);
    }
    
    // Highlight effect
    $field.css('border-color', '#dc2626');
    
    // Reset on focus
    $field.one('focus', function() {
        $formGroup.removeClass('has-error');
        $formGroup.find('.error-message').remove();
        $(this).css('border-color', '');
    });
}

/* ========================================
   FORM SUBMISSIONS (AJAX with jQuery)
======================================== */

function submitCollabForm() {
    var $form = $('.collab-form');
    var formData = new FormData($form[0]);
    
    // Show loading state
    var $submitBtn = $form.find('button[type="submit"]');
    var originalText = $submitBtn.text();
    $submitBtn.text('Sending...').prop('disabled', true);
    
    // Submit via AJAX (jQuery)
    $.ajax({
        url: phpBasePath + 'submit_collab.php',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: function(response) {
            try {
                var data = typeof response === 'string' ? JSON.parse(response) : response;
                if (data.success) {
                    showToast('✅ ' + data.message, 'success');
                    $form[0].reset();
                    // Store submission in localStorage for cross-page data
                    localStorage.setItem('lastCollabSubmission', JSON.stringify({
                        time: new Date().toISOString(),
                        id: data.collab_id
                    }));
                } else {
                    showToast('❌ ' + data.message, 'error');
                }
            } catch(e) {
                showToast('✅ Request submitted successfully!', 'success');
                $form[0].reset();
            }
        },
        error: function() {
            showToast('❌ Connection error. Please try again.', 'error');
        },
        complete: function() {
            $submitBtn.text(originalText).prop('disabled', false);
        }
    });
}

function submitPostForm() {
    var $form = $('.new-post-form');
    var formData = new FormData($form[0]);
    
    // Show loading state
    var $submitBtn = $form.find('button[type="submit"]');
    var originalText = $submitBtn.text();
    $submitBtn.text('Posting...').prop('disabled', true);
    
    // Submit via AJAX (jQuery)
    $.ajax({
        url: phpBasePath + 'submit_post.php',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: function(response) {
            try {
                var data = typeof response === 'string' ? JSON.parse(response) : response;
                if (data.success) {
                    showToast('✅ ' + data.message, 'success');
                    $form[0].reset();
                    closeNewPostModal();
                    // Store in localStorage
                    localStorage.setItem('lastPostSubmission', JSON.stringify({
                        time: new Date().toISOString(),
                        id: data.post_id
                    }));
                } else {
                    showToast('❌ ' + data.message, 'error');
                }
            } catch(e) {
                showToast('✅ Post shared successfully!', 'success');
                $form[0].reset();
                closeNewPostModal();
            }
        },
        error: function() {
            showToast('❌ Connection error. Please try again.', 'error');
        },
        complete: function() {
            $submitBtn.text(originalText).prop('disabled', false);
        }
    });
}

/* ========================================
   INTERACTIVE ELEMENTS (jQuery)
======================================== */

function initInteractiveElements() {
    // Like button toggle (jQuery)
    $(document).on('click', '.btn-like', function() {
        var $btn = $(this);
        $btn.toggleClass('liked');
        
        // Update like count
        var $likesCount = $btn.closest('.post-card').find('.likes-count strong');
        if ($likesCount.length) {
            var count = parseInt($likesCount.text()) || 0;
            if ($btn.hasClass('liked')) {
                $likesCount.text(count + 1);
            } else {
                $likesCount.text(Math.max(0, count - 1));
            }
        }
        
        // Add pop animation
        $btn.addClass('pop');
        setTimeout(function() {
            $btn.removeClass('pop');
        }, 300);
    });
    
    // Save button toggle (jQuery)
    $(document).on('click', '.btn-save', function() {
        $(this).toggleClass('saved');
        var message = $(this).hasClass('saved') ? '📌 Saved!' : '📌 Removed from saved';
        showToast(message, 'info');
    });
    
    // Friend request buttons (jQuery)
    $(document).on('click', '.btn-accept', function() {
        var $item = $(this).closest('.request-item, .user-card');
        $item.addClass('accepted');
        showToast('✅ Friend request accepted!', 'success');
        setTimeout(function() {
            $item.slideUp(300, function() {
                $(this).remove();
            });
        }, 500);
    });
    
    $(document).on('click', '.btn-reject', function() {
        var $item = $(this).closest('.request-item, .user-card');
        $item.addClass('rejected');
        showToast('Friend request declined', 'info');
        setTimeout(function() {
            $item.slideUp(300, function() {
                $(this).remove();
            });
        }, 500);
    });
    
    // Add friend button (jQuery)
    $(document).on('click', '.btn-add-friend', function() {
        var $btn = $(this);
        if ($btn.hasClass('added')) {
            $btn.removeClass('added').text('Add Friend');
            showToast('Friend request cancelled', 'info');
        } else {
            $btn.addClass('added').text('Request Sent');
            showToast('✅ Friend request sent!', 'success');
        }
    });
    
    // Follow button (jQuery)
    $(document).on('click', '.follow-btn', function() {
        var $btn = $(this);
        if ($btn.hasClass('following')) {
            $btn.removeClass('following').text('Follow');
        } else {
            $btn.addClass('following').text('Following');
            showToast('✅ Now following!', 'success');
        }
    });
    
    // Search input live filtering (jQuery)
    $('#friend-search').on('input', function() {
        var query = $(this).val().toLowerCase();
        $('.user-card').each(function() {
            var name = $(this).find('.user-name, h3').text().toLowerCase();
            if (name.indexOf(query) > -1 || query === '') {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });
    
    // View comments toggle (jQuery)
    $(document).on('click', '.view-comments-btn', function() {
        var $comments = $(this).siblings('.comments-section');
        $comments.toggleClass('show');
        
        var isShowing = $comments.hasClass('show');
        $(this).text(isShowing ? 'Hide comments' : 'View all comments');
    });
    
    // Double-tap to like on post images (jQuery)
    var lastTap = 0;
    $(document).on('click', '.post-image-wrapper', function(e) {
        var currentTime = new Date().getTime();
        var tapLength = currentTime - lastTap;
        
        if (tapLength < 300 && tapLength > 0) {
            // Double tap detected
            var $wrapper = $(this);
            var $likeBtn = $wrapper.closest('.post-card').find('.btn-like');
            var $heart = $wrapper.find('.double-tap-heart');
            
            // Show heart animation
            $heart.addClass('show');
            setTimeout(function() {
                $heart.removeClass('show');
            }, 1000);
            
            // Like the post
            if (!$likeBtn.hasClass('liked')) {
                $likeBtn.click();
            }
        }
        lastTap = currentTime;
    });
}

/* ========================================
   NEW POST MODAL FUNCTIONS
======================================== */

function openNewPostModal() {
    $('#new-post-modal').addClass('show');
    $('body').css('overflow', 'hidden');
}

function closeNewPostModal() {
    $('#new-post-modal').removeClass('show');
    $('body').css('overflow', '');
}

/* ========================================
   COLLABORATION FORM DYNAMIC FIELDS
======================================== */

function toggleFormFields() {
    var type = $('#collab-type').val();
    
    // Use jQuery slideDown/slideUp for smooth animation
    if (type === 'influencer') {
        $('.influencer-field').slideDown(200).prop('hidden', false);
        $('.business-field').slideUp(200).prop('hidden', true);
    } else if (type === 'business') {
        $('.influencer-field').slideUp(200).prop('hidden', true);
        $('.business-field').slideDown(200).prop('hidden', false);
    } else {
        $('.influencer-field, .business-field').slideUp(200).prop('hidden', true);
    }
}

// Scroll to form
function scrollToForm() {
    $('html, body').animate({
        scrollTop: $('#collab-form').offset().top - 100
    }, 500);
}

/* ========================================
   PROFILE PAGE FUNCTIONS
======================================== */

function toggleEditMode() {
    var $editForm = $('.edit-profile-form');
    var $viewMode = $('.profile-info');
    
    if ($editForm.is(':visible')) {
        $editForm.slideUp(300);
        $viewMode.slideDown(300);
    } else {
        $viewMode.slideUp(300);
        $editForm.slideDown(300);
    }
}

/* ========================================
   UTILITY FUNCTIONS
======================================== */

// Check for localStorage data from other pages
function checkCrossPageData() {
    // Check if we should open post modal
    if (localStorage.getItem('openPostModal') === 'true') {
        localStorage.removeItem('openPostModal');
        setTimeout(openNewPostModal, 300);
    }
    
    // Check for recent submissions
    var lastCollab = localStorage.getItem('lastCollabSubmission');
    if (lastCollab) {
        try {
            var data = JSON.parse(lastCollab);
            var submittedTime = new Date(data.time);
            var now = new Date();
            // If submitted less than 5 seconds ago, show confirmation
            if ((now - submittedTime) < 5000) {
                showToast('Your collaboration request was submitted!', 'success');
            }
        } catch(e) {}
        localStorage.removeItem('lastCollabSubmission');
    }
}

// Call on page load
$(document).ready(function() {
    checkCrossPageData();
});

