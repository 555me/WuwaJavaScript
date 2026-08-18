"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeShopSubTabItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeShopSubTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.mMo = 0;
        this.bD = 0;
        this.Cke = void 0;
        this.N8e = e =>
        {
            1 === e && this.Cke?.(this.bD)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIExtendToggle], [0, UE.UIText]];
        this.BtnBindInfo = [[1;
this.N8e]]
    }
    SetShopId(e)
    {
        this.mMo = e
    }
    SetOnToggle(e)
    {
        this.Cke = e
    }
    Refresh(e)
    {
        this.bD = e;
        e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(this.mMo, e);
        this.GetText(0)?.SetText(e ? e.Name : "")
    }
    SetToggleState(e)
    {
        e = e ? 1 : 0;
        this.GetExtendToggle(1)?.SetToggleState(e, !1)
    }
    GetKey(e)
    {
        return e
    }
}
exports.RoverlikeShopSubTabItem = RoverlikeShopSubTabItem;
//# sourceMappingURL=RoverlikeShopSubTabItem.js.map
