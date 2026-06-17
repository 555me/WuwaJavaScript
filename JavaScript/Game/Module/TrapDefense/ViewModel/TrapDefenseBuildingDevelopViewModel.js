"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopViewModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "../../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    TrapDefenseBuildingDevelopData_1 = require("../Data/TrapDefenseBuildingDevelopData");
class TrapDefenseBuildingDevelopViewModel {
    constructor() {
        this.Model = void 0, this.IsInDungeon = !1, this.CurRecommendLevel = void 0, this.TabDataList = [], this
            .AuxiliaryDataMap = new Map, this.BuildingDataMap = new Map, this.RemainPoints = 0, this
            .InAuxiliaryData = [], this.InAuxiliaryDataMap = new Map, this.InBuildingData = [], this
            .InBuildingDataMap = new Map, this.SlotList = [], this.LevelUnlockAuxiliary = new Map, this
            .LevelUnlockBuilding = new Map, this.v6i = 999
    }
    static Create(e) {
        var t = new TrapDefenseBuildingDevelopViewModel;
        return t.Model = e, t
    }
    SetIsInDungeon(e) {
        this.IsInDungeon = e
    }
    SetCurRecommendLevel(e) {
        this.CurRecommendLevel = e
    }
    GetIsRecommendOrgan(e) {
        if (this.CurRecommendLevel && e.IsBuilding) return !!this.CurRecommendLevel.Config.DefaultBuildingType
            .includes(e.GetDataType()) || void 0
    }
    GetTabList() {
        var e = [];
        return e.push(this.xXu(0)), this.IsInDungeon ? (0 < this.BuildingDataMap.size && e.push(this.xXu(1)), 0 <
            this.AuxiliaryDataMap.size && e.push(this.xXu(2))) : (e.push(this.xXu(1)), e.push(this.xXu(2))), e
    }
    SetRemainPoints(e) {
        this.RemainPoints = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .TrapDefenseLevelUpPointUpdate)
    }
    CheckAuxiliaryRedDot() {
        for (const e of this.AuxiliaryDataMap)
            if (e[1].CheckNeedRedDot()) return !0;
        return !1
    }
    CheckBuildingRedDot() {
        for (const e of this.BuildingDataMap)
            if (e[1].CheckNeedRedDot()) return !0;
        return !1
    }
    xXu(e) {
        var t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetDevelopTabConfig(e),
            e = {
                TabType: e,
                Icon: t.Icon,
                TabName: t.TabName
            };
        return this.IsInDungeon || (e.RedDot = t.RedDot || void 0), e
    }
    GetBuffData(e, t) {
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e);
        if (o) {
            o = (0, IComponent_1.getComponent)(o.ComponentsData, "SimpleCombatComponent");
            if (o) {
                var o = o.Id,
                    o = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1
                    .configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(o, t);
                if (o) return o = o.PropertyId, ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBaseProperty(o);
                Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 77, "GetBuffData Error", [
                    "templateId", e
                ], ["subId", t])
            }
        }
    }
    GetBranchName(e) {
        return "TowerDefense_BranchName_" + e
    }
    SetDevelopTab(e) {
        this.TabDataList = e
    }
    GetDevelopTabByData(e) {
        for (const t of this.TabDataList)
            if (e.GetPlacementType() === t.PlacementType) return t
    }
    InitDevelopInfo(e) {
        var t = e.dHc,
            e = e.mHc;
        for (const i of t) {
            var o = {
                    MachineType: 2,
                    DataType: i.s5n,
                    Level: i.F6n,
                    Branch: i.yHc
                },
                o = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(o);
            this.AuxiliaryDataMap.has(i.s5n) ? this.AuxiliaryDataMap.get(i.s5n)
                ?.UpdateId(o) : (o = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(o,
                    2), this.AuxiliaryDataMap.set(i.s5n, o)), this.AuxiliaryDataMap.get(i.s5n)
                .SetCurMaxLevel(i.SHc)
        }
        for (const n of e) {
            var r = {
                    MachineType: 1,
                    DataType: n.s5n,
                    Level: n.F6n,
                    Branch: n.yHc
                },
                r = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r);
            this.BuildingDataMap.has(n.s5n) ? this.BuildingDataMap.get(n.s5n)
                ?.UpdateId(r) : (r = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(r,
                    1), this.BuildingDataMap.set(n.s5n, r)), this.BuildingDataMap.get(n.s5n)
                .SetCurMaxLevel(n.SHc), this.BuildingDataMap.get(n.s5n)
                .SetBuildingPrice(n.wJc, n.LJc)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate)
    }
    UpdateDevelopInfo(e) {
        var t = e.dHc,
            e = e.mHc;
        for (const i of t) {
            var o = {
                    MachineType: 2,
                    DataType: i.s5n,
                    Level: i.F6n,
                    Branch: i.yHc
                },
                o = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(o);
            this.AuxiliaryDataMap.has(i.s5n) ? this.AuxiliaryDataMap.get(i.s5n)
                ?.UpdateId(o) : (o = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(o,
                    2), this.AuxiliaryDataMap.set(i.s5n, o)), this.AuxiliaryDataMap.get(i.s5n)
                .SetCurMaxLevel(i.SHc)
        }
        for (const n of e) {
            var r = {
                    MachineType: 1,
                    DataType: n.s5n,
                    Level: n.F6n,
                    Branch: n.yHc
                },
                r = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r);
            this.BuildingDataMap.has(n.s5n) ? this.BuildingDataMap.get(n.s5n)
                ?.UpdateId(r) : (r = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(r,
                    1), this.BuildingDataMap.set(n.s5n, r)), this.BuildingDataMap.get(n.s5n)
                .SetCurMaxLevel(n.SHc), this.BuildingDataMap.get(n.s5n)
                .SetBuildingPrice(n.wJc, n.LJc)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate)
    }
    GetHaveList() {
        var e = [
            [],
            [],
            [],
            [],
            []
        ];
        for (const t of this.AuxiliaryDataMap) e[0].push(t[1]);
        for (const o of this.BuildingDataMap) e[o[1].GetPlacementType()].push(o[1]);
        return e
    }
    GetCanAllReset() {
        for (const e of this.AuxiliaryDataMap)
            if (1 < e[1].GetLevel()) return !0;
        for (const t of this.BuildingDataMap)
            if (1 < t[1].GetLevel()) return !0;
        return !1
    }
    ResetAllOrgan() {
        for (const o of this.AuxiliaryDataMap) {
            var e = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(o[1].Id),
                e = {
                    MachineType: e.MachineType,
                    DataType: e.DataType,
                    Level: 1,
                    Branch: 0
                },
                e = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(e);
            o[1].UpdateId(e)
        }
        for (const r of this.BuildingDataMap) {
            var t = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(r[1].Id),
                t = {
                    MachineType: t.MachineType,
                    DataType: t.DataType,
                    Level: 1,
                    Branch: 0
                },
                t = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(t);
            r[1].UpdateId(t)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnDevelopResetAll)
    }
    OnItemUpdate(e) {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e);
        if (2 === t.MachineType) {
            if (!this.AuxiliaryDataMap.has(t.DataType)) return;
            var o = this.AuxiliaryDataMap.get(t.DataType),
                o = (o?.UpdateId(e), this.GetDevelopTabByData(o));
            if (!o) return;
            o.UpdateItemData(e)
        } else {
            if (!this.BuildingDataMap.has(t.DataType)) return;
            o = this.BuildingDataMap.get(t.DataType), t = (o?.UpdateId(e), this.GetDevelopTabByData(o));
            if (!t) return;
            t.UpdateItemData(e)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate)
    }
    CheckNeedOrganNew(e) {
        var t;
        return !!e.GetIsUnlock() && (t = e.GetDataType(), e = e.IsBuilding ? LocalStorageDefine_1
            .ELocalStoragePlayerKey.TrapDefenseBuildingClicked : LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrapDefenseAuxiliaryClicked, !(e = LocalStorage_1.LocalStorage.GetPlayer(e)) || !e.has(t))
    }
    SetOrganClicked(e) {
        var t, o;
        return !!e.GetIsUnlock() && (t = e.IsBuilding ? LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrapDefenseBuildingClicked : LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrapDefenseAuxiliaryClicked, o = LocalStorage_1.LocalStorage.GetPlayer(t) ?? new Set, e = e
            .GetDataType(), !o.has(e)) && (o.add(e), LocalStorage_1.LocalStorage.SetPlayer(t, o), !0)
    }
    InitInBattle(e) {
        this.InAuxiliaryData.length = 0, this.InAuxiliaryDataMap.clear(), this.InBuildingData.length = 0, this
            .InBuildingDataMap.clear();
        for (const r of e.dHc) {
            var t = {
                    MachineType: 2,
                    DataType: r.s5n,
                    Level: r.F6n,
                    Branch: r.yHc
                },
                t = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(t),
                t = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(t, 2);
            t.SetCurMaxLevel(r.SHc), t.IsInDungeon = !0, this.InAuxiliaryData.push(t), this.InAuxiliaryDataMap.set(r
                .s5n, t)
        }
        for (const i of e.mHc) {
            var o = {
                    MachineType: 1,
                    DataType: i.s5n,
                    Level: i.F6n,
                    Branch: i.yHc
                },
                o = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(o),
                o = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingDevelopItemData.Create(o, 1);
            o.SetCurMaxLevel(i.SHc), o.SetBuildingPrice(i.wJc, i.LJc), o.SetSellPrice(i.AJc), o.IsInDungeon = !0,
                this.InBuildingData.push(o), this.InBuildingDataMap.set(i.s5n, o)
        }
        this.InitSlot(e.DEs)
    }
    InitSlot(e) {
        var t, o = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetSlotCount();
        for (let e = this.SlotList.length; e < o; e++) {
            var r = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingSlotData.Create(e);
            this.SlotList.push(r)
        }
        for (const a of this.SlotList) a.InitSlotData(void 0);
        for (const s of e) void 0 !== s.cHc ? (t = this.InAuxiliaryDataMap.get(s.cHc.s5n)) ? this.SlotList[s.q6n]
            .InitSlotData(t) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "未找到对应辅助机ID", ["ID", s
                .cHc.s5n
            ]) : void 0 !== s.uHc && ((t = this.InBuildingDataMap.get(s.uHc.s5n)) ? (t.SetBuildingPrice(s.uHc.wJc, s
                    .uHc.LJc), t.SetSellPrice(s.uHc.AJc), this.SlotList[s.q6n].InitSlotData(t)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("TowerDefense", 77, "未找到对应建筑机关ID", ["ID", s.uHc.s5n]));
        e = ModelManager_1.ModelManager.TrapDefenseModel?.GetCurInstToLevelData();
        if (e) {
            for (const f of e.Config.ForceAuxiliaryType) {
                var i = this.InAuxiliaryDataMap.get(f);
                i ? i.SetLockInBattle(!0) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77,
                    "未找到对应强制携带辅助机ID", ["ID", f])
            }
            for (const l of e.Config.ForceBuildingType) {
                var n = this.InBuildingDataMap.get(l);
                n ? n.SetLockInBattle(!0) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77,
                    "未找到对应强制携带建筑ID", ["ID", l])
            }
        }
    }
    GetSlotData() {
        return this.SlotList
    }
    GetFirstEmptySlot() {
        for (const e of this.SlotList)
            if (void 0 === e.GetSlotData()) return e
    }
    IsSlotFull() {
        for (const e of this.SlotList)
            if (void 0 === e.GetSlotData()) return !1;
        return !0
    }
    GetInBattleDataByType(e) {
        if (0 === e) return this.InAuxiliaryData;
        var t = [];
        for (const o of this.InBuildingData) o.GetPlacementType() === e && t.push(o);
        return t
    }
    IsSlotData(e) {
        for (const t of this.SlotList)
            if (t.GetSlotData() === e) return t
    }
    CheckAuxiliarySlot(e) {
        let t = 0;
        for (const r of this.SlotList) {
            var o = r.GetSlotData();
            o && (t += o?.IsBuilding ? 0 : 1)
        }
        return e ? t < ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetAuxiliaryLimit() : 1 < t
    }
    QuickEquipOrgan() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData(),
            t = e.Config.RecommendAuxiliaryType,
            o = e.Config.RecommendBuildingType;
        for (let e = 0; e < t.length; e++) {
            var r = this.InAuxiliaryDataMap.get(t[e]);
            if (r) {
                if (e >= this.SlotList.length) break;
                this.SlotList[e].SetSlotData(r, !0)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "未找到对应辅助机ID", ["ID", t[e]])
        }
        for (let e = 0; e < o.length; e++) {
            var i = e + t.length;
            if (i >= this.SlotList.length) break;
            var n = this.InBuildingDataMap.get(o[e]);
            n ? this.SlotList[i].SetSlotData(n, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77,
                "未找到建筑ID", ["ID", o[e]])
        }
        for (let e = t.length + o.length; e < this.SlotList.length; e++) this.SlotList[e].SetSlotData(void 0, !0);
        !(3 === e.Config.ModeType) && ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .CheckNeedSellBuilding() ? this.tzc() : ModelManager_1.ModelManager.TrapDefenseModel
            .ViewModelBuildingDevelop.UploadSlotChange()
    }
    async EquipOrgan(t, o) {
        if (!(this.SlotList.length <= t)) {
            var t = this.SlotList[t],
                r = t.GetSlotData();
            let e = !0;
            if (r === o) {
                if (void 0 === r) return;
                e = t.SetSlotData(void 0)
            } else e = t.SetSlotData(o);
            e && (!(1 !== ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData()
                    .Config.ModeType) && ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                .CheckNeedSellBuilding() ? this.tzc() : await ModelManager_1.ModelManager.TrapDefenseModel
                .ViewModelBuildingDevelop.UploadSlotChange())
        }
    }
    tzc() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(351);
        e.FunctionMap.set(1, () => {
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.DoSlotChange(!1)
        }), e.FunctionMap.set(2, () => {
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.UploadSlotChange()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    CheckNeedSellBuilding() {
        var e = [],
            t = [];
        for (const r of this.SlotList) {
            var o = r.GetSlotData(),
                o = (o && o.IsBuilding && e.push(o.GetDataType()), r.GetUploadData());
            o && o.IsBuilding && t.push(o.GetDataType())
        }
        for (const i of e)
            if (!t.includes(i) && ModelManager_1.ModelManager.TowerDefenseEventModel.HasAnyTrapByType(i)) return !0;
        return !1
    }
    UploadSlotChangeByNotify(e) {
        0 === this.InBuildingDataMap.size && 0 === this.InAuxiliaryDataMap.size || (this.DoSlotChange(!1), this
            .InitSlot(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnSlotUpdate))
    }
    async UploadSlotChange() {
        var e = this.GetUploadList(),
            e = await ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseSlotUpdate(e);
        this.DoSlotChange(e), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnSlotUpdate)
    }
    DoSlotChange(e) {
        for (const t of this.SlotList) t.ApplySlotData(e)
    }
    GetUploadList() {
        var e = [];
        for (const n of this.SlotList) {
            var t, o, r = new Protocol_1.Aki.Protocol.bHc,
                i = n.GetUploadData();
            r.q6n = n.GetIndex(), void 0 === i ? r.RHc = void 0 : 2 === (t = ModelManager_1.ModelManager
                    .TrapDefenseModel.DecomposeMachineId(i.Id))
                .MachineType ? (r.RHc = "uHc", (o = new Protocol_1.Aki.Protocol.LHc)
                    .yHc = t.Branch, o.SHc = i.GetCurMaxLevel(), o.s5n = t.DataType, o.F6n = t.Level, r.cHc = o, r
                    .uHc = void 0) : (r.RHc = "cHc", (o = new Protocol_1.Aki.Protocol.wHc)
                    .yHc = t.Branch, o.SHc = i.GetCurMaxLevel(), o.s5n = t.DataType, o.F6n = t.Level, r.cHc =
                    void 0, r.uHc = o), e.push(r)
        }
        return e
    }
    CheckSlotEquipped(e) {
        if (e.IsInDungeon)
            for (const t of this.SlotList)
                if (t.GetSlotData() === e) return !0;
        return !1
    }
    SetCurrentDragIndex(e) {
        this.v6i = e
    }
    ClearCurrentDragIndex() {
        this.v6i = 999
    }
    CheckIfCurrentDragIndex(e) {
        return this.v6i === e
    }
    CheckIfCanDrag() {
        return 999 === this.v6i
    }
}
exports.TrapDefenseBuildingDevelopViewModel = TrapDefenseBuildingDevelopViewModel;
//# sourceMappingURL=TrapDefenseBuildingDevelopViewModel.js.map
