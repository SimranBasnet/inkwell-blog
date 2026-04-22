import * as Yup from 'yup';

export const loginSchema = Yup.object({  //loginPage
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerSchema = Yup.object({  //registerPage
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

export const postSchema = Yup.object({  //EditorPage
  title: Yup.string()
    .min (5, 'Title must be atleast 5 characters')
    .max (120 , 'Title must be under 120 characters')
    .required('Title is required'),

  body : Yup.string ()
    .min(50, 'Body must contain atleast 50 characters')
    .required('Content is required'),
});