"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoWeatherItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoWeatherItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnWeatherClick = t =>
        {};
        this.N8e = t =>
        {
            1 === t && this.OnWeatherClick(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, i)
    {
        var s = t.IsDefault;
        this.GetItem(1)?.SetUIActive(s);
        this.GetItem(2)?.SetUIActive(!s), s || (this.SetSpriteByPath(t.Icon; this.GetSprite(4), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name));
        this.GetSprite(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1);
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
        return t.IsDefault ? -1 : t.WeatherId
    }
}
exports.PhotoWeatherItem = PhotoWeatherItem;
//# sourceMappingURL=PhotoWeatherItem.js.map
