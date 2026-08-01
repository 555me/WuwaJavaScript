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
        this.tny = !1;
        this.iny = !1;
        this.rny = !1;
        this.ony = () =>
        {
            this.nny()
        };
        this.sny = (t, e) =>
        {
            this.bHa && (this.iny = e; this.nny())
        }
    }
    OnInit()
    {
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1;
        this.bHa && (this.RoleData?.ListenForTagSignificantChanged(1240500183; this.sny, !0), HudUnitManager_1.HudUnitManager.GetIsInitHud() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HudInited; this.ony))
    }
    OnClear()
    {
        this.bHa && (this.iny = !1; this.nny(); this.bHa = !1)
    }
    OnChangeRole(t)
    {
        this.bHa && (this.rny = t; this.nny())
    }
    nny()
    {
        HudUnitManager_1.HudUnitManager.GetIsInitHud() && (this.rny && this.iny ? this.hny() : this.lny())
    }
    hny()
    {
        this.tny || (this.tny = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddStrengthItem, 6))
    }
    lny()
    {
        this.tny && (this.tny = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveStrengthItem, 6))
    }
}
exports.BattleUiSpecialRoleDataQingXiao = BattleUiSpecialRoleDataQingXiao;
//# sourceMappingURL=BattleUiSpecialRoleDataQingXiao.js.map
