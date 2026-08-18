"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleSelectInfoItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeRoleSelectInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(e, t, r)
    {
        var i = this.GetText(0);
        i = (i && LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.TitleTextId); this.GetText(1));
        i && LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.DescTextId)
    }
    GetKey(e, t)
    {
        return t
    }
}
exports.RoverlikeRoleSelectInfoItem = RoverlikeRoleSelectInfoItem;
//# sourceMappingURL=RoverlikeRoleSelectInfoItem.js.map
