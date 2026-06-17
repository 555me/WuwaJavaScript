"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoBattleData = void 0;
const IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
BehaviorTreeUpdateDelegateProxy_1 = require("../../GeneralLogicTree/BaseBehaviorTree/BehaviorTreeUpdateDelegateProxy");
class KurotatoBattleData
{

    constructor()
    {

        this.BehaviorDelegate = new BehaviorTreeUpdateDelegateProxy_1.BehaviorTreeUpdateDelegateProxy
    }
    static Create()
    {

        return new KurotatoBattleData
    }
    Clear()
    {

        this.BehaviorDelegate?.Clear()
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

        return (ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscPlayerEntity?.GetSkillComp()?.AttrSet_?.Attrs_)?.Get(e) ?? 0
    }
}
exports.KurotatoBattleData = KurotatoBattleData;
//# sourceMappingURL=KurotatoBattleData.js.map
