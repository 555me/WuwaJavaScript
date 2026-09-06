"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCharacterSubTabItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class PhotoCharacterSubTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.OnSubTabClick = t =>
        {};
        this.N8e = t =>
        {
            1 === t && this.OnSubTabClick(this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, s)
    {
        this.Pe = t;
        this.SetSpriteByPath(t.Icon; this.GetSprite(1), !1);
        this.GetItem(2)?.SetUIActive(!1)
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
exports.PhotoCharacterSubTabItem = PhotoCharacterSubTabItem;
//# sourceMappingURL=PhotoCharacterSubTabItem.js.map
