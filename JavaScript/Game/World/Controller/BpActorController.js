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
    LoadAsyncPromise_1 = require("../../Module/UiComponent/LoadAsyncPromise"),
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
    MEDIA_ACTOR_SPECIAL_FRAMES_PER_ACTION = 5;
var EPendingStopReason;
! function(t) {
    t[t.OutOfAOI = 0] = "OutOfAOI", t[t.ManualControl = 1] = "ManualControl"
}(EPendingStopReason = EPendingStopReason || {});
const SpecialMediaActorAssetPoolDAPath = "/Game/Aki/Render/RuntimeBP/SceneViedoPlay/SpecialMediaPlayActorAsset.SpecialMediaPlayActorAsset",
    DAY_MINITE_START = 360,
    DAY_MINITE_END = 1080;
class BpActorController extends ControllerBase_1.ControllerBase {
    static SetDebugMediaDisabled(t) {
        this.DebugMediaDisabled = t, this.DebugMediaDisabled && (this.HSa?.Stop(), this.HSa = void 0, this.pzl?.Stop(), this.pzl = void 0)
    }
    static SetDebugSpecialMediaDisabled(t) {
        if (this.DebugSpecialMediaDisabled = t, this.DebugSpecialMediaDisabled) {
            for (const o of this.zhp.values())
                for (const r of o.Actors) r?.IsValid() && r.Stop();
            this.zhp.clear(), this.RAC.length = 0, this.LAC.length = 0, this.Z0p.clear()
        }
    }
    static SetDebugSpecialMediaSingleModeEnabled(t) {
        if (this.DebugSpecialMediaSingleModeEnabled = t, this.DebugSpecialMediaSingleModeEnabled) {
            for (const o of this.zhp.values())
                for (const r of o.Actors) r?.IsValid() && r.Stop();
            this.zhp.clear(), this.RAC.length = 0, this.LAC.length = 0, this.Z0p.clear(), this.Tdp = void 0, this.Rdp = void 0, this.Pdp = !1, this.Adp = !1, this.wdp(), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "[BpActorController] 已开启单资源调试模式, 正在从DA直接加载固定资源")
        } else this.Tdp = void 0, this.Rdp = void 0, ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "[BpActorController] 已关闭单资源调试模式")
    }
    static wfp(t, o, r) {
        return 0 < this.zhp.size ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] DebugImmediatePlayMedia_Special: 已有视频播放中, 跳过新播放请求", ["Actor", t.GetName()], ["DataAsset", o.GetName()]), !1) : this.Tdp && this.Rdp ? (t.AllocatePlayerAsset(this.Tdp, this.Rdp), t.Start(), this.zhp.set(o, {
            MediaPlayer: this.Tdp,
            MediaTexture: this.Rdp,
            Actors: new Set([t])
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] DebugImmediatePlayMedia_Special: 立即播放", ["PbDataId", r], ["Actor", t.GetName()], ["DataAsset", o.GetName()], ["ShareMediaPlayer", this.Tdp.GetName()], ["ShareMediaTexture", this.Rdp.GetName()]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] DebugImmediatePlayMedia_Special: 固定资源尚未就绪(DA直接加载中)", ["Actor", t.GetName()]), !1)
    }
    static Pfp(t, o, r, e) {
        var i = this.zhp.get(o);
        return i && i.Actors.has(t) ? (i.Actors.delete(t), this.zhp.delete(o), t.Stop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] DebugImmediateStopMedia_Special: 立即停止, 保留固定资源", ["Actor", t.GetName()], ["DataAsset", o.GetName()], ["ShareMediaPlayer", this.Tdp?.GetName()], ["ShareMediaTexture", this.Rdp?.GetName()])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] DebugImmediateStopMedia_Special: Actor无需停止", ["PbDataId", r], ["Actor", t.GetName()], ["DataAsset", o.GetName()], ["Reason", e === EPendingStopReason.OutOfAOI ? "OutOfAOI" : "ManualControl"], ["IsMainPlayer", t.IsMainPlayer]), !0
    }
    static OnInit() {
        var t = UE.NewArray(UE.GameBudgetBlueprintGroupConfig),
            o = new UE.GameBudgetBlueprintGroupConfig,
            r = (o.Group = 2, o.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.BlueprintSingleton"), new UE.GameBudgetBlueprintGroupConfig),
            e = (r.Group = 3, r.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SceneBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            i = (e.Group = 7, e.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.FarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            a = (i.Group = 4, i.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SuperFarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            s = (a.Group = 5, a.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.DynamicPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            l = (s.Group = 6, s.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.StaticPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            c = (l.Group = 8, l.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.HighPriorityPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            A = (c.Group = 9, c.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SpecialBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig);
        return A.Group = 10, A.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SparseGridPhysicsInteractionActor"), t.Add(o), t.Add(r), t.Add(e), t.Add(i), t.Add(a), t.Add(s), t.Add(l), t.Add(c), t.Add(A), UE.KuroGameBudgetBlueprintDefine.Initialize(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetEnvironmentInteraction, BpActorController.zag), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetEnvironmentInteraction, BpActorController.zag), UE.KuroGameBudgetBlueprintDefine.Clear(), !0
    }
    static RegisterBpActor(t, o) {
        if (o?.IsValid()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] RegisterBpActor", ["BPI_SceneBp", o.GetName()], ["GroupTag", t]), t.op_Equality(Media_Actor_Group) ? o ? (o.SetActorTickEnabled(!1), void this.VSa.add(o)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口")) : t.op_Equality(Media_Actor_Group_Extra) ? o ? (o.SetActorTickEnabled(!1), void this.gzl.add(o)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口")) : t.op_Equality(Media_Actor_Group_Special) ? (t = o) ? (t.SetActorTickEnabled(!1), this.SAC.add(t), void this.wdp()) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] RegisterBpActor 失败: Actor类型错误")) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 注册失败,没有对应的处理类型"));
        Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static UnregisterBpActor(t, o) {
        if (o?.IsValid()) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "[BpActorController] UnregisterBpActor", ["BPI_SceneBp", o.GetName()], ["GroupTag", t]), t.op_Equality(Media_Actor_Group)) return o ? (this.VSa.delete(o), void(0 === this.VSa.size && this.HSa?.IsValid() && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Extra)) return o ? (this.gzl.delete(o), void(0 === this.gzl.size && this.pzl?.IsValid() && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口"));
            if (t.op_Equality(Media_Actor_Group_Special)) {
                var r = o;
                if (r) {
                    this.SAC.delete(r);
                    var e = this.ivp(r),
                        i = r.MediaPlayDataAsset,
                        a = i ? this.zhp.get(i) : void 0;
                    if (a?.Actors.delete(r) ?? !1 ? (0 !== a.Actors.size && !r.IsMainPlayer || (this.zhp.delete(i), this.Z0p.add(r)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] UnregisterBpActor: 清理Special Actor播放状态", ["Actor", r.GetName()], ["DataAsset", i?.GetName()], ["IsMainPlayer", r.IsMainPlayer], ["移除待播放", e.PendingPlayRemoved], ["移除待停止", e.PendingCloseRemoved], ["资源组剩余Actor数量", a.Actors.size], ["资源组已移除", 0 === a.Actors.size || r.IsMainPlayer])) : (e.PendingPlayRemoved || e.PendingCloseRemoved) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] UnregisterBpActor: 清理Special Actor待处理队列", ["Actor", r.GetName()], ["DataAsset", i?.GetName()], ["IsMainPlayer", r.IsMainPlayer], ["移除待播放", e.PendingPlayRemoved], ["移除待停止", e.PendingCloseRemoved]), 0 === this.SAC.size) {
                        for (const s of this.zhp.values())
                            for (const l of s.Actors) l?.IsValid() && (l.Stop(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 79, "[BpActorController] UnregisterBpActor: ActiveResourceGroups移除最后一个时, 停止所有正在Play的Actor", ["Actor", l?.GetName()], ["DataAsset", l.MediaPlayDataAsset?.GetName()], ["IsMainPlayer", l.IsMainPlayer]);
                        this.zhp.clear(), this.RAC.length = 0, this.LAC.length = 0, this.Z0p.clear(), this.EAC.length = 0, this.IAC.length = 0, this.Pdp = !1, this.Adp = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] UnregisterBpActor: RegisterMediaActors_Special移除最后一个时, 清空所有资源引用")
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] UnregisterBpActor失败: Actor类型错误", ["SceneBpActor", o.GetName()], ["GroupTag", t])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 反注册失败,没有对应的处理类型")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static ivp(t) {
        var o = this.RAC.indexOf(t),
            r = -1 !== o,
            o = (r && this.RAC.splice(o, 1), this.LAC.indexOf(t)),
            t = -1 !== o;
        return t && this.LAC.splice(o, 1), {
            PendingPlayRemoved: r,
            PendingCloseRemoved: t
        }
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
    static PendingPlayMedia_Special(t, o) {
        if (!t?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor无效", ["PbDataId", o], ["Actor", t?.GetName()]), !1;
        if (!this.SAC.has(t)) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor未注册", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", t.MediaPlayDataAsset?.GetName()], ["IsMainPlayer", t.IsMainPlayer]), !1;
        var r = t.MediaPlayDataAsset;
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingPlayMedia_Special失败: Actor没有MediaPlayDataAsset", ["PbDataId", o], ["Actor", t.GetName()], ["IsMainPlayer", t.IsMainPlayer]), !1;
        var e, i = this.zhp.get(r);
        if (i?.Actors.has(t)) - 1 !== (e = this.LAC.indexOf(t)) ? (this.LAC.splice(e, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingPlayMedia_Special成功: Actor已在播放中, 取消待停止请求", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", r.GetName()], ["IsMainPlayer", t.IsMainPlayer])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] PendingPlayMedia_Special忽略: Actor已在播放中", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", r.GetName()], ["IsMainPlayer", t.IsMainPlayer]);
        else {
            if (this.DebugSpecialMediaSingleModeEnabled) return this.wfp(t, r, o);
            this.RAC.includes(t) || (this.RAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingPlayMedia_Special成功: 播放请求已入队等待分帧执行", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", r.GetName()], ["已有资源组", i ? "是" : "否"]))
        }
        return !0
    }
    static PendingStopMedia_Special(t, o, r = EPendingStopReason.ManualControl) {
        if (!t?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] PendingStopMedia_Special失败: Actor无效", ["PbDataId", o], ["Actor", t?.GetName()]), !1;
        var e = t.MediaPlayDataAsset;
        if (e) {
            if (this.DebugSpecialMediaSingleModeEnabled) return this.Pfp(t, e, o, r);
            var i = this.zhp.get(e);
            i && i.Actors.has(t) ? this.LAC.includes(t) || (this.LAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingStopMedia_Special成功: 停止请求已入队等待分帧执行", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", e.GetName()], ["Reason", r === EPendingStopReason.OutOfAOI ? "OutOfAOI" : "ManualControl"])) : -1 !== (i = this.RAC.indexOf(t)) ? (this.RAC.splice(i, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] PendingStopMedia_Special成功: Actor尚未播放, 取消待播放请求", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", e.GetName()], ["Reason", r === EPendingStopReason.OutOfAOI ? "OutOfAOI" : "ManualControl"])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] PendingStopMedia_Special失败: Actor无需停止", ["PbDataId", o], ["Actor", t.GetName()], ["DataAsset", e.GetName()], ["IsMainPlayer", t.IsMainPlayer])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] PendingStopMedia_Special失败: Actor没有MediaPlayDataAsset", ["PbDataId", o], ["Actor", t.GetName()], ["IsMainPlayer", t.IsMainPlayer]);
        return !0
    }
    static async wdp() {
        if (!this.Adp && !this.Pdp) {
            this.Adp = !0;
            var t, o, r = await new LoadAsyncPromise_1.LoadAsyncPromise(SpecialMediaActorAssetPoolDAPath, UE.MediaActorAsset).Promise;
            if (this.Adp)
                if (this.Adp = !1, this.Pdp = !0, r) {
                    if (this.DebugSpecialMediaSingleModeEnabled) t = 0 < r.MediaPlayerArray.Num() ? r.MediaPlayerArray.Get(0) : void 0, o = 0 < r.MediaTextureArray.Num() ? r.MediaTextureArray.Get(0) : void 0, t && o ? (this.Tdp = t, this.Rdp = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "[BpActorController] TryLoadSpecialMediaActorAsset: 单资源调试模式, 已从DA直接加载固定资源", ["DebugFixedMediaPlayer", t.GetName()], ["DebugFixedMediaTexture", o.GetName()])) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] TryLoadSpecialMediaActorAsset: 单资源调试模式, DA中没有可用的Player或Texture", ["MediaPlayerArrayNum", r.MediaPlayerArray.Num()], ["MediaTextureArrayNum", r.MediaTextureArray.Num()]);
                    else if (0 === this.EAC.length)
                        for (let t = 0; t < r.MediaPlayerArray.Num(); t++) {
                            var e = r.MediaPlayerArray.Get(t),
                                i = r.MediaTextureArray.Get(t);
                            this.EAC.push(e), this.IAC.push(i)
                        }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] LoadAsset失败: MediaAssetPool 加载失败")
        }
    }
    static OXf() {
        if (!(this.qXf.size < 0))
            if (void 0 === this.GXf) this.GXf = this.ior();
            else {
                var t = this.ior();
                if (this.GXf !== t) {
                    if (this.GXf = t)
                        for (const o of this.qXf) o?.IsValid() ? o.OnEnterDay() : this.FXf.add(o);
                    else
                        for (const r of this.qXf) r?.IsValid() ? r.OnEnterNight() : this.FXf.add(r);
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
    static jSa() {
        if (0 < this.VSa.size || 0 < this.gzl.size) {
            if (this.DebugMediaDisabled) return;
            if (this.WSa++, this.WSa > MEDIA_ACTOR_TICK_FEQ && (this.WSa = 0), 0 < this.VSa.size) {
                if (this.WSa === MEDIA_ACTOR_CHECKFRAME_CLOSE) return void this.so_();
                if (this.WSa === MEDIA_ACTOR_CHECKFRAME_PLAY) return void this.ao_()
            }
            if (0 < this.gzl.size) {
                if (this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_CLOSE) return void this.ho_();
                this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_PLAY && this.lo_()
            }
        }
        0 < this.SAC.size && (this.DebugSpecialMediaDisabled || this.Pdp && (this.Vfp(), this.m8_++, this.m8_ >= MEDIA_ACTOR_SPECIAL_FRAMES_PER_ACTION) && (this.m8_ = 0, this.bAC()))
    }
    static Vfp() {
        var t, o, r, e, i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
        for ([t, o] of this.zhp)
            for (const a of o.Actors) a?.IsValid() && ((r = Vector_1.Vector.Create()).FromUeVector(a.D_K2_GetActorLocation()), r = Vector_1.Vector.Dist(i, r), e = this.C7f(a)) && e < r && !this.LAC.includes(a) && (this.PendingStopMedia_Special(a, void 0, EPendingStopReason.OutOfAOI), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("World", 79, "[BpActorController] CheckMediaActor_Special_OutOfAOI: Actor超出AOI范围, 停止播放", ["Actor", a.GetName()], ["DataAsset", t?.GetName()], ["Distance", r], ["AoiRange", e], ["IsMainPlayer", a.IsMainPlayer])
    }
    static Hfp(t) {
        var o, r;
        return !!t?.IsValid() && (o = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation, (r = Vector_1.Vector.Create()).FromUeVector(t.D_K2_GetActorLocation()), o = Vector_1.Vector.Dist(o, r), !(r = this.C7f(t)) || o <= r)
    }
    static evp() {
        for (const t of this.Z0p) t?.IsValid() || this.Z0p.delete(t);
        return 0 < this.Z0p.size
    }
    static bAC() {
        let t = void 0;
        var o, r, e, i;
        0 < this.LAC.length ? (t = this.LAC.shift())?.IsValid() && (o = t.MediaPlayDataAsset) && (r = this.zhp.get(o)) && (r.Actors.delete(t), 0 === r.Actors.size ? (this.zhp.delete(o), this.Z0p.add(t), t.Stop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 资源组无Actor, 停止播放(资源将在回调中释放)", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["ShareMediaPlayer", r.MediaPlayer?.GetName()], ["ShareMediaTexture", r.MediaTexture?.GetName()], ["IsMainPlayer", t.IsMainPlayer])) : (t.Stop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 资源组仍有其他Actor", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["ShareMediaPlayer", r.MediaPlayer?.GetName()], ["ShareMediaTexture", r.MediaTexture?.GetName()], ["剩余Actor数量", r.Actors.size], ["IsMainPlayer", t.IsMainPlayer]))) : 0 < this.RAC.length && (t = this.RAC.shift())?.IsValid() && (this.SAC.has(t) ? (o = t.MediaPlayDataAsset) && (this.Hfp(t) ? (r = this.zhp.get(o)) ? r.Actors.has(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: Actor已在资源组中, 跳过重复播放", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["IsMainPlayer", t.IsMainPlayer]) : (t.AllocatePlayerAsset(r.MediaPlayer, r.MediaTexture), t.IsMainPlayer = !1, t.Start(), r.Actors.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 复用已有资源组", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["ShareMediaPlayer", r.MediaPlayer?.GetName()], ["ShareMediaTexture", r.MediaTexture?.GetName()], ["资源组Actor数量", r.Actors.size], ["IsMainPlayer", t.IsMainPlayer])) : this.zhp.size >= MEDIA_ACTOR_SPECIAL_MAX_ACTIVE ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] ProcessMediaActorOneAction: 资源组已满, 无法分配新资源", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["当前资源组数量", this.zhp.size], ["最大资源组数量", MEDIA_ACTOR_SPECIAL_MAX_ACTIVE], ["IsMainPlayer", t.IsMainPlayer]) : 0 !== this.EAC.length && 0 !== this.IAC.length || !this.evp() ? this.PAC(t) && (r = t.ShareMediaPlayer, e = t.ShareMediaTexture, r) && e && (i = {
            MediaPlayer: r,
            MediaTexture: e,
            Actors: new Set([t])
        }, this.zhp.set(o, i), t.IsMainPlayer = !0, t.Start(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 创建新资源组", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["ShareMediaPlayer", r?.GetName()], ["ShareMediaTexture", e?.GetName()], ["当前资源组数量", this.zhp.size], ["IsMainPlayer", t.IsMainPlayer]) : (this.RAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: 资源正在异步释放中, 延后播放请求", ["Actor", t.GetName()], ["DataAsset", o?.GetName()], ["PendingReleaseCount", this.Z0p.size], ["AvailableMediaPlayerPool", this.EAC.length], ["AvailableMediaTexturePool", this.IAC.length])) : (this.RAC.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ProcessMediaActorOneAction: Actor不在AOI内, 跳过本次播放, 等待下次检查", ["Actor", t.GetName()], ["DataAsset", o.GetName()]))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] ProcessMediaActorOneAction: Actor已反注册, 跳过待播放请求", ["Actor", t.GetName()], ["DataAsset", t.MediaPlayDataAsset?.GetName()], ["IsMainPlayer", t.IsMainPlayer]))
    }
    static PAC(t) {
        var o, r;
        return 0 === this.EAC.length || 0 === this.IAC.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("World", 79, "[BpActorController] AllocateToMediaPlayActor失败: 没有可用的资源", ["AvailableMediaPlayerPool", this.EAC.length], ["AvailableMediaTexturePool", this.IAC.length]), !1) : (o = this.EAC.pop(), (r = this.IAC.pop()).SetMediaPlayer(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] AllocateToMediaPlayActor", ["Actor", t.GetName()], ["DataAsset", t.MediaPlayDataAsset?.GetName()], ["ShareMediaPlayer", o?.GetName()], ["ShareMediaTexture", r?.GetName()], ["IsMainPlayer", t.IsMainPlayer]), t.AllocatePlayerAsset(o, r), !0)
    }
    static ReleaseFromMediaPlayActor(t) {
        var o, r, e, i, a = t;
        a?.IsValid() ? (this.Z0p.delete(a), o = a.ShareMediaPlayer, r = a.ShareMediaTexture, e = a.MediaPlayDataAsset, o && r ? this.DebugSpecialMediaSingleModeEnabled ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ShouldDebugSkipRelease: 不释放固定资源", ["Actor", a.GetName()], ["DataAsset", a.MediaPlayDataAsset?.GetName()], ["ShareMediaPlayer", a.ShareMediaPlayer?.GetName()], ["ShareMediaTexture", a.ShareMediaTexture?.GetName()], ["IsMainPlayer", a.IsMainPlayer]) : (i = e ? this.zhp.get(e) : void 0)?.MediaPlayer === o && i.MediaTexture === r ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ReleaseFromMediaPlayActor: 资源组仍存在, 不释放资源(还在被其他Actor复用)", ["Actor", a.GetName()], ["DataAsset", e?.GetName()], ["ShareMediaPlayer", o?.GetName()], ["ShareMediaTexture", r?.GetName()], ["IsMainPlayer", a.IsMainPlayer]) : (this.EAC.push(o), this.IAC.push(r), r.SetMediaPlayer(void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 79, "[BpActorController] ReleaseFromMediaPlayActor: 资源已释放回池", ["Actor", a.GetName()], ["DataAsset", e?.GetName()], ["ShareMediaPlayer", o?.GetName()], ["ShareMediaTexture", r?.GetName()], ["IsMainPlayer", a.IsMainPlayer])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] ReleaseFromMediaPlayActor失败: player或texture为空", ["Actor", a.GetName()], ["DataAsset", e?.GetName()], ["ShareMediaPlayer", o?.GetName()], ["ShareMediaTexture", r?.GetName()], ["IsMainPlayer", a.IsMainPlayer])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 79, "[BpActorController] ReleaseFromMediaPlayActor失败: sceneBpActor类型错误", ["SceneBpActor", t.GetName()])
    }
    static C7f(t) {
        var o = (0, puerts_1.$ref)(0);
        return t.GetAoiRange(o), (0, puerts_1.$unref)(o)
    }
    static p7f(t) {
        var o = (0, puerts_1.$ref)(!1);
        return t.ShouldStopOnHide(o), (0, puerts_1.$unref)(o)
    }
    static so_() {
        if (0 < this.VSa.size && this.HSa?.IsValid()) {
            let t = void 0;
            var r, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let o = Number.MAX_VALUE;
            for (const s of this.VSa) {
                var i = s,
                    a = Vector_1.Vector.Create(),
                    i = (a.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.Dist(e, a));
                i < o && !this.p7f(s) && (o = i, t = s)
            }
            t?.IsValid() && this.HSa === t ? (r = this.C7f(t)) && r + AOI_OFFSET < o && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 超出Aoi 关掉当前") : (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 要切换新的或不可见 关掉当前"))
        }
    }
    static ao_() {
        if (0 < this.VSa.size && !this.HSa?.IsValid()) {
            let t = void 0;
            var r, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let o = Number.MAX_VALUE;
            for (const s of this.VSa) {
                var i = s,
                    a = Vector_1.Vector.Create(),
                    i = (a.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(e, a));
                i < o && !this.p7f(s) && (o = i, t = s)
            }
            t?.IsValid() && (o = Math.sqrt(o), r = this.C7f(t)) && r > o && (t.Start(), this.HSa = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 当前可见并距离小于AOI 开始播放")
        }
    }
    static ho_() {
        if (0 < this.gzl.size && this.pzl?.IsValid()) {
            let t = void 0;
            var r, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let o = Number.MAX_VALUE;
            for (const s of this.gzl) {
                var i = s,
                    a = Vector_1.Vector.Create(),
                    i = (a.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.Dist(e, a));
                i < o && !this.p7f(s) && (o = i, t = s)
            }
            t?.IsValid() && this.pzl === t ? (r = this.C7f(t)) && r + AOI_OFFSET < o && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 超出Aoi 关掉当前") : (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 要切换新的或不可见 关掉当前"))
        }
    }
    static lo_() {
        if (0 < this.gzl.size && !this.pzl?.IsValid()) {
            let t = void 0;
            var r, e = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let o = Number.MAX_VALUE;
            for (const s of this.gzl) {
                var i = s,
                    a = Vector_1.Vector.Create(),
                    i = (a.FromUeVector(i.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(e, a));
                i < o && !this.p7f(s) && (o = i, t = s)
            }
            t?.IsValid() && (o = Math.sqrt(o), r = this.C7f(t)) && r > o && (t.Start(), this.pzl = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 当前可见并距离小于AOI 开始播放")
        }
    }
}(exports.BpActorController = BpActorController).DebugMediaDisabled = !1, BpActorController.DebugSpecialMediaDisabled = !1, BpActorController.DebugSpecialMediaSingleModeEnabled = !1, BpActorController.Tdp = void 0, BpActorController.Rdp = void 0, BpActorController.WSa = 0, BpActorController.VSa = new Set, BpActorController.HSa = void 0, BpActorController.gzl = new Set, BpActorController.pzl = void 0, BpActorController.qXf = new Set, BpActorController.Adp = !1, BpActorController.Pdp = !1, BpActorController.EAC = [], BpActorController.IAC = [], BpActorController.SAC = new Set, BpActorController.zhp = new Map, BpActorController.RAC = new Array, BpActorController.LAC = new Array, BpActorController.Z0p = new Set, BpActorController.m8_ = 0, BpActorController.zag = t => {
    var o = UE.SubsystemBlueprintLibrary.GetWorldSubsystem(GlobalData_1.GlobalData.World, UE.KuroGameBudgetSubSystem.StaticClass());
    o && o.SetEnvInteractChange(0 < t)
}, BpActorController.GXf = void 0, BpActorController.FXf = new Set;
//# sourceMappingURL=BpActorController.js.map