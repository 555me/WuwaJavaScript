"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseEventShopOpenTips = void 0;
const UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class TrapDefenseEventShopOpenTips extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0
    }
    OnStart()
    {

        this.Data = this.OpenParam
    }
    OnFinishShow()
    {

        this.CloseMe()
    }
    OnBeforeDestroy()
    {

        var e = this.Data?.Callback;
        e && e()
    }
}
exports.TrapDefenseEventShopOpenTips = TrapDefenseEventShopOpenTips;
//# sourceMappingURL=TrapDefenseEventShopOpenTips.js.map
