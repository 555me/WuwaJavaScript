"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeDataItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeDataItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(e, t, r)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.NameTextId);
        this.GetText(1).SetText(e.ValueText)
    }
    GetKey(e, t)
    {
        return t
    }
}
exports.RoverlikeDataItem = RoverlikeDataItem;
//# sourceMappingURL=RoverlikeDataItem.js.map
