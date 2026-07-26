"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideRoleItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeOutsideRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickCb = void 0;
        this.IsGridSelected = void 0;
        this.GetHasRedDot = void 0;
        this.$8i = void 0;
        this.sui = t =>
        {
            this.$8i && (1 === t ? this.OnClickCb?.(this.$8i; this.GridIndex) : this.IsGridSelected?.(this.$8i; this.GridIndex) && this.GetExtendToggle(0)?.SetToggleState(1, !1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.sui]]
    }
    Refresh(t, i, s)
    {
        this.$8i = t;
        this.GridIndex = s;
        var e = this.GetTexture(1);
        e = (e && (t.IconPath && this.SetTextureByPath(t.IconPath, e); e.SetChangeColor(!t.Unlocked, e.changeColor)); this.GetItem(2)?.SetUIActive(!t.Unlocked); this.GetHasRedDot?.(t, s) ?? t.HasRedDot ?? !1);
        e = (this.GetItem(3)?.SetUIActive(e); this.IsGridSelected?.(t, s) ?? i);
        this.GetExtendToggle(0)?.SetToggleState(e ? 1 : 0, !1)
    }
    Clear()
    {
        this.$8i = void 0
    }
    GetKey(t, i)
    {
        return t.RoleId
    }
}
exports.RoverlikeOutsideRoleItem = RoverlikeOutsideRoleItem;
//# sourceMappingURL=RoverlikeOutsideRoleItem.js.map
