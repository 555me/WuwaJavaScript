"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataQingXiao = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
HudUnitManager_1 = require("../../HudUnit/HudUnitManager");
BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataQingXiao extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.bHa = !1;
        this.ixy = !1;
        this.rxy = !1;
        this.nxy = () =>
        {
            this.sxy()
        };
        this.axy = (e, t) =>
        {
            this.bHa && (this.rxy = t; this.sxy())
        }
    }
    OnInit()
    {
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1;
        this.bHa && (this.RoleData?.ListenForTagSignificantChanged(1240500183; this.axy, !0), HudUnitManager_1.HudUnitManager.GetIsInitHud() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HudInited; this.nxy))
    }
    OnClear()
    {
        this.bHa && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.HudInited; this.nxy) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HudInited; this.nxy); this.rxy = !1; this.sxy(); this.bHa = !1)
    }
    OnChangeRole(e)
    {
        this.bHa && this.sxy()
    }
    sxy()
    {
        HudUnitManager_1.HudUnitManager.GetIsInitHud() && (this.RoleData?.IsCurEntity && this.rxy ? this.hxy() : this.lxy())
    }
    hxy()
    {
        this.ixy || (this.ixy = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddStrengthItem, 6))
    }
    lxy()
    {
        this.ixy && (this.ixy = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveStrengthItem, 6))
    }
}
exports.BattleUiSpecialRoleDataQingXiao = BattleUiSpecialRoleDataQingXiao;
//# sourceMappingURL=BattleUiSpecialRoleDataQingXiao.js.map
