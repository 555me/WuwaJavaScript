"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayShopUtil = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
LguiUtil_1 = require("../../Util/LguiUtil");
CommonGameplayShopExchangePopViewProxy_1 = require("./Data/CommonGameplayShopExchangePopViewProxy");
class GameplayShopUtil
{

    static SetText(e, a)
    {

        e && a && (a.Content ? e.SetText(a.Content) : a.Data && this.SetTextByData(e, a.Data))
    }
    static SetTextByData(e, a)
    {

        var i;
        e && a && (i = a.TextKey) && LguiUtil_1.LguiUtil.SetLocalTextNew(e, i, ...a.Params)
    }
    static OpenExchangePopView(e)
    {

        var a = new CommonGameplayShopExchangePopViewProxy_1.CommonGameplayShopExchangePopViewProxy;
        a.UpdateFromPayShopGoods(e), UiManager_1.UiManager.OpenView("GameplayExchangePopView", a)
    }
}
exports.GameplayShopUtil = GameplayShopUtil;
//# sourceMappingURL=GameplayShopUtil.js.map
