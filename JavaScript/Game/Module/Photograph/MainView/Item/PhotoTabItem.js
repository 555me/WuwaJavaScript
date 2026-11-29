"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoTabItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class PhotoTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.OnTabClick = t =>
        {};
        this.m6S = t =>
        {
            1 === t && this.OnTabClick(this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.m6S]]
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
exports.PhotoTabItem = PhotoTabItem;
//# sourceMappingURL=PhotoTabItem.js.map
