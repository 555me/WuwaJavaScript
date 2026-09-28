"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoBattleData = void 0;
const puerts_1 = require("puerts");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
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
        this.fXc = new Map;
        this.wXe = void 0;
        this.tyo = new Set;
        this.GXe = () =>
        {
            this.wXe = void 0;
            for (const e of this.tyo) e.RefreshSkillCd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; e.GetButtonType());
            this.tyo.clear()
        }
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
        this.fXc.clear();
        this.wXe && (TimerSystem_1.TimerSystem.Remove(this.wXe); this.wXe = void 0);
        this.tyo.clear()
    }
    SkillCountChanged(e)
    {
        this.ygy(e)
    }
    SkillRemainCdChanged(e)
    {
        this.ygy(e)
    }
    ygy(e)
    {
        for (const t of e.SkillCdInfoMap.keys())
            for (const r of this.fXc.values()) r.GetSkillId() === t && this.tyo.add(r);
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe))
    }
    SetBehaviorTreeVar(e)
    {
        var t, r;
        i = new Map;
        for ([t, r] of Object.entries(e)) i.set(t, r);
        this.BehaviorDelegate.SetBehaviorTreeVarRelation(i)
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
    GetUpgradeCount()
    {
        return this.GetBehaviorTreeVarToNumber(IQuest_1.EKurotatoSystemVarType.UpgradeCount)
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
        return this.GetPlayerAttrSet()?.Attrs_?.Get(e) ?? 0
    }
    GetPlayerAttrSet()
    {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity?.GetSkillComp()?.AttrSet_
    }
    IsPlayerPropertyLocked(e)
    {
        return this.GetPlayerAttrSet()?.IsAttrValueLocked(e) ?? !1
    }
    GetPlayerPropertyLockedValue(e)
    {
        var t;
        r = this.GetPlayerAttrSet();
        return r ? (t = (0, puerts_1.$ref)(0); r.GetLockedAttrValue(e, t), (0, puerts_1.$unref)(t)) : 0
    }
    AssignAllPlayerAttrListen(e)
    {
        var t = this.GetPlayerAttrSet();
        return !!t && (t.AssignAllAttrListen(e), !0)
    }
    RemoveAllPlayerAttrListen(e)
    {
        this.GetPlayerAttrSet()?.RemoveAllAttrListen(e)
    }
}
exports.KurotatoBattleData = KurotatoBattleData;
//# sourceMappingURL=KurotatoBattleData.js.map
