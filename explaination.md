//loginpage

-handles user authentication via email/password , client-side validation, error handling , and integrated with react 
router for navigation.
state : showPassword (boolean) for password visibility toogle
hooks: useNavigate() : For redirecting to home after successful login
        useform({email:'' , password:''}, loginSchema) : initializes ferm state and validation
        useAuth(): Handles auth logic (login call, loading/error states)

useEffect(()) : cleaar any previous auth error on component mount.

handleSubmit(form Submission):
        1. prevents default form submit.
        2. Runs validate() from useForm (validates agains loginSchema).
        3. If invalid , return early(shows errors)
        4. calls login(values) from useAuth (likely posts to API via authService.js)
        5. on success(!result.error), navigates to ROUTES.home
        6. Button shows "Signing in..." and disables during loading

dataFlow : 
    user tyes - handleChange updates values
    blur - handleBlur sets touched, triggers validation -  shows errors
    submit - validate -login - success? Navigate : Show error
    integrates with Redux/RTK (via authSlice.js , postService.js likely)

Dependencies : 
Custom: useAuth - authSlicee.js + authService.js(API login)
Routing : Approuter guards private routes
Validation: loginSchema likely Yup(email().required(), min(6))
Global : postSlice(post-login)

//RegisterPage

handleSubmit
 e.preventDefault()
 await validate() - early return if invalid (error show per field)
 await register(valuse) - calls authservice.register(likely API POST , auto-login?)
 no explicit success navigation(probably handled in useAuth/register)

 Project Integration
 Auth Flow: After register - probably auto login  - redirect(PrivateRoute)
 Redux/Service : authSlice+ AuthService/register
 Routing:AppRouter - DashBoardPage/HomePage post-auth

change:
 independent states (showpassword , showConfirmPassword) field-specific logic in type & onClock , dynamic text
 style errors 
 no redirect : added usenavigate , success check  -ROUSES.HPOME
 spacing: clenaed useState

// HomePage.jsx

displays paginated posts with search , tag filters, stats , auth-gated"Write" button. Responsive grid,erformant (useMemo for filtering ) 


import & hookd
React - useEffect, useMemo , useState
Router: useNavigate - ROUTES.NEW_POST if authenticated

custom:
usePost() - post[] , loading , error, loadPost() (fetches from postSlice/ postService)
useAuth() - is Autheniticated
usePage Title('Home') - sets<title>

UI: postCard, Loader , Alert , Pagination , TagBadge
Utils: TAGS, POSTS_PER_PAGE=10? (constant.js), formatViews(eg "1.2k")

data floe:
Mount-loadPosts - filter/memo - render/pagination . updates reset page.

//PostDetail

  props:
  post - {title, body , tag[], createdAt , views , readTime?, userId, authorName?} - post data
  currentvUser - {id} - Authuser for ownership check
  onEdit - fn(post)? - Delete callback (onDelete?.(post))

  logic
  isOwnwr = currentUser?.id === post.userId.

  keyFeatures:
  Back: navigate(ROUTES.HOME)
  Tags:<Tagbadge tag = {tag}/>

  Meta Utils(formatter.js)
  formatDate(createdAt) - jan15 2024
  calcReadTime(body) - 250 wpm estimate
  formatViews(views - "1.3k")

  Owner Action: Edit ->
  ROUTES.EDIT_POST/:id , Delete ->  onDelete(post)
  Owner Label: 'you' if isOwner

  Usage:In Parent(eg PostDetailPage)


  //PostDetailPage - fullpage component for /posts/:id route

  Fetches post by ID , track views , handles delete modal . Composes <postDetail> presentational. Robust state(loading/error/empty)

  Imports and Hooks
  Router: useParam({id}), useNavigate

  Custom:
        useAuth() - auth(current user)
        usePost() - selectedPost , loading , error, loadPostById(id) , removePost(id) , clearSelected(), incrementView(id)
  
  UI : loader, Alert , PostDetail , DeleteModal(pass deleting?)
  usePageTitlle('Post')

  Render state
  loading : <loader "loading post ...">
  error : <Alert error> + back btn
  !SelectedPost : Empty "Post not Found" +Back
  Success : <DeleteModalif(deletedTarget)>+  <PostDetail post = {selectedPost} currentUser = {auth} onDelete = {setTarget}>


  flow
  Route /post/:id -> fetch/increment -> render PostDetail(owner sees Edit/Delete triggering modal)

  Fixed:
        loading = {deleting} to DeleteModal
        consistant formatting

