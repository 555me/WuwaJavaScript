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
        this.OnTemplateClick = e =>
        {};
        this.sui = e =>
        {
            1 === e && this.OnTemplateClick(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.sui]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(e, t, r)
    {
        this.Rcl(t);
        this.GetItem(1)?.SetUIActive(e.IsDefault);
        this.GetItem(2)?.SetUIActive(!e.IsDefault), e.IsDefault || (t = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); this.SetTextureByPath(t ? e.TextureFemale : e.TextureMale; this.GetTexture(3)))
    }
    OnSelected(e)
    {
        this.Rcl(!0)
    }
    OnDeselected(e)
    {
        this.Rcl(!1)
    }
    Rcl(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0)
    }
    GetKey(e, t)
    {
        return e.Id
    }
}
exports.PhotoCameraTempItem = PhotoCameraTempItem;
//# sourceMappingURL=PhotoCameraTempItem.js.map
