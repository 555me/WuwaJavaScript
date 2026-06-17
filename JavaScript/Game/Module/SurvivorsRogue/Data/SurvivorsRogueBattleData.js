"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueBattleData = void 0;
const IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
SurvivorsRogueBattleSkillData_1 = require("../../GameMainView/SurvivorsRogue/Data/SurvivorsRogueBattleSkillData");
BehaviorTreeUpdateDelegateProxy_1 = require("../../GeneralLogicTree/BaseBehaviorTree/BehaviorTreeUpdateDelegateProxy");
ACTIVE_SKILL_ID = 220003;
DODGE_SKILL_ID = 100001;
class SurvivorsRogueBattleData
{

    constructor()
    {

        this.BehaviorDelegate = new BehaviorTreeUpdateDelegateProxy_1.BehaviorTreeUpdateDelegateProxy;
        this.fXc = new Map
    }
    static Create()
    {

        return new SurvivorsRogueBattleData
    }
    InitBattleSkillData()
    {

        this.fXc.set(InputMappingsDefine_1.actionMappings.技能1; this.pxd(ACTIVE_SKILL_ID, InputMappingsDefine_1.actionMappings.技能1));
        this.fXc.set(InputMappingsDefine_1.actionMappings.闪避; this.pxd(DODGE_SKILL_ID, InputMappingsDefine_1.actionMappings.闪避))
    }
    pxd(e, t)
    {

        e = new SurvivorsRogueBattleSkillData_1.SurvivorsRogueBattleSkillData(e);
        return e.InitData(t), e
    }
    GetBattleSkillData(e)
    {

        return this.fXc.get(e)
    }
    Clear()
    {

        this.BehaviorDelegate?.Clear();
        this.fXc.clear()
    }
    IsCoinEfficiencyEnhance()
    {

        return !0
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

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.Gold)
    }
    GetBatch()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.Batch)
    }
    GetMaxBatch()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.MaxBatch)
    }
    GetChestCount()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.TreasureBoxCount)
    }
    GetComboKillCount()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.ConsecutiveKillCount)
    }
    GetGoldGainEfficiency()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.GoldGainEfficiency)
    }
    get EndlessWaveEnabled()
    {

        return 1 === this.GetBehaviorTreeVarToNumber(IQuest_1.ESurvivorsRougeSystemVarType.EndlessBatchLimit)
    }
    EquipExplorePhantomSkill()
    {}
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
}
exports.SurvivorsRogueBattleData = SurvivorsRogueBattleData;
//# sourceMappingURL=SurvivorsRogueBattleData.js.map
