"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoOptionItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class FightPhotoOptionItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.OnToggleClick = t =>
        {};
        this.kqe = () =>
        {
            this.OnToggleClick(this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.SetTextureByPath(t.Picture; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name);
        var r = ModelManager_1.ModelManager.FightPhotoModel.GetCameraConditionRecommend();
        this.GetSprite(3)?.SetUIActive(r.FilterIds.has(t.Id))
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(0)
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
exports.FightPhotoOptionItem = FightPhotoOptionItem;
//# sourceMappingURL=FightPhotoOptionItem.js.map
