import axios from "axios";
import { Dispatch } from "redux";
import { BlogDetailsActionType } from "../constants/blogDetailConstants";
import { BlogDetailAction } from "../interfaces/BlogDetailInterface";
import getErrorMessage from "../../helperFunctions/getErrorMessage";

export const blogDetail = (slug: string) => async (dispatch: Dispatch<BlogDetailAction>) => {
  try {
    dispatch({ type: BlogDetailsActionType.BLOG_DETAIL_REQUEST });
    const { data } = await axios.get(`/api/blog/${slug}`);

    dispatch({
      type: BlogDetailsActionType.BLOG_DETAIL_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: BlogDetailsActionType.BLOG_DETAIL_ERROR,
      payload: getErrorMessage(error),
    });
  }
};
