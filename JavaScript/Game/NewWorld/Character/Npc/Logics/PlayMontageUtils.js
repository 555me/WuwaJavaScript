"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayingMontageInfo = exports.PlayMontageConfig = exports.PlayMontageUtils = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    CharacterAnimationComponent_1 = require("../../Common/Component/CharacterAnimationComponent"),
    SECOND_TO_MILLISECOND = 1e3;
class PlayMontageUtils {
    static qud() {
        return ++this.Gud
    }
    static IsPlayingMontage(t) {
        return this.G2r.has(t)
    }
    static EntityIsPlayingMontage(t) {
        return this.Fud.has(t) ? this.Fud.get(t) : 0
    }
    static LoadAndPlayMontageById(t, i, e, s = void 0, a = void 0, o = void 0) {
        let n = void 0;
        return (n = i.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(i.MontageId) :
            ModelManager_1.ModelManager.PlotModel.GetMontageConfig(i.MontageId)) ? this.LoadAndPlayMontage(t, n
            .ActionMontage, e, s, a, o) : (Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 42,
            "[NpcMontage] 当前MontageId无效,找不到相关蒙太奇配置,请检查注册蒙太奇csv表格", ["EntityId", t.Actor.EntityId], [
                "MontageId", i.MontageId
            ], ["IsABP", i.IsAbp]), -1)
    }
    static LoadAndPlayMontageByOverlapId(t, i, e, s = void 0, a = void 0, o = void 0) {
        var n = ModelManager_1.ModelManager.PlotModel.GetOverlayAbpMontageConfig(i);
        return n ? (n = this.LoadAndPlayMontage(t, n.ActionMontage, e, s, a, o),
            t instanceof CharacterAnimationComponent_1.CharacterAnimationComponent && !t.EnableLowerBlend && (t
                .EnableLowerBlend = !0, this.o3d.add(n)), n) : (Log_1.Log.CheckError() && Log_1.Log.Error("NPC",
            42, "[NpcMontage] 当前MontageId无效,找不到相关蒙太奇配置,请检查叠加蒙太奇csv表格", ["EntityId", t.Entity.Id], [
                "MontageId", i
            ]), -1)
    }
    static LoadAndPlayMontage(e, t, i, s = void 0, a = void 0, o = void 0) {
        this.Fud.has(e.Entity.Id) && (n = this.Fud.get(e.Entity.Id), this.ClearAndStopMontage(n), Log_1.Log
            .CheckWarn()) && Log_1.Log.Warn("NPC", 42, "[NpcMontage] 当前正在播放该蒙太奇动画,停止当前动画", ["EntityId", e.Actor
            .EntityId
        ], ["PlayMontageUid", n]);
        var n = this.qud();
        const h = new PlayingMontageInfo(e, n, t, i, s, a, o);
        return this.G2r.set(n, h), this.Fud.set(e.Entity.Id, n), ResourceSystem_1.ResourceSystem.LoadAsync(t, UE
            .AnimMontage, (t, i) => {
                t?.IsValid() && h.CheckPlayCondition() && (t = (h.BodyMontage = t)
                    .SequenceLength * SECOND_TO_MILLISECOND, 0 === h.MontageConfig.PlayMontageTime ? h
                    .MontageConfig.CalculatePlayTime(t) : h.MontageConfig.OncePlayTime = t, Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("NPC", 42, "[NpcMontage] 开始播放蒙太奇动画", ["Uid", h.Uid], [
                        "EntityId", e.Actor.EntityId
                    ], ["无限循环", h.MontageConfig.IsInfiniteLoop], ["剩余时间", h.MontageConfig
                        .PlayMontageTime
                    ], ["MontagePath", h.MontagePath]), h.PlayMontageLoop(this.O2r))
            }) !== ResourceSystem_1.ResourceSystem.InvalidId ? n : -1
    }
    static ClearAndStopMontage(t, i, e = 0) {
        this.G2r.has(t) && (t = this.G2r.get(t)) && (t.BodyMontage?.IsValid() && this.ForceStop(i, e, t
            .BodyMontage), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 42, "[NpcMontage] 直接混出结束蒙太奇", [
                "Uid", t.Uid
            ], ["EntityId", t.EntityId], ["MontagePath", t.MontagePath]), this.Nud(t))
    }
    static ClearAndEndMontage(t, i = !0, e) {
        var s;
        this.G2r.has(t) && (t = this.G2r.get(t)) && ((s = t.AnimComp) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "NPC", 42, "[NpcMontage] 结束蒙太奇", ["Uid", t.Uid], ["EntityId", s.Actor.EntityId], [
                "MontagePath", t.MontagePath
            ]), this.O2r(s, t, i, e)) : this.Nud(t))
    }
    static Nud(t) {
        t && (t.OnClearInfo(), this.Fud.delete(t.EntityId), this.G2r.delete(t.Uid), this.o3d.has(t.Uid) && (t
                .AnimComp && (t.AnimComp.EnableLowerBlend = !1), this.o3d.delete(t.Uid)), Log_1.Log
        .CheckDebug()) && Log_1.Log.Debug("NPC", 42, "[NpcMontage] 结束蒙太奇 RemoveMontageInfo", ["Uid", t.Uid])
    }
    static IsMontagePlaying(t) {
        return t.MainAnimInstance?.IsAnyMontagePlaying() ?? !1
    }
    static LoadAsync(t, i) {
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage, i)
    }
    static Play(t, i, e) {
        t.MainAnimInstance?.Montage_Play(i, void 0, void 0, void 0, !1), e && t.MainAnimInstance?.OnMontageEnded
            .Add(e)
    }
    static PlayOnce(t, i, e) {
        t.MainAnimInstance?.Montage_Play(i, void 0, void 0, void 0, !1), t.MainAnimInstance?.Montage_SetNextSection(
            CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1
            .CharacterNameDefines.END_SECTION, i), e && t.MainAnimInstance?.OnMontageEnded.Add(e)
    }
    static PlayFromLoop(t, i, e) {
        t.MainAnimInstance?.Montage_Play(i), t.MainAnimInstance?.Montage_JumpToSection(CharacterNameDefines_1
            .CharacterNameDefines.LOOP_SECTION, i), e && t.MainAnimInstance?.OnMontageEnded.Add(e)
    }
    static PlayFromEnd(t, i, e) {
        t.MainAnimInstance?.Montage_Play(i), t.MainAnimInstance?.Montage_JumpToSection(CharacterNameDefines_1
            .CharacterNameDefines.END_SECTION, i), e && t.MainAnimInstance?.OnMontageEnded.Add(e)
    }
    static Stop(t, i = !1, e) {
        i ? t.MainAnimInstance?.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION, e) :
            t.MainAnimInstance?.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
                CharacterNameDefines_1.CharacterNameDefines.END_SECTION, e)
    }
    static StopMontage(t, i = 0) {
        t.MainAnimInstance?.Montage_Stop(i)
    }
    static ForceStop(t, i, e) {
        t?.MainAnimInstance?.Montage_Stop(i ?? 0, e)
    }
    static ForceStopWithBlendOut(t, i, e) {
        var s;
        t.MainAnimInstance && (s = t.MainAnimInstance.Montage_GetPosition(e), (i = 1e3 * i) < (s = e
                .SequenceLength - s) && t.MainAnimInstance.Montage_SetPlayRate(e, s / i), t.MainAnimInstance
            .Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
                CharacterNameDefines_1.CharacterNameDefines.END_SECTION, e))
    }
    static AddOnMontageEnded(t, i) {
        i && t.MainAnimInstance?.OnMontageEnded.Add(i)
    }
    static RemoveOnMontageEnded(t, i) {
        i && t.MainAnimInstance?.OnMontageEnded.Remove(i)
    }
    static ClearOnMontageEnded(t) {
        t.MainAnimInstance?.OnMontageEnded && t.MainAnimInstance?.OnMontageEnded.Clear()
    }
    static GetCurrentSection(t) {
        return t.MainAnimInstance?.Montage_GetCurrentSection() ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static PlayMontageByName(t, i, e) {
        return !!t.GetMontageResPathByName(i)
            ?.includes("/") && this.LoadAsync(i, e) !== ResourceSystem_1.ResourceSystem.InvalidId
    }
}
exports.PlayMontageUtils = PlayMontageUtils, (_a = PlayMontageUtils)
    .Gud = 0, PlayMontageUtils.G2r = new Map, PlayMontageUtils.Fud = new Map, PlayMontageUtils.o3d = new Set,
    PlayMontageUtils.O2r = (e, s, t, a) => {
        const o = (t, i) => {
            t === s.BodyMontage && (_a.RemoveOnMontageEnded(e, o), _a.Nud(s), a?.(t, i))
        };
        s.BodyMontage?.IsValid() && e.MainAnimInstance.Montage_IsPlaying(s.BodyMontage) && !_a.GetCurrentSection(e)
            .op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION) ? (_a.AddOnMontageEnded(e, o), _a
                .Stop(e, t, s.BodyMontage)) : (_a.ForceStop(e, .5, s.BodyMontage), _a.Nud(s))
    };
