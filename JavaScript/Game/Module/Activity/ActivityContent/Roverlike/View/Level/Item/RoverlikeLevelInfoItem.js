"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelInfoItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeLevelInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(e, r, t)
    {
        var i = this.GetText(0);
        i && LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.TextId, ...e.Params)
    }
    PlayRefreshAnim()
    {}
    GetKey(e, r)
    {
        return r
    }
}
exports.RoverlikeLevelInfoItem = RoverlikeLevelInfoItem;
//# sourceMappingURL=RoverlikeLevelInfoItem.js.map
