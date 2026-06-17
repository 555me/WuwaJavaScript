"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TrapDefenseBuildingSlotData = exports.TrapDefenseBuildingDevelopItemData = exports
    .TrapDefenseBuildingTypeData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    KscUtil_1 = require("../../../KuroSimpleCombat/KscUtil"),
    TDPlayerController_1 = require("../../../KuroSimpleCombat/TD/TDPlayer/TDPlayerController"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    placementAttrIcon = new Map([
        [4, "/Game/Aki/UI/UIResources/Common/Image/IconAttribute/T_RogueSkill_ArrowUp_UI.T_RogueSkill_ArrowUp_UI"],
        [2,
            "/Game/Aki/UI/UIResources/Common/Image/IconAttribute/T_RogueSkill_ArrowFull_UI.T_RogueSkill_ArrowFull_UI"],
        [1,
            "/Game/Aki/UI/UIResources/Common/Image/IconAttribute/T_RogueSkill_ArrowDown_UI.T_RogueSkill_ArrowDown_UI"]
    ]);
class TrapDefenseBuildingTypeData {
    constructor(e, t, i) {
        this.IsInDungeon = !1, this.Type = void 0, this.PlacementType = 0, this.DataList = [], this.DataMap =
            new Map, this.CurSelectedData = void 0, this.TempSelectedData = void 0, this.Type = e, this
            .PlacementType = i ?? 0, this.IsInDungeon = t
    }
    static Create(e, t, i, r) {
        e = new TrapDefenseBuildingTypeData(e, t, r);
        return e.AU(i) ? e : void 0
    }
    GetTitleId() {
        return 2 === this.Type ? this.IsInDungeon ? "TowerDefense_Building_AuxiliaryTypeDungeon_Text" :
            "TowerDefense_Building_AuxiliaryType_Text" : 1 === this.PlacementType ?
            "TowerDefense_Building_FloorBuildingType_Text" : 2 === this.PlacementType ?
            "TowerDefense_Building_WallBuildingType_Text" : "TowerDefense_Building_TopBuildingType_Text"
    }
    AU(e) {
        return this.IsInDungeon ? this.qYc() : this.GYc(e)
    }
    GYc(e) {
        var t, i = new Set;
        for (const s of e) i.add(s.GetDataType()), this.DataList.push(s), this.DataMap.set(s.GetDataType(), s);
        for (const n of 2 === this.Type ? ConfigManager_1.ConfigManager.TrapDefenseConfig
            ?.GetAllAuxiliaryTypeList() : ConfigManager_1.ConfigManager.TrapDefenseConfig
            ?.GetAllBuildingTypeList()) {
            if (1 === this.Type) {
                var r = n;
                if (this.PlacementType !== r.PlacementType) continue
            }
            i.has(n.Id) || (r = {
                    MachineType: this.Type,
                    DataType: n.Id,
                    Level: 1,
                    Branch: 0
                }, t = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r), (t =
                    TrapDefenseBuildingDevelopItemData.Create(t, this.Type))
                .SetIsUnLock(!1), this.DataList.push(t), this.DataMap.set(n.Id, t))
        }
        return this.SortList(), 0 < this.DataList.length
    }
    qYc() {
        return this.DataList = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .GetInBattleDataByType(this.PlacementType), 0 < this.DataList.length
    }
    GetDataList() {
        return this.DataList
    }
    GetDataMap() {
        return this.DataMap
    }
    UpdateItemData(e, t = !0) {
        var i = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e);
        this.DataMap.has(i.DataType) ? (i = this.DataMap.get(i.DataType), t && EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.TrapDefenseOnDevelopUpdate, i)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("TowerDefense", 77, "机关养成更新无效", ["ID", e])
    }
    SortList() {
        this.DataList.sort((e, t) => e.GetSortId() - t.GetSortId())
    }
}
exports.TrapDefenseBuildingTypeData = TrapDefenseBuildingTypeData;
class TrapDefenseBuildingDevelopItemData {
    constructor(e, t) {
        this.Id = 0, this.Type = void 0, this.IsInDungeon = !1, this.vUt = -1, this.UQ = -1, this.FYc = -1, this
            .cMd = 0, this.fXu = [], this.gQl = !0, this.NYc = !1, this.OJc = void 0, this.qJc = void 0, this.GJc =
            void 0, this.FJc = void 0, this.Dtd = -1, this.Id = e, this.Type = t
    }
    static Create(e, t) {
        e = new TrapDefenseBuildingDevelopItemData(e, t);
        return e.NJc(), e
    }
    NJc() {
        this.IsBuilding ? (this.GJc = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingById(this.Id), this
                .FJc = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingTypeById(this.GJc.BuildingType)) :
            (this.OJc = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAuxiliaryById(this.Id), this.qJc =
                ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAuxiliaryTypeById(this.OJc.AuxiliaryType))
    }
    GetIconPath() {
        return (this.IsBuilding ? this.FJc : this.qJc)
            .Icon
    }
    GetName() {
        return (this.IsBuilding ? this.FJc : this.qJc)
            .Name
    }
    GetDesc() {
        return this.IsBuilding ? [this.GJc.Desc, this.GJc.DescArgs] : [this.OJc.Desc, this.OJc.DescArgs]
    }
    GetVideo() {
        return this.IsBuilding ? [this.FJc.VideoName, this.FJc.VideoPath] : [this.qJc.VideoName, this.qJc.VideoPath]
    }
    SetIsUnLock(e) {
        this.gQl = e
    }
    GetLevel() {
        return ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.Id)
            .Level
    }
    GetPlacementType() {
        return this.IsBuilding ? this.FJc.PlacementType : 0
    }
    GetUpgradeCost() {
        return (this.IsBuilding ? this.GJc : this.OJc)
            .UpgradeCost
    }
    GetBuildingCost(e) {
        return this.IsBuilding ? e && -1 !== this.Dtd ? this.Dtd : this.GJc.ConstructDefaultCost : 0
    }
    GetCoolDown() {
        return this.IsBuilding ? 0 : TDPlayerController_1.TowerDefensePlayerController.GetFollowerSkillCD(this.Id)
    }
    GetRemainCd() {
        return !this.IsBuilding && 0 !== this.OJc.CDSkill && TDPlayerController_1.TowerDefensePlayerController
            .GetFollowerSkillRemainCD(this.Id) || 0
    }
    GetIsMaxLevel(e) {
        return (e ? this.FYc : this.GetMaxLevel()) === this.GetLevel()
    }
    SetBuildingPrice(e, t) {
        this.Dtd = t
    }
    SetCurMaxLevel(e) {
        this.FYc = e
    }
    GetCurMaxLevel() {
        return this.FYc
    }
    GetMaxLevel() {
        return 0 <= this.UQ || (this.IsBuilding ? this.UQ = this.FJc.MaxLevel : this.UQ = this.qJc.MaxLevel), this
            .UQ
    }
    GetIsUnlock() {
        return this.gQl
    }
    GetHasBranch() {
        if (this.IsBuilding) {
            var e = this.GJc;
            const t = this.FJc;
            return e.Level === t.MaxLevel && 1 < t.BranchCount
        }
        e = this.OJc;
        const t = this.qJc;
        return e.Level === t.MaxLevel && 1 < t.BranchCount
    }
    GetBranchCount() {
        return (this.IsBuilding ? this.FJc : this.qJc)
            .BranchCount
    }
    GetAttrItem() {
        var e;
        if (!(0 < this.fXu.length))
            if (this.IsBuilding && (t = this.GetPlacementId(), e = placementAttrIcon.get(this.GetPlacementType()),
                    this.fXu.push({
                        Name: "TowerDefense_BuildingAttr_Type",
                        Icon: e,
                        Value: t,
                        MultiTxt: !0
                    }), e = {
                        Name: "TowerDefense_BuildingAttr_Cost",
                        Icon: "/Game/Aki/UI/UIResources/Common/Image/IconAttribute/T_RogueSkill_Coin_UI.T_RogueSkill_Coin_UI",
                        Value: "" + this.GetBuildingCost(!1)
                    }, this.fXu.push(e)), this.IsBuilding) {
                var t = this.GJc;
                const u = this.FJc;
                var i = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetBuffData(u
                    .TemplateId, t.SimpleCombatSubtypeIds[0]);
                if (i)
                    for (const _ of u.AttrShow) {
                        var r = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAttrShow(_);
                        if (r) {
                            var s = i[r.Key] ?? r.Key + "Error";
                            let e = "";
                            e = "SkillCoolDown" === r.Key ? (n = s / 1e4)
                                .toFixed(Number.isInteger(n) ? 0 : 1) : String(s);
                            var n = {
                                Name: r.Name,
                                Icon: r.Icon,
                                Value: e
                            };
                            this.fXu.push(n)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "缺少属性字段配置", ["属性ID",
                            _])
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "无法获得Buff模板", ["机关ID", this
                        .Id
                    ], ["模板ID", u.TemplateId])
            } else {
                const u = this.qJc;
                var o = KscUtil_1.KscUtil.GetFollowerAttrsByProxy(this.Id);
                if (o)
                    for (const g of u.AttrShow) {
                        var a = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAttrShow(g);
                        if (a)
                            if (o.has(g)) {
                                var h = o.get(g);
                                let e = "";
                                e = "SkillCoolDown" === a.Key ? (l = h / 1e4)
                                    .toFixed(Number.isInteger(l) ? 0 : 1) : String(h);
                                var l = {
                                    Name: a.Name,
                                    Icon: a.Icon,
                                    Value: e
                                };
                                this.fXu.push(l)
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "属性值Map未找到键", [
                                "AttrID", g
                            ]);
                        else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "数据库未找到属性键", ["AttrID",
                            g])
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefense", 77, "无法读取辅助机属性", ["AttrID",
                        this.Id
                    ])
            } return this.fXu
    }
    GetBranch() {
        return (this.IsBuilding ? this.GJc : this.OJc)
            .Branch
    }
    GetBranchDesc() {
        return (this.IsBuilding ? this.GJc : this.OJc)
            .BranchDesc
    }
    GetBranchDescArgs() {
        return (this.IsBuilding ? this.GJc : this.OJc)
            .BranchDescArgs
    }
    CheckNeedRedDot() {
        return !(!this.GetIsMaxLevel(!1) || this.GetBranchCount() <= 1 || 0 !== ModelManager_1.ModelManager
            .TrapDefenseModel.DecomposeMachineId(this.Id)
            .Branch)
    }
    get IsBuilding() {
        return 1 === this.Type
    }
    UpdateId(e) {
        this.Id = e, this.fXu.length = 0, this.NJc()
    }
    GetDataType() {
        var e;
        return -1 === this.vUt && (e = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.Id),
            this.vUt = e.DataType), this.vUt
    }
    GetSortId() {
        return (this.IsBuilding ? this.FJc : this.qJc)
            .SortId
    }
    GetPlacementId() {
        var e;
        return 2 === this.Type ? "TowerDefense_Building_AuxiliaryType_Text" : 1 === (e = this.GetPlacementType()) ?
            "TowerDefense_Building_FloorBuildingType_Text" : 2 === e ?
            "TowerDefense_Building_WallBuildingType_Text" : "TowerDefense_Building_TopBuildingType_Text"
    }
    SetLockInBattle(e) {
        this.NYc = e
    }
    GetLockInBattle() {
        return this.NYc
    }
    SetSellPrice(e) {
        this.cMd = e
    }
    GetSellPrice() {
        return this.cMd
    }
}
exports.TrapDefenseBuildingDevelopItemData = TrapDefenseBuildingDevelopItemData;
class TrapDefenseBuildingSlotData {
    constructor(e) {
        this.Xy = e, this.VYc = void 0, this.jYc = void 0, this.HYc = !1
    }
    static Create(e) {
        return new TrapDefenseBuildingSlotData(e)
    }
    GetIndex() {
        return this.Xy
    }
    GetSlotData() {
        return this.VYc
    }
    InitSlotData(e) {
        this.HYc = !1, this.jYc = void 0, this.VYc = e
    }
    SetSlotData(e, t = !1) {
        return this.$Yc() || void 0 !== e || t ? !(void 0 !== e && !t && !this.Oad(e)) && (e || this.VYc
            ?.IsBuilding || t || ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .CheckAuxiliarySlot(!1) ? (this.jYc = e, this.HYc = !0) : (ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("TowerDefense_Battle_AuxiliaryNeed"), !1)) : (
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "TowerDefense_Battle_SlotLock"), !1)
    }
    Oad(e) {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.IsSlotData(e);
        if (t) t.SetSlotData(this.VYc, !0);
        else {
            t = !!this.GetSlotData() && !this.GetSlotData()
                ?.IsBuilding;
            if (e.IsBuilding || t) {
                if (e.IsBuilding && t && !ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                    .CheckAuxiliarySlot(!1)) return ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("TowerDefense_Battle_AuxiliaryNeed"), !1
            } else if (!ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckAuxiliarySlot(!
                0)) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "TowerDefense_Battle_AuxiliaryMax"), !1
        }
        return !0
    }
    GetUploadData() {
        return this.HYc ? this.jYc : this.VYc
    }
    ApplySlotData(e) {
        this.HYc && e && (this.VYc = this.jYc), this.jYc = void 0, this.HYc = !1
    }
    $Yc() {
        return !this.VYc || !this.VYc.GetLockInBattle()
    }
}
exports.TrapDefenseBuildingSlotData = TrapDefenseBuildingSlotData;
//# sourceMappingURL=TrapDefenseBuildingDevelopData.js.map
