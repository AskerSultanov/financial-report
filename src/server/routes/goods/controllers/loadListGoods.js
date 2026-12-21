import loadListGoodsService from "../services/loadListGoods.js";

var loadListGoodsController = async (req, res, next) => {
  var session = req.session;

  var { listGoods, errorText } = await loadListGoodsService(req.body, session);

  return res.json({ listGoods, errorText });
};

export default loadListGoodsController;
