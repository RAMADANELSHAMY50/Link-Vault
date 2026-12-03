
import { Formik, Form as FormikForm } from "formik";

export default function Form({
  initialValues,
  handleSubmit,
  children,
  className = "",
}) {
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
    >
      <FormikForm className={className}>
        {children}
      </FormikForm>
    </Formik>
  );
}
