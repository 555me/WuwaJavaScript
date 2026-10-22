"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataAiMiSi = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
HudUnitManager_1 = require("../../HudUnit/HudUnitManager");
BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
mechanicalTag = 225676701;
class BattleUiSpecialRoleDataAiMiSi extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.bHa = !1;
        this.blS = !1;
        this.PlS = !1;
        this.nxy = () =>
        {
            this.AlS()
        };
        this.DlS = (e, t) =>
        {
            this.bHa && (this.PlS = t; this.AlS())
        }
    }
    OnInit()
    {
        var e;
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1;
        this.bHa && (e = ModelManager_1.ModelManager.BattleUiModel.GetCount(0) + 1, ModelManager_1.ModelManager.BattleUiModel.SetCount(0, e), ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(10); this.RoleData?.ListenForTagSignificantChanged(mechanicalTag; this.DlS, !0), ControllerHolder_1.ControllerHolder.HudUnitController.GetIsInitHud() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HudInited; this.nxy))
    }
    OnClear()
    {
        var e;
        this.bHa && (this.PlS = !1; this.AlS(); this.bHa = !1; e = Math.max(ModelManager_1.ModelManager.BattleUiModel.GetCount(0) - 1, 0), ModelManager_1.ModelManager.BattleUiModel.SetCount(0, e), e <= 0) && ControllerHolder_1.ControllerHolder.HudUnitController.TryDestroyHud(10)
    }
    OnChangeRole(e)
    {
        this.bHa && this.AlS()
    }
    AlS()
    {
        HudUnitManager_1.HudUnitManager.GetIsInitHud() && (this.RoleData?.IsCurEntity && this.PlS ? this.UlS() : this.xlS())
    }
    UlS()
    {
        this.blS || (this.blS = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddStrengthItem, 5))
    }
    xlS()
    {
        this.blS && (this.blS = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveStrengthItem, 5))
    }
}
exports.BattleUiSpecialRoleDataAiMiSi = BattleUiSpecialRoleDataAiMiSi;
//# sourceMappingURL=BattleUiSpecialRoleDataAiMiSi.js.map
