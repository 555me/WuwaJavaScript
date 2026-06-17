"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchActionStopActionData = void 0;
const ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchActionStopActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase
{

    constructor(o)
    {

        super(o);
        this.Fre = void 0;
        this.Fre = o.q_d
    }
    async OnExecute()
    {

        this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent().PlayNormalAnim(), await this.WaitIfPause();
        this.IsExit() || ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(this.Fre.j_d)
    }
}
exports.FloroRanchActionStopActionData = FloroRanchActionStopActionData;
//# sourceMappingURL=FloroRanchActionStopActionData.js.map
