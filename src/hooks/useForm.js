import { useState } from 'react';

const useForm = (initialValues, validationSchema) => {
  const [values,  setValues]  = useState(initialValues);
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name] && validationSchema) {
      validationSchema
        .validateAt(name, { ...values, [name]: value })
        .then(() => setErrors((prev) => ({ ...prev, [name]: '' })))
        .catch((err) => setErrors((prev) => ({ ...prev, [name]: err.message })));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (validationSchema) {
      validationSchema
        .validateAt(name, values)
        .then(() => setErrors((prev) => ({ ...prev, [name]: '' })))
        .catch((err) => setErrors((prev) => ({ ...prev, [name]: err.message })));
    }
  };

  const validate = async () => {
    if (!validationSchema) return true;
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      return true;
    } catch (err) {
      const newErrors  = {};
      const allTouched = {};
      err.inner.forEach((e) => { 
        newErrors[e.path]  = e.message;
        allTouched[e.path] = true;
      });
      setErrors(newErrors);
      setTouched(allTouched);
      return false;
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const setAllValues = (newValues) => {
    setValues(newValues);
    setErrors({});
    setTouched({});
  };
  
  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
    setValue,
    setAllValues,
  };
};

export default useForm;