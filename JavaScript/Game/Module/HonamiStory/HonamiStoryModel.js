"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryModel = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    HonamiStoryBackpackData_1 = require("./Data/HonamiStoryBackpackData"),
    HonamiStoryEquipItemData_1 = require("./Data/HonamiStoryEquipItemData"),
    HonamiStoryItemDataBase_1 = require("./Data/HonamiStoryItemDataBase"),
    HonamiStoryPickupBoxData_1 = require("./Data/HonamiStoryPickupBoxData"),
    HonamiStoryPlayerBackpackData_1 = require("./Data/HonamiStoryPlayerBackpackData"),
    HonamiStoryPlayerData_1 = require("./Data/HonamiStoryPlayerData"),
    HonamiStoryQuestData_1 = require("./Data/HonamiStoryQuestData"),
    HonamiStoryQuickEquipAllManager_1 = require("./Data/HonamiStoryQuickEquipAllManager"),
    HonamiStoryTechAreaData_1 = require("./Data/HonamiStoryTechAreaData"),
    HonamiStoryTechNodeData_1 = require("./Data/HonamiStoryTechNodeData"),
    HonamiStoryWeaponData_1 = require("./Data/HonamiStoryWeaponData"),
    HonamiStoryWeaponSuitData_1 = require("./Data/HonamiStoryWeaponSuitData"),
    HonamiStoryGamepadLogicController_1 = require("./GamepadLogic/HonamiStoryGamepadLogicController"),
    HonamiStoryController_1 = require("./HonamiStoryController"),
    HonamiStoryDefine_1 = require("./HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("./HonamiStoryUtil");
class HonamiStoryModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.QuickAllManager = new HonamiStoryQuickEquipAllManager_1
            .HonamiStoryQuickEquipAllManager, this.CurBackpackLogicController = void 0, this.pkm = void 0, this
            .PickUpItemDataQueue = [], this.PickUpTime = 0, this.IsPickingUp = !1, this.PickedEntityId =
            new Set, this.NormalRotation = Rotator_1.Rotator.Create(0, 0, 0)
            .ToUeRotator(), this.TransRotation = Rotator_1.Rotator.Create(0, 90, 0)
            .ToUeRotator(), this.IsLastPickUpViewDirty = !1, this.CanSafeLeave = !1, this
            .CacheShowSafeLeaveUpdate = !1, this.PollutionLevel = 0, this.PollutionMaxLevel = 0, this
            .PollutionStarTime = 0, this.PollutionLevelMap = void 0, this.PollutionWarningLevel = 0, this
            .PollutionDangerLevel = 0, this.MonsterBaseEnhanceLevel = 0, this.DangerLevel = 0, this
            .MonsterLevelSafeOffset = 0, this.MonsterLevelDangerOffset = 0, this.ScanMarkId = void 0, this
            .ScanMarkItemIds = new Set, this.CurrentUnlockFogId = 0, this.CurAreaId = 0, this.mwm = void 0, this
            .fwm = void 0, this.CNe = void 0, this.PlayerData = HonamiStoryPlayerData_1.HonamiStoryPlayerData
            .Create(), this.gfd = void 0, this.Lko = new Map, this.LastRecordRevenue = 0, this.aLm = 0, this
            .Ccm = void 0, this._5d = new Map, this.gzd = new Map, this.CurrentSelectNode = void 0, this
            .CurrentSelectNodeItem = void 0, this.RoleParentMap = new Map, this.ItemDataMap = new Map, this
            .WeaponSuitMap = new Map, this.AddLevel = [-1, -1], this.CurTrackTaskData = void 0, this.yAm =
            new Map, this.Cfd = new Map, this.Ugm = (t, o) => {
                var i, e;
                return t.IsLock() !== o.IsLock() ? t.IsLock() ? -1 : 1 : (i = t.GetGridHeight() * t
                        .GetGridWidth()) != (e = o.GetGridHeight() * o.GetGridWidth()) ? e - i : t
                .GetSubType() !== o.GetSubType() ? o.GetSubType() - t.GetSubType() : t.GetQuality() !== o
                    .GetQuality() ? o.GetQuality() - t.GetQuality() : t.GetItemId() !== o.GetItemId() ? t
                    .GetItemId() - o.GetItemId() : t.GetIncId() - o.GetIncId()
            }, this.xgm = (t, o) => t.IsLock() !== o.IsLock() ? t.IsLock() ? -1 : 1 : t.GetSubType() !== o
            .GetSubType() ? o.GetSubType() - t.GetSubType() : t.GetQuality() !== o.GetQuality() ? o
        .GetQuality() - t.GetQuality() : t.GetItemId() !== o.GetItemId() ? t.GetItemId() - o.GetItemId() : t
            .GetIncId() - o.GetIncId()
    }
    OnInit() {
        return this.CNe = void 0, this.ItemDataMap.clear(), this.vJc(), !0
    }
    OnClear() {
        return this.r2m(), !0
    }
    vJc() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("HonamiStoryBackpackView", HonamiStoryController_1
                .HonamiStoryController.CanOpenBackpack, "HonamiStoryController.CanOpenView"), UiManager_1
            .UiManager.AddOpenViewCheckFunction("HonamiStoryPickUpBackpackView", HonamiStoryController_1
                .HonamiStoryController.CanOpenBackpack, "HonamiStoryController.CanOpenView"), UiManager_1
            .UiManager.AddOpenViewCheckFunction("HonamiStoryPickUpMobileView", HonamiStoryController_1
                .HonamiStoryController.CanOpenBackpack, "HonamiStoryController.CanOpenView")
    }
    r2m() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("HonamiStoryBackpackView", HonamiStoryController_1
                .HonamiStoryController.CanOpenBackpack), UiManager_1.UiManager.RemoveOpenViewCheckFunction(
                "HonamiStoryPickUpBackpackView", HonamiStoryController_1.HonamiStoryController.CanOpenBackpack),
            UiManager_1.UiManager.RemoveOpenViewCheckFunction("HonamiStoryPickUpMobileView",
                HonamiStoryController_1.HonamiStoryController.CanOpenBackpack)
    }
    OnLeaveLevel() {
        return this.CurTrackTaskData = void 0, this.CanSafeLeave = !1, this.CacheShowSafeLeaveUpdate = !1, this
            .PollutionLevel = 0, this.PollutionMaxLevel = 0, this.PollutionStarTime = 0, this.PollutionLevelMap
            ?.clear(), this.PollutionWarningLevel = 0, this.PollutionDangerLevel = 0, this.PollutionLevelMap =
            void 0, this.MonsterBaseEnhanceLevel = 0, this.DangerLevel = 0, ModelManager_1.ModelManager.MapModel
            .ClearHonamiScanMarkInfo(), !0
    }
    SetActivityData(t) {
        this.CNe = t
    }
    GetActivityData(t = !0) {
        if (this.CNe) return this.CNe;
        t && Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "HonamiStoryActivityData is undefined")
    }
    GetPlayerData() {
        return this.PlayerData
    }
    InitActivityInfo(t, o) {
        this.ActivityId = t, this.Uan(t, o.T$d), this.InitBackPackInfo(o.T$d.$md), this.f5d(), this
            .RefreshTalentInfos(o.kMm), this.Klm(o.y4d)
    }
    UpdateActivityInfo(t, o) {
        this.Fff(t, o.T$d), this.UpdateBackPackInfo(o.T$d.$md), this.RefreshTalentInfos(o.kMm), this.Klm(o.y4d)
    }
    Klm(t) {
        this.PlayerData.SetLifeSupportLevel(t)
    }
    Uan(t, o) {
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "InitPlayerBagInfo 无效playerInfo");
        else {
            this.gfd = new HonamiStoryPlayerBackpackData_1.HonamiStoryPlayerBackpackData, this.gfd.Init(o);
            for (const e of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryWeaponConfigList(t)) {
                var i = new HonamiStoryWeaponData_1.HonamiStoryWeaponData(e.Id);
                this.Lko.set(e.Id, i)
            }
            this.UpdateWeaponDataList(o.M4d)
        }
    }
    Fff(t, o) {
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "InitPlayerBagInfo 无效playerInfo");
        else {
            this.gfd.RefreshEquipInfo(o.O$d), o.Wmd && this.gfd.RefreshGridItemInfo(o.Wmd.k$d);
            for (const e of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryWeaponConfigList(t)) {
                var i = new HonamiStoryWeaponData_1.HonamiStoryWeaponData(e.Id);
                this.Lko.set(e.Id, i)
            }
            this.UpdateWeaponDataList(o.M4d)
        }
    }
    UpdateRoleList(t) {
        this.gfd.RefreshRoleInfo(t)
    }
    UpdateRoleByPosition(t, o) {
        this.gfd.RefreshRoleInfoByPosition(t, o)
    }
    UpdateWeaponByPosition(t, o) {
        this.gfd.RefreshWeaponInfoByPosition(t, o)
    }
    UpdatePlayerBackPack(t) {
        this.gfd.UpdateByContext(t.G$d)
    }
    GetPlayerBackpackData() {
        return this.gfd
    }
    GetAllRoleIdList() {
        var t = [];
        for (const o of this.gfd.GetRoleEquipDataList()) t.push(o.GetRoleId());
        return t
    }
    GetRoleItemDataByPosition(t) {
        return this.gfd.GetRoleItemDataByPosition(t)
    }
    GetRoleEquipDataByPosition(t) {
        return this.gfd.GetRoleEquipDataByPosition(t)
    }
    GetRoleEquipDataByRoleId(t) {
        return this.gfd.GetRoleEquipDataByRoleId(t)
    }
    GetEquipItemDataByIncId(t) {
        for (const i of this.gfd.GetRoleEquipDataList())
            for (const e of i.GetSlotList()) {
                var o = e.GetItemData();
                if (o && o.GetIncId() === t) return o
            }
    }
    GetWeaponTypeList() {
        var t = new Set,
            o = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
        for (const i of this.Lko.values())(!o || void 0 !== this.GetWeaponEquipState(i.WeaponId)) && t.add(i
            .WeaponType);
        return Array.from(t)
    }
    GetWeaponDataListByType(t) {
        var o = [];
        for (const i of this.Lko.values()) i.WeaponType === t && o.push(i);
        return o
    }
    UpdateWeaponDataList(t) {
        for (const i of t) {
            var o = this.GetWeaponData(i);
            void 0 !== o && o.SetUnlock(!0)
        }
    }
    GetWeaponData(t) {
        return this.Lko.get(t)
    }
    CheckSelectWeaponState(t, o) {
        o = o.GetWeaponId();
        return 0 === o ? 1 : t === o ? 0 : 2
    }
    GetWeaponEquipState(t) {
        if (0 !== t)
            for (const o of this.gfd.GetRoleEquipDataList())
                if (o.GetWeaponId() === t) return o
    }
    SetTotalRevenueInternal(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("HonamiStory", 78, "SetTotalRevenueInternal", ["value", t]),
            this.aLm = t
    }
    get TotalRevenue() {
        return this.aLm >= HonamiStoryDefine_1.HONAMI_MAX_SHOW_REVENUE ? HonamiStoryDefine_1
            .HONAMI_MAX_SHOW_REVENUE : this.aLm
    }
    GetInventory() {
        return this.Ccm
    }
    SetInventory(t) {
        this.Ccm = t
    }
    CheckIsNewInInventory() {
        return void 0 !== this.Ccm && (!!this.Ccm.CheckIsNewInBackpack() || 0 < (LocalStorage_1.LocalStorage
                .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStoryWeaponUnlockSet) ??
                new Set)
            .size)
    }
    f5d() {
        this._5d.clear(), this.gzd.clear();
        for (const i of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryTalentConfigList(this
                .ActivityId)) {
            var o = new HonamiStoryTechNodeData_1.HonamiStoryTechNodeData(i);
            this._5d.set(i.Id, o);
            let t = this.gzd.get(i.Area);
            t || ((t = new HonamiStoryTechAreaData_1.HonamiStoryTechAreaData)
                .AreaId = i.Area, t.NodeIds = new Array), t.NodeIds.push(i.Id), this.gzd.set(t.AreaId, t)
        }
    }
    CheckNodeCanActiveAndIsEnough(t) {
        if (!t) return !1;
        if (1 !== t.GetNodeStatus) return !1;
        t = t.GetConfig.ConsumeItems;
        if (t)
            for (var [o, i] of t)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o) < i) return !1;
        return !0
    }
    RefreshTalentInfos(t) {
        if (t)
            for (const e of t) {
                var o = e.P4d,
                    i = e.H6n;
                this._5d.get(o)
                    .SetNodeStatus(i)
            }
    }
    GetTechNodeData(t) {
        var o = this._5d.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryTechNodeData 无效Id", ["Id", t])
    }
    GetTechAreaData(t) {
        var o = this.gzd.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryTechAreaData 无效Id", ["Id", t])
    }
    get GetTechAreaDataList() {
        const i = [];
        return this.gzd.forEach((t, o) => {
            0 !== o && i.push(t)
        }), i
    }
    CheckCurrentTalentTreeNode() {
        let t = void 0,
            o = void 0;
        var i = [];
        for (const e of this._5d.values()) i.push(e);
        i.sort((t, o) => t.GetConfig.IndexSortId - o.GetConfig.IndexSortId);
        for (const r of i)
            if (2 !== r.GetNodeStatus)
                if (1 === r.GetNodeStatus) {
                    if (this.CheckNodeCanActiveAndIsEnough(r)) return void(this.CurrentSelectNode = r);
                    t = t || r
                } else o = o || r;
        this.CurrentSelectNode = t || o, this.CurrentSelectNode || (this.CurrentSelectNode = i[0])
    }
    GetFirstTechnologyNode() {
        let i = void 0;
        return this._5d.forEach((t, o) => {
            0 === t.GetConfig.Area && (i = t)
        }), i
    }
    IsTechHasRedDot() {
        for (const t of this._5d.values())
            if (this.CheckNodeCanActiveAndIsEnough(t)) return !0;
        return !1
    }
    GetAllTechNodeDataList() {
        return Array.from(this._5d.values())
    }
    GetAllTechAreaDataList() {
        return Array.from(this.gzd.values())
    }
    GetAllActiveTechNodeDataList() {
        var t = [];
        for (const o of this._5d.values()) 2 === o.GetNodeStatus && t.push(o);
        return t
    }
    GetSubTaskBonusDataList() {
        let t = 1;
        for (const i of this.GetAllActiveTechNodeDataList())
            for (const e of i.GetConfig.EffectIds) {
                var o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetEffectConfig(e);
                o && 5 === o.EffectType && (o = Number(o.Param[0]), t += o / 1e4)
            }
        return t
    }
    IsShopHasRedDot() {
        var t;
        return !!this.CNe && (t = this.CNe.ShopId, ModelManager_1.ModelManager.PayShopModel
            .CheckShopItemCheckFlag(t))
    }
    GetRandomDialogData(t) {
        var o = [];
        for (const e of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryOutDialogList(this
                .ActivityId)) e.Type === t && o.push(e);
        var i = o.length;
        if (0 !== i) return 1 === i ? o[0] : o[Math.floor(Math.random() * i)]
    }
    GetWeaponSuitData(t) {
        var o;
        return this.WeaponSuitMap.has(t) || (o = new HonamiStoryWeaponSuitData_1.HonamiStoryWeaponSuitData(t),
            this.WeaponSuitMap.set(t, o)), this.WeaponSuitMap.get(t)
    }
    GetParentRoleId(t) {
        var o;
        return this.RoleParentMap.has(t) || (o = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t), this
            .RoleParentMap.set(t, o)), this.RoleParentMap.get(t)
    }
    CheckItemPlayerAlreadyPick(t) {
        var o = this.GetBackPackData(2),
            i = this.GetPlayerBackpackData();
        return void 0 !== o.GetItemDataByInstanceId(t, !1) || i.CheckItemByIncId(t)
    }
    CreateHonamiStoryItemData(t, o = void 0) {
        let i = this.ItemDataMap.get(t.b9n);
        return (i = i || this.Pfd(t.A$d))
            .Init(t), i.UpdatePositionInfo(o), this.ItemDataMap.set(i.GetIncId(), i), i
    }
    Pfd(t) {
        return new(1 === ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(t)
            .ItemType ? HonamiStoryEquipItemData_1.HonamiStoryEquipItemData : HonamiStoryItemDataBase_1
            .HonamiStoryItemDataBase)
    }
    GetItemData(t) {
        var o = this.ItemDataMap.get(t);
        if (o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "ItemDataMap not found instanceId: " + t)
    }
    RemoveItemData(t) {
        this.GetItemData(t) || Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "ItemDataMap not found instanceId: " + t)
    }
    GetQuestDataListByQuestType(t) {
        var o;
        return this.CNe ? (this.yAm.has(t) || (1 === t ? ((o = [])
                .push(new HonamiStoryQuestData_1.HonamiStoryMainQuestData), this.yAm.set(t, o)) : 2 ===
            t && (o = this.CNe.GetSubQuestTaskDataList(), this.yAm.set(t, o))), this.yAm.get(t)) : []
    }
    SetSubQuestTrack(t) {
        var o, i;
        2 !== t.TaskType ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("HonamiStory", 78,
            "SetSubQuestTrack 任务类型错误: " + t.Id) : t.IsFinished() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "HonamiStory", 78, "SetSubQuestTrack 任务已结束: " + t.Id) : (o = this.CurTrackTaskData?.Id === t.Id,
            i = this.CurTrackTaskData?.DoMapTrack(!1), this.CurTrackTaskData && Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("HonamiStory", 78, `SetSubQuestTrack 取消追踪任务${i?"成功":"失败"}: ` + MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(this.CurTrackTaskData.GetNameKey())), i && (this
                .CurTrackTaskData = void 0), o || (i = t.DoMapTrack(!0), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("HonamiStory", 78, `SetSubQuestTrack 设置追踪任务${i?"成功":"失败"}: ` + MultiTextLang_1
                    .configMultiTextLang.GetLocalTextNew(t.GetNameKey())), i && (this.CurTrackTaskData = t))
            )
    }
    InitSubQuestTrack() {
        if (!this.CurTrackTaskData || this.CurTrackTaskData.IsFinished()) {
            var t = this.GetQuestDataListByQuestType(2);
            if (!(void 0 === t || t.length <= 0))
                for (const o of t)
                    if (!o.IsFinished()) return void this.SetSubQuestTrack(o)
        }
    }
    InitBackPackInfoList(t) {
        for (const o of t) this.InitBackPackInfo(o)
    }
    InitBackPackInfo(o) {
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "InitBackPackInfo 无效bagInfo");
        else if (1 === o.Vmd) {
            const t = new HonamiStoryBackpackData_1.HonamiStoryBackpackData;
            this.SetInventory(t), void t.Init(o)
        } else {
            let t = this.GetBackPackData(o.Vmd, !0);
            void 0 === t ? (t = new(3 !== o.Vmd ? HonamiStoryBackpackData_1.HonamiStoryBackpackData :
                    HonamiStoryPickupBoxData_1.HonamiStoryPickupBoxData), this.Cfd.set(o.Vmd, t)) : t
                .ClearBackpack(), t.Init(o)
        }
    }
    UpdateBackPackInfo(o) {
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "InitBackPackInfo 无效bagInfo");
        else if (1 === o.Vmd)
            if (void 0 === this.Ccm) {
                const t = new HonamiStoryBackpackData_1.HonamiStoryBackpackData;
                this.SetInventory(t), t.Init(o)
            } else this.Ccm.Init(o);
        else {
            let t = this.GetBackPackData(o.Vmd, !0);
            void 0 === t ? (t = new(3 !== o.Vmd ? HonamiStoryBackpackData_1.HonamiStoryBackpackData :
                    HonamiStoryPickupBoxData_1.HonamiStoryPickupBoxData), this.Cfd.set(o.Vmd, t)) : t
                .ClearBackpack(), t.Init(o)
        }
    }
    GetSkillDescMode() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStorySkillDescMode) ?? !1
    }
    SetSkillDescMode(t) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStorySkillDescMode, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnHonamiStorySkillDescModeChange, t)
    }
    RemoveBackPack(t) {
        var o = this.GetBackPackData(t);
        void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "RemoveBackPack 无效backpackId: " + t) : (o.ClearBackpack(), this.Cfd.delete(t))
    }
    UpdateBackpackInfo(t) {
        for (const i of t.N$d) {
            var o = this.GetBackPackData(i.Vmd);
            o.SetCapacity(i.rrm), o.Update(i.k$d)
        }
    }
    UpdateBackpackSize(t) {
        for (var [o, i] of Object.entries(t)) {
            o = Number(o);
            this.GetBackPackData(o)
                ?.SetCapacity(i)
        }
    }
    UpdateBackPackContext(t) {
        for (const e of t) {
            var o, i = e.Qmd;
            4 === i ? this.UpdatePlayerBackPack(e) : (o = e.G$d, 1 === i ? this.GetInventory()
                ?.UpdateByContext(o) : this.GetBackPackData(i)
                .UpdateByContext(o))
        }
    }
    GetBackPackData(t, o = !1) {
        var i;
        return 1 === t ? (i = this.GetInventory(), o || i || Log_1.Log.CheckError() && Log_1.Log.Error(
                "HonamiStory", 58, "GetBackPackData 无效backpackId: " + t), i) : void 0 !== (i = this.Cfd.get(
            t)) ? i : void(o || Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
                "GetBackPackData 无效backpackId: " + t))
    }
    IsPickUpViewOpened() {
        return void 0 !== UiManager_1.UiManager.GetViewByName("HonamiStoryPickUpBackpackView") || void 0 !==
            UiManager_1.UiManager.GetViewByName("HonamiStoryPickUpMobileView")
    }
    TryPickUp(t, o) {
        var i = this.GetBackPackData(2);
        if (t.SetBackpackWidth(i.GetWidthCount()), this.IsPickUpViewOpened()) this.IsPickingUp = !1, (i = o
                .CheckGetComponent(213)) && i.SetInteractionState(!0, "HonamiStoryPickUp"), this.o2m(), this
            .PickedEntityId.clear();
        else if (this.IsPickingUp) {
            for (const e of this.PickUpItemDataQueue)
                if (e.ItemData.GetIncId() === t.GetIncId()) return;
            this.PickUpItemDataQueue.push({
                ItemData: t,
                EntitySelf: o
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HonamiStory", 77, "WHJ Get Queue " + this
                .PickUpItemDataQueue.length)
        } else this.PickedEntityId.clear(), this.IsPickingUp = !0, this.PickUpItemDataQueue.push({
            ItemData: t,
            EntitySelf: o
        }), this.OnPickUpEnd()
    }
    OnPickUpEnd() {
        if (0 === this.PickUpItemDataQueue.length) this.IsPickingUp = !1, this.o2m();
        else {
            const o = this.PickUpItemDataQueue.shift();
            var t;
            o ? (t = Time_1.Time.Now) - this.PickUpTime < 200 ? (t = Math.max(200 - (t - this.PickUpTime),
                TimerSystem_1.MIN_TIME), TimerSystem_1.TimerSystem.Delay(() => {
                this.n2m(o)
            }, t)) : this.n2m(o) : (this.IsPickingUp = !1, this.o2m())
        }
    }
    async n2m(t) {
        var o = await this.DoPickUpLogic(t);
        this.PickUpTime = Time_1.Time.Now, o || ((o = t.EntitySelf.CheckGetComponent(213)) && o
                .SetInteractionState(!0, "HonamiStoryPickUp"), this.PickUpItemDataQueue.unshift(t)), this
            .OnPickUpEnd()
    }
    async DoPickUpLogic(t) {
        var o = t.ItemData,
            i = this.GetBackPackData(2),
            i = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(i.GetEmptyGridSet(), o, i
                .GetWidthCount()),
            t = (o.SetIsDragCross(i.IsCross), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPickUpHonamiStoryItem, o), t.EntitySelf);
        return 0 <= i.Position ? (i = await this.PickUpFromWorld(o, i.Position), o.SetNewInBackpack(!0), this
            .yPm(o), this.PickedEntityId.add(t.Id), i) : (1 === o.GetItemType() && await this
            .TryQuickEquipOnEmpty(o) ? (o.SetNewInBackpack(!0), this.yPm(o), this.PickedEntityId.add(t
            .Id)) : ((i = t.CheckGetComponent(213)) && i.SetInteractionState(!0, "HonamiStoryPickUp"), this
                .o2m(), ModelManager_1.ModelManager.FunctionModel.IsOpen(10102) && ControllerHolder_1
                .ControllerHolder.FunctionController.OpenFunctionRelateView(10102), this.PickedEntityId
                .clear()), !0)
    }
    o2m() {
        for (const o of this.PickUpItemDataQueue) {
            var t = o.EntitySelf.CheckGetComponent(213);
            t && t.SetInteractionState(!0, "HonamiStoryPickUp")
        }
        this.PickUpItemDataQueue.length = 0
    }
    yPm(o) {
        var i = o.GetItemId(),
            e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(i);
        if (e) {
            let t = -1;
            t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryMainDungeon() ? HonamiStoryUtil_1
                .HonamiStoryUtil.GetDropQualityInMainQuest() : ConfigManager_1.ConfigManager.HonamiStoryConfig
                .GetDangerLevelConfig(this.DangerLevel)
                .HightQuality, e.QualityId >= t ? UiManager_1.UiManager.OpenView("HonamiStoryNewTipsView", o) :
                ModelManager_1.ModelManager.ItemHintModel.AddItemToPriorInterfaceData(i, 1, e.QualityId)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "AddHonamiStoryItemNewGetTipsList 无效itemId: " + i)
    }
    GetBackpackLogic() {
        return this.CurBackpackLogicController
    }
    SetBackpackLogic(t) {
        this.CurBackpackLogicController && this.CurBackpackLogicController.Destroy(), this
            .CurBackpackLogicController = t
    }
    GetBackpackLogicState() {
        return this.CurBackpackLogicController.GetLogicState()
    }
    SetBackpackLogicState(t) {
        this.CurBackpackLogicController.SetLogicState(t)
    }
    ShowDiscardTips(t) {
        t = t.GetName(), t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t, t);
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "HonamiStory_DiscardItemTips", t)
    }
    GetInteractController() {
        return this.CurBackpackLogicController.GetInteractController()
    }
    GetCurrencyCount() {
        var t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(this.CNe.Id)
            .OutCoinItemId;
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t)
    }
    QuickPickUpFromPickUpBox(t, o) {
        var i, e, r = this.GetBackPackData(2);
        r && (-1 !== (i = this.CheckCanEquipOnEmpty(t)) ? HonamiStoryController_1.HonamiStoryController
            .RequestSwitchItem(t, void 0, o, i, 3, 4) : (i = HonamiStoryUtil_1.HonamiStoryUtil
                .FindFirstAvailablePosition(r.GetEmptyGridSet(), t, r.GetWidthCount()), [r, e] = this
                .CheckCanEquipInstead(t), 0 <= i.Position ? (t.SetIsDragCross(i.IsCross), -1 === r ?
                    HonamiStoryController_1.HonamiStoryController.RequestSwitchItem(t, void 0, o, i
                        .Position, 3, 2) : HonamiStoryController_1.HonamiStoryController
                    .RequestEquipFromPickUpBox(t, e, r, i.Position)) : 2 === t.GetItemType() ?
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "HonamiStory_NoEnoughSpace") : (o = 0 <= r ? "HonamiStory_NoEnoughForQuickInstead" :
                    "HonamiStory_NoEnoughSpace", ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId(o))))
    }
    QuickEquipFromBackpack(t, o) {
        var i, e, r;
        return 2 !== t.GetItemType() && (e = this.CheckCanEquipOnEmpty(t), i = HonamiStoryUtil_1.HonamiStoryUtil
            .CheckInHonamiStoryDungeon() ? 2 : 1, -1 !== e ? (HonamiStoryController_1.HonamiStoryController
                .RequestSwitchItem(t, void 0, o, e, i, 4), !0) : ([e, r] = this.CheckCanEquipInstead(t), -
                1 !== e && (HonamiStoryController_1.HonamiStoryController.RequestSwitchItem(t, r, o, e, i,
                    4), !0)))
    }
    async PickUpFromWorld(t, o) {
        if (2 === t.GetItemType()) {
            const i = await HonamiStoryController_1.HonamiStoryController.SendHonamiStoryPickUpItemRequest(2, t,
                o);
            return i
        }
        if (this.SetQuickAllDirty(), await this.TryQuickEquipOnEmpty(t)) return !0;
        if (await this.TryQuickEquipInstead(t, o)) return !0;
        const i = await HonamiStoryController_1.HonamiStoryController.SendHonamiStoryPickUpItemRequest(2, t, o);
        return i
    }
    CheckCanEquipOnEmpty(t) {
        if (2 === t.GetItemType()) return -1;
        var o = t;
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "获取道具类型出现错误"), -1;
        let i = void 0,
            e = 0;
        for (const a of this.GetPlayerBackpackData()
                .GetRoleEquipDataList()) {
            var r = a.CheckEquipOnEmpty(o);
            r > e && (e = r, i = a)
        }
        return i?.GetNextEmptySlot() ?? -1
    }
    async TryQuickEquipOnEmpty(t) {
        var o = this.CheckCanEquipOnEmpty(t);
        let i = !1;
        return -1 !== o && (this.SetQuickAllDirty(), this.GetBackPackData(3)
            .PushItemData(t), i = await HonamiStoryController_1.HonamiStoryController
            .HonamiStoryPickAndEquipRequest(t, o)) && EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnHonamiStoryPickUpAutoEquip, o), i
    }
    CheckCanEquipInstead(t) {
        if (2 === t.GetItemType()) return [-1, void 0];
        var o = t;
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "获取道具类型出现错误"), [-1, void 0];
        let i = 0,
            e = -1,
            r = void 0;
        for (const h of this.GetPlayerBackpackData()
                .GetRoleEquipDataList()) {
            var [a, n, s] = h.CheckEquipInstead(o);
            n > i && (i = n, e = a, r = s)
        }
        return [e, r]
    }
    async TryQuickEquipInstead(t, o) {
        var i, [e, r] = this.CheckCanEquipInstead(t),
            a = this.GetBackPackData(3);
        let n = !1;
        return -1 !== e && ((i = new Protocol_1.Aki.Protocol.B$d)
                .l9_ = 0, i.Gmd = !1, t.UpdatePositionInfo(i), a.PushItemData(t), n =
                await HonamiStoryController_1.HonamiStoryController.RequestEquipFromPickUpBox(t, r, e, o)) &&
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryPickUpAutoEquip, e), n
    }
    SetItemIntoBag(t, o, i) {
        var e = this.GetBackPackData(i);
        if (!e) return !1;
        var r = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(e.GetEmptyGridSet(), t, e
            .GetWidthCount());
        if (-1 === r.Position) return !1;
        for (const a of t.GetGridFillPositionByPosition(r.Position, r.IsCross))
            if (a >= e.GetCapacity()) return !1;
        return t.SetIsDragCross(r.IsCross), HonamiStoryController_1.HonamiStoryController.RequestSwitchItem(t,
                void 0, -1, r.Position, o, i)
            .then(() => {
                3 === i && this.ShowDiscardTips(t)
            }), !0
    }
    async SellSingleItem(t, o) {
        const i = {
            ItemData: t,
            BackpackType: o
        };
        if (t.IsLock()) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "HonamiStory_ShowTips_CantSellLockItem"), !1;
        if (4 <= t.GetQuality()) {
            o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(384);
            const e = new CustomPromise_1.CustomPromise;
            return o.FunctionMap.set(2, () => {
                e.SetResult(HonamiStoryController_1.HonamiStoryController.RequestHonamiStorySellItem([
                    i]))
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), e.Promise
        }
        return HonamiStoryController_1.HonamiStoryController.RequestHonamiStorySellItem([i])
    }
    SetIsLastPickUpViewDirty(t) {
        this.IsLastPickUpViewDirty = t
    }
    GetIsLastPickUpViewDirty() {
        return !!HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && this.IsLastPickUpViewDirty
    }
    SetQuickAllDirty(t = !0) {
        this.QuickAllManager.SetDirty(), t && void 0 !== this.GetBackpackLogic() && (this.QuickAllRefresh(),
            this.GetBackpackLogic()
            .RefreshNeedQuickAll())
    }
    QuickAllRefresh(t = !1) {
        return this.QuickAllManager.Refresh(t)
    }
    QuickAllCheck(t = !0) {
        return this.QuickAllManager.GetDirty() && this.QuickAllRefresh(), this.GetPlayerBackpackData()
            .GetPowerLevel(!t) < (t ? this.QuickAllManager.GetCurPowerLevel() : this.QuickAllManager
                .GetRealPowerLevel())
    }
    ApplyQuickAll() {
        this.QuickAllCheck() ? (this.QuickAllManager.GetDirty() && this.QuickAllRefresh(), this.QuickAllManager
                .ApplyQuickAll()) : ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("HonamiStory_QuickEquip_BestAlready")
    }
    QuickUnloadAllSlot() {
        var t = [];
        for (const h of this.GetPlayerBackpackData()
                .GetRoleEquipDataList())
            for (const l of h.GetSlotList()) {
                var o = l.GetItemData();
                o && t.push(o)
            }
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            e = i ? 2 : 1,
            r = this.GetBackPackData(e);
        if (r) {
            var a = new Set,
                n = r.GetCapacity();
            for (const c of t) {
                var s = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(r.GetEmptyGridSet(), c, r
                    .GetWidthCount(), a);
                if (!i && s.Position >= n) return void ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("HonamiStory_NoEnoughSpace");
                if (-1 === s.Position) return void ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("HonamiStory_NoEnoughSpace");
                a.add(s.Position)
            }
            a.size !== t.length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "HonamiStory_NoEnoughSpace") : HonamiStoryController_1.HonamiStoryController
                .RequestHonamiStoryQuickUnloadAll(t, a, e)
        }
    }
    GetSortContext(t, o) {
        var i, e, r, a = new Protocol_1.Aki.Protocol.V$d;
        a.Qmd = t;
        for ([i, e] of o) i.GetPosition() === e.Position && e.IsCross === i.GetIsCross() || (i.SetIsDragCross(e
                .IsCross), r = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(i, e.Position),
            a.G$d.push(r));
        if (0 !== a.G$d.length) return a
    }
    SortBackpack() {
        var t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 2 : 1,
            [t, o] = this.TrySort(t, !0),
            i = [];
        o && i.push(o), HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && ([, o] = this.TrySort(
                3, !1), o) && i.push(o), 0 < i.length ? HonamiStoryController_1.HonamiStoryController
            .SendHonamiStoryBagOperateRequest(i)
            .then(t => {
                t && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "HonamiStory_SortSuccess"), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnHonamiStorySortSuccess))
            }) : t || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "HonamiStory_SortSuccess"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnHonamiStorySortSuccess))
    }
    TrySort(t, o) {
        var i = this.GetBackPackData(t),
            e = i.GetWidthCount(),
            r = i.GetCapacity(),
            a = [],
            n = [];
        for (const h of i.GetItemDataList())(2 === h.GetItemType() ? n : a)
            .push(h);
        a.sort(this.xgm), n.sort(this.Ugm);
        var [i, s] = this.FirstSortBackpack(t, a, n, r, e);
        return i ? [!1, s] : ([i, s] = this.SecondSortBackpack(t, a, n, r, e), !i && 0 < s ? (o &&
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "HonamiStory_CantSortBackpack", s), [!0, void 0]) : [!1, i])
    }
    FirstSortBackpack(t, o, i, e, r) {
        var a = new Set;
        for (let t = 0; t < e; t++) a.add(t);
        var n = new Map;
        for (const l of o) {
            var s = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(a, l, r);
            if (-1 === s.Position) return [!1, void 0];
            a.delete(s.Position), n.set(l, s)
        }
        for (const c of i) {
            var h = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(a, c, r);
            if (-1 === h.Position) return [!1, void 0];
            for (const S of c.GetGridFillPositionByPosition(h.Position, h.IsCross)) a.delete(S);
            n.set(c, h)
        }
        return [!0, this.GetSortContext(t, n)]
    }
    SecondSortBackpack(t, o, i, e, r) {
        var a = new Set;
        for (let t = 0; t < e; t++) a.add(t);
        var n = new Map;
        let s = -1,
            h = !1,
            l = 0;
        for (const v of i)
            if (h) l += v.GetGridHeight() * v.GetGridWidth();
            else {
                var c = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(a, v, r);
                if (-1 === c.Position) h = !0, l += v.GetGridHeight() * v.GetGridWidth();
                else {
                    for (const d of v.GetGridFillPositionByPosition(c.Position, c.IsCross)) s = Math.max(s, d),
                        a.delete(d);
                    n.set(v, c)
                }
            } var S, _ = new Set;
        if (!h) {
            var m, y = e - (Math.floor((s + 1) / r) * r + ((s + 1) % r == 0 ? 0 : r));
            for (let t = 0; t < e; t++)(t < y || a.has(t - y)) && _.add(t);
            for ([, m] of n) m.Position += y
        }
        for (const H of o) h ? l += H.GetGridHeight() * H.GetGridWidth() : -1 === (S = HonamiStoryUtil_1
                .HonamiStoryUtil.FindFirstAvailablePosition(_, H, r))
            .Position ? (h = !0, l += H.GetGridHeight() * H.GetGridWidth()) : (_.delete(S.Position), n.set(H,
                S));
        if (h) return [void 0, l];
        var u, f = new Set;
        for ([, u] of n) f.has(u.Position) || f.add(u.Position);
        return [this.GetSortContext(t, n), 0]
    }
    GetGamepadLogic() {
        return this.pkm || (this.pkm = new HonamiStoryGamepadLogicController_1
            .HonamiStoryGamepadLogicController), this.pkm
    }
    SetGamepadLogic(t) {
        this.pkm = t
    }
    SetMainTaskLoadingData(t) {
        this.mwm = t
    }
    SetGamePlayLoadingData(t) {
        this.fwm = t
    }
    ClearCurLoadingData() {
        this.mwm = void 0, this.fwm = void 0
    }
    GetCurLoadingData() {
        return this.mwm ?? this.fwm
    }
    GetCurLoadViewName() {
        var o = this.GetCurLoadingData();
        if (o) {
            let t = void 0;
            var i = o.LoadingId && 0 < o.LoadingId,
                e = o.BtId && 0 < o.BtId,
                r = o.Timing && 0 < o.Timing;
            if (i ? t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLoadingPerformConfigById(o
                .LoadingId) : r && (t = e ? ConfigManager_1.ConfigManager.HonamiStoryConfig
                    .GetLoadingPerformConfigByBtAndTime(o.BtId, o.Timing) : ConfigManager_1.ConfigManager
                    .HonamiStoryConfig.GetLoadingPerformConfigListByTiming(o.Timing)[0]), t) return 5 === t
                .PerformType ? "HonamiStoryMainLoadingView" : "HonamiStoryLoadingView"
        }
    }
}
exports.HonamiStoryModel = HonamiStoryModel;
//# sourceMappingURL=HonamiStoryModel.js.map
