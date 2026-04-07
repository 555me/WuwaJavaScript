"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BpActorController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    AOI_OFFSET = 1e3,
    MEDIA_ACTOR_TICK_FEQ = 30,
    Media_Actor_Group = new UE.FName("MediaActor"),
    MEDIA_ACTOR_CHECKFRAME_CLOSE = 10,
    MEDIA_ACTOR_CHECKFRAME_PLAY = 15,
    Media_Actor_Group_Extra = new UE.FName("MediaActor_Extra"),
    MEDIA_ACTOR_Extra_CHECKFRAME_CLOSE = 20,
    MEDIA_ACTOR_Extra_CHECKFRAME_PLAY = 25,
    Media_Actor_Group_Special = new UE.FName("MediaActor_Special"),
    MEDIA_ACTOR_SPECIAL_MAX_ACTIVE = 5,
    MEDIA_ACTOR_SPECIAL_FRAMES_PER_ACTION = 5,
    DAY_MINITE_START = 360,
    DAY_MINITE_END = 1080;
class BpActorController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        var t = UE.NewArray(UE.GameBudgetBlueprintGroupConfig),
            r = new UE.GameBudgetBlueprintGroupConfig,
            o = (r.Group = 2, r.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.BlueprintSingleton"), new UE.GameBudgetBlueprintGroupConfig),
            e = (o.Group = 3, o.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SceneBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            i = (e.Group = 7, e.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.FarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            l = (i.Group = 4, i.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SuperFarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            _ = (l.Group = 5, l.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.DynamicPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            s = (_.Group = 6, _.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.StaticPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            c = (s.Group = 8, s.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.HighPriorityPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            a = (c.Group = 9, c.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SpecialBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig);
        return a.Group = 10, a.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SparseGridPhysicsInteractionActor"), t.Add(r), t.Add(o), t.Add(e), t.Add(i), t.Add(l), t.Add(_), t.Add(s), t.Add(c), t.Add(a), UE.KuroGameBudgetBlueprintDefine.Initialize(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetEnvironmentInteraction, BpActorController.zag), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetEnvironmentInteraction, BpActorController.zag), UE.KuroGameBudgetBlueprintDefine.Clear(), !0
    }
    static RegisterBpActor(t, r) {
        if (r?.IsValid()) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] RegisterBpActor", ["BPI_SceneBp", r.GetName()], ["GroupTag", t]), t.op_Equality(Media_Actor_Group)) return r ? (r.SetActorTickEnabled(!1), void this.VSa.add(r)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Extra)) return r ? (r.SetActorTickEnabled(!1), void this.gzl.add(r)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Special)) {
                var o = r;
                if (o) {
                    if (o.SetActorTickEnabled(!1), this.SAC.add(o), 0 === this.EAC.length)
                        for (let t = 0; t < o.ShareMediaPlayers.Num(); t++) {
                            var e = o.ShareMediaPlayers.Get(t),
                                i = o.ShareMediaTextures.Get(t);
                            this.EAC.push(e), this.IAC.push(i)
                        }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] RegisterBpActor 失败: Actor类型错误")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 注册失败,没有对应的处理类型")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static UnregisterBpActor(t, r) {
        if (r?.IsValid()) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "[BpActorController] UnregisterBpActor", ["BPI_SceneBp", r.GetName()], ["GroupTag", t]), t.op_Equality(Media_Actor_Group)) return r ? (this.VSa.delete(r), void(0 === this.VSa.size && this.HSa?.IsValid() && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Extra)) return r ? (this.gzl.delete(r), void(0 === this.gzl.size && this.pzl?.IsValid() && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Special))
                if (r) {
                    if (this.SAC.delete(r), 0 === this.SAC.size) {
                        1 < this.TAC.size && Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] UnregisterBpActor失败: RegisterMediaActors数量为0时, ActiveMediaActors数量大于1");
                        for (const o of this.TAC) o?.IsValid() && (o.Stop(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 79, "[BpActorController] UnregisterBpActor: ActiveMediaActors移除最后一个时, 停止所有正在Play的Actor", ["Actor", o?.GetName()]);
                        this.EAC.length = 0, this.IAC.length = 0
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] UnregisterBpActor失败: Actor类型错误");
            else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 反注册失败,没有对应的处理类型")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static ior() {
        return ControllerHolder_1.ControllerHolder.TimeOfDayController?.CheckInMinuteSpan(DAY_MINITE_START, DAY_MINITE_END)
    }
    static RegisterDayNightActor(t) {
        this.qXf.has(t) || (this.qXf.add(t), this.ior() ? t.OnEnterDay() : t.OnEnterNight())
    }
    static UnregisterDayNightActor(t) {
        this.qXf.has(t) && this.qXf.delete(t)
    }
    static PendingPlayMedia_Special(t, r) {
        if (!t?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor无效", ["PbDataId", r]), !1;
        if (!this.SAC.has(t)) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor未注册", ["PbDataId", r]), !1;
        if (this.TAC.has(t)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor正在播放中", ["PbDataId", r]);
        else {
            if (this.TAC.size >= MEDIA_ACTOR_SPECIAL_MAX_ACTIVE) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: 已达到最大同时播放数量", ["当前播放数量", this.TAC.size], ["最大播放数量", MEDIA_ACTOR_SPECIAL_MAX_ACTIVE], ["PbDataId", r]), !1;
            this.RAC.includes(t) || (this.RAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingPlayMedia_Special成功: 播放请求已入队等待分帧执行", ["PbDataId", r], ["Actor", t.GetName()]))
        }
        return !0
    }
    static PendingStopMedia_Special(t, r) {
        return t?.IsValid() ? (this.TAC.has(t) ? (this.LAC.includes(t) || (this.LAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingStopMedia_Special成功: 停止请求已入队等待分帧执行", ["PbDataId", r])), this.TAC.delete(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] PendingStopMedia_Special失败: Actor无需停止", ["PbDataId", r]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingStopMedia_Special失败: Actor无效", ["PbDataId", r]), !1)
    }
    static OXf() {
        if (!(this.qXf.size < 0))
            if (void 0 === this.GXf) this.GXf = this.ior();
            else {
                var t = this.ior();
                if (this.GXf !== t) {
                    if (this.GXf = t)
                        for (const r of this.qXf) r?.IsValid() ? r.OnEnterDay() : this.FXf.add(r);
                    else
                        for (const o of this.qXf) o?.IsValid() ? o.OnEnterNight() : this.FXf.add(o);
                    if (0 < this.FXf.size) {
                        for (const e of this.FXf) this.qXf.delete(e);
                        this.FXf.clear()
                    }
                }
            }
    }
    static OnTick(t) {
        this.jSa(), this.OXf()
    }
    static DisableMediaByGM(t) {
        this.IsDisableMediaByGM = t, this.IsDisableMediaByGM && (this.HSa?.Stop(), this.HSa = void 0, this.pzl?.Stop(), this.pzl = void 0)
    }
    static jSa() {
        if (!this.IsDisableMediaByGM) {
            if (0 < this.VSa.size || 0 < this.gzl.size) {
                if (this.WSa++, this.WSa > MEDIA_ACTOR_TICK_FEQ && (this.WSa = 0), 0 < this.VSa.size) {
                    if (this.WSa === MEDIA_ACTOR_CHECKFRAME_CLOSE) return void this.so_();
                    if (this.WSa === MEDIA_ACTOR_CHECKFRAME_PLAY) return void this.ao_()
                }
                if (0 < this.gzl.size) {
                    if (this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_CLOSE) return void this.ho_();
                    this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_PLAY && this.lo_()
                }
            }
            0 < this.SAC.size && (this.m8_++, this.m8_ >= MEDIA_ACTOR_SPECIAL_FRAMES_PER_ACTION) && (this.m8_ = 0, this.bAC())
        }
    }
    static bAC() {
        let t = void 0;
        0 < this.LAC.length ? (t = this.LAC.shift())?.IsValid() && (t.Stop(), this.wAC(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 特殊MP4播放队列执行一次分帧停止") : this.TAC.size >= MEDIA_ACTOR_SPECIAL_MAX_ACTIVE ? 0 < this.RAC.length && (Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] ProcessMediaActorOneAction: 特殊MP4播放队列已满, 丢弃播放请求, 请检查配置"), this.RAC.length = 0) : 0 < this.RAC.length && (t = this.RAC.shift())?.IsValid() && (this.PAC(t) ? (t.Start(), this.TAC.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 特殊MP4播放队列执行一次分帧播放", ["Actor", t?.GetName()])) : this.RAC.unshift(t))
    }
    static PAC(t) {
        var r, o;
        return 0 === this.EAC.length || 0 === this.IAC.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] AllocateToMediaPlayActor失败: 没有可用的资源", ["AvailableMediaPlayerPool", this.EAC.length], ["AvailableMediaTexturePool", this.IAC.length]), !1) : (r = this.EAC.shift(), o = this.IAC.shift(), t.AllocatePlayerAsset(r, o), !0)
    }
    static wAC(t) {
        var r = t.ShareMediaPlayer,
            o = t.ShareMediaTexture;
        r && o ? (this.EAC.push(r), this.IAC.push(o), t.ReleasePlayerAsset()) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] ReleaseFromActor失败: 资源不合法", ["ShareMediaPlayer", r], ["ShareMediaTexture", o])
    }
    static C7f(t) {
        var r = (0, puerts_1.$ref)(0);
        return t.GetAoiRange(r), (0, puerts_1.$unref)(r)
    }
    static p7f(t) {
        var r = (0, puerts_1.$ref)(!1);
        return t.ShouldStopOnHide(r), (0, puerts_1.$unref)(r)
    }
    static so_() {
        if (0 < this.VSa.size && this.HSa?.IsValid()) {
            let t = void 0;
            var o, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const _ of this.VSa) {
                var i = _,
                    l = Vector_1.Vector.Create(),
                    i = (l.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.Dist(e, l));
                i < r && !this.p7f(_) && (r = i, t = _)
            }
            t?.IsValid() && this.HSa === t ? (o = this.C7f(t)) && o + AOI_OFFSET < r && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 超出Aoi 关掉当前") : (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 要切换新的或不可见 关掉当前"))
        }
    }
    static ao_() {
        if (0 < this.VSa.size && !this.HSa?.IsValid()) {
            let t = void 0;
            var o, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const _ of this.VSa) {
                var i = _,
                    l = Vector_1.Vector.Create(),
                    i = (l.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(e, l));
                i < r && !this.p7f(_) && (r = i, t = _)
            }
            t?.IsValid() && (r = Math.sqrt(r), o = this.C7f(t)) && o > r && (t.Start(), this.HSa = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 当前可见并距离小于AOI 开始播放")
        }
    }
    static ho_() {
        if (0 < this.gzl.size && this.pzl?.IsValid()) {
            let t = void 0;
            var o, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const _ of this.gzl) {
                var i = _,
                    l = Vector_1.Vector.Create(),
                    i = (l.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.Dist(e, l));
                i < r && !this.p7f(_) && (r = i, t = _)
            }
            t?.IsValid() && this.pzl === t ? (o = this.C7f(t)) && o + AOI_OFFSET < r && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 超出Aoi 关掉当前") : (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 要切换新的或不可见 关掉当前"))
        }
    }
    static lo_() {
        if (0 < this.gzl.size && !this.pzl?.IsValid()) {
            let t = void 0;
            var o, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const _ of this.gzl) {
                var i = _,
                    l = Vector_1.Vector.Create(),
                    i = (l.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(e, l));
                i < r && !this.p7f(_) && (r = i, t = _)
            }
            t?.IsValid() && (r = Math.sqrt(r), o = this.C7f(t)) && o > r && (t.Start(), this.pzl = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 当前可见并距离小于AOI 开始播放")
        }
    }
}(exports.BpActorController = BpActorController).IsDisableMediaByGM = !1, BpActorController.WSa = 0, BpActorController.VSa = new Set, BpActorController.HSa = void 0, BpActorController.gzl = new Set, BpActorController.pzl = void 0, BpActorController.qXf = new Set, BpActorController.EAC = [], BpActorController.IAC = [], BpActorController.SAC = new Set, BpActorController.TAC = new Set, BpActorController.RAC = new Array, BpActorController.LAC = new Array, BpActorController.m8_ = 0, BpActorController.zag = t => {
    var r = UE.SubsystemBlueprintLibrary.GetGameInstanceSubsystem(GlobalData_1.GlobalData.GameInstance, UE.KuroGameBudgetSubSystem.StaticClass());
    r && r.SetEnvInteractChange(0 < t)
}, BpActorController.GXf = void 0, BpActorController.FXf = new Set;
//# sourceMappingURL=BpActorController.js.map