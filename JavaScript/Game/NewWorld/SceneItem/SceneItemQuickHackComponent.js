"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var r, o = arguments.length,
        n = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (o < 3 ? r(n) : 3 < o ? r(e, i, n) : r(e, i)) ||
            n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemQuickHackComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    QuickHackController_1 = require("../../Module/QuickHack/QuickHackController");
let SceneItemQuickHackComponent = class SceneItemQuickHackComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Wpo = 0, this.qap = 0, this.Oap = new Map, this.Sip = [], this.Fap = void 0,
            this.Nap = !1, this.ldt = void 0, this.xzp = void 0, this.wLp = !1, this.PLp = void 0, this.ALp = 0,
            this.ULp = void 0, this.Hnr = void 0, this.zie = void 0, this._9r = void 0, this.rvi = 0, this.DLp =
            void 0, this.xLp = void 0, this.z6p = void 0, this.Yr0 = !1, this.Hap = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackSceneItemStateChange)
            }, this.zr0 = () => {
                var t = ModelManager_1.ModelManager.QuickHackModel;
                t.IsQuickHacking || t.IsCameraControlling || this.bZ0()
            }, this.BLp = () => {
                this.ULp?.Remove(), this.ULp = TimerSystem_1.GameplayTimerSystem.Next(this.kLp)
            }, this.kLp = () => {
                this.ULp = void 0, this.w9f()
            }
    }
    OnInitData(t) {
        var e = this.Entity.GetComponent(0),
            i = e.GetPbEntityInitData();
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 48, "SceneItem PbInitData获取失败"), !
            1;
        i = (0, IComponent_1.getComponent)(i.ComponentsData, "QuickHackComponent");
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 48, "SceneItem QuickHack组件获取失败"),
            !1;
        this.Wpo = e.GetCreatureDataId(), this.qap = i.Time * MathUtils_1.MathUtils.SecondToMillisecond;
        var s = new Set;
        for (const _ of i.Skills) {
            var r = _.Id;
            if (!this.Oap.has(r)) {
                this.Sip.push(r);
                var o = new Map;
                this.Oap.set(r, o);
                for (const f of _.Content) {
                    var n = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(f.EntityState),
                        h = f.Actions;
                    if (o.set(n, h), s.add(n), !this.Fap)
                        for (const m of h)
                            if ("OpenQuickHackSystem" === m.Name) {
                                this.Fap = m.Params;
                                break
                            }
                }
            }
        }
        var a = this.Entity.GetComponent(221);
        if (a) {
            if (0 < s.size) {
                this.ldt = [];
                for (const u of s) {
                    var c = a.ListenForTagAddOrRemove(u, this.Hap);
                    c && this.ldt.push(c)
                }
            }
            var e = i.LinkEffect;
            e && (this.PLp = e, this.ALp = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.RequiredState),
                    this.ldt || (this.ldt = []), e = a.ListenForTagAddOrRemove(this.ALp, this.BLp)) && this.ldt
                .push(e)
        }
        this.z6p = i.AutoClose;
        e = i.IconOffset;
        return e && (this.xzp = Vector_1.Vector.Create(), this.xzp.FromConfigVector(e)), !0
    }
    OnEnable() {
        this.w9f()
    }
    OnDisable() {
        this.w9f()
    }
    OnEnd() {
        this.ULp?.Remove(), this.ULp = void 0;
        var t = this.rvi;
        if (EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t,
                "SceneItemQuickHack.OnEnd", !0), this.Hnr?.IsValid() && ActorSystem_1.ActorSystem.Put(
                "SceneItemQuickHack.OnEnd", this.Hnr), this.Hnr = void 0, this.ldt)
            for (const e of this.ldt) e.EndTask();
        return !0
    }
    GetSkillIdList() {
        return this.Sip
    }
    GetHackIconOffset() {
        return this.xzp
    }
    CheckCanHack(t) {
        if (!this.Nap) {
            var e = this.Entity.GetComponent(221);
            if (e) {
                t = this.Oap.get(t);
                if (t)
                    for (const i of t.keys())
                        if (e.HasTag(i)) return !0
            }
        }
        return !1
    }
    StartHack(t) {
        this.CheckCanHack(t) && (this.Nap = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnQuickHackSceneItemStateChange), this.qap <= 0 ? (this.jap(t), this.z6p !== IComponent_1
            .EQuickHackAutoCloseType.OnSkillSelected && this.z6p !== IComponent_1
            .EQuickHackAutoCloseType.OnUploadComplete || this.PZ0()) : (TimerSystem_1
            .FlowTimeTimerSystem.Delay(() => {
                this.jap(t), this.Yr0 && (this.mjp(), this.bZ0())
            }, this.qap), this.z6p === IComponent_1.EQuickHackAutoCloseType.OnSkillSelected ? this
        .PZ0() : this.z6p === IComponent_1.EQuickHackAutoCloseType.OnUploadComplete && this.AZ0()))
    }
    PZ0() {
        this.AZ0(), TimerSystem_1.TimerSystem.Next(() => {
            this.Yr0 && (this.mjp(), this.bZ0())
        })
    }
    AZ0() {
        this.Yr0 || (this.Yr0 = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackClose,
            this.zr0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnQuickHackCameraControlClose, this.zr0))
    }
    bZ0() {
        this.Yr0 && (this.Yr0 = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackClose,
            this.zr0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnQuickHackCameraControlClose, this.zr0))
    }
    mjp() {
        QuickHackController_1.QuickHackController.InteractFinish(), QuickHackController_1.QuickHackController
            .CloseQuickHackCameraControl()
    }
    jap(t) {
        var e = new Protocol_1.Aki.Protocol.Qsp;
        e.F4n = MathUtils_1.MathUtils.NumberToLong(this.Wpo), e.r5n = t, Net_1.Net.Call(19322, e, t => {
            this.Nap = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnQuickHackSceneItemStateChange)
        })
    }
    GetQuickHackActions(t, e) {
        t = this.Oap.get(t);
        if (t) return t.get(e)
    }
    GetHackCameraParams() {
        return this.Fap
    }
    GetUploadTime() {
        return this.qap
    }
    ShowGuideLine() {
        return !!this.PLp && (this.wLp = !0, this.BLp(), !0)
    }
    StopGuideLine() {
        this.PLp && (this.wLp = !1, this.BLp())
    }
    w9f() {
        var t = this.Entity.GetComponent(221);
        t && (this.wLp && this.Active && t.HasTag(this.ALp) ? this.qLp() : this.GLp())
    }
    qLp() {
        if (this.PLp) {
            var t = this.PLp.EffectPath;
            if (!StringUtils_1.StringUtils.IsBlank(t) && !EffectSystem_1.EffectSystem.IsValid(this.rvi)) {
                var e = this.Entity.GetComponent(1);
                if (e) {
                    var i = e.ActorLocationProxy;
                    if (!this.Hnr?.IsValid()) {
                        var s = Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, i, Vector_1.Vector
                                .OneVectorProxy),
                            s = ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), s
                                .ToUeTransform());
                        if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 48,
                            "快速破解SpawnGuideLineActor失败"));
                        s = (this.Hnr = s)
                            .GetComponentByClass(UE.SplineComponent.StaticClass());
                        s?.ClearSplinePoints(), this.zie = s, this._9r = UE.NewArray(UE.VectorDouble)
                    }
                    this.U9f(i, e.ActorQuatProxy);
                    s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1
                        .MathUtils.DefaultTransformDouble, t, "[QuickHack.SpawnGuideLineEffect]",
                        new EffectContext_1.EffectContext(void 0, this.Hnr));
                    EffectSystem_1.EffectSystem.IsValid(s) ? (this.rvi = s, EffectSystem_1.EffectSystem
                            .GetEffectActor(s)
                            .K2_AttachToActor(this.Hnr, void 0, 2, 2, 2, !1)) : Log_1.Log.CheckError() && Log_1
                        .Log.Error("SceneItem", 48, "快速破解SpawnGuideLine失败")
                }
            }
        }
    }
    GLp() {
        EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem.StopEffectById(this.rvi,
            "[QuickHack.StopGuideLineEffect]", !1)
    }
    U9f(t, e) {
        this._9r && this.zie?.IsValid() && this.PLp && (this.DLp || (this.DLp = Vector_1.Vector.Create()), this
            .xLp || (this.xLp = Vector_1.Vector.Create()), this.DLp.FromConfigVector(this.PLp.StartPoint),
            this.DLp.AdditionEqual(t), this.xLp.FromConfigVector(this.PLp.EndPoint), e.RotateVector(this
                .xLp, this.xLp), this.xLp.AdditionEqual(t), this._9r.Empty(), this._9r.Add(this.DLp
                .ToUeVector()), this._9r.Add(this.xLp.ToUeVector()), this.zie.D_SetSplinePoints(this._9r, 1,
                !0))
    }
};
SceneItemQuickHackComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(370)],
    SceneItemQuickHackComponent), exports.SceneItemQuickHackComponent = SceneItemQuickHackComponent;
//# sourceMappingURL=SceneItemQuickHackComponent.js.map
