# **TABLE OF CONTENTS**

**[1\. Project Overview	1](#project-overview)**

[**2\. Objectives	1**](#objectives)

[**3\. Tech Stack	1**](#tech-stack)

[**4\. Features	2**](#features)

[**5\. Module Documentation	3**](#module-documentation)

[**Service	3**](#service)

[**Redux Slices	4**](#redux-slices)

[**CustomHook	5**](#customhook)
     
[**Components	8**](#components)

[**Pages	9**](#pages)

[**Utilities	10**](#utilities)

[**6\. Summary	11**](#summary)

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

# 

1. ## **Project Overview** {#project-overview}

   Inkwell is a full-stack blog platform built entirely on the frontend using React. It simulates a real backend through a mock service layer, mirroring the architecture of a production application. Users can write, publish, and manage blog posts behind a secure login wall, while readers browse all posts publicly without an account. It showcases key features like authentication, protected routes, full CRUD operations, state management, form validation, and a fully responsive UI.

2. ## **Objectives** {#objectives}

   The objectives are:  
* Provide writers with secure post management (create, read, update, delete) and public access for readers.   
* User authentication and role-based access.  
* Protected routes for admin functions.  
* Robust state management and data persistence via mock services.  
* Client-side form validation and error handling.  
* Responsive, mobile-first UI design.


3. ## **Tech Stack** {#tech-stack}

   Inkwell uses modern, production-ready tools to deliver a robust React experience. The table below outlines each layer, the specific technology used, and its core purpose: 

| Layer | Technology | Purpose |
| :---- | :---- | :---- |
| Framework | React | UI rendering and component architecture |
| Build Tool | Vite | Fast dev server and optimized bundling |
| Routing | React Router | Single-page app navigation and protected/private route. |
| State | Redux toolkit | Global  state management with slices |
| HTTP Client | Axios | API calls with request/response interceptors |
| Validation | YUP | Schema-based form validation and error handling |
| Styling | CSS | Dynamic Theming and dark mode support |
| Mock  API | Custom service | Backend simulation with local Storage |

# 

4. ## **Features** {#features}

   The features are:  
     
1. **Authentication:**  
* Log in with email \+ password  
*  Register a new account   
* JWT token generated and stored in localStorage   
* Token auto-attached to every API request   
* 401 response clears the token and redirects to login  
*  Login remembers where the user was trying to go   
* Session persists on page refresh   
*  Logout clears all auth state   
    
2. **Blog Posts:**  
*  Public listing — no login required   
* Create post (authenticated only)   
* Edit your own post   
*  Delete your own post with confirmation   
* View full post detail   
* Tags/categories per post   
* Auto-calculated read time   
*  View count per post   
    
3. **Editor:**  
* Markdown toolbar (bold, italic, heading, list, etc)   
*  Live word count \+ read time estimate   
*  Title character counter (120 max)   
*  Tag multi-selector   
*  Form resets after publish   
    
4. **UI/UX:**  
* Dark/light theme toggle   
* Theme persists across sessions   
* Responsive — mobile hamburger nav   
* Search with highlight   
* Tag filter   
* Pagination (6 posts per page)   
*  Reading progress bar on the post detail   
*  Toast notifications   
* Scroll to top on navigation   
* Dynamic page titles per route   
* 404 Not Found page   
*  Error boundary crash fallback   
*  Loading screen on startup 


5. ## **Module Documentation** {#module-documentation}

#### **Service** {#service}

* api.js:

  Every service file uses the single Axios instance. Nothing calls Axios directly — everything goes through this. It creates a baseURL from .env. It requests an interceptor, reads the token from localStorage, and adds Authorization: Bearer \<token\> to every call. The response interceptor automatically catches 401 responses, clears storage, and redirects to /login.

  	It exports a default-configured Axios instance.


*  Authservice: 

  Mock authentication API. Replace function bodies with real Axios calls when connecting to a real backend. Its functions are:

1. LoginAPI: It takes {email, password}, returns {user, token}, or throws   
2. RegisterAPI: It takes {name, email, password} and returns {user, token} or throws   
3. LogoutAPI: No arguments. Returns true   
       
* PostService:

  It is a mock posts API with 6 seed posts. It maintains a local array (localPosts) that mutates on create/update/delete. Its functions are:

1. getPostsAPI: No args. Returns all posts in an array.   
2. getPostByIdAPI: It takes the ID and returns a single post.   
3. createPostAPI: It takes postData, adds it to localPosts, and returns the new post with a generated ID.  
4. updatePostAPI: It takes postData, replaces it in the array, and returns the updated post.   
5. deletePostAPI: It takes ID, filters from the array, and returns the deleted ID as a number.

####  **Redux Slices**	 {#redux-slices}

* AuthSlice:

  State shapes, 

  Reducers (clearAuthError), which set the error to null.


  	THUNKS:	

| LoginUser | Calls loginAPI → saves token+user to state AND localStorage  |
| :---- | :---- |
| registerUser | Calls registerAPI → saves token \+ user to state AND localstorage |
| LogoutUser | Calls logoutAPI → clears state and localStorage  |


  On app load, it reads the token and user from localStorage and sets the initialState so the session survives refresh.


*  PostSlice:

   State shapes,

   Reducers (clearPostsError,clearSuccessMsg,clearSelectedPost)

  THUNKS:	

| fetchPosts | Loads all posts into the state.posts   |
| :---- | :---- |
| fetchPostById  | Loads one post into the state.selectedPost  |
| createPost  | Prepends new post to state.posts  |
| updatePost  | Replaces the matching post in the state.posts  |
| deletePost  | Filters posts out of state.posts  |

#### 

#### **CustomHook** {#customhook}

* UseAuth

  Single interface for all authentication actions. Pages never import Redux directly — they use this hook. 

  It returns:

| user | Current user object or null  |
| :---- | :---- |
| Token  | JWT string or null  |
| error  | String — last error or null  |
| Loading | Boolean — request in progress  |
| isAuthenticated  | Boolean — true when logged in  |
| login(creds)  | sync — dispatches loginUser thunk  Redirects on success  |
| register(creds) | Async — dispatches registerUser  |
| logout()  | Async — clears state \+ redirects  |
| clearError()  | Clears the error from the Redux state  |


  It is used by LoginPage, RegisterPage, Nav, PrivateRoute, and DashboardPage.


* usePost

  Its purpose is a single interface for all post-CRUD actions and wraps redux dispatch calls so pages stay clean. 

  It returns:


| posts  | An array of all posts  |
| :---- | :---- |
| selectedPost  | Single post object or null  |
| loading  | Boolean  |
| saving  | Boolean — create/update in flight  |
| error  | String or null  |
| successMsg  | String or null — for Toast  |
| loadPosts()  | Fetches all posts  |
| loadPostById(id)  | Fetches one post by ID  |
| addPost(data)  | Creates a new post  |
| editPost(data)  | Updates existing post  |
| removePost(id)  | Deletes post by id  |
| clearError()  | Clears the error state  |
| clearSuccess()  | Clears the successMsg state  |
| clearSelected()  | Clears selectedPost state  |


  	It is used by HomePage, PostDetailPage, DashboardPage, EditorPage 


  


* useForm

  Its purpose is to manage form field state, touched tracking, and Yup validation, and is used by every form in the app.

  Its parameters are initialValues and validationSchema.

  It returns:


| values  | Current field values object  |
| :---- | :---- |
| errors  | Validation error messages object  |
| touched  | Which fields have been blurred  |
| handleChange(e)  | Updates field \+ re-validates  |
| handleBlur(e)  | Mark's field touched \+ validates it  |
| validate()  | Validates all fields, returns a boolean  |
| reset()  | Restores all fields to the initial  |
| setValue(k,v)  | Sets one field manually  |
| setAllValues(o)  | Bulk replaces all values at once  |


  It's used by  LoginPage, RegisterPage, and EditorPage.


* useTheme

  It spurpose is it provides dark/light mode toggle shared across all components via React Context. Persists preference in localStorage. 

   It returns:


| isDark  | Boolean — true when dark mode is on  |
| :---- | :---- |
| toggleTheme()  | Flips between dark and light  |


  It works as it adds/removes class "dark" on document.body and CSS variables in global.css change under body.dark

  It is used by Nav (toggle button), any component needing the theme state 

* usePageTitle

  Its purpose is to set document.title on mount and restore the previous title on unmount. One line per page. 

  It parameter title(page specific label) , output (document.title)

  It is used by every page component.

#### **Components** {#components}

       		The components are: 

| Nav.jsx  | Sticky top bar. Shows brand, auth links, theme toggle, mobile hamburger   |
| :---- | :---- |
| PrivateRoute.jsx  | Wraps protected routes. Redirects to /login with state={from} if not authed  |
| PostCard.jsx  | Grid card showing title, excerpt, tags, and meta. Edit/Delete for owners only   |
| PostDetail.jsx  | Full post view. Renders body with paragraph breaks. Owner actions visible   |
| PostEditor.jsx  | Controlled form — title input, tag  selector, toolbar, textarea, live stats  |
| Alert.jsx  | Inline message bar. type: error/success  |
| Toast.jsx  | Fixed bottom notification. Auto-hides  after duration ms with slide animation   |
| DeleteModal.jsx  | Overlay confirmation before delete.  Shows the post title in the warning message  |
| Loader.jsx  | Inline spinner \+ text. Used inside  pages while data is loading  |
| LoadingScreen.jsx  | Full-screen splash shown once on  startup while Redux rehydrates  |
| Pagination.jsx  | Prev/page numbers / Next controls.  Hidden when totalPages is 1 or less  |
| TagBadge.jsx  | Colored pill label for a category.  Color comes from the tag name CSS class  |
| ScrollToTop.jsx  | No UI. Listens to pathname change and  calls window.scrollTo(0) on each  |
| ReadingProgress.jsx  | 3px bar fixed below Nav. Width \=  scroll percentage of document height  |
| ErrorBoundary.jsx  | Class component. Catches any render  crash below it and shows fallback UI  |

####  **Pages** {#pages}

1. HomePAGE

   	Access: Public 

   	Data: calls loadPosts() on mount via usePosts 

   	Features: Stats row, search, tag filter, paginated grid 

   Components: PostCard, Loader, Alert, Pagination, TagBadge 

   

2. PostDetailPage   
   		Access: Public

   Data: calls loadPostById(id) on mount  
   Features:  Full post view, reading progress, owner actions   
   Components: PostDetail, ReadingProgress, DeleteModal, Loader   
   Cleanup: clearSelected() called on unmount   
     
3. LoginPage   
   		Access: Public (redirect to dashboard if already authed)  

   Data: calls login() from useAuth on submit   
   Features: Email \+ password fields, Yup validation   
   Components: Alert, useForm, useAuth   
     
4. RegisterPage 

   Access: Public 

   Data: calls register() from useAuth on submit 

   Features: Name, email, password, confirm fields 

   Components: Alert, useForm, useAuth 

   

5. DashboardPage  
   		Access: Protected 

   Data: calls loadPosts() on mount via usePosts   
   Features: Stats, My/All tabs, search, filter, delete   
   Components: PostCard, DeleteModal, Toast, Pagination, Loader   
     
6. EditorPage 

   	Access: Protected 

   Mode: Create — empty form 

   Edit — pre-filled from Redux posts array 

   Data: addPost() or editPost() from usePosts 

   Features: Toolbar, tag selector, validation, dirty guard 

   Components: PostEditor, Toast, Alert, Loader 

   Guard: Redirects home if editing another user's post 

   

7. NotFoundPage 

   	Access: Public 

   Features: 404 display, go home button, go back button 

   ####  **Utilities** {#utilities}

1. Constants.js   
   		TAGS: All available category names 

   POSTS\_PER\_PAGE:  How many posts per page (6)   
   TOKEN\_KEY: localStorage key for JWT  
   USER\_KEY: localStorage key for user object  
   TAG\_COLORS: Color map per tag name   
     
2. formatters.js 

   	formatDate(str): "2025-03-12" → "March 12, 2025" 

   calcReadTime(text):  word count ÷ 200 → minutes (min 1\) 

   truncate(text, max): cuts text at max chars, adds …

   getInitials(name):  "Alex Rivera" → "AR" 

   formatViews(count): 1842 → "1.8k" 

   highlightMatch(t, q): wraps matched text in \<mark\> element 

   

3. validators.js (YUP)  
   		loginSchema: email (required, valid), password (6+) 

   registerSchema: \+ name (2+), confirmPassword (match)   
   postSchema: title (5–120 chars), body (50+ chars) 

6. ## **Summary** {#summary}

   Inkwell is a full-stack-style blog platform built entirely on the frontend with React, using a mock service layer to simulate a real backend. Users can register, log in, and manage posts (create/edit/delete), while public readers can browse without an account. The architecture follows a clean layered pattern: services → Redux slices → custom hooks → pages, with Axios interceptors, Yup validation, and protected routes.  
   

     
   

## 