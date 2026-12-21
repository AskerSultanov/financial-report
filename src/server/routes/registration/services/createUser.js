import { randomUUID } from "node:crypto";
import checkLogin from "./utils/checkLogin.js";
import checkPasswd from "./utils/checkPasswd.js";
import { errorLogger } from "../../../../logger.js";
import { dbClient } from "../../../database/index.js";
import dbUtils from "../../../database/modelsUtil/index.js";

var { createUserToDb, getUserByLogin } = dbUtils.userModelUtils;

var createUserService = async (candidate) => {
  var { loginInvalid, errorText } = checkLogin(candidate.login);

  if (loginInvalid) {
    return { errorText, userIsExist: false, userId: null, role: "" };
  }

  var { pwdInvalid, errorText } = checkPasswd(candidate.passwd);

  if (pwdInvalid) {
    return { errorText, userIsExist: false, userId: null, role: "" };
  }

  var userId = randomUUID();

  var session = await dbClient.startSession();

  try {
    return await session.withTransaction(async () => {
      var userExist = await getUserByLogin(candidate.login, session);

      if (userExist) {
        return { userIsExist: true, mgs: "", userId: null, role: "" };
      }

      candidate.role = "user";
      candidate.userId = userId;

      await createUserToDb(candidate, session);

      return {
        userId,
        userIsExist: false,
        errorText: "",
        role: candidate.role,
      };
    });
  } catch (err) {
    errorLogger.error({ err });

    return {
      userId,
      role: "",
      userIsExist: false,
      errorText: "Произошла ошибка, попробуйте еще раз...",
    };
  } finally {
    await session?.endSession();
  }
};

export default createUserService;
