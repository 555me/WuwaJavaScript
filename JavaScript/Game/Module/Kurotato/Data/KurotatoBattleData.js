"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoBattleData = void 0;
const IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
KurotatoBattleSkillData_1 = require("../../GameMainView/Kurotato/Data/KurotatoBattleSkillData");
BehaviorTreeUpdateDelegateProxy_1 = require("../../GeneralLogicTree/BaseBehaviorTree/BehaviorTreeUpdateDelegateProxy");
DODGE_SKILL_ID = 700105;
class KurotatoBattleData
{
    constructor()
    {
        this.BehaviorDelegate = new BehaviorTreeUpdateDelegateProxy_1.BehaviorTreeUpdateDelegateProxy;
        this.fXc = new Map
    }
    static Create()
    {
        return new KurotatoBattleData
    }
    InitBattleSkillData()
    {
        var e = new KurotatoBattleSkillData_1.KurotatoBattleSkillData(DODGE_SKILL_ID);
        e.InitData(InputMappingsDefine_1.actionMappings.闪避);
        this.fXc.set(InputMappingsDefine_1.actionMappings.闪避, e)
    }
    GetBattleSkillData(e)
    {
        return this.fXc.get(e)
    }
    Clear()
    {
        this.BehaviorDelegate.Clear();
        this.fXc.clear()
    }
    SkillCountChanged(e)
    {
        this.nYc(e)
    }
    SkillRemainCdChanged(e)
    {
        this.nYc(e)
    }
    nYc(e)
    {
        for (const t of e.SkillCdInfoMap.keys())
            for (const r of this.fXc.values()) r.GetSkillId() === t && (r.RefreshSkillCd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; r.GetButtonType()))
    }
    SetBehaviorTreeVar(e)
    {
        var t, r;
        a = new Map;
        for ([t, r] of Object.entries(e)) a.set(t, r);
        this.BehaviorDelegate.SetBehaviorTreeVarRelation(a)
    }
    GetBehaviorTreeVar(e)
    {
        return this.BehaviorDelegate.GetBehaviorTreeVar(e)
    }
    GetBehaviorTreeVarToNumber(e)
    {
        return this.BehaviorDelegate.GetBehaviorTreeVarToNumber(e)
    }
    GetCurrencyCount()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.Gold)
    }
    GetRoleLevel()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.RoleLevel)
    }
    GetRoleExp()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.TotalRoleExp)
    }
    GetBatchConfigId()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.BatchConfigId)
    }
    GetBatch()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.Batch)
    }
    GetBatchType()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.BatchType)
    }
    GetMaxBatch()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.MaxBatch)
    }
    GetChestCount()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.TreasureBoxCount)
    }
    GetComboKillCount()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.ConsecutiveKillCount)
    }
    GetGoldGainEfficiency()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.GoldGainEfficiency)
    }
    GetSpareGold()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.SpareGold)
    }
    GetPlayerPropertyValue(e)
    {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        return t ? (t.KscPlayerEntity?.GetSkillComp()?.AttrSet_?.Attrs_)?.Get(e) ?? 0 : 0
    }
}
exports.KurotatoBattleData = KurotatoBattleData;
//# sourceMappingURL=KurotatoBattleData.js.map
