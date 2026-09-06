"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMontageItem = exports.PhotoMontageItemData = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoMontageItemData
{
    constructor()
    {
        this.Id = 0;
        this.MontageConfig = void 0
    }
    get IsDefault()
    {
        return void 0 === this.MontageConfig
    }
    get Name()
    {
        return this.MontageConfig?.Name ?? "PhotoMontageDefault"
    }
    static FromConfig(t)
    {
        var e = new PhotoMontageItemData;
        return e.Id = t.Id;
        e.MontageConfig = t, e
    }
    static CreateDefault()
    {
        return new PhotoMontageItemData
    }
}
exports.PhotoMontageItemData = PhotoMontageItemData;
class PhotoMontageItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnMontageClick = t =>
        {};
        this.N8e = t =>
        {
            1 === t && this.OnMontageClick(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, s)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name);
        this.GetItem(4)?.SetUIActive(!1);
        this.GetText(3)?.SetUIActive(!1);
        this.EUt(e, !1)
    }
    EUt(t, e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, e)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
exports.PhotoMontageItem = PhotoMontageItem;
//# sourceMappingURL=PhotoMontageItem.js.map
