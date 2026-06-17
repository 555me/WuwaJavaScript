"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureController = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    FurnitureAreaData_1 = require("./Data/FurnitureAreaData"),
    FurnitureSceneSlotData_1 = require("./Data/FurnitureSceneSlotData"),
    FurnitureDefine_1 = require("./FurnitureDefine");
class FurnitureController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.AddEntity, this.GUe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(19376, this.Bcg), Net_1.Net.Register(21164, this.nAg)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(19376), Net_1.Net.UnRegister(21164)
    }
    static UpdateData(e, r, t, a) {
        ModelManager_1.ModelManager.FurnitureModel.UpdateFurnitureInfo(e, r, t, a), this.QoC(), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.UpdateFurnitureEntranceRedDot)
    }
    static async FurnitureSaveRequestAsync(e) {
        var r, t, a = new Protocol_1.Aki.Protocol.Jnf;
        a.w6n = ModelManager_1.ModelManager.FurnitureModel.cVn, a.p6n = e.GetAreaId(), a.asf = [], a.c5g = e
            .UsePreset;
        for ([r, t] of e.GetSceneSlotDataMap()) {
            var n = new Protocol_1.Aki.Protocol.csf;
            n.hsf = r, n.lsf = t.GetPlacedFurnitureConfigId(), n._sf = [];
            for (let e = 0; e < t.GetSubSlotDataListLength(); e++) {
                var o = t.GetSubSlotData(e);
                n._sf.push(o.GetPlacedFurnitureConfigId())
            }
            a.asf.push(n)
        }
        var i = await Net_1.Net.CallAsync(25603, a);
        if (i) {
            if (i.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return FurnitureController.OnFurnitureSaveResponse(e,
                i.nsf), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "DIY_SaveSuccess_Tip"), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.G9n, 24372)
        }
        return !1
    }
    static OnFurnitureSaveResponse(e, r) {
        e.SetAtmosphere(r);
        r = new FurnitureAreaData_1.FurnitureAreaData;
        r.DeepCopy(e), ModelManager_1.ModelManager.FurnitureModel.FurnitureAreaDataMap.set(e.GetAreaId(), r)
    }
    static OnLeaveLevel() {
        return this.UnloadAllFurnitureSceneItem(), !0
    }
    static QoC() {
        var e;
        this.CheckInMap() && ((e = ModelManager_1.ModelManager.FurnitureModel)
            .FurnitureEntityVisibleManager.EnableAllFurnitureEntity(), this
            .LoadAllFurnitureSceneItemByMapIdAsync(e.MapId, this.NonServerFurnitureEntityFilter))
    }
    static CheckInMap() {
        var e;
        return !!ModelManager_1.ModelManager.WorldMapModel.IsPlayerInBigWorldInstanceDungeon() && (e =
            ModelManager_1.ModelManager.FurnitureModel.MapId, ModelManager_1.ModelManager.GameModeModel
            .MapId === e)
    }
    static async OpenFurnitureShopViewAsync(e = 0) {
        var r, t = ModelManager_1.ModelManager.FurnitureModel,
            t = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(t.cVn);
        return !!t && (r = void 0 === ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t
            .ShopNpcEntityId), t = {
            ShopId: t.ShopId,
            NpcEntityId: r ? t.SpareShopNpcEntityId : t.ShopNpcEntityId,
            NpcName: t.ShopNpcName,
            NpcDesc: t.ShopNpcSpeak,
            NpcStartMontagePath: t.ShopNpcStartMontage,
            GoodsId: e,
            UseSpareShopNpc: r
        }, void 0 !== await UiManager_1.UiManager.OpenViewAsync("FurnitureShopView", t))
    }
    static StartEditArea() {
        var e = ModelManager_1.ModelManager.FurnitureModel.CurEditorAreaDataMap,
            r = (e.clear(), ModelManager_1.ModelManager.FurnitureModel.FurnitureAreaDataMap);
        if (r && 0 !== r.size) {
            for (const a of r.values()) {
                var t = new FurnitureAreaData_1.FurnitureAreaData;
                t.DeepCopy(a), e.set(a.GetAreaId(), t)
            }
            return e
        }
    }
    static EndEditArea() {
        var e = ModelManager_1.ModelManager.FurnitureModel.CurEditorAreaDataMap;
        e && 0 !== e.size && e.clear()
    }
    static async ApplyFurniturePresetAsync(r) {
        var e = r.GetAreaId(),
            e = (r.ClearSlotPlacedData(), ConfigManager_1.ConfigManager.FurnitureConfig
                .GetFurniturePresetConfig(e));
        if (e) {
            var t, a, n = [];
            for ([t, a] of e.FurniturePlaceInfo)
                for (let e = 0; e < a.ArrayInt.length; e++) {
                    var o, i = a.ArrayInt[e];
                    ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(i) && (o = {
                        SlotEntityId: t,
                        SubSlotIndex: 0 === e ? -1 : e - 1
                    }, n.push(this.PlaceFurnitureAsync({
                        AreaSlotContext: {
                            AreaData: r,
                            SlotContext: o
                        },
                        FurnitureId: i,
                        KeepSubFurniture: !0
                    })))
                }
            await Promise.all(n)
        }
    }
    static async PlaceFurnitureAsync(e) {
        var r = e.AreaSlotContext,
            t = r.AreaData,
            r = r.SlotContext,
            a = r.SlotEntityId;
        const n = r.SubSlotIndex;
        var o = e.FurnitureId,
            r = e.KeepSubFurniture,
            i = t.GetSceneSlotData(a);
        if (i) {
            var e = -1 === n,
                l = new FurnitureSceneSlotData_1.FurnitureSceneSlotData;
            if (l.DeepCopy(i), t.SetSlotPlacedData(a, n, o), e && r && l)
                for (const d of l.GetSubSlotDataList()) {
                    const n = d.GetSlotIndex();
                    var s, u = d.GetPlacedFurnitureConfigId();
                    u <= 0 || (s = i.GetSubSlotData(n)) && s.CheckCanPlace(u) && t.SetSlotPlacedData(a, n, u)
                }
            t.UpdateAtmosphere();
            var _ = [],
                M = ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager;
            if (e) {
                M.MarkFurnitureSceneItemAsNeedUnload(a, -1);
                for (let e = 0; e < i.GetSubSlotDataListLength(); e++) i.GetSubSlotData(e)
                    .GetPlacedFurnitureConfigId() <= 0 || M.MarkFurnitureSceneItemAsNeedUnload(a, e)
            } else M.MarkFurnitureSceneItemAsNeedUnload(a, n);
            var c = t.GetMapId();
            if (e) {
                _.push(this.LoadRootFurnitureSceneItemAsync(c, a, o, !1));
                for (let e = 0; e < i.GetSubSlotDataListLength(); e++) {
                    var f = i.GetSubSlotData(e);
                    f.GetPlacedFurnitureConfigId() <= 0 || _.push(this.LoadSubFurnitureSceneItemAsync(c, a, o,
                        e, f.GetPlacedFurnitureConfigId(), !1))
                }
            } else _.push(this.LoadSubFurnitureSceneItemAsync(c, a, i.GetPlacedFurnitureConfigId(), n, o, !1));
            if (await Promise.all(_), M.DoUnloadNeedUnloadedSceneItem(), e) {
                M.ShowRootFurnitureSceneItem(a);
                for (let e = 0; e < i.GetSubSlotDataListLength(); e++) i.GetSubSlotData(e)
                    .GetPlacedFurnitureConfigId() <= 0 || M.ShowSubFurnitureSceneItem(a, e)
            } else M.ShowSubFurnitureSceneItem(a, n)
        }
    }
    static async LoadAllFurnitureSceneItemByMapIdAsync(e, r) {
        var t = [];
        for (const a of ModelManager_1.ModelManager.FurnitureModel.FurnitureAreaDataMap.values()) a
        .GetMapId() === e && t.push(this.LoadAllFurnitureSceneItemByAreaDataAsync(a, r));
        await Promise.all(t)
    }
    static async LoadAllFurnitureSceneItemByAreaDataAsync(e, r) {
        var t, a, n = e.GetMapId(),
            o = [];
        for ([t, a] of e.GetSceneSlotDataMap()) {
            var i = a.GetPlacedFurnitureConfigId();
            if (!(i <= 0)) {
                r(i) && o.push(this.LoadRootFurnitureSceneItemAsync(n, t, a.GetPlacedFurnitureConfigId(), !0));
                for (let e = 0; e < a.GetSubSlotDataListLength(); e++) {
                    var l = a.GetSubSlotData(e),
                        s = l.GetPlacedFurnitureConfigId();
                    s <= 0 || r(s) && o.push(this.LoadSubFurnitureSceneItemAsync(n, t, a
                        .GetPlacedFurnitureConfigId(), l.GetSlotIndex(), l.GetPlacedFurnitureConfigId(),
                        !0))
                }
            }
        }
        return (await Promise.all(o))
            .every(e => e)
    }
    static async LoadRootFurnitureSceneItemAsync(e, r, t, a) {
        var n;
        return !(t <= 0 || (n = ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager)
            .HasRootFurnitureSceneItem(r) || !(e = ModelManager_1.ModelManager.FurnitureModel
                .GetRootFurnitureTransform(e, r))) && n.LoadRootFurnitureSceneItemAsync(r, t, e, a)
    }
    static async LoadSubFurnitureSceneItemAsync(e, r, t, a, n, o) {
        var i;
        return !(n <= 0 || (i = ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager)
            .HasSubFurnitureSceneItem(r, a) || !(e = ModelManager_1.ModelManager.FurnitureModel
                .GetSubFurnitureTransform(e, r, t, a))) && i.LoadSubFurnitureSceneItemAsync(r, n, a, e, o)
    }
    static UnloadRootFurnitureSceneItem(e) {
        ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager.UnloadRootFurnitureSceneItem(e)
    }
    static UnloadSubFurnitureSceneItem(e, r) {
        ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager.UnloadSubFurnitureSceneItem(e, r)
    }
    static UnloadAllSubFurnitureSceneItem(e) {
        ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager.UnloadAllSubFurnitureSceneItem(e)
    }
    static UnloadAllFurnitureSceneItem() {
        ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager.UnloadAllFurnitureSceneItem()
    }
    static UnloadAllServerFurnitureSceneItem() {
        var e, r, t = ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager;
        for ([e, r] of t.GetSceneSlotItemInfoMap()) {
            var a, n, o = r.RootFurnitureSceneItem;
            o && (o = o.FurnitureConfigId, this.ServerFurnitureEntityFilter(o)) && t
                .UnloadRootFurnitureSceneItem(e);
            for ([a, n] of r.SubFurnitureSceneItemMap.entries()) {
                var i = n.FurnitureConfigId;
                this.ServerFurnitureEntityFilter(i) && t.UnloadSubFurnitureSceneItem(e, a)
            }
        }
    }
    static DoUnloadNeedUnloadedSceneItem() {
        ModelManager_1.ModelManager.FurnitureModel.FurnitureSceneItemManager.DoUnloadNeedUnloadedSceneItem()
    }
    static async ChangeAreaFurnitureSceneItemsAsync(e, r) {
        for (var [t, a] of e.GetSceneSlotDataMap()) {
            this.UnloadRootFurnitureSceneItem(t);
            for (let e = 0; e < a.GetSubSlotDataListLength(); e++) this.UnloadSubFurnitureSceneItem(t, a
                .GetSubSlotData(e)
                .GetSlotIndex())
        }
        await this.LoadAllFurnitureSceneItemByAreaDataAsync(r, this.AllFurnitureFilter)
    }
    static SetFurnitureAreaRedDotAsRead(e) {
        var r = ModelManager_1.ModelManager.FurnitureModel;
        r.SaveLocalDataDelegate && r.SaveLocalDataDelegate(r.cVn, 0, e, FurnitureDefine_1
            .FURNITURE_AREA_RED_DOT_LOCAL_KEY3, 1)
    }
    static SetFurnitureHandBookItemRedDotAsRead(e) {
        var r = ModelManager_1.ModelManager.FurnitureModel;
        r.SaveLocalDataDelegate && r.SaveLocalDataDelegate(r.cVn, 0, e, FurnitureDefine_1
            .FURNITURE_HANDBOOK_ITEM_RED_DOT_LOCAL_KEY3, 1)
    }
    static SetAllFurnitureHandBookItemRedDotAsRead() {
        var e = ModelManager_1.ModelManager.FurnitureModel;
        if (e.SaveLocalDataDelegate)
            for (const r of e.UnlockFurnitureIdSet) this.SetFurnitureHandBookItemRedDotAsRead(r)
    }
    static SetFurnitureShopItemRedDotAsRead(e) {
        var r = ModelManager_1.ModelManager.FurnitureModel;
        r.SaveLocalDataDelegate && r.SaveLocalDataDelegate(r.cVn, 0, e, FurnitureDefine_1
            .FURNITURE_SHOP_ITEM_RED_DOT_LOCAL_KEY3, 1)
    }
    static SetAllFurnitureShopItemRedDotAsRead() {
        var e = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(ModelManager_1.ModelManager
            .FurnitureModel.cVn);
        if (e) {
            e = e.ShopId, e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e);
            if (e)
                for (const r of e) ModelManager_1.ModelManager.FurnitureModel
                    .CheckFurnitureShopItemRedDotByData(r) && this.SetFurnitureShopItemRedDotAsRead(r
                        .GetGoodsId())
        }
    }
    static SetFurnitureDesignItemRedDotAsRead(e) {
        var r = ModelManager_1.ModelManager.FurnitureModel;
        r.SaveLocalDataDelegate && r.SaveLocalDataDelegate(r.cVn, 0, e, FurnitureDefine_1
            .FURNITURE_DESIGN_ITEM_RED_DOT_LOCAL_KEY3, 1)
    }
    static TryJumpToFurnitureGift(e) {
        2 !== e.SourceType || (e = e.GetWayId) <= 0 || (2 === ModelManager_1.ModelManager.QuestNewModel
            .GetQuestState(e) ? UiManager_1.UiManager.OpenView("Spring26QuestView", e) : (e = ModelManager_1
                .ModelManager.QuestNewModel.GetQuestConfig(e)) && (e = MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew(e.TidName), ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("DIY_RolePresentTip", e)))
    }
    static OpenFurnitureAreaSelectView() {
        var r = ModelManager_1.ModelManager.FurnitureModel,
            t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfigList(),
            e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity,
            a = e?.Id;
        if (a) {
            e = e.Entity;
            if (e) {
                e = e.CheckGetComponent(31);
                if (e && e.IsSitDown) ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("DIY_SitDecBanned_Tips");
                else {
                    let e = 0;
                    for (const s of t) {
                        var n = s.Id;
                        if (r.GetAreaIsUnlock(n)) {
                            var o = s.RangeEntityList,
                                i = ModelManager_1.ModelManager.CreatureModel;
                            for (const u of o) {
                                var l = i.GetEntityIdByPbDataId(u),
                                    l = i.GetEntityById(l);
                                if (l) {
                                    l = l.Entity?.GetComponent(93);
                                    if (l)
                                        if (l.IsEntityInRange(a)) {
                                            e = n;
                                            break
                                        }
                                }
                            }
                            if (0 < e) break
                        }
                    }
                    UiManager_1.UiManager.OpenView("FurnitureAreaSelectView", e)
                }
            }
        }
    }
    static async TeleportToAreaAsync(e) {
        var r, e = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(e);
        e && ((r = Vector_1.Vector.Create())
            .FromConfigVector(e.TeleportLocation), e = e.TeleportRotator, e = Rotator_1.Rotator.Create(e.Y,
                e.Z, e.X), await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                ClientReason: "TeleportToAreaAsync",
                TargetPosition: r.ToUeVector(),
                TargetRotation: e.ToUeRotator(),
                TeleportMode: 1
            }))
    }
    static FurnitureDesignReport(e) {
        var r = new LogReportDefine_1.FurnitureDesignLogEvent,
            t = ModelManager_1.ModelManager.FurnitureModel;
        r.i_area_id = e.AreaId, r.i_type = e.OperationType, r.i_old_furniture_id = e.OldFurnitureId ?? 0, r
            .i_new_furniture_id = e.NewFurnitureId ?? 0, r.i_slot_id = e.SlotContext?.SlotEntityId ?? 0, r
            .i_sub_slot_index = e.SlotContext?.SubSlotIndex ?? 0, r.i_if_finish = t
            .GetFurniturePresetFunctionIsUnlocked() ? 1 : 0, r.s_trace_id = String(TimeUtil_1.TimeUtil
                .GetServerTimeStamp()), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)
    }
    static FurnitureSaveReport(e) {
        var r = new LogReportDefine_1.FurnitureSaveLogEvent,
            t = (r.i_area_id = e.AreaId, e.OldAreaData),
            a = e.NewAreaData;
        r.o_old_place = this.CoverAreaDataToReportData(t), r.o_new_place = this.CoverAreaDataToReportData(a), r
            .o_diff = this.GetAreaDataDiffToLogData(t, a), r.i_old_atmosphere = t.GetAtmosphere(), r
            .i_new_atmosphere = a.GetAtmosphere(), r.i_is_save = e.IsSave ? 1 : 0, r.s_trace_id = String(
                TimeUtil_1.TimeUtil.GetServerTimeStamp()), ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(r)
    }
    static CoverAreaDataToReportData(e) {
        var r, t, a = [];
        for ([r, t] of e.GetSceneSlotDataMap()) {
            var n = new LogReportDefine_1.FurniturePlaceLogData;
            n.i_furniture_id = t.GetPlacedFurnitureConfigId(), n.i_slot_id = r, n.i_sub_slot_index =
                FurnitureDefine_1.FURNITURE_SCENE_SLOT_SUB_SLOT_INDEX, a.push(n);
            for (const i of t.GetSubSlotDataList()) {
                var o = new LogReportDefine_1.FurniturePlaceLogData;
                o.i_furniture_id = i.GetPlacedFurnitureConfigId(), o.i_slot_id = r, o.i_sub_slot_index = i
                    .GetSlotIndex(), a.push(o)
            }
        }
        return a
    }
    static GetAreaDataDiffToLogData(e, r) {
        var t, a, n = [];
        for ([t, a] of e.GetSceneSlotDataMap()) {
            var o, i = r.GetSceneSlotData(t),
                l = a.GetPlacedFurnitureConfigId(),
                s = i.GetPlacedFurnitureConfigId(),
                u = (l !== s && ((o = new LogReportDefine_1.FurniturePlaceDiffLogData)
                    .i_slot_id = t, o.i_sub_slot_index = FurnitureDefine_1
                    .FURNITURE_SCENE_SLOT_SUB_SLOT_INDEX, o.i_old_furniture_id = l, o.i_new_furniture_id =
                    s, n.push(o)), a.GetSubSlotDataListLength());
            for (let r = 0; r < u; r++) {
                var _ = a.GetSubSlotData(r),
                    M = i.GetSubSlotData(r),
                    _ = _.GetPlacedFurnitureConfigId();
                let e = 0;
                _ !== (e = M ? M.GetPlacedFurnitureConfigId() : e) && ((M = new LogReportDefine_1
                        .FurniturePlaceDiffLogData)
                    .i_slot_id = t, M.i_sub_slot_index = r, M.i_old_furniture_id = _, M.i_new_furniture_id =
                    e, n.push(M))
            }
            var c = i.GetSubSlotDataListLength();
            for (let e = u; e < c; e++) {
                var f = i.GetSubSlotData(e)
                    .GetPlacedFurnitureConfigId(),
                    d = new LogReportDefine_1.FurniturePlaceDiffLogData;
                d.i_slot_id = t, d.i_sub_slot_index = e, d.i_old_furniture_id = 0, d.i_new_furniture_id = f, n
                    .push(d)
            }
        }
        return n
    }
}
exports.FurnitureController = FurnitureController, (_a = FurnitureController)
    .Bcg = e => {
        if (e) {
            var r = ModelManager_1.ModelManager.FurnitureModel,
                t = r.cVn;
            if (t === e.w6n) {
                if (e.rug && r.ClearCurrentAreaData(), r.AddUnlockAreaData(e.Ijf), _a.CheckInMap()) {
                    r.FurnitureEntityVisibleManager.EnableAllFurnitureEntity();
                    for (const n of e.Ijf) {
                        var a = r.GetAreaData(n.p6n);
                        a && _a.LoadAllFurnitureSceneItemByAreaDataAsync(a, _a.NonServerFurnitureEntityFilter)
                    }
                }
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFurnitureAreaUnlockNotify, t, e.Ijf)
            }
        }
    }, FurnitureController.nAg = e => {
        if (e) {
            var r = ModelManager_1.ModelManager.FurnitureModel;
            for (const t of e.dPg) r.UnlockFurnitureIdSet.add(t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFurnitureUnlockNotify, r.cVn, e.dPg)
        }
    }, FurnitureController.nye = () => {
        _a.QoC()
    }, FurnitureController.GUe = (e, r, t) => {
        _a.CheckInMap() && ModelManager_1.ModelManager.FurnitureModel.FurnitureEntityVisibleManager
            .TryEnableFurnitureEntity(r)
    }, FurnitureController.FurnitureEntityFilter = e => {
        e = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(e);
        return !!e && 0 < e.EntityId
    }, FurnitureController.NonServerFurnitureEntityFilter = e => !_a.ServerFurnitureEntityFilter(e), FurnitureController
    .ServerFurnitureEntityFilter = e => {
        e = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(e);
        return !(!e || e.EntityId <= 0) && (!!e.IsEntityGroup || ModelManager_1.ModelManager.FurnitureModel
            .IsSingleEntityFurnitureCanInteract(e))
    }, FurnitureController.AllFurnitureFilter = e => !0;
//# sourceMappingURL=FurnitureController.js.map
