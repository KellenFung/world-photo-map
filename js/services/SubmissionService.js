// Connect the submission form to the Edge Function
// same like photo and landmark service


import { supabase } from "../config/supabase.js";

export default class SubmissionService {
    async submitPhoto(formData) {
        const { data, error } = await supabase.functions.invoke(  // calls our existing submit-photo Edge Function using the supabase javaScript client
            "submit-photo",                                       // client automatically handles the request's multipart format when we provide a FormData object
            {
                body: formData
            }
        );

        if (error) {
            if (error.context instanceof Response) {
                const response = await error.context
                    .json()
                    .catch(() => null);

                throw new Error(
                    response?.error ||
                    response?.message ||
                    "Unable to submit photograph."
                );
            }

            throw new Error("Unable to connect to the submission service.");
        }

        return data;
    }
}