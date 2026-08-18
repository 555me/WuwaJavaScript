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
        this.Vry = !1;
        this.Hry = !1;
        this.$ry = () =>
        {
            this.Wry()
        };
        this.Kry = (e, t) =>
        {
            this.bHa && (this.Hry = t; this.Wry())
        }
    }
    OnInit()
    {
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1;
        this.bHa && (this.RoleData?.ListenForTagSignificantChanged(1240500183; this.Kry, !0), HudUnitManager_1.HudUnitManager.GetIsInitHud() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HudInited; this.$ry))
    }
    OnClear()
    {
        this.bHa && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.HudInited; this.$ry) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HudInited; this.$ry); this.Hry = !1; this.Wry(); this.bHa = !1)
    }
    OnChangeRole(e)
    {
        this.bHa && this.Wry()
    }
    Wry()
    {
        HudUnitManager_1.HudUnitManager.GetIsInitHud() && (this.RoleData?.IsCurEntity && this.Hry ? this.Qry() : this.Xry())
    }
    Qry()
    {
        this.Vry || (this.Vry = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddStrengthItem, 6))
    }
    Xry()
    {
        this.Vry && (this.Vry = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveStrengthItem, 6))
    }
}
exports.BattleUiSpecialRoleDataQingXiao = BattleUiSpecialRoleDataQingXiao;
//# sourceMappingURL=BattleUiSpecialRoleDataQingXiao.js.map
