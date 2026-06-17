"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteModel = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    InputKeyDisplayData_1 = require("../../InputSettings/InputKeyDisplayData"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    LogReportController_1 = require("../LogReport/LogReportController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    RouletteListDataExplore_1 = require("./Data/RouletteListDataExplore"),
    RouletteListDataFunc_1 = require("./Data/RouletteListDataFunc"),
    RouletteListDataMotor_1 = require("./Data/RouletteListDataMotor");
class RouletteModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.RouletteListDataMap = new Map, this.H0o = 0, this
            .OnSettingExploreSkillIdList = [], this.UnlockExploreSkillDataMap = new Map, this.K0o = new Map,
            this.UnlockFunctionDataMap = new Map, this.X0o = (e, t) => {
                e = this.K0o.get(e);
                void 0 !== e && (t ? this.$0o(e) : this.dqt(e))
            }, this.XPn = new InputKeyDisplayData_1.InputKeyDisplayData, this.GetRouletteActionName = {
                [1]: InputMappingsDefine_1.actionMappings.幻象探索选择界面,
                2: InputMappingsDefine_1.actionMappings.轮盘2
            }
    }
    IsExploreRouletteOpen(e = !1) {
        return !(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(221))
            ?.HasAnyTag(this.GetExploreRouletteBanTagIds()) && ModelManager_1.ModelManager.LevelFuncFlagModel
            .GetFuncFlagEnable(1) ? ModelManager_1.ModelManager.FunctionModel.IsOpen(10026) : (e &&
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "ExploreToolCantOpen"), !1)
    }
    IsFunctionRouletteOpen() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10056)
    }
    OnInit() {
        return this.iFm(), this.Y0o(), this.AddEvents(), !(this.OnSettingExploreSkillIdList.length = 0)
    }
    OnClear() {
        return this.rFm(), this.RemoveEvents(), !0
    }
    GetExploreRouletteBanTagIds() {
        var e = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreRouletteConfig(),
            t = new Array;
        if (0 !== e.length)
            for (const r of e[0].BanTags) {
                var o = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r);
                o ? t.push(o) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 37, "探索工具轮盘禁用Tag不存在,请检查配置",
                    ["tagName", r])
            }
        return t
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.X0o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.X0o)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.X0o), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.X0o)
    }
    GetActivatedRouletteList() {
        var e = [];
        for (const t of this.RouletteListDataMap.values()) t.IsActivate() && e.push(t);
        return e.sort((e, t) => e.Priority - t.Priority), e
    }
    GetCurrentExploreRouletteListData() {
        return this.GetActivatedRouletteList()[0]
    }
    GetCurrentFunctionRouletteListData() {
        return this.RouletteListDataMap.get(1)
    }
    iFm() {
        this.RouletteListDataMap.clear();
        var e = new RouletteListDataExplore_1.RouletteListDataExplore,
            e = (this.RouletteListDataMap.set(0, e), new RouletteListDataFunc_1.RouletteListDataFunc),
            e = (this.RouletteListDataMap.set(1, e), new RouletteListDataMotor_1.RouletteListDataMotor);
        this.RouletteListDataMap.set(3, e);
        for (const t of this.RouletteListDataMap.values()) t.Init()
    }
    rFm() {
        for (const e of this.RouletteListDataMap.values()) e.Clear();
        this.RouletteListDataMap.clear()
    }
    set CurrentExploreSkillId(e) {
        this.H0o !== e && (this.H0o = e, this.J0o(this.H0o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom",
            37, "设置新探索技能Id成功", ["Id", this.H0o]), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnChangeSelectedExploreId))
    }
    get CurrentExploreSkillId() {
        return this.H0o
    }
    get CurrentExploreSkillIcon() {
        if (0 !== this.H0o) return this.IsEquipItemSelectOn ? 0 === this.CurrentEquipItemId ? void 0 :
            ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(this.CurrentEquipItemId)
            ?.Icon : (this.UnlockExploreSkillDataMap.get(this.H0o) || ConfigManager_1.ConfigManager
                .RouletteConfig.GetExploreConfigById(this.H0o))
            .BattleViewIcon
    }
    RecoverEquipExploreSkillId() {
        for (const t of this.GetActivatedRouletteList()) {
            var e = t.GetEquipExploreSkillId();
            if (0 !== e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "还原当前状态装备探索技能Id", [
                    "启用轮盘类型", t.RouletteType
                ], ["SkillId", e]), ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(e, 0,
                    "RecoverEquipExploreSkillId"), void ControllerHolder_1.ControllerHolder
                .RouletteController.ExploreSkillSetRequest(e)
        }
    }
    GetExploreDataBySkillId(e) {
        if (this.UnlockExploreSkillDataMap.has(e)) return this.UnlockExploreSkillDataMap.get(e)
    }
    UnlockExploreSkill(e, t = !0) {
        var o = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e);
        o && this.UnlockExploreSkillDataMap.set(e, o), t && (this.TryAddNewItem(e), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.AddExploreVisionSkill, e))
    }
    CreateAllUnlockExploreSkill(e) {
        this.UnlockExploreSkillDataMap.clear();
        for (const t of e) this.UnlockExploreSkill(t, !1);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "设置当前解锁的探索技能", ["技能列表", e])
    }
    GetFuncDataByFuncId(e) {
        if (this.UnlockFunctionDataMap.has(e)) return this.UnlockFunctionDataMap.get(e)
    }
    Y0o() {
        for (const e of ConfigManager_1.ConfigManager.RouletteConfig.GetAllFuncConfig()) e.UnlockCondition ?
            this.K0o.set(e.UnlockCondition, e.FuncId) : this.UnlockFunctionDataMap.set(e.FuncId, e)
    }
    $0o(e) {
        var t = ConfigManager_1.ConfigManager.RouletteConfig.GetFuncConfigById(e);
        t && !this.UnlockFunctionDataMap.has(e) && this.UnlockFunctionDataMap.set(e, t)
    }
    dqt(e) {
        this.UnlockFunctionDataMap.has(e) && this.UnlockFunctionDataMap.delete(e)
    }
    get CurrentEquipItemId() {
        return this.RouletteListDataMap.get(0)
            .GetExtraItemId()
    }
    get IsEquipItemSelectOn() {
        return 3001 === this.CurrentExploreSkillId
    }
    get EquipItemType() {
        if (0 !== this.CurrentEquipItemId) return ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(this
            .CurrentEquipItemId) ? 13 : 1
    }
    IsExploreSkillHasNumBySkillData(e) {
        var t;
        return 5 !== e.SkillType ? !!((t = e.Cost) && 0 < t.size) : !!(t = ConfigManager_1.ConfigManager
                .TrapDefenseConfig.GetTrapDefenseItemByExploreToolId(e.PhantomSkillId)) && !!ModelManager_1
            .ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(t.Id)
    }
    GetExploreSkillShowNumBySkillData(e) {
        var t;
        return 5 !== e.SkillType ? (t = e.Cost) && 0 < t.size ? ([t] = t.keys(), ModelManager_1.ModelManager
            .InventoryModel.GetItemCountByConfigId(t)) : 0 : (t = ConfigManager_1.ConfigManager
            .TrapDefenseConfig.GetTrapDefenseItemByExploreToolId(e.PhantomSkillId)) && (e = ModelManager_1
            .ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(t.Id)) ? e.InventoryCount : 0
    }
    IsExploreSkillHasNum() {
        var e;
        return this.IsEquipItemSelectOn ? 1 === this.EquipItemType || (ConfigManager_1.ConfigManager
                .SpecialItemConfig.GetConfig(this.CurrentEquipItemId)
                ?.NeedShowNum ?? !1) : !!(e = this.UnlockExploreSkillDataMap.get(this.CurrentExploreSkillId)) &&
            0 < this.GetExploreSkillShowNumBySkillData(e)
    }
    GetExploreSkillShowNum() {
        var e;
        return this.IsEquipItemSelectOn ? ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(this
                .CurrentEquipItemId) : (e = this.UnlockExploreSkillDataMap.get(this.CurrentExploreSkillId)) ?
            this.GetExploreSkillShowNumBySkillData(e) : 0
    }
    IsExploreSkillHasSetNum(e) {
        switch (e) {
            case 1010:
            case 1012:
            case 1018:
            case 1011:
                return !0
        }
        return !1
    }
    GetExploreSkillShowSetNumById(e) {
        switch (e) {
            case 1010:
                var t = ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceLimit(e);
                return [ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceNum(e) ?? 0, t ?? 0];
            case 1012:
                t = ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceLimit(e);
                return [ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceNum(e) ?? 0, t ?? 0];
            case 1011:
                t = ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceLimit(e);
                return [ModelManager_1.ModelManager.MapExploreToolModel.GetToolPlaceNum(e) ?? 0, t ?? 0];
            case 1018:
                t = ModelManager_1.ModelManager.FishingModel.GetTempFishingPointLimit();
                return [ModelManager_1.ModelManager.FishingModel.GetTempFishingPointNum() ?? 0, t ?? 0]
        }
        return [0, 0]
    }
    IsEquipItemInBuffCd() {
        return !!this.IsEquipItemSelectOn && !!ConfigManager_1.ConfigManager.BuffItemConfig.IsBuffItem(this
            .CurrentEquipItemId) && 0 < ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(
            this.CurrentEquipItemId) - TimeUtil_1.TimeUtil.TimeDeviation
    }
    IsEquippedItemBanReqUse() {
        return !!this.IsEquipItemSelectOn && !!ControllerHolder_1.ControllerHolder.SpecialItemController
            .IsSpecialItem(this.CurrentEquipItemId) && !ControllerHolder_1.ControllerHolder
            .SpecialItemController.AllowReqUseSpecialItem(this.CurrentEquipItemId)
    }
    SaveNewItemList() {
        ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RouletteAssemblyItemRedDot), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RouletteRefreshNew)
    }
    TryAddNewItem(e) {
        return 0 !== e && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1
            .ELocalStoragePlayerKey.RouletteAssemblyItemRedDot, e), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RouletteRefreshNew), !0)
    }
    TryRemoveNewItem(e) {
        return 0 !== e && ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1
            .ELocalStoragePlayerKey.RouletteAssemblyItemRedDot, e)
    }
    CheckHasAnyNewItem() {
        for (var [t, o] of this.UnlockExploreSkillDataMap.entries())
            if (o.CanAssemblyShow) {
                let e = !1;
                for (const r of o.RouletteType)
                    if (this.RouletteListDataMap.get(r)
                        ?.IsRouletteOpen()) {
                        e = !0;
                        break
                    } if (e)
                    if (ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.RouletteAssemblyItemRedDot, t)) return !0
            } return !1
    }
    UpdateRouletteData(t) {
        if (0 === t.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "当前不存在保存的轮盘数据");
        else {
            for (let e = 0; e < t.length; e++) {
                var o = this.RouletteListDataMap.get(e);
                o && (o.UpdateData(t[e]), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Phantom", 37, "轮盘列表数据", [
                    "Type", e
                ], ["List", o.RouletteIdListServer], ["ItemId", o.ExtraItemIdServer], ["EquipId", o
                    .EquipExploreSkillIdServer
                ])
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRouletteSaveDataChange), this.oFm()
        }
    }
    UpdateRouletteDataByType(e, t) {
        var o = this.RouletteListDataMap.get(e);
        o && (o.UpdateData(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "轮盘列表数据", ["Type", e], [
                    "List", o.RouletteIdListServer
                ], ["ItemId", o.ExtraItemIdServer], ["EquipId", o.EquipExploreSkillIdServer]), this
                .GetCurrentExploreRouletteListData()
                .RouletteType === e) && ControllerHolder_1.ControllerHolder.RouletteController
            .RefreshExploreSkillButton(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRouletteSaveDataChange), this.oFm()
    }
    oFm() {
        var e = this.GetCurrentExploreRouletteListData(),
            t = e.GetEquipExploreSkillId();
        0 !== t && t !== this.CurrentExploreSkillId && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37,
                "TryEquipActivateRoulette", ["Type", e.RouletteType], ["EquipId", t]), ModelManager_1
            .ModelManager.ExploreModel.SetExploreSkillId(t, 0, "TryEquipActivateRouletteExploreSkillId"),
            ControllerHolder_1.ControllerHolder.RouletteController.ExploreSkillSetRequest(t, void 0, !0))
    }
    GetRouletteKeyRichText(e) {
        this.XPn.Reset();
        var e = InputSettingsManager_1.InputSettingsManager.GetActionKeyDisplayData(this.XPn, e);
        return (e = e && this.XPn.GetDisplayKeyIconPathList(0)) && 0 !== e.length ? `<texture=${e[0]}>` : ""
    }
    GetRouletteMainAction(e) {
        return InputSettingsManager_1.InputSettingsManager.GetActionKeyDisplayData(this.XPn, e) && this.XPn
            .IsCombination ? InputMappingsDefine_1.actionMappings.组合主键 : e
    }
    GetRouletteSelectConfig() {
        return LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .GamepadRouletteSelectConfig) ?? 1
    }
    SaveRouletteSelectConfig(e) {
        LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .GamepadRouletteSelectConfig, e)
    }
    GetRouletteActionOpenConfig(e) {
        var t = 1 === e ? 0 : 1;
        return Info_1.Info.IsInGamepad() ? (e = 1 === e ? LocalStorageDefine_1.ELocalStoragePlayerKey
            .RouletteAction01OpenConfig : LocalStorageDefine_1.ELocalStoragePlayerKey
            .RouletteAction02OpenConfig, LocalStorage_1.LocalStorage.GetPlayer(e) ?? t) : t
    }
    SaveRouletteActionOpenConfig(e, t) {
        e = 1 === e ? LocalStorageDefine_1.ELocalStoragePlayerKey.RouletteAction01OpenConfig :
            LocalStorageDefine_1.ELocalStoragePlayerKey.RouletteAction02OpenConfig;
        LocalStorage_1.LocalStorage.SetPlayer(e, t)
    }
    J0o(e) {
        var t = new LogReportDefine_1.ExploreToolSwitchLogData,
            o = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e);
        const r = [];
        o.Authorization.forEach((e, t) => {
                0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) && r.push([t, e])
            }), t.o_authorization = r, t.i_explore_tool_id = e, LogReportController_1.LogReportController
            .LogReport(t)
    }
    SendExploreToolEquipLogData(e, t, o, r) {
        var n = new LogReportDefine_1.ExploreToolEquipLogData,
            a = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e);
        const i = [];
        a.Authorization.forEach((e, t) => {
                0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) && i.push([t, e])
            }), n.o_authorization = i, n.i_explore_tool_id = e, n.i_operation = t, n.i_roulette_id = o,
            void 0 !== r && (n.i_item_id = r), LogReportController_1.LogReportController.LogReport(n)
    }
    SendExploreToolItemUseLogData(e) {
        var t = new LogReportDefine_1.ExploreToolItemUseLogData,
            o = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy;
        t.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId, t.i_father_area_id = ModelManager_1
            .ModelManager.AreaModel.AreaInfo.Father, t.f_pos_x = o.X, t.f_pos_y = o.Y, t.f_pos_z = o.Z, t
            .i_item_id = e, LogReportController_1.LogReportController.LogReport(t)
    }
    TrySendExploreToolGeneralUseLogData(e, t = 0, o = 0) {
        var r, n, a = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e);
        a && a.InputLogReport && (a = "1026_" + e, r = new LogReportDefine_1.ExploreToolGeneralUseLogData, n =
                Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy, r.event_id = a, r
                .i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId, r.i_father_area_id =
                ModelManager_1.ModelManager.AreaModel.AreaInfo.Father, r.f_pos_x = n.X, r.f_pos_y = n.Y, r
                .f_pos_z = n.Z, r.i_skill_id = t, r.i_entity_configId = o, ModelManager_1.ModelManager
                .LogReportModel.GetTimerAssemblyLogData(a) || ModelManager_1.ModelManager.LogReportModel
                .SetTimerAssemblyLogData(a, new LogReportDefine_1.ExploreToolAssemblyLogData(e.toString())),
                LogReportController_1.LogReportController.UnitLogReport(r), Log_1.Log.CheckDebug()) && Log_1.Log
            .Debug("LogReport", 37, "上报通用探索技能使用埋点", ["Id", e])
    }
}
exports.RouletteModel = RouletteModel;
//# sourceMappingURL=RouletteModel.js.map
