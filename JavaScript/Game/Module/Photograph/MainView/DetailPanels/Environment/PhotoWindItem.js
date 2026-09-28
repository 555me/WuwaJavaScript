"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoWindItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoWindItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnWindClick = t =>
        {};
        this.N8e = t =>
        {
            1 === t && this.OnWindClick(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UIItem], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, i, e)
    {
        var s = t.IsDefault;
        this.GetItem(1)?.SetUIActive(s);
        this.GetItem(2)?.SetUIActive(!s), s || (this.SetSpriteByPath(t.Icon; this.GetSprite(4), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name));
        this.GetItem(6)?.SetUIActive(!1);
        this.GetSprite(5)?.SetUIActive(!1);
        this.EUt(i, !1)
    }
    EUt(t, i)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, i)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    GetKey(t, i)
    {
        return t.IsDefault ? -1 : t.Id
    }
}
exports.PhotoWindItem = PhotoWindItem;
//# sourceMappingURL=PhotoWindItem.js.map
