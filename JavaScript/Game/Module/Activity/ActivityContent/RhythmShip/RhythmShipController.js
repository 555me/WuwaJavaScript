"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipController = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    RhythmShipData_1 = require("./RhythmShipData"),
    RhythmShipDefine_1 = require("./RhythmShipDefine"),
    RhythmShipSubView_1 = require("./View/RhythmShipSubView");
class RhythmShipController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.nye = () => {
            ModelManager_1.ModelManager.RhythmShipModel.InitLocalCalibrationValue()
        }, this.LZg = e => {
            var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            t && t.RoleUnlockList.push(...e.gxf)
        }, this.bZg = e => {
            var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            if (t)
                for (const o of e.azg) {
                    if (o.clu === Protocol_1.Aki.Protocol.wzg.Proto_Resident)
                        for (const r of o.vlu) t.TaskInfoMap.set(r.s5n, r);
                    if (o.clu === Protocol_1.Aki.Protocol.wzg.Proto_Limit)
                        for (const n of o.vlu) t.LimitTaskInfoMap.set(n.s5n, n);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipTaskRefresh);
                    for (const i of t.TaskTabList) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipTaskTabRefresh, i);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.RhythmShipModel.ActivityId)
                }
        }, this.wZg = e => {
            for (const t of e.hzg)(ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(t.dPf) ? ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.SubLevelInfoMap : ModelManager_1.ModelManager.RhythmShipModel.MainLineSubLevelInfoMap).set(t.dPf, t)
        }, this.PZg = e => {
            ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelRole = e.ozg
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_RhythmShipActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new RhythmShipSubView_1.RhythmShipSubView
    }
    OnCreateActivityData(e) {
        return ModelManager_1.ModelManager.RhythmShipModel.ActivityId = e.s5n, new RhythmShipData_1.RhythmShipData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(19452, this.LZg), Net_1.Net.Register(20749, this.bZg), Net_1.Net.Register(19616, this.wZg), Net_1.Net.Register(28030, this.PZg)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(19452), Net_1.Net.UnRegister(20749), Net_1.Net.UnRegister(19616), Net_1.Net.UnRegister(28030)
    }
    static RhythmSetRedDotRequest(t, o, r) {
        let e = 0;
        o ? e = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(o[0]) : t ? e = ModelManager_1.ModelManager.RhythmShipModel.GetPlanetActivityId(t[0]) : r && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.Id ?? 0);
        var n = new Protocol_1.Aki.Protocol.JJg;
        n.w6n = e, n.qKc = {
            yzg: t || [],
            Szg: o || [],
            Mzg: r || []
        }, Net_1.Net.Call(24012, n, e => {
            e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (t && e.RedDotInfo?.yzg.push(...t), o && e.RedDotInfo?.Szg.push(...o), r && e.RedDotInfo?.Mzg.push(...r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, t, o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.RhythmShipModel.ActivityId))
        })
    }
    static RhythmChangePartnerRoleRequest(t) {
        var e = new Protocol_1.Aki.Protocol.NJg;
        e.ozg = t, Net_1.Net.Call(15743, e, e => {
            e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && ((e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (e.CurrentRole = t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh))
        })
    }
    static RhythmTaskOneKeyRewardRequest(e) {
        var t = new Protocol_1.Aki.Protocol.ZJg,
            e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(e);
        t.gps = ModelManager_1.ModelManager.RhythmShipModel.GetAllCanGetRewardTaskByType(e.TaskType, e.TaskTab), t.clu = e.TaskType, Net_1.Net.Call(28790, t, e => {})
    }
    static async RhythmRankListRequest() {
        var e, t;
        TimeUtil_1.TimeUtil.GetServerTime() <= this.NcC || (this.NcC = TimeUtil_1.TimeUtil.GetServerTime() + RhythmShipDefine_1.RHYTHMSHIP_RHYTHM_RANK_REQUEST_TIME, (e = new Protocol_1.Aki.Protocol.HJg).w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, (e = await Net_1.Net.CallAsync(25202, e))?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (t.FriendLevelRatingInfoList = e.mxf, t.SelfLevelRatingInfoList = e.f91?.fzg))
    }
    static async RhythmRankListSelfDataRequest() {
        var e, t = new Protocol_1.Aki.Protocol.$Jg,
            t = (t.w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, await Net_1.Net.CallAsync(19912, t));
        t?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (e.SelfLevelRatingInfoList = t.f91?.fzg)
    }
    static RhythmSettleRequest(t, o, r, n, e, i = !1) {
        const a = r.SMs,
            _ = r.cJ_;
        e && (r.SMs = 0, r.cJ_ = Protocol_1.Aki.Protocol.bzg.Proto_B, r.gzg = 0);
        e = new Protocol_1.Aki.Protocol.KJg;
        e.dPf = t, e.nzg = o, e.YBs = r, Net_1.Net.Call(22302, e, e => {
            e?.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || i || (r.SMs = a, r.cJ_ = _, e = {
                SubLevelId: t,
                Reason: o,
                Payload: r,
                SettlementItemMap: n
            }, UiManager_1.UiManager.OpenView("RhythmShipSettlementView", e))
        })
    }
    static StartRequest(t, o) {
        var e = new Protocol_1.Aki.Protocol.Ezg,
            e = (e.dPf = t, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Ezg = e, ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(t).InstId);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, []).then(e => {
            e ? (ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId = o, ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId = t, this.StopLoopAudioEvent()) : ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig()
        })
    }
    static async RhythmMainLineInfoRequest() {
        var e = new Protocol_1.Aki.Protocol.HSC,
            e = await Net_1.Net.CallAsync(23284, e);
        if (e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
            e = e.$SC;
            if (e)
                for (const t of e.lzg ?? []) ModelManager_1.ModelManager.RhythmShipModel.InitMainLinePlanetInfo(t)
        }
    }
    async OnOpenSubView(e, t) {
        const o = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        if (!o) return Promise.resolve(!1);
        if ("RhythmShipChoseLevelView" !== e) return Promise.resolve(!1);
        {
            const o = {
                OpenShowType: 1
            };
            return !!await UiManager_1.UiManager.OpenViewAsync("RhythmShipChoseLevelView", o)
        }
    }
    static PlayLoopAudioEvent(e) {
        StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) ? (this.LastLoopAudio = e, AudioSystem_1.AudioSystem.PostEvent(e)) : e !== this.LastLoopAudio ? (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 0), this.LastLoopAudio = e, AudioSystem_1.AudioSystem.PostEvent(e)) : (this.LastLoopAudio = e, AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 2))
    }
    static StopLoopAudioEvent() {
        StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) || (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 0), this.LastLoopAudio = "")
    }
}(exports.RhythmShipController = RhythmShipController).NcC = 0, RhythmShipController.LastLoopAudio = "";
//# sourceMappingURL=RhythmShipController.js.map