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
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    AOI_OFFSET = 1e3,
    MEDIA_ACTOR_TICK_FEQ = 30,
    Media_Actor_Group = new UE.FName("MediaActor"),
    MEDIA_ACTOR_CHECKFRAME_CLOSE = 10,
    MEDIA_ACTOR_CHECKFRAME_PLAY = 15,
    Media_Actor_Group_Extra = new UE.FName("MediaActor_Extra"),
    MEDIA_ACTOR_Extra_CHECKFRAME_CLOSE = 20,
    MEDIA_ACTOR_Extra_CHECKFRAME_PLAY = 25,
    DAY_MINITE_START = 360,
    DAY_MINITE_END = 1080;
class BpActorController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        var t = UE.NewArray(UE.GameBudgetBlueprintGroupConfig),
            r = new UE.GameBudgetBlueprintGroupConfig,
            o = (r.Group = 2, r.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.BlueprintSingleton"), new UE.GameBudgetBlueprintGroupConfig),
            i = (o.Group = 3, o.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SceneBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            e = (i.Group = 7, i.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.FarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            _ = (e.Group = 4, e.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SuperFarBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig),
            s = (_.Group = 5, _.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.DynamicPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            l = (s.Group = 6, s.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.StaticPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            c = (l.Group = 8, l.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.HighPriorityPhysicsInteractionActor"), new UE.GameBudgetBlueprintGroupConfig),
            a = (c.Group = 9, c.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SpecialBlueprintActor"), new UE.GameBudgetBlueprintGroupConfig);
        return a.Group = 10, a.GameBudgetGroupName = FNameUtil_1.FNameUtil.GetDynamicFName("BlueprintTick.SparseGridPhysicsInteractionActor"), t.Add(r), t.Add(o), t.Add(i), t.Add(e), t.Add(_), t.Add(s), t.Add(l), t.Add(c), t.Add(a), UE.KuroGameBudgetBlueprintDefine.Initialize(t), !0
    }
    static OnClear() {
        return UE.KuroGameBudgetBlueprintDefine.Clear(), !0
    }
    static RegisterBpActor(t, r) {
        if (r?.IsValid()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController 注册", ["BPI_SceneBp", r.GetName()]), t.op_Equality(Media_Actor_Group) ? r ? (r.SetActorTickEnabled(!1), void this.VSa.add(r)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口")) : t.op_Equality(Media_Actor_Group_Extra) ? r ? (r.SetActorTickEnabled(!1), void this.gzl.add(r)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口")) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 注册失败,没有对应的处理类型"));
        Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static UnregisterBpActor(t, r) {
        if (r?.IsValid()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController 反注册", ["BPI_SceneBp", r.GetName()]), t.op_Equality(Media_Actor_Group) ? r ? (this.VSa.delete(r), void(0 === this.VSa.size && this.HSa?.IsValid() && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 只能放在Actor下实现接口")) : t.op_Equality(Media_Actor_Group_Extra) ? r ? (this.gzl.delete(r), void(0 === this.gzl.size && this.pzl?.IsValid() && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 移除最后一个 关掉当前"))) : void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor_Extra 只能放在Actor下实现接口")) : void(Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "SceneBp 反注册失败,没有对应的处理类型"));
        Log_1.Log.CheckError() && Log_1.Log.Error("World", 38, "BpActorController sceneBp 是空的")
    }
    static ior() {
        return ControllerHolder_1.ControllerHolder.TimeOfDayController?.CheckInMinuteSpan(DAY_MINITE_START, DAY_MINITE_END)
    }
    static RegisterDayNightActor(t) {
        this.DVf.has(t) || (this.DVf.add(t), this.ior() ? t.OnEnterDay() : t.OnEnterNight())
    }
    static UnregisterDayNightActor(t) {
        this.DVf.has(t) && this.DVf.delete(t)
    }
    static UVf() {
        if (!(this.DVf.size < 0))
            if (void 0 === this.xVf) this.xVf = this.ior();
            else {
                var t = this.ior();
                if (this.xVf !== t) {
                    if (this.xVf = t)
                        for (const r of this.DVf) r?.IsValid() ? r.OnEnterDay() : this.BVf.add(r);
                    else
                        for (const o of this.DVf) o?.IsValid() ? o.OnEnterNight() : this.BVf.add(o);
                    if (0 < this.BVf.size) {
                        for (const i of this.BVf) this.DVf.delete(i);
                        this.BVf.clear()
                    }
                }
            }
    }
    static OnTick(t) {
        this.jSa(), this.UVf()
    }
    static DisableMediaByGM(t) {
        this.IsDisableMediaByGM = t, this.IsDisableMediaByGM && (this.HSa?.Stop(), this.HSa = void 0, this.pzl?.Stop(), this.pzl = void 0)
    }
    static jSa() {
        if (!this.IsDisableMediaByGM && (0 < this.VSa.size || 0 < this.gzl.size)) {
            if (this.WSa++, this.WSa > MEDIA_ACTOR_TICK_FEQ && (this.WSa = 0), 0 < this.VSa.size) {
                if (this.WSa === MEDIA_ACTOR_CHECKFRAME_CLOSE) return void this.so_();
                if (this.WSa === MEDIA_ACTOR_CHECKFRAME_PLAY) return void this.ao_()
            }
            0 < this.gzl.size && (this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_CLOSE ? this.ho_() : this.WSa === MEDIA_ACTOR_Extra_CHECKFRAME_PLAY && this.lo_())
        }
    }
    static cFf(t) {
        var r = (0, puerts_1.$ref)(0);
        return t.GetAoiRange(r), (0, puerts_1.$unref)(r)
    }
    static dFf(t) {
        var r = (0, puerts_1.$ref)(!1);
        return t.ShouldStopOnHide(r), (0, puerts_1.$unref)(r)
    }
    static so_() {
        if (0 < this.VSa.size && this.HSa?.IsValid()) {
            let t = void 0;
            var o, i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const s of this.VSa) {
                var e = s,
                    _ = Vector_1.Vector.Create(),
                    e = (_.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.Dist(i, _));
                e < r && !this.dFf(s) && (r = e, t = s)
            }
            t?.IsValid() && this.HSa === t ? (o = this.cFf(t)) && o + AOI_OFFSET < r && (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 超出Aoi 关掉当前") : (this.HSa.Stop(), this.HSa = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 要切换新的或不可见 关掉当前"))
        }
    }
    static ao_() {
        if (0 < this.VSa.size && !this.HSa?.IsValid()) {
            let t = void 0;
            var o, i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const s of this.VSa) {
                var e = s,
                    _ = Vector_1.Vector.Create(),
                    e = (_.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(i, _));
                e < r && !this.dFf(s) && (r = e, t = s)
            }
            t?.IsValid() && (r = Math.sqrt(r), o = this.cFf(t)) && o > r && (t.Start(), this.HSa = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor 当前可见并距离小于AOI 开始播放")
        }
    }
    static ho_() {
        if (0 < this.gzl.size && this.pzl?.IsValid()) {
            let t = void 0;
            var o, i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const s of this.gzl) {
                var e = s,
                    _ = Vector_1.Vector.Create(),
                    e = (_.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.Dist(i, _));
                e < r && !this.dFf(s) && (r = e, t = s)
            }
            t?.IsValid() && this.pzl === t ? (o = this.cFf(t)) && o + AOI_OFFSET < r && (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 超出Aoi 关掉当前") : (this.pzl.Stop(), this.pzl = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 要切换新的或不可见 关掉当前"))
        }
    }
    static lo_() {
        if (0 < this.gzl.size && !this.pzl?.IsValid()) {
            let t = void 0;
            var o, i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation;
            let r = Number.MAX_VALUE;
            for (const s of this.gzl) {
                var e = s,
                    _ = Vector_1.Vector.Create(),
                    e = (_.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(i, _));
                e < r && !this.dFf(s) && (r = e, t = s)
            }
            t?.IsValid() && (r = Math.sqrt(r), o = this.cFf(t)) && o > r && (t.Start(), this.pzl = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("World", 38, "BpActorController MediaActor Extra 当前可见并距离小于AOI 开始播放")
        }
    }
}(exports.BpActorController = BpActorController).IsDisableMediaByGM = !1, BpActorController.WSa = 0, BpActorController.VSa = new Set, BpActorController.gzl = new Set, BpActorController.HSa = void 0, BpActorController.pzl = void 0, BpActorController.DVf = new Set, BpActorController.xVf = void 0, BpActorController.BVf = new Set;
//# sourceMappingURL=BpActorController.js.map