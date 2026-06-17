"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.monsterSortFunc = exports.silentAreasSortFunc = exports.AdventureGuideController = exports
    .REMAINFLUSHTIME = exports.RECEIVED_COUNT = exports.LOWLEVELTEXTID = exports.MIDLEVELTEXTID = exports
    .HIGHLEVELTEXTID = exports.DETECT = exports.UNDISCOVERED = exports.DOING = exports.UNKNOWNTEXT = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MapMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByMarkId"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../ServerStorage/ServerStorageUtil"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    InventoryGiftController_1 = require("../Inventory/InventoryGiftController"),
    MapController_1 = require("../Map/Controller/MapController"),
    MapDefine_1 = require("../Map/MapDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    WorldMapController_1 = require("../WorldMap/WorldMapController"),
    GuideView_1 = require("./Views/GuideView"),
    MAX_INT32_NUMBER = (exports.UNKNOWNTEXT = "Unknown", 2147483647),
    DUNGEON_LOCKED = "DungeonLocked";
exports.DOING = "Doing", exports.UNDISCOVERED = "UnDiscovered", exports.DETECT = "Detect", exports.HIGHLEVELTEXTID = 3,
    exports.MIDLEVELTEXTID = 2, exports.LOWLEVELTEXTID = 1, exports.RECEIVED_COUNT = "ReceivedCount", exports
    .REMAINFLUSHTIME = "FlushTimeRemain";
class AdventureGuideController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return InputManager_1.InputManager.RegisterOpenViewFunc("AdventureGuideView", AdventureGuideController
            .OpenGuideView), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RemoveMapMark, this.X5e), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TrackMapMark, this.OnTrackMapMark), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.p5a), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnEnterOnlineWorld, this.C_f), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLeaveOnlineWorld, this.C_f)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RemoveMapMark, this.X5e), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.TrackMapMark, this.OnTrackMapMark), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.p5a), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnEnterOnlineWorld, this.C_f), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnLeaveOnlineWorld, this.C_f)
    }
    static EmitRedDotFirstAwardEvent(e) {
        var r = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(e);
        r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotSilentFirstAwardCategory, r.Conf
            .Secondary), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RedDotSilentFirstAwardResult, e)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(24563, this.Y5e), Net_1.Net.Register(23722, this.J5e), Net_1.Net.Register(23161, this
                .Jcm), Net_1.Net.Register(18102, this.Z5e), Net_1.Net.Register(25319, this.eVe), Net_1.Net
            .Register(23506, this.tVe), Net_1.Net.Register(24586, this.Wkl)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(24563), Net_1.Net.UnRegister(23722), Net_1.Net.UnRegister(23161), Net_1.Net
            .UnRegister(18102), Net_1.Net.UnRegister(25319), Net_1.Net.UnRegister(23506), Net_1.Net.UnRegister(
                24586)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("AdventureGuideView", AdventureGuideController.iVe,
            "AdventureGuideController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("AdventureGuideView", AdventureGuideController.iVe)
    }
    static OpenGuideViewWithOpenData(e, r = void 0) {
        UiManager_1.UiManager.IsViewShow("AdventureGuideView") ? EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.SwitchAdventureGuideViewTab, e) : UiManager_1.UiManager.OpenView(
            "AdventureGuideView", e, r)
    }
    static UpdateAdventureNewSoundAreaTabRedDot() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotNewSoundAreaTabUpdate)
    }
    static UpdateAdventureNewChallengeTabRedDot() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventureChallengeTabUpdate)
    }
    static async RequestForAdventureManual() {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
            e = Protocol_1.Aki.Protocol.J$n.create({
                W5n: e
            }),
            e = await Net_1.Net.CallAsync(29634, e);
        AdventureGuideController.oVe(e)
    }
    static rVe(e, r) {
        ModelManager_1.ModelManager.MapModel.RemoveMapMark(e, r)
    }
    static RequestForAdventureManualData(e) {
        var r = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
            r = Protocol_1.Aki.Protocol.V$n.create({
                W5n: r
            });
        Net_1.Net.Call(25630, r, AdventureGuideController.nVe)
    }
    static async RequestMultiForAdventureReward(e) {
        e = Protocol_1.Aki.Protocol.f8u.create({
            s5n: e
        }), e = await Net_1.Net.CallAsync(16407, e);
        AdventureGuideController.U8u(e)
    }
    static async GetDetectionLabelInfoRequest() {
        var e = Protocol_1.Aki.Protocol.DXn.create({}),
            e = await Net_1.Net.CallAsync(19902, e);
        AdventureGuideController.aVe(e)
    }
    static RequestForDetection(e, r, t) {
        this.HardCode(e, t) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AdventureGuide", 5,
                "发送探测请求到后端 DetectionRequest", ["type", Protocol_1.Aki.Protocol.r8n[e]], ["confId", t]), e =
            Protocol_1.Aki.Protocol.jcm.create({
                h5n: e,
                o8n: t
            }), Net_1.Net.Call(17563, e, AdventureGuideController.hVe))
    }
    static HardCode(e, r) {
        return AdventureGuideController.StopTrackCurDetectingDungeon(), AdventureGuideController
            .StopTrackCurDetectingMonster(), AdventureGuideController.StopTrackCurDetectingSilentArea(), !1
    }
    static lVe() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (e) {
            e = e.Entity.GetComponent(3);
            if (e) return e.ActorLocationProxy
        }
    }
    static StopTrackCurDetectingMonster() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingMonsterMarkId();
        e && this.rVe(7, e), ModelManager_1.ModelManager.AdventureGuideModel.GetIsFromManualDetect() &&
            ModelManager_1.ModelManager.AdventureGuideModel.CleanCurTrackingMonster()
    }
    static QAg(e) {
        let r = MAX_INT32_NUMBER,
            t = void 0,
            o = void 0;
        var n, a = ModelManager_1.ModelManager.AdventureGuideModel.GetMonsterPendingList(),
            i = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        for (const d of a.values()) i === d.MapId && (n = {
            X: d.PositionX,
            Y: d.PositionY,
            Z: d.PositionZ
        }, n = Vector_1.Vector.Create(n), (n = Vector_1.Vector.Dist(e, n)) < r) && (r = n, t = d.Id);
        if (t) o = i;
        else
            for (const _ of a.values())
                if (i !== _.MapId) {
                    var l = {
                            X: _.PositionX,
                            Y: _.PositionY,
                            Z: _.PositionZ
                        },
                        l = Vector_1.Vector.Create(l),
                        l = Vector_1.Vector.Dist(e, l);
                    r = l, t = _.Id, o = _.MapId, ModelManager_1.ModelManager.AdventureGuideModel
                        .SetFromManualDetect(!0);
                    break
                } return {
            TargetId: t,
            TargetMapId: o
        }
    }
    static KAg(e, r) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "尝试追踪下一个距离最近的怪物", ["探测材料Id", e]),
            e !== ModelManager_1.ModelManager.AdventureGuideModel.GetPendingMonsterConfId()) Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("AdventureGuide", 5, "pending列表与探测材料目标不一致");
        else {
            var {
                TargetId: r,
                TargetMapId: t
            } = this.QAg(r);
            if (void 0 !== r) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "找到距离最近的怪物发起探测", ["材料探测Id", e], [
                    "实体id", r
                ], ["地图id", t]);
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r, t);
                if (t) {
                    t = ModelManager_1.ModelManager.AdventureGuideModel.GetMonsterDetectIdByBlueprintType(t
                        ?.BlueprintType);
                    if (t) return void this.Zcm(r, t, Protocol_1.Aki.Protocol.r8n.Proto_NormalMonster)
                }
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "没有找到距离最近怪物，结束探测", ["探测Id", e]),
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("CannotFindTarget"), this
                .StopTrackCurDetectingMonster(), this.CancelDetectingRequest()
        }
    }
    static _Ve(e, r) {
        var t;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "尝试追踪下一个距离最近的怪物", ["探测Id", e]), e !==
            ModelManager_1.ModelManager.AdventureGuideModel.GetPendingMonsterConfId() ? Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("AdventureGuide", 5, "pending列表与探测目标不一致") : ({
                TargetId: r,
                TargetMapId: t
            } = this.QAg(r), void 0 !== r ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5,
                "找到距离最近的怪物发起探测", ["探测Id", e], ["实体id", r], ["地图id", t]), this.Zcm(r, e, Protocol_1.Aki
                .Protocol.r8n.Proto_NormalMonster)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "AdventureGuide", 5, "没有找到距离最近怪物，结束探测", ["探测Id", e]), ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("CannotFindTarget"), this
                .StopTrackCurDetectingMonster(), this.CancelDetectingRequest()))
    }
    static CancelDetectingRequest() {
        var e = Protocol_1.Aki.Protocol.jcm.create();
        e.o8n = 0, Net_1.Net.Call(17563, e, () => {})
    }
    static NormalMonsterManualInfoRequest(e) {
        e = Protocol_1.Aki.Protocol.LXn.create({
            o8n: e
        });
        Net_1.Net.Call(19449, e, AdventureGuideController.cVe)
    }
    static StopTrackCurDetectingDungeon() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingDungeonMarkId();
        this.mVe(6, e) && this.rVe(6, e), ModelManager_1.ModelManager.AdventureGuideModel
        .GetIsFromManualDetect() && ModelManager_1.ModelManager.AdventureGuideModel
        .CleanCurTrackingDungeon()
    }
    static dVe(t, o) {
        if (t !== ModelManager_1.ModelManager.AdventureGuideModel.GetPendingDungeonConfId()) Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("AdventureGuide", 9, "探测目标与Pending列表不一致");
        else {
            let e = MAX_INT32_NUMBER,
                r = void 0;
            for (const a of ModelManager_1.ModelManager.AdventureGuideModel.GetDungeonPendingList()
                    .values()) {
                var n = {
                        X: a.PositionX,
                        Y: a.PositionY,
                        Z: a.PositionZ
                    },
                    n = Vector_1.Vector.Create(n),
                    n = Vector_1.Vector.Dist(o, n);
                n < e && (r = a.Id, e = n)
            }
            void 0 !== r ? this.Zcm(r, t, Protocol_1.Aki.Protocol.r8n.sxu) : (t = ConfigManager_1.ConfigManager
                .TextConfig.GetTextById(DUNGEON_LOCKED), ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByText(t), this.StopTrackCurDetectingDungeon(), this.CancelDetectingRequest())
        }
    }
    static StopTrackCurDetectingSilentArea() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingSilentAreaMarkId(),
            r = ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingSlientAreaMarkType();
        this.mVe(r, e) && this.rVe(r, e), ModelManager_1.ModelManager.AdventureGuideModel
            .GetIsFromManualDetect() && ModelManager_1.ModelManager.AdventureGuideModel
            .CleanCurTrackingSilentArea()
    }
    static RequestSilentFirstAward(o, n) {
        var e = Protocol_1.Aki.Protocol.Z$n.create();
        e.s5n = o, Net_1.Net.Call(28974, e, e => {
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19126);
            else {
                var r = [];
                for (const t of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDropShowInfo(n)
                        .entries()) r.push([{
                    IncId: 0,
                    ItemId: t[0]
                }, t[1]]);
                InventoryGiftController_1.InventoryGiftController.ShowRewardViewWithList(r),
                    ModelManager_1.ModelManager.AdventureGuideModel.UpdateSilentFirstAwards(o, !0),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotSilentFirstAward),
                    AdventureGuideController.EmitRedDotFirstAwardEvent(o)
            }
        })
    }
    static CVe(o, n) {
        if (o !== ModelManager_1.ModelManager.AdventureGuideModel.GetPendingSilentAreaConfId()) Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("AdventureGuide", 9, "探测目标与Pending列表不一致");
        else {
            let e = void 0,
                r = MAX_INT32_NUMBER,
                t = !0;
            for (const i of ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaPendingList()
                    .values()) {
                var a = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(i.Id),
                    a = (t = t && (!a || a?.IsClose), Vector_1.Vector.Create(i.PositionX, i.PositionY, i
                        .PositionZ)),
                    a = Vector_1.Vector.Dist(n, a);
                a < r && (e = i.Id, r = a)
            }
            void 0 !== e ? this.Zcm(e, o, Protocol_1.Aki.Protocol.r8n.Proto_SilentArea) : t || (63 === (o =
                    ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSilentAreaDetectionConfById(o)
                    ?.Secondary) || 64 === o ? ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByTextId("NightMareCountDown") : ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsById("SilentCountDown"), this.StopTrackCurDetectingSilentArea(), this
                .CancelDetectingRequest())
        }
    }
    static RequestForChapterReward(e) {
        e = Protocol_1.Aki.Protocol.W$n.create({
            h8n: e
        });
        Net_1.Net.Call(19120, e, AdventureGuideController.gVe)
    }
    static edm(e) {
        ModelManager_1.ModelManager.AdventureGuideModel.DeletePendingMonsterList(e), 0 === ModelManager_1
            .ModelManager.AdventureGuideModel.GetMonsterPendingList()
            .size ? ModelManager_1.ModelManager.AdventureGuideModel.GetIsMaterialDetect() ? (this
                .StopTrackCurDetectingMonster(), ModelManager_1.ModelManager.AdventureGuideModel
                .SetIsMaterialDetect(!1), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!
                    1), this.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_Material, [], ModelManager_1
                    .ModelManager.AdventureGuideModel.GetPendingMonsterConfId())) : (ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MonsterDetection_TodayOver"),
                AdventureGuideController.StopTrackCurDetectingMonster(), AdventureGuideController
                .CancelDetectingRequest()) : e === ModelManager_1.ModelManager.AdventureGuideModel
            .GetDetectingMonsterId() && (ModelManager_1.ModelManager.AdventureGuideModel.GetIsMaterialDetect() ?
                AdventureGuideController.KAg(ModelManager_1.ModelManager.AdventureGuideModel
                    .GetPendingMonsterConfId(), AdventureGuideController.lVe()) : AdventureGuideController._Ve(
                    ModelManager_1.ModelManager.AdventureGuideModel.GetPendingMonsterConfId(),
                    AdventureGuideController.lVe()))
    }
    static GetValidMonsterEntityIdsOfDetectConf(e) {
        const r = ModelManager_1.ModelManager.AdventureGuideModel.GetAllCulledMonsters();
        return e.BlueprintTypeList.flatMap(e => ModelManager_1.ModelManager.CreatureModel
                .GetAllEntityIdOfBlueprintType(e))
            .filter(e => !r.has(e))
    }
    static mVe(e, r, t = !1) {
        return !(!r || !e || !ModelManager_1.ModelManager.MapModel.IsMarkIdExist(e, r) && (t || (this.rVe(e, r),
            Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 5,
                "该地图标记Id不存在, 让策划去检查 k.开拓探测 配置表", ["探测类型EMarkType", e], ["错误id", r])), 1))
    }
    static IsMarkUnlock(e) {
        var r, t;
        return !(!e || (r = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e), !ModelManager_1
            .ModelManager.MapModel.IsConfigMarkIdUnlock(e) && 0 < r.ShowCondition && (t =
                ConfigManager_1.ConfigManager.WorldMapConfig.GetConditionGroup(r.ShowCondition)
                .HintText, StringUtils_1.StringUtils.IsEmpty(t) ? Log_1.Log.CheckError() && Log_1.Log
                .Error("AdventureGuide", 75, "该地图标记Id ConditionText不存在, 策划检查 d.地图标记、t.条件 配表", ["错误标记id",
                    e
                ], ["错误条件", r.ShowCondition]) : (e = ConfigManager_1.ConfigManager.MapConfig
                    .GetLocalText(t), ControllerHolder_1.ControllerHolder.GenericPromptController
                    .ShowPromptByCode("UnlockCondition", e)), 1)))
    }
    static MVe(e, r, t, o, n) {
        var a = {
            X: e.PositionX,
            Y: e.PositionY,
            Z: e.PositionZ
        };
        let i = r;
        return t || (t = new MapDefine_1.DynamicMarkCreateInfo({
                TrackTarget: Vector_1.Vector.Create(a),
                MarkConfigId: r,
                MarkType: o,
                DestroyOnUnTrack: !0,
                MapAndDungeonInfo: {
                    MapConfigId: e.MapId
                }
            }), i = ModelManager_1.ModelManager.MapModel.CreateMapMark(t)), n && MapController_1.MapController
            .RequestTrackMapMark({
                MarkType: o,
                MarkId: i,
                Track: n
            }), i
    }
    static GetDungeonData(e) {
        e = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e)
            .InstanceDungeonList[0], e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
            .EnterControlId;
        if (e) return ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetInstanceData(e)
    }
    static GetFirstDungeonConf(e) {
        e = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e)
            .InstanceDungeonList[0];
        return ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
    }
    static GetDungeonMaxCount(e) {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e)
            .InstanceDungeonList[0],
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        return e && e.EnterControlId && (e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetCountConfig(
            e.EnterControlId)) ? e.EnterCount : 0
    }
    static JumpToTargetView(e, r, t = void 0) {
        AdventureGuideController.OpenGuideView(e, r, t)
    }
    static TryJumpToTargetViewByMonsterId(e, r = void 0) {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10023) ? ControllerHolder_1.ControllerHolder
            .AdventureGuideController.JumpToTargetView("MonsterDetectView", ConfigManager_1.ConfigManager
                .CalabashConfig.GetCalabashDevelopRewardByMonsterId(e)
                ?.MonsterProbeId, r) : ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode("NoJumpTo")
    }
    static GetMarkAreaText(e) {
        var r, t, o, e = MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(e);
        return e.EntityConfigId ? (o = ModelManager_1.ModelManager.WorldMapModel.GetEntityAreaId(e
                .EntityConfigId), (r = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(o)) ? (t =
                ConfigManager_1.ConfigManager.AreaConfig.GetAreaLocalName(r.Title), o = ConfigManager_1
                .ConfigManager.AreaConfig.GetParentAreaId(o), o = ConfigManager_1.ConfigManager.AreaConfig
                .GetAreaInfo(o), o = ConfigManager_1.ConfigManager.AreaConfig.GetAreaLocalName(o.Title),
                ConfigManager_1.ConfigManager.InfluenceConfig.GetCountryTitle(r.CountryId) + `-${o}-` + t) :
            "") : (Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 5,
            "地图标记配置缺乏实体id, 无法显示对应的区域文本", ["markId", e.MarkId]), "")
    }
    static GetShowSilentAreasList(e, r) {
        0 === ModelManager_1.ModelManager.AdventureGuideModel.DetectionSilentAreasDataList.length &&
            ModelManager_1.ModelManager.AdventureGuideModel.InitAllDetectSilentAreasList();
        var t = new Array;
        return void 0 === e && void 0 === r ? ModelManager_1.ModelManager.AdventureGuideModel
            .GetShowSilentAreasList(t) : void 0 !== e ? ModelManager_1.ModelManager.AdventureGuideModel
            .GetShowSilentAreasList(t, e) : void 0 !== r && ModelManager_1.ModelManager.AdventureGuideModel
            .GetShowSilentAreasList(t, void 0, r), t
    }
    static RecordAdventureNewSoundAreaTabClick() {
        ModelManager_1.ModelManager.AdventureGuideModel.SetRedDotAdventureNewSoundAreaTabLastUpdateTime(
            TimeUtil_1.TimeUtil.GetServerTimeStamp()), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RedDotNewSoundAreaTabUpdate)
    }
    static CheckIsAdventureGuideHasRedDot() {
        return AdventureGuideController.CheckCanGetTaskAward() || AdventureGuideController
            .CheckCanGetFirstAward() || AdventureGuideController.CheckCanGetDailyActivityAward()
    }
    static CheckCanGetDailyActivityAward() {
        return ModelManager_1.ModelManager.DailyActivityModel.CheckIsRewardWaitTake()
    }
    static CheckCanGetFirstAward() {
        return !1
    }
    static CheckCanGetFirstAwardById(e) {
        return !1
    }
    static CheckCanGetFirstAwardByTypeId(e) {
        return !1
    }
    static CheckCanGetTaskAward() {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10023001)) {
            var e = ModelManager_1.ModelManager.AdventureGuideModel.GetUnLockChaptersList(),
                r = ModelManager_1.ModelManager.AdventureGuideModel.GetRewardChaptersList();
            for (const n of e) {
                for (const a of ModelManager_1.ModelManager.AdventureGuideModel.GetChapterTasks(n))
                    if (a.Status === Protocol_1.Aki.Protocol.Aks.a3_) return !0;
                var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetChapterAdventureConfig(n);
                if (!t) return !1;
                var o = ModelManager_1.ModelManager.AdventureGuideModel.GetChapterReceivedCount(n);
                if (t.RewardUnlockCount <= o && !r.includes(n)) return !0
            }
        }
        return !1
    }
    static async RequestLevelPlayVarAsync(e, r) {
        var t = Protocol_1.Aki.Protocol.Gp_.create(),
            t = (t.r6n = e, t._ps = r, await Net_1.Net.CallAsync(28285, t));
        t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 16969) : ModelManager_1.ModelManager
            .AdventureGuideModel.UpdateNightMareMsg(e, r, t.hEs))
    }
    static HandlePreOpenDetectionByPreOpenId(e) {
        var r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetPreOpenDetectionConfById(e);
        if (void 0 !== r) {
            let e = !1;
            for (const t of this.GetPlayerType())
                if (r.PlayTypeArray.includes(t)) {
                    e = !0;
                    break
                } e && this.HandlePreOpenDetection(r.DetectionId, r.SoundAreaType, r.Id)
        }
    }
    static HandlePreOpenDetection(e, r, t) {
        r = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(e, r, t), t = r
            .TeleportEntityId;
        if (t) WorldMapController_1.WorldMapController.TryTeleport(t);
        else {
            t = r.DungeonEntranceId;
            if (t) return o = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t),
                ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckAdventureTeleportHaveSubPackage(o
                    ?.InstanceDungeonList[0] ?? 0) ? void ControllerHolder_1.ControllerHolder
                .InstanceDungeonEntranceController.EnterEntrance(t) : void(Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("AdventureGuide", 5, "预开放位面副本对应地块资源缺失，需要下载", ["detectionId", e], [
                        "preOpenDetectionId", r?.Id
                    ]));
            var o = r.InstanceID;
            if (o)
                if (ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckAdventureTeleportHaveSubPackage(
                    o)) {
                    var t = {
                            v9n: r.Id
                        },
                        n = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.m1c = t,
                            []);
                    for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) n.push(a
                        .GetConfigId);
                    UiManager_1.UiManager.IsViewOpen("AdventureGuideView") && UiManager_1.UiManager.CloseView(
                            "AdventureGuideView"), 50 === ConfigManager_1.ConfigManager.InstanceDungeonConfig
                        .GetConfig(o)
                        ?.InstSubType && ModelManager_1.ModelManager.ActivityRegressModel.SaveInsIdList
                        .includes(o) && (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !
                        0), ControllerHolder_1.ControllerHolder.InstanceDungeonController
                        .PrewarTeamFightRequest(o, n, 0, 0)
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("AdventureGuide", 5, "预开放位面副本对应地块资源缺失，需要下载", [
                    "detectionId", e
                ], ["preOpenDetectionId", r?.Id]);
            else Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 63, "未配置预开放检测的传送点或副本入口", [
                "detectionId", e
            ], ["preOpenDetectionId", r?.Id])
        }
    }
    static HandleRegressDetection(e) {
        var r = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(e),
            t = r.DungeonEntranceId;
        if (t) return o = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t),
            ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckAdventureTeleportHaveSubPackage(o
                ?.InstanceDungeonList[0] ?? 0) ? void ControllerHolder_1.ControllerHolder
            .InstanceDungeonEntranceController.EnterEntrance(t) : void(Log_1.Log.CheckInfo() && Log_1.Log
                .Info("AdventureGuide", 5, "回流预开放位面副本对应地块资源缺失，需要下载", ["gachaRoleDevelopInsid", e], [
                    "dungeonEntranceId", t
                ]));
        var o = r.DungeonDetection;
        if (o)
            if (ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckAdventureTeleportHaveSubPackage(o)) {
                var t = {
                        uJf: e
                    },
                    n = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.cJf = t, []);
                for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) n.push(a
                .GetConfigId);
                ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(o, n, 0, 0)
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("AdventureGuide", 5, "回流预开放位面副本对应地块资源缺失，需要下载", [
                "gachaRoleDevelopInsid", e
            ], ["instanceId", o]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("AdventureGuide", 5, "回流未配置预开放检测的传送点或副本入口", [
            "gachaRoleDevelopInsid", e
        ])
    }
    static GetPlayerType() {
        var e = [];
        return ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime && e.push(2),
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController?.ActivityData
            ?.CheckIfInOpenTime() && e.push(1), e.push(0), e
    }
}
exports.AdventureGuideController = AdventureGuideController, (_a = AdventureGuideController)
    .X5e = (e, r) => {
        r === ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingMonsterMarkId() && ModelManager_1.ModelManager
            .AdventureGuideModel.CleanCurTrackingMonster(), r === ModelManager_1.ModelManager.AdventureGuideModel
            .GetDetectingDungeonMarkId() && ModelManager_1.ModelManager.AdventureGuideModel.CleanCurTrackingDungeon(),
            r === ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingSilentAreaMarkId() && ModelManager_1
            .ModelManager.AdventureGuideModel.CleanCurTrackingSilentArea()
    }, AdventureGuideController.OnTrackMapMark = (e, r, t) => {
        if (!t) {
            let e = !1;
            r === ModelManager_1.ModelManager.AdventureGuideModel.GetDetectingMonsterMarkId() && (ModelManager_1
                    .ModelManager.AdventureGuideModel.CleanCurTrackingMonster(), e = !0), r === ModelManager_1
                .ModelManager.AdventureGuideModel.GetDetectingDungeonMarkId() && (ModelManager_1.ModelManager
                    .AdventureGuideModel.CleanCurTrackingDungeon(), e = !0), r === ModelManager_1.ModelManager
                .AdventureGuideModel.GetDetectingSilentAreaMarkId() && (ModelManager_1.ModelManager.AdventureGuideModel
                    .CleanCurTrackingSilentArea(), e = !0), e && _a.CancelDetectingRequest()
        }
    }, AdventureGuideController.iVe = e => {
        return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10023) || (ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("NoJumpTo"), !1)
    }, AdventureGuideController.OpenGuideView = (e, r, t = void 0) => {
        var o;
        UiManager_1.UiManager.IsViewShow("AdventureGuideView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .ChangeChildView, e ?? "DailyActivityTabView", r) : ((o = new GuideView_1.AdventureGuideViewOpenData)
            .OpenTabViewName = e, o.OpenParam = r, void 0 !== (e = UiManager_1.UiManager.GetViewByName(
                "AdventureGuideView")) ? (e.SetTabViewOpenData(o), UiManager_1.UiManager.NormalResetToView(
                "AdventureGuideView", e => {
                    t?.(e, 0)
                })) : UiManager_1.UiManager.OpenView("AdventureGuideView", o, t))
    }, AdventureGuideController.Q5e = () => {
        ModelManager_1.ModelManager.AdventureGuideModel.InitDetectionData()
    }, AdventureGuideController.p5a = () => {
        ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerNumber(LocalStorageDefine_1
                .ELocalStoragePlayerKey.AdventrueShipTowerSeason, Protocol_1.Aki.Protocol.Wjg
                .Proto_AdventrueShipTowerSeason), ServerStorageUtil_1.ServerStorageUtil
            .OverrideLocalNumberToServerNumber(LocalStorageDefine_1.ELocalStoragePlayerKey.AdventrueTower, Protocol_1
                .Aki.Protocol.Wjg.Proto_AdventrueTower), ServerStorageUtil_1.ServerStorageUtil
            .OverrideLocalNumberToServerNumber(LocalStorageDefine_1.ELocalStoragePlayerKey.AdventrueWeeklyRogue,
                Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueWeeklyRogue);
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_DetectionRedDotRecord),
            r = (ModelManager_1.ModelManager.AdventureGuideModel.DetectionRedDotCache = e, LocalStorage_1.LocalStorage
                .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DetectionRedDotRecord));
        if (r)
            for (var [t, o] of r) o && e.Add(t);
        ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForAdventureManual()
    }, AdventureGuideController.RQe = (e, r) => {
        10081 !== e && 10055 !== e || !r || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RedDotAdventurePeriodicityTabUpdate)
    }, AdventureGuideController.C_f = () => {
        _a.StopTrackCurDetectingDungeon(), _a.StopTrackCurDetectingMonster(), _a.StopTrackCurDetectingSilentArea()
    }, AdventureGuideController.Y5e = e => {
        for (const r of e.NMs) {
            ModelManager_1.ModelManager.AdventureGuideModel.SetUnLockChapters(r.sK1), ModelManager_1.ModelManager
                .AdventureGuideModel.SetRewardChapters(r.aK1);
            for (const t of r.UMs) ModelManager_1.ModelManager.AdventureGuideModel.SetTaskById(t.s5n, t.Y4n, t.PMs),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureTaskStateChange, [t.s5n])
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventureManualUpdate)
    }, AdventureGuideController.J5e = e => {
        ModelManager_1.ModelManager.AdventureGuideModel.HandleMonsterDetectLockStatus(e.$Ms)
    }, AdventureGuideController.oVe = e => {
        ModelManager_1.ModelManager.AdventureGuideModel.UpdateByAdventureManualResponse(e), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.RedDotAdventureManualUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.RedDotSilentFirstAward)
    }, AdventureGuideController.Wkl = e => {
        void 0 !== e && (ModelManager_1.ModelManager.AdventureGuideModel.FullUpdateDetectionPreOpenData(1, e.wE_),
            ModelManager_1.ModelManager.AdventureGuideModel.FullUpdateDetectionPreOpenData(0, e.LE_))
    }, AdventureGuideController.nVe = e => {}, AdventureGuideController.U8u = e => {
        e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Cvs, 16820) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AdventureGuide", 5,
                    "拾音辑录任务领奖返回", ["ids", e.s5n]), e.s5n.forEach(e => {
                    ModelManager_1.ModelManager.AdventureGuideModel.GetTaskRecordById(e)
                        .Status = Protocol_1.Aki.Protocol.Aks.Proto_Received
                }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureTaskStateChange, e.s5n), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("AdventureGuide", 5, "拾音辑录任务领奖红点刷新", ["id", e.s5n]), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventureManualUpdate))
    }, AdventureGuideController.aVe = e => {
        for (const r of e?.QMs?.WMs) ModelManager_1.ModelManager.AdventureGuideModel?.GuideTypeUnLockMap.set(r, !0);
        for (const t of e?.QMs?.KMs) ModelManager_1.ModelManager.AdventureGuideModel?.TypeUnLockMap.set(t, !0)
    }, AdventureGuideController.hVe = e => {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 5, "收到探测请求响应消息 GetDetectionTargetResponse"), e
            .Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Cvs, 29685);
        else if (e.Qcm.length <= 0) ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("CannotFindTarget");
        else {
            var r = AdventureGuideController.lVe();
            switch (e?.h5n) {
                case Protocol_1.Aki.Protocol.r8n.Proto_NormalMonster:
                    ModelManager_1.ModelManager.AdventureGuideModel.UpdatePendingMonsterList(e.Qcm, e.o8n),
                        AdventureGuideController._Ve(e.o8n, r);
                    break;
                case Protocol_1.Aki.Protocol.r8n.Proto_Material:
                    ModelManager_1.ModelManager.AdventureGuideModel.UpdatePendingMonsterList(e.Qcm, e.o8n, !0),
                        AdventureGuideController.KAg(e.o8n, r);
                    break;
                case Protocol_1.Aki.Protocol.r8n.sxu:
                    ModelManager_1.ModelManager.AdventureGuideModel.UpdatePendingDungeonList(e.Qcm, e.o8n),
                        AdventureGuideController.dVe(e.o8n, r);
                    break;
                case Protocol_1.Aki.Protocol.r8n.Proto_SilentArea:
                    ModelManager_1.ModelManager.AdventureGuideModel.UpdatePendingSilentAreaList(e.Qcm, e.o8n),
                        AdventureGuideController.CVe(e.o8n, r)
            }
        }
    }, AdventureGuideController.cVe = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 64, "普通怪物探测面板信息 DetectionResponse"), e.Cvs !==
            Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Cvs, 26182), 0 !== e.FMs.length && ModelManager_1.ModelManager.AdventureGuideModel
            .SetDetectingMonsterRefreshTime(e.FMs[0].o8n, e.FMs[0].qMs)
    }, AdventureGuideController.Z5e = e => {
        e && (ModelManager_1.ModelManager.AdventureGuideModel.UpdateSilentFirstAwards(e.s5n), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.RedDotSilentFirstAward), AdventureGuideController
            .EmitRedDotFirstAwardEvent(e.s5n))
    }, AdventureGuideController.eVe = e => {
        if (e)
            for (const r of e.WMs) ModelManager_1.ModelManager.AdventureGuideModel?.GuideTypeUnLockMap.set(r, !0)
    }, AdventureGuideController.tVe = e => {
        if (e) {
            for (const r of e.KMs) ModelManager_1.ModelManager.AdventureGuideModel?.TypeUnLockMap.set(r, !0);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventurePeriodicityTabUpdate)
        }
    }, AdventureGuideController.gVe = e => {
        e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Cvs, 28254) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .ChapterRewardReceived, e.h8n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotAdventureManualUpdate))
    }, AdventureGuideController.Jcm = e => {
        e.x9n === Protocol_1.Aki.Protocol.jzm.aWn && ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("MonsterDetection_MonsterHide"), AdventureGuideController.edm(e.F4n)
    }, AdventureGuideController.sN_ = new Set([19, 6, 29]), AdventureGuideController.Zcm = (r, t, e) => {
        AdventureGuideController.StopTrackCurDetectingDungeon(), AdventureGuideController
        .StopTrackCurDetectingMonster(), AdventureGuideController.StopTrackCurDetectingSilentArea();
        let o = void 0,
            n = 0,
            a = 6;
        switch (e) {
            case Protocol_1.Aki.Protocol.r8n.Proto_NormalMonster: {
                AdventureGuideController.rVe(7, ModelManager_1.ModelManager.AdventureGuideModel
                        .GetDetectingMonsterMarkId()), ModelManager_1.ModelManager.AdventureGuideModel
                    .GetCurDetectingMonsterConfId() !== t ? ModelManager_1.ModelManager.AdventureGuideModel
                    .SetCurDetectingMonsterConfId(t) : Log_1.Log.CheckInfo() && Log_1.Log.Info("AdventureGuide", 5,
                        "追踪目标改变"), o = ModelManager_1.ModelManager.AdventureGuideModel.GetMonsterPendingList()
                    .get(r);
                var i = ModelManager_1.ModelManager.AdventureGuideModel.GetMonsterDetectData(t);
                let e = !1;
                for (const M of _a.sN_)
                    if (AdventureGuideController.mVe(M, i.Conf.MarkId, !0)) {
                        e = !0, a = M;
                        break
                    } var l = 7 === (a = e ? a : 7);
                n = AdventureGuideController.MVe(o, i.Conf.MarkId, e, a, l), ModelManager_1.ModelManager
                    .AdventureGuideModel.SetCurDetectingMonsterMarkId(n), ModelManager_1.ModelManager
                    .AdventureGuideModel.SetDetectingMonsterId(r)
            }
            break;
            case Protocol_1.Aki.Protocol.r8n.sxu:
                ModelManager_1.ModelManager.AdventureGuideModel.GetCurDetectingDungeonConfId() !== t && ModelManager_1
                    .ModelManager.AdventureGuideModel.SetCurDetectingDungeonConfId(t), o = ModelManager_1.ModelManager
                    .AdventureGuideModel.GetDungeonPendingList()
                    .get(r);
                l = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(t), l = ConfigManager_1
                    .ConfigManager.InstanceDungeonEntranceConfig.GetConfig(l.Conf.DungeonId);
                AdventureGuideController.mVe(6, l.MarkId) && (a = 6, n = AdventureGuideController.MVe(o, l.MarkId, !0,
                        a, !1), ModelManager_1.ModelManager.AdventureGuideModel.SetDetectingDungeonMarkId(n),
                    ModelManager_1.ModelManager.AdventureGuideModel.SetDetectingDungeonId(r));
                break;
            case Protocol_1.Aki.Protocol.r8n.Proto_SilentArea:
                ModelManager_1.ModelManager.AdventureGuideModel.GetCurDetectingSilentAreaConfId() !== t &&
                    ModelManager_1.ModelManager.AdventureGuideModel.SetCurDetectingSilentAreaConfId(t), o =
                    ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaPendingList()
                    .get(r);
                var l = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(t),
                    d = MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(l.Conf.MarkId),
                    _ = AdventureGuideController.mVe(d?.ObjectType, l.Conf.MarkId);
                a = _ ? d.ObjectType : 7, n = AdventureGuideController.MVe(o, l.Conf.MarkId, _, a, !_), ModelManager_1
                    .ModelManager.AdventureGuideModel.SetDetectingSilentAreaMarkId(n, a), ModelManager_1.ModelManager
                    .AdventureGuideModel.SetDetectingSilentAreaId(r)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DetectSuccess, t, e), ModelManager_1.ModelManager
            .AdventureGuideModel.GetIsFromManualDetect() && (ModelManager_1.ModelManager.AdventureGuideModel
                .SetFromManualDetect(!1), e = {
                    MarkId: n,
                    MarkType: a,
                    OpenFogId: 0,
                    IsNotFocusTween: !0
                }, WorldMapController_1.WorldMapController.OpenView(2, !1, e))
    };
const silentAreasSortFunc = (e, r) => e.Conf.DangerType !== r.Conf.DangerType ? r.Conf.DangerType - e.Conf.DangerType :
    e.Conf.Secondary !== r.Conf.Secondary ? r.Conf.Secondary - e.Conf.Secondary : e.Conf.Id - r.Conf.Id,
    monsterSortFunc = (exports.silentAreasSortFunc = silentAreasSortFunc, (e, r) => e.Conf.DangerType !== r.Conf
        .DangerType ? r.Conf.DangerType - e.Conf.DangerType : e.Conf.TypeDescription2 !== r.Conf.TypeDescription2 ? r
        .Conf.TypeDescription2 - e.Conf.TypeDescription2 : r.Conf.Id - e.Conf.Id);
exports.monsterSortFunc = monsterSortFunc;
//# sourceMappingURL=AdventureGuideController.js.map
