
import { Formik, Form as FormikForm } from "formik";

export default function Form({
    initialValues,
    handleSubmit,
    validationSchema,
    children,
    className = "",
}) {
    return (
        <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
        >
            <FormikForm className={className}>
                {children}
            </FormikForm>
        </Formik>
    );
}
