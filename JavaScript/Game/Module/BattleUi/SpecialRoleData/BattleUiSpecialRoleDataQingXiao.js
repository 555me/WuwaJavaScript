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
        this.kwy = !1;
        this.Gwy = !1;
        this.Owy = () =>
        {
            this.Fwy()
        };
        this.Nwy = (e, t) =>
        {
            this.bHa && (this.Gwy = t; this.Fwy())
        }
    }
    OnInit()
    {
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1;
        this.bHa && (this.RoleData?.ListenForTagSignificantChanged(1240500183; this.Nwy, !0), HudUnitManager_1.HudUnitManager.GetIsInitHud() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HudInited; this.Owy))
    }
    OnClear()
    {
        this.bHa && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.HudInited; this.Owy) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HudInited; this.Owy); this.Gwy = !1; this.Fwy(); this.bHa = !1)
    }
    OnChangeRole(e)
    {
        this.bHa && this.Fwy()
    }
    Fwy()
    {
        HudUnitManager_1.HudUnitManager.GetIsInitHud() && (this.RoleData?.IsCurEntity && this.Gwy ? this.Vwy() : this.Hwy())
    }
    Vwy()
    {
        this.kwy || (this.kwy = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddStrengthItem, 6))
    }
    Hwy()
    {
        this.kwy && (this.kwy = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveStrengthItem, 6))
    }
}
exports.BattleUiSpecialRoleDataQingXiao = BattleUiSpecialRoleDataQingXiao;
//# sourceMappingURL=BattleUiSpecialRoleDataQingXiao.js.map
