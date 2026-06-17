"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleAudioVolumeInfo = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    PriorityQueue_1 = require("../../../Core/Container/PriorityQueue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
class EventVolumeInfo {
    constructor(o, e, t) {
        this.Volume = -1, this.Handle = 0, this.Event = "", this.Owner = void 0, this.Handle = o, this.Event = e,
            this.Owner = t
    }
    OnChangeVolume(o, e) {
        this.Owner?.IsValid() && this.Volume !== o && (this.Volume = o, AudioSystem_1.AudioSystem.SetRtpcValue(
            "role_skill_music_volume", o, {
                Actor: this.Owner,
                TransitionDuration: 2e3,
                TransitionFadeCurve: 5
            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[RoleAudioVolumeInfo] 更新RTPC设置", [
            "EntityId", e.EntityId
        ], ["RoleId", e.RoleId], ["Dist", Math.sqrt(e.GetDistSquared())], ["Volume", o])
    }
}
class RoleVolumeInfo {
    constructor(o, e) {
        this.rJc = 0, this.qpi = RoleAudioVolumeInfo.MaxDistanceSquared, this.RQc = new Map, this.IsCurrentRole = !
            1, this.RoleId = 0, this.EntityId = 0, this.Time = 0, this.Priority = 0, this.RoleId = o, this
            .EntityId = e, this.Time = Time_1.Time.Now
    }
    GetDistSquared() {
        return this.qpi
    }
    UpdateDistSquared(o) {
        this.qpi = Math.min(o, RoleAudioVolumeInfo.MaxDistanceSquared), this.qpi === RoleAudioVolumeInfo
            .MaxDistanceSquared ? this.Priority = 0 : this.Priority = this.qpi < RoleAudioVolumeInfo
            .SplitDistanceSquared ? 2 : 1
    }
    AddEvent(o, e) {
        this.RQc.set(o, e), e.OnChangeVolume(this.rJc, this)
    }
    RemoveEvent(o) {
        this.RQc.delete(o)
    }
    SetPlayEvent(o) {
        o && (this.Time = Time_1.Time.Now), this.IsCurrentRole = o, this.wQc(o ? 1 : 0)
    }
    Empty() {
        return 0 === this.RQc.size
    }
    wQc(o) {
        this.rJc = o;
        for (const e of this.RQc) e[1].OnChangeVolume(o, this)
    }
}
RoleVolumeInfo.Compare = (e, t) => {
    if (e.Priority === t.Priority) switch (e.Priority) {
        case 2: {
            let o = t.Time - e.Time;
            return 0 === o && o--, o
        }
        case 1: {
            if (e.IsCurrentRole) return e.GetDistSquared() * RoleAudioVolumeInfo.CorrectionRatio - t
                .GetDistSquared();
            if (t.IsCurrentRole) return e.GetDistSquared() - t.GetDistSquared() * RoleAudioVolumeInfo
                .CorrectionRatio;
            let o = e.GetDistSquared() - t.GetDistSquared();
            return 0 === o && o--, o
        }
    }
    let o = t.Priority - e.Priority;
    return 0 === o && o--, o
};
class RoleVolumeMapInfo {
    constructor() {
        this.TeamEntityIdList = [], this.RoleVolumeMap = new Map, this.CurrentPlayEntityId = 0, this
            .LastPlayEntityId = -1, this.LQc = new PriorityQueue_1.PriorityQueue(RoleVolumeInfo.Compare)
    }
    OnUpdateTeam() {
        this.MaintainCurrentList(), this.MaintainMapData(), this.LastPlayEntityId = -1
    }
    UpdateVolume() {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!this.Empty() && e) {
            let o = 0;
            var t = [];
            for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) {
                var i, n = r.Entity?.GetComponent(3),
                    s = r.Id;
                n && this.RoleVolumeMap.has(s) && (i = this.RoleVolumeMap.get(s), n = ModelManager_1.ModelManager
                    .RoleModel?.GetRoleBackgroundMusicEnabled(i.RoleId) ? s === e.Entity.Id ? 0 : Vector_1
                    .Vector.DistSquared(e.ActorLocationProxy, n.ActorLocationProxy) : RoleAudioVolumeInfo
                    .MaxDistanceSquared, i.UpdateDistSquared(n), o < i.Priority ? (o = i.Priority, t.length = 0,
                        t.push(s)) : o === i.Priority && t.push(s))
            }
            if (0 === t.length || 0 === o) this.CurrentPlayEntityId = 0;
            else if (1 === t.length) this.CurrentPlayEntityId = t[0];
            else if (1 < t.length) {
                this.LQc.Clear();
                for (const l of t) this.LQc.Push(this.RoleVolumeMap.get(l));
                this.CurrentPlayEntityId = this.LQc.Top?.EntityId ?? 0
            }
            if (this.LastPlayEntityId !== this.CurrentPlayEntityId) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudioVolumeInfo] 当前优先播放角色切换", [
                    "优先实体ID", this.CurrentPlayEntityId
                ], ["优先范围", 2 === o ? "内圈" : "外圈"], ["有音乐的角色数量", t.length]);
                for (const u of this.RoleVolumeMap) u[1].SetPlayEvent(u[0] === this.CurrentPlayEntityId);
                this.LastPlayEntityId = this.CurrentPlayEntityId
            }
        }
    }
    MaintainCurrentList() {
        this.TeamEntityIdList.length = 0;
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) {
            var o = e.Entity?.GetComponent(3);
            o && this.TeamEntityIdList.push(o.Entity.Id)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudioVolumeInfo] 维护当前队伍实体ID列表", [
            "TeamEntityIdList", this.TeamEntityIdList
        ])
    }
    MaintainMapData() {
        if (this.RoleVolumeMap.size) {
            var o = [];
            for (const e of this.RoleVolumeMap.keys()) this.TeamEntityIdList.includes(e) || o.push(e);
            for (const t of o) this.RoleVolumeMap.delete(t)
        }
    }
    AddEvent(o, e, t, i, n) {
        i = new EventVolumeInfo(t, i, n);
        this.AQc(o, e)
            .AddEvent(t, i), this.UpdateVolume()
    }
    RemoveEvent(o, e) {
        this.RoleVolumeMap.get(o)
            ?.RemoveEvent(e), this.RoleVolumeMap.get(o)
            ?.Empty() && TimerSystem_1.TimerSystem.Delay(() => {
                this.RoleVolumeMap?.has(o) && (this.RoleVolumeMap.get(o)
                    ?.Empty() ? (this.RoleVolumeMap.delete(o), this.CurrentPlayEntityId === o && (this
                        .LastPlayEntityId = -1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[RoleAudioVolumeInfo] 音乐播放完成，移除Map数据", ["EntityId", o])) : Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[RoleAudioVolumeInfo] 音乐播放完成，在保护时间内又新增了音乐播放，不移除Map数据", ["EntityId", o]))
            }, RoleAudioVolumeInfo.DelayTime)
    }
    AQc(o, e) {
        return this.RoleVolumeMap.has(o) || (this.RoleVolumeMap.set(o, new RoleVolumeInfo(e, o)), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudioVolumeInfo] 初始化RoleVolumeInfo", ["roleId",
                e
            ], ["entityId", o])), this.RoleVolumeMap.get(o)
    }
    Empty() {
        if (this.RoleVolumeMap.size)
            for (const o of this.RoleVolumeMap)
                if (!o[1].Empty()) return !1;
        return !0
    }
}
class RoleAudioVolumeInfo {
    constructor() {
        this.PQc = new RoleVolumeMapInfo, this.dLe = () => {
            this.PQc.OnUpdateTeam()
        }
    }
    Init() {
        var o = CommonParamById_1.configCommonParamById.GetIntConfig("BgmMaxDistance"),
            e = (RoleAudioVolumeInfo.MaxDistanceSquared = o * o, CommonParamById_1.configCommonParamById
                .GetIntConfig("BgmSplitDistance")),
            t = (RoleAudioVolumeInfo.SplitDistanceSquared = e * e, RoleAudioVolumeInfo.DelayTime = CommonParamById_1
                .configCommonParamById.GetIntConfig("BgmDelayTime"), RoleAudioVolumeInfo.CorrectionRatio =
                CommonParamById_1.configCommonParamById.GetFloatConfig("BgmCorrectionRatio"), CommonParamById_1
                .configCommonParamById.GetStringArrayConfig("BgmCheckEventList"));
        if (t && 0 < t.length)
            for (const i of t) RoleAudioVolumeInfo.CheckEventList.push(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudioVolumeInfo] 初始化", ["BgmMaxDistance", o], [
            "BgmSplitDistance", e
        ], ["BgmDelayTime", RoleAudioVolumeInfo.DelayTime], ["BgmCorrectionRatio", RoleAudioVolumeInfo
            .CorrectionRatio
        ], ["BgmCheckEventList", RoleAudioVolumeInfo.CheckEventList]), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe)
    }
    Clear() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe)
    }
    Update() {
        Global_1.Global.BaseCharacter?.IsValid() && this.PQc.UpdateVolume()
    }
    PostEvent(o, t, e) {
        e = ControllerHolder_1.ControllerHolder.GameAudioController.GetAkComponent(o, e);
        if (!e?.IsValid()) return 0;
        let i = !1,
            n = 0;
        if (RoleAudioVolumeInfo.CheckEventList.includes(t) && o.IsA(UE.TsBaseCharacter_C.StaticClass())) {
            const r = o.EntityId;
            var s = o.CharacterActorComponent.CreatureData.GetPbDataId();
            const l = RoleAudioVolumeInfo.GetRoleId(s);
            l && (n = AudioSystem_1.AudioSystem.PostEvent(t, e, {
                CallbackMask: 1,
                CallbackHandler: (o, e) => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[RoleAudioVolumeInfo] 音乐播放完成回调", ["EntityId", r], ["RoleId", l], [
                            "Handle", n
                        ], ["Event", t]), this.PQc.RemoveEvent(r, n)
                }
            }), this.PQc.AddEvent(r, l, n, t, o), i = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio",
                42, "[RoleAudioVolumeInfo] 开始播放具有音量调节的音乐", ["EntityId", r], ["RoleId", l], ["Handle", n], [
                    "Event", t
                ])
        }
        return n = i ? n : AudioSystem_1.AudioSystem.PostEvent(t, e)
    }
    RemoveEvent(o, e) {
        o.IsA(UE.TsBaseCharacter_C.StaticClass()) && (o = o.EntityId, this.PQc.RemoveEvent(o, e))
    }
    static GetRoleId(o) {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(o),
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o);
        return e && 1 === e.RoleType ? o : 0
    }
}(exports.RoleAudioVolumeInfo = RoleAudioVolumeInfo)
.MaxDistanceSquared = 0, RoleAudioVolumeInfo.SplitDistanceSquared = 0, RoleAudioVolumeInfo.DelayTime = 0,
    RoleAudioVolumeInfo.CorrectionRatio = 0, RoleAudioVolumeInfo.CheckEventList = [];
//# sourceMappingURL=RoleAudioVolumeInfo.js.map
