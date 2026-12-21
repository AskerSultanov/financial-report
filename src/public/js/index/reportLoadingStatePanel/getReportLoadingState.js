import doRequest from "../../utils/doRequest.js";

var getReportLoadingState = async (userId) => {
  var url = "/my/loading-state/" + userId + "/";

  try {
    var res = await doRequest(url);

    if (!res.ok) {
      return { reportLoadingState: null };
    }

    var { reportLoadingState } = await res.json();

    return { reportLoadingState };
  } catch {
    return { reportLoadingState: null };
  }
};

export default getReportLoadingState;
