"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeRoleToggleItem = exports.MatchThreeRoleToggleData = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
class MatchThreeRoleToggleData
{
    constructor()
    {
        this.RoleId = 0;
        this.IsUnlocked = !1;
        this.PreLevel = 0;
        this.ShowRedDot = !1
    }
}
exports.MatchThreeRoleToggleData = MatchThreeRoleToggleData;
class MatchThreeRoleToggleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Wst = void 0;
        this.NTt = void 0;
        this.kqe = t =>
        {
            this.Wst && this.NTt?.(this.Wst.RoleId; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggleTextureTransition], [2, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    SetClickCallback(t)
    {
        this.NTt = t
    }
    Refresh(t, e, i)
    {
        this.Wst = t;
        this.wke(t.IsUnlocked);
        this.GetItem(3)?.SetUIActive(t.ShowRedDot && t.IsUnlocked);
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, !1);
        e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetRoleConfig(t.RoleId);
        e && this.pOp(e)
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(1, !1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(0, !1)
    }
    wke(t)
    {
        this.GetItem(2)?.SetUIActive(!t);
        var e = this.GetExtendToggle(0);
        e && (e.bLockStateOnSelect = t)
    }
    async pOp(t)
    {
        var e;
        t.RoleIcon && t.RoleSelIcon && (e = this.GetUiExtendToggleTextureTransition(1)) && (await this.SetExtendToggleTextureTransitionGroupByPath(t.RoleIcon, e, [0, 1, 2]), await this.SetExtendToggleTextureTransitionGroupByPath(t.RoleSelIcon, e, [3, 4, 5]))
    }
}
exports.MatchThreeRoleToggleItem = MatchThreeRoleToggleItem;
//# sourceMappingURL=MatchThreeRoleToggleItem.js.map
