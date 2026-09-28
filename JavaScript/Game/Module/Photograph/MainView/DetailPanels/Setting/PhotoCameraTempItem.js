"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraTempItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class PhotoCameraTempItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnTemplateClick = t =>
        {};
        this.yil = void 0;
        this.GIM = t =>
        {
            this.OIM()
        };
        this.sui = t =>
        {
            1 === t && this.OnTemplateClick(this.GridIndex)
        }
    }
    SetViewModel(t)
    {
        this.yil = t
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.sui]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0;
        this.yil.OnSwitchingModeChanged.add(this.GIM);
        this.OIM()
    }
    OnBeforeDestroy()
    {
        this.yil.OnSwitchingModeChanged.delete(this.GIM)
    }
    OIM()
    {
        this.GetExtendToggle(0)?.SetSelfInteractive(!this.yil.IsSwitchingMode)
    }
    Refresh(t, e, s)
    {
        this.Rcl(e);
        this.GetItem(1)?.SetUIActive(t.IsDefault);
        this.GetItem(2)?.SetUIActive(!t.IsDefault), t.IsDefault || (e = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); this.SetTextureByPath(e ? t.TextureFemale : t.TextureMale; this.GetTexture(3)))
    }
    OnSelected(t)
    {
        this.Rcl(!0)
    }
    OnDeselected(t)
    {
        this.Rcl(!1)
    }
    Rcl(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0)
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
exports.PhotoCameraTempItem = PhotoCameraTempItem;
//# sourceMappingURL=PhotoCameraTempItem.js.map
