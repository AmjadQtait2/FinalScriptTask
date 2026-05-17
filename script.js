
const API_URL = 'http://localhost:3000/blogs';


//  Regular Expressions for Validation



 // Title Validation Rules

const titleRegex = /^[A-Z][A-Za-z\s]{0,48}[A-Za-z]$/;


 // Description Validation Rules:
 
const descriptionRegex = /^[A-Za-z\s]{1,999}$/;


//  DOM Elements

const blogsContainer = document.getElementById('blogs-container');
const blogForm = document.getElementById('blog-form');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const titleError = document.getElementById('title-error');
const descriptionError = document.getElementById('description-error');

// after html load
window.onload = fetchBlogs;


//   Fetch all blogs from server

async function fetchBlogs() {
    
    const response = await fetch(API_URL);
    
   
    const blogs = await response.json();
    
    
    displayBlogs(blogs);
}


//  Display blogs in the UI

function displayBlogs(blogs) {
    // Clear previous content
    blogsContainer.innerHTML = '';
    
    // Check if there are any blogs
    if (blogs.length === 0) {
        blogsContainer.innerHTML = '<div class="empty-state"> No blogs yet. Add your first blog below!</div>';
        return;
    }
    
    // Loop through each blog and create a card
    blogs.forEach(blog => {
        const blogCard = createBlogCard(blog);
        blogsContainer.appendChild(blogCard);
    });
}


//  Create a single blog card element

function createBlogCard(blog) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    // Create card content
    card.innerHTML = `
        <h3>
            ${blog.title}
            <button class="delete-btn" onclick="deleteBlog('${blog.id}')" title="Delete blog">
            Delete
            </button>
        </h3>
        <p>${blog.description}</p>
    `;
    
    return card;
}


//   Remove a blog

async function deleteBlog(id) {
    
    const confirmed = confirm('Are you sure you want to delete this blog?\n\nClick "OK" to delete, or "Cancel" if you changed your mind.');
    
    
    if (!confirmed) return;
    
    
    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    
    
    fetchBlogs();
}


//  Form Validation Functions



 // Validate title field
 
function validateTitle(title) {
    
    titleError.textContent = '';
    titleError.style.color = 'red'; 
    
    
    if (title.trim() === '') {
        titleError.textContent = ' Title is required';
        return false;
    }
    
    
    if (title.length >= 50) {
        titleError.textContent = ' Title must be less than 50 characters';
        return false;
    }
    
    
    if (!titleRegex.test(title)) {
        titleError.textContent = ' Title format is invalid';
        return false;
    }
    
    titleError.textContent = ' Valid';
    titleError.style.color = '#2ecc71';
    return true;
}


 // Validate description field
 
function validateDescription(description) {
    
    descriptionError.textContent = '';
    descriptionError.style.color = 'red'; 
    
    
    if (description.trim() === '') {
        descriptionError.textContent = ' Description is required';
        return false;
    }
    
    
    if (description.length >= 1000) {
        descriptionError.textContent = ' Description must be less than 1000 characters';
        return false;
    }
    
    
    if (!descriptionRegex.test(description)) {
        descriptionError.textContent = ' Description format is invalid';
        return false;
    }
    

    descriptionError.textContent = ' Valid';
    descriptionError.style.color = '#2ecc71';
    return true;
}


//  Real-time validation on input

titleInput.addEventListener('input', (e) => {
    validateTitle(e.target.value);
});

descriptionInput.addEventListener('input', (e) => {
    validateDescription(e.target.value);
});


//  Handle form submission


blogForm.addEventListener('submit', async (e) => {
    
    e.preventDefault();
    
    
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    
    
    const isTitleValid = validateTitle(title);
    const isDescriptionValid = validateDescription(description);
    
            
    if (!isTitleValid || !isDescriptionValid) {
        console.log('Form validation failed');
        return;
    }            
    
    console.log('Form validation passed');
             
    
    const newBlog = {    
        id: Date.now().toString(), // Generate unique ID
        title: title,
        description: description
    };                  
    
    try {
        console.log('Sending new blog to server:', newBlog);
        
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {                                                                        
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newBlog)
        });             
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const addedBlog = await response.json();
        console.log('Blog added successfully:', addedBlog);
        
        // Clear form
        blogForm.reset();
        titleError.textContent = '';
        descriptionError.textContent = '';
        
        // Refresh blogs list
        fetchBlogs();
        
        // Show success message
        alert('Blog added successfully!');
        
    } catch (error) {
        console.error('Error adding blog:', error);
        alert('Failed to add blog. Please try again.');
    }
});


