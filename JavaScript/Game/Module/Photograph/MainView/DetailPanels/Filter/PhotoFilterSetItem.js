"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFilterSetItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoFilterSetItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.OnFilterClick = t =>
        {};
        this.OnEditClick = t =>
        {};
        this.N8e = t =>
        {
            1 === t && this.OnFilterClick(this.Pe)
        };
        this.nZS = () =>
        {
            this.OnEditClick(this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [5, UE.UIButtonComponent], [6, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.N8e], [5;
this.nZS]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.SetTextureByPath(t.SpritePath; this.GetTexture(3)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.NameTextId);
        this.BNe(t);
        this.sZS(e);
        this.SetToggleState(e, !1)
    }
    SetToggleState(t, e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, e)
    }
    OnSelected(t)
    {
        this.SetToggleState(!0, t);
        this.sZS(!0)
    }
    OnDeselected(t)
    {
        this.SetToggleState(!1, t);
        this.sZS(!1)
    }
    GetKey(t, e)
    {
        return t.Id
    }
    BNe(t)
    {
        t = !0 === ModelManager_1.ModelManager.MenuModel.FilterChangedMap.get(t.Id);
        this.GetSprite(6)?.SetUIActive(t)
    }
    sZS(t)
    {
        this.GetButton(5)?.RootUIComp.SetUIActive(t)
    }
}
exports.PhotoFilterSetItem = PhotoFilterSetItem;
//# sourceMappingURL=PhotoFilterSetItem.js.map