class PlayMontageConfig {
    constructor(t = 0, i = 0, e = !1, s = !1) {
        this.PlayMontageTime = 0, this.OncePlayTime = 0, this.IsInfiniteLoop = !1, this.IsPlayLoop = !1, this.NTe =
            0, this.OTe = 0, this.OTe = t, this.NTe = i, this.IsPlayLoop = e || 0 !== this.NTe, this
            .IsInfiniteLoop = s || this.NTe < 0 || this.OTe < 0
    }
    CalculatePlayTime(t) {
        this.OncePlayTime = t, this.PlayMontageTime = this.NTe && 0 < this.NTe ? this.NTe * SECOND_TO_MILLISECOND :
            this.OTe && 0 < this.OTe ? this.OTe * t : t, this.IsInfiniteLoop || (this.PlayMontageTime <
                TimerSystem_1.MIN_TIME && (this.PlayMontageTime = Math.max(t, TimerSystem_1.MIN_TIME)), this
                .PlayMontageTime > TimerSystem_1.MAX_TIME && (this.IsInfiniteLoop = !0))
    }
}
exports.PlayMontageConfig = PlayMontageConfig;
class PlayingMontageInfo {
    constructor(t, i, e, s, a = void 0, o = void 0, n = void 0) {
        this.Uid = 0, this.EntityId = 0, this.MontagePath = "", this.MontageConfig = void 0, this.AnimComp = void 0,
            this.BodyMontage = void 0, this.TimerHandle = void 0, this.TYo = void 0, this.LYo = void 0, this.DYo =
            void 0, this.EntityId = t.Entity.Id, this.AnimComp = t, this.Uid = i, this.MontagePath = e, this
            .MontageConfig = s, this.LYo = a, this.DYo = o, this.TYo = n
    }
    CheckPlayCondition() {
        return !this.TYo || this.TYo(this)
    }
    OnClearInfo() {
        this.DYo && this.DYo(this), this.TimerHandle && TimerSystem_1.TimerSystem.Has(this.TimerHandle) && (
                TimerSystem_1.TimerSystem.Remove(this.TimerHandle), this.TimerHandle = void 0), this.MontageConfig =
            void 0, this.LYo = void 0, this.DYo = void 0, this.TYo = void 0
    }
    PlayMontageLoop(t) {
        this.LYo && this.LYo(this), this.UYo(t)
    }
    UYo(i) {
        if (this.AnimComp?.Valid)
            if (this.MontageConfig.IsInfiniteLoop && this.MontageConfig.IsPlayLoop) PlayMontageUtils.Play(this
                .AnimComp, this.BodyMontage);
            else {
                let t = 0;
                this.MontageConfig.IsPlayLoop ? (t = this.MontageConfig.PlayMontageTime, PlayMontageUtils.Play(this
                        .AnimComp, this.BodyMontage)) : (t = this.MontageConfig.OncePlayTime, PlayMontageUtils
                        .PlayOnce(this.AnimComp, this.BodyMontage)), this.MontageConfig.PlayMontageTime = this
                    .MontageConfig.PlayMontageTime - t, !this.MontageConfig.IsInfiniteLoop && this.MontageConfig
                    .PlayMontageTime <= TimerSystem_1.MIN_TIME ? this.TimerHandle = TimerSystem_1.TimerSystem.Delay(
                        () => {
                            this.TimerHandle = void 0, this.AnimComp?.Valid && i(this.AnimComp, this)
                        }, t) : this.TimerHandle = TimerSystem_1.TimerSystem.Delay(() => {
                        this.TimerHandle = void 0, this.PlayMontageLoop(i)
                    }, t)
            }
    }
}
exports.PlayingMontageInfo = PlayingMontageInfo;
//# sourceMappingURL=PlayMontageUtils.js.map