deleteFlow -> PostDetail -> setTarget -> Modal -> handleDelete -> remove + navigate home

//Dashboard

imports and hooks

Same as Homepage + DeleteModal ,Toast (successMsg)
usePosts(): posts, loading/error/successMsg , loadPosts / removePost / clearError / Success.
useAuth() : user

JSX (HomePage + Dashboard)

Modal: DeleteModal if deleteTarget.
Header: "Dashboard" + welcome + "Write post".
Stats: Your posts/views/avg vs All.
Toast: Success msg.
Tabs: "My posts (N)" / "All posts (N)" → switch basePosts.
Filters/Search/Tags: Same as HomePage.
Count: "Showing X posts in Y matching Z".
States:

Loading - 	<Loader>
Empty (mine/no posts) - 	"No posts yet" + Write btn
Empty (filter)	 - "No matching" + Clear
Grid: <PostCard showActions=true onEdit/navigate onDelete=setTarget>.
Pagination.
Styles: Identical to HomePage (inline + CSS classes .tabs/.stats-row).

Flow: Auth → load → tab/filter → PostCard actions → delete modal.

//EditorPage

Dashboard editor(/new) or /edit/:id 
<postEditor> wraapper + validation/tags + auth/owner check. Dual-mode create/update.

Imports & Hooks
Router: useParams({id}), navigate(DASHBOARD).
Custom:
usePosts() - 	posts, selectedPost, loading/saving/error/successMsg, loadPostById/addPost/editPost/clear*.
useAuth()-	user.
useForm({title:'',body:''}, postSchema)	Form state/validation.
UI: PostEditor, Loader, Toast x2.
Title: 'New post' or 'Edit post'.

Effect: 

Mount: Clear → if edit: cached or loadPostById → populate form/tags. Cleanup clearSelected.

Post Load: Edit → form.setAllValues + tags.

Owner Guard: Edit + post + user → if !owner → navigate(HOME).

handleTagToggle(tag)
Toggle in selectedTags, clear tagError.

handleSubmit
1. Validate form + tags.length >0 (error if not).
2. payload = {title/body/tags/userId/authorName}.
3. Edit: Merge existing + payload → editPost.
4. New: addPost(payload).
5. Success: localSuccess + timeout → DASHBOARD.

Render
Edit Loading: Loader if loading && !selectedPost.
Header: Back + dynamic title/sub.
Toasts: Local success + global error.
Form: <PostEditor> (passes form/tags handlers).
Actions: Cancel | Publish/Update (disabled saving).


Flow: /new → empty form | /edit/:id → load/guard/populate → submit/merge → dashboard.

//not found

Imports & Hooks

useNavigate(): ROUTES.HOME or navigate(-1) (browser back).
usePageTitle('Page not found').
ROUTES from ../routes/routePaths.

Used: Router catch-all (* → NotFoundPage).



//component-common
Alert
accepts two props type and children
used to display differnt types of alert

Delete
reusable react dunctional component that render a confirmation modal for deleting post 
props: post- an object containing post Post data
        onConfirm: a callback function triggered when the user clicks the delete post btn
        it execute the actual deletion logic

oncancel: a callback  function trigger when the user clicks the cancel btn . this should close the modal or abort the deletion

ErrorBoundary:
raect class componment that implements error boundary to catch JS errors anywhere in its child component tree , log those error, and display a fallback UI insted of crashing the entire application.

Loader: 
reusable react functional component that render a loading spinner with customizeable text

scrollToTop:

react component thet automatically scroll the window to the top whenever the route change 

Single Page Application: web app the load once and update content dynamically without refreshing the page

tag: reusable react functional component that render a styled category/tag label

Toast: react functional component that renders a temporary notification"toast" message with enter/exit animation and autodismiss behaviour 


Nav.jsx

fully functional dual mode navigation bar with auth state integration  and theme toggling . 

Privateroute:
checks authentication redirects guests to login and renders nested child routes for authenticated user .
handles the auth initialization loading state to prevents flash redirects while the app determines whether the user is logged in


privateRouter:
minimal concise private route guard using a ternary operator

PostDetail
react functional component that renders a full blog post article view with navigation, metadata , content , and conditional author,admin actions.  provide edit/delete capabilities to author and admin. functional but could benefit from defensive null checking, daata key standarization with other components, and safe rcontent rendering for rich text.

Themecontext:
implements a react context for managing the application dark/loight theme state with localstorage persistance
and synchronizes it with the DOM via a css class

Follows react best practices(lazy state init, functionalupdater , custom hook with safety check)