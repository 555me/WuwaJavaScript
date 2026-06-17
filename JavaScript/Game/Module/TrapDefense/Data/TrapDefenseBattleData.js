"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBattleData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
TrapDefenseBattleExploreSkillData_1 = require("../../GameMainView/TrapDefense/Data/TrapDefenseBattleExploreSkillData");
TrapDefenseBattleSkillData_1 = require("../../GameMainView/TrapDefense/Data/TrapDefenseBattleSkillData");
TrapDefenseBattleDefine_1 = require("../../GameMainView/TrapDefense/TrapDefenseBattleDefine");
TowerDefenseEventController_1 = require("../../TowerDefenseEvent/TowerDefenseEventController");
class TrapDefenseBattleData
{

    constructor()
    {

        this.u9u = new Map;
        this.Mkd = new Map;
        this.cQc = new Map;
        this.fXc = new Map;
        this.IsShopOpen = !1;
        this.IsSpecialShow = !1;
        this.PreviewCountDown = 0;
        this.ComboNum = 0;
        this.HasStartAkEvent = !1
    }
    static Create()
    {

        var e = new TrapDefenseBattleData;
        return e.AU(), e
    }
    AU()
    {}
    Ekd(e, t)
    {

        let r = this.Mkd.get(e);
        r || (r = new Set; this.Mkd.set(e, r)), r.add(t)
    }
    Ikd(e, t)
    {

        e = this.Mkd.get(e);
        e && e.delete(t)
    }
    Tkd()
    {

        this.Mkd.clear()
    }
    Clear()
    {

        this.u9u.clear();
        this.cQc.clear();
        this.fXc.clear();
        this.Tkd()
    }
    AddTreeVarUpdateDelegate(e, t)
    {

        var r;
        a = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
        a && a.Tree && ((r = this.u9u.get(e)) ? a.Tree.AddTreeVarUpdateDelegate(r, t) : this.Ekd(e, t))
    }
    RemoveTreeVarUpdateDelegate(e, t)
    {

        var r;
        a = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
        a && a.Tree && ((r = this.u9u.get(e)) ? a.Tree.RemoveTreeVarUpdateDelegate(r, t) : this.Ikd(e, t))
    }
    SetBehaviorTreeVar(e)
    {

        this.u9u.clear();
        var t, r;
        a = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
        for ([t, r] of Object.entries(e))
        {

            var i = t;
            n = (this.u9u.set(i, r); this.Mkd.get(i));
            if (n && a && a.Tree)
            {

                for (const s of n) a.Tree.AddTreeVarUpdateDelegate(r, s), s(void 0, a.Tree.GetTreeVarByKey(r));
                this.Mkd.delete(i)
            }
        }
    }
    bkd(e)
    {

        e = this.u9u.get(e);
        if (e)
        {

            var t = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
            if (t) return t.Tree?.GetTreeVarByKey(e)
        }
    }
    GetBehaviorTreeVarToNumber(e)
    {

        e = this.bkd(e);
        return MathUtils_1.MathUtils.LongToNumber(e?.oTs ?? 0)
    }
    GetGoldNum()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.Gold)
    }
    GetHealth()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.Health)
    }
    GetBatch()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.Batch)
    }
    GetMaxBatch()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.MaxBatch)
    }
    GetTrapCount()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.TrapCount)
    }
    GetMaxTrapCount()
    {

        return this.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.MaxTrapCount)
    }
    GetCurrentPurificationItemCount()
    {

        var e = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(TrapDefenseBattleDefine_1.TRAPDEFENSE_PURIFICATION_ID);
        return e ? e.InventoryCount : 0
    }
    GetPurificationItemConsume()
    {

        return TowerDefenseEventController_1.TowerDefenseEventController.RaycastResult.PollutedNum
    }
    get IsPurificationItemEnough()
    {

        return this.GetCurrentPurificationItemCount() >= this.GetPurificationItemConsume()
    }
    SetTechParamMapVar(e)
    {

        if (void 0 !== e)
        {

            this.cQc.clear();
            for (var [t, r] of Object.entries(e)) this.cQc.set(Number(t), r)
        }
    }
    GetSlotCount()
    {

        return this.cQc.get(Protocol_1.Aki.Protocol.xHc.Proto_SlotCount) ?? 0
    }
    GetAuxiliaryLimit()
    {

        return this.cQc.get(Protocol_1.Aki.Protocol.xHc.Proto_AuxiliaryCount) ?? 1
    }
    get IsCanBuildMachine()
    {

        var e;
        t = ModelManager_1.ModelManager.TrapDefenseModel.GetCurrentBatchData();
        return !!t && (e = TowerDefenseEventController_1.TowerDefenseEventController.IsInPreview(), t.CanBuildMachine) && e
    }
    SetShopOpen(e)
    {

        this.IsShopOpen = e
    }
    SetPreviewCountDown(e)
    {

        this.PreviewCountDown = e
    }
    SetComboNum(e)
    {

        this.ComboNum = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseComboNumChange, e)
    }
    SetSpecialShow(e)
    {

        this.IsSpecialShow = e
    }
    GetSkillData(e)
    {

        let t = this.fXc.get(e);
        return t || ((t = new(e === InputMappingsDefine_1.actionMappings.塔防道具 ? TrapDefenseBattleExploreSkillData_1.TrapDefenseBattleExploreSkillData : TrapDefenseBattleSkillData_1.TrapDefenseBattleSkillData)).InitData(e); this.fXc.set(e, t)), t
    }
    RefreshExploreSkillData()
    {

        var e;
        t = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
        r = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(t);
        r && 5 === r.SkillType && ((r = this.GetSkillData(InputMappingsDefine_1.actionMappings.塔防道具)).SetExploreSkillId(t); t = ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(!1); e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelDataHasShop(); r.SetVisible(t && e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; r.GetButtonType()))
    }
    nYc(e)
    {

        for (const t of e.SkillCdInfoMap.keys())
            for (const r of this.fXc.values()) r.GetSkillId() === t && (r.RefreshSkillCd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; r.GetButtonType()))
    }
    EquipExplorePhantomSkill()
    {

        this.RefreshExploreSkillData()
    }
    SkillCountChanged(e)
    {

        this.nYc(e)
    }
    SkillRemainCdChanged(e)
    {

        this.nYc(e)
    }
    GetExploreSkillId()
    {

        return this.GetSkillData(InputMappingsDefine_1.actionMappings.塔防道具).GetSkillId()
    }
    SetHasStartAkEvent(e)
    {

        this.HasStartAkEvent = e
    }
}
exports.TrapDefenseBattleData = TrapDefenseBattleData;
//# sourceMappingURL=TrapDefenseBattleData.js.map
