"use strict";
var CharacterAnimationSyncComponent_1, __decorate = this && this.__decorate || function (t, i, a, e) {
    var o, n = arguments.length,
        s = n < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, a) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, i, a, e);
    else
        for (var r = t.length - 1; 0 <= r; r--)(o = t[r]) && (s = (n < 3 ? o(s) : 3 < n ? o(i, a, s) : o(i, a)) ||
            s);
    return 3 < n && s && Object.defineProperty(i, a, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterAnimationSyncComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage"),
    CombatMessageController_1 = require("../../../../Module/CombatMessage/CombatMessageController"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    WorldGlobal_1 = require("../../../../World/WorldGlobal"),
    animationStateListRef = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt)),
    specialStateListRef = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt)),
    animationStates = UE.NewArray(UE.BuiltinInt),
    specialAnimationStates = UE.NewArray(UE.BuiltinInt),
    animationTagList = [792724096, -100527303, -1664105924, -1388636447, -513324610, 1818764431, -726891989, -182271791,
        -1761987351, 967041502, 1491611589, 20810141, 1173061094
    ],
    MAX_ANIM_STATE_CHANGE_COUNT = 600;
let CharacterAnimationSyncComponent = CharacterAnimationSyncComponent_1 =
    class CharacterAnimationSyncComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.Lie = void 0, this.EIe = void 0, this.Q3r =
                new Array, this.F4u = 0, this.qwr = void 0, this.hwl = void 0, this.X3r = t => {
                    this.AfterTickInner(t)
                }, this.fwa = 0, this.pwa = 5, this.Y3r = (t, i) => {
                    var a;
                    ModelManager_1.ModelManager.GameModeModel.IsMulti && this.ActorComp.IsMoveAutonomousProxy && ((
                            a = Protocol_1.Aki.Protocol.Se_.create())
                        .hWn = t, a.lWn = i, CombatMessage_1.CombatNet.Send(23511, this.Entity, a))
                }
        }
        get MainAnimInstance() {
            var t;
            return this.qwr || (t = this.Entity.GetComponent(49), this.qwr = t?.MainAnimInstance, this.qwr) || (t =
                this.Entity.GetComponent(252), this.qwr = t?.MainAnimInstance), this.qwr
        }
        get _wl() {
            var t;
            return this.hwl || (t = this.Entity.GetComponent(49), this.hwl = t?.SpecialAnimInstance, this.hwl) || (
                t = this.Entity.GetComponent(252), this.hwl = t?.SpecialAnimInstance), this.hwl
        }
        OnEnd() {
            return CombatMessageController_1.CombatMessageController.UnregisterAfterTick(this), !0
        }
        OnActivate() {
            if (CombatMessageController_1.CombatMessageController.RegisterAfterTick(this, this.X3r), this
                .ActorComp = this.Entity.CheckGetComponent(1), this.Lie = this.Entity.GetComponent(221), this.EIe =
                this.Entity.GetComponent(0), this.Entity.GetComponent(316)
                ?.IsEnableMorph() && (this.F4u = this.EIe?.GetModelConfig()
                    .ID ?? 0), this.J3r(), this.Lie)
                for (const i of animationTagList) {
                    var t = this.Lie.ListenForTagAddOrRemove(i, this.Y3r);
                    this.Q3r.push(t)
                }
            return !0
        }
        AfterTickInner(t) {
            this.$3r()
        }
        OnClear() {
            for (const t of this.Q3r) t.EndTask();
            return !0
        }
        J3r() {
            if (this.MainAnimInstance && UE.KismetSystemLibrary.IsValid(this.MainAnimInstance)) {
                var t = this.Entity.GetComponent(0)
                    .ComponentDataMap.get("cys"),
                    i = t?.cys.gIs,
                    a = t?.cys.oWn,
                    e = t?.cys?.R4u;
                if (this.ActorComp.IsMoveAutonomousProxy) this.MainAnimInstance.SetStateMachineNetMode(!1), this
                    .AnimationStateInitPush();
                else {
                    this.MainAnimInstance.SetStateMachineNetMode(!0), this.F4u && e !== this.F4u ? CombatLog_1
                        .CombatLog.Info("Animation", this.Entity, "动画状态机初始化, ModelId不匹配", ["NotifyModelId", e], [
                            "CheckModelId", this.F4u
                        ]) : i && 0 < i.length ? (e = (0, puerts_1.$unref)(animationStateListRef), WorldGlobal_1
                            .WorldGlobal.ToUeInt32Array(i, e), this.MainAnimInstance.SetStateOrdersReceivePending(
                            e), CombatLog_1.CombatLog.Info("Animation", this.Entity, "动画状态机初始化成功", ["v",
                                CharacterAnimationSyncComponent_1.OrderToString(i)
                            ])) : CombatLog_1.CombatLog.Info("Animation", this.Entity, "动画状态机初始化失败"), a && 0 < a
                        .length && (e = (0, puerts_1.$unref)(specialStateListRef), WorldGlobal_1.WorldGlobal
                            .ToUeInt32Array(a, e), this._wl?.SetStateOrdersReceivePending(e));
                    i = t?.cys?.vIs;
                    if (i && 0 < i.length) {
                        for (const n of i) this.Lie.AddTag(n);
                        CombatLog_1.CombatLog.Info("Animation", this.Entity, "AnimationTags", ["tags", i.join(",")])
                    }
                }
                var a = t?.cys?.fIs,
                    o = this.Entity.GetComponent(191);
                if (o && a && 0 < a.length)
                    for (const s of a) o.HideBone(FNameUtil_1.FNameUtil.GetDynamicFName(s.sWn), !s.aWn, !1)
            }
        }
        $3r() {
            var t, i, a, e;
            this.MainAnimInstance && UE.KismetSystemLibrary.IsValid(this.MainAnimInstance) && (ModelManager_1
                .ModelManager.GameModeModel.IsMulti ? this.ActorComp.IsMoveAutonomousProxy && (this
                    .MainAnimInstance.GetStateOrdersSendPending(animationStateListRef), t = (0, puerts_1.$unref)
                    (animationStateListRef), this._wl?.GetStateOrdersSendPending(specialStateListRef), i = (0,
                        puerts_1.$unref)(specialStateListRef), 0 < t.Num() || this._wl && 0 < i.Num()) && (
                    a = [], e = [], WorldGlobal_1.WorldGlobal.ToTsArray(t, a), this._wl && WorldGlobal_1
                    .WorldGlobal.ToTsArray(i, e), a.length > CharacterAnimationSyncComponent_1.z3r || e.length >
                    CharacterAnimationSyncComponent_1.z3r ? (CombatLog_1.CombatLog.Error("Animation", this
                        .Entity, "状态机增量变化数组超长", ["v", CharacterAnimationSyncComponent_1.OrderToString(a)], [
                            "length", a.length
                        ]), this.AnimationStateInitPush()) : this.AnimationStateChangedPush(this.Entity, a, e)
                    ) : Time_1.Time.NowSeconds > this.fwa + this.pwa && (this.MainAnimInstance
                    .ClearStateOrdersSendPending(), this._wl?.ClearStateOrdersSendPending(), this.fwa = Time_1
                    .Time.NowSeconds))
        }
        ClearOrders() {
            this.MainAnimInstance?.ClearStateOrdersReceivePending(), this.MainAnimInstance
                ?.ClearStateOrdersSendPending()
        }
        AnimationGameplayTagHandle(t) {
            !this.ActorComp.IsMoveAutonomousProxy && this.Lie && (t.lWn ? this.Lie.AddTag(t.hWn) : this.Lie
                .RemoveTag(t.hWn))
        }
        static AnimationGameplayTagNotify(t, i) {
            t?.GetComponent(55)
                ?.AnimationGameplayTagHandle(i)
        }
        AnimationStateChangedPush(t, i, a) {
            var e;
            ModelManager_1.ModelManager.GameModeModel.IsMulti && ((e = Protocol_1.Aki.Protocol.de_.create())
                .rWn = i, e.oWn = a, e.R4u = this.F4u, (e.rWn.length > MAX_ANIM_STATE_CHANGE_COUNT || e.oWn
                    .length > MAX_ANIM_STATE_CHANGE_COUNT) && CombatLog_1.CombatLog.Error("Animation", t,
                    "状态机增量变化数组超长", ["States", CharacterAnimationSyncComponent_1.OrderToString(e.rWn)], [
                        "SpecialStates", CharacterAnimationSyncComponent_1.OrderToString(e.oWn)
                    ]), CombatMessage_1.CombatNet.Send(20809, t, e))
        }
        AnimationStateInitPush() {
            var t, i, a, e;
            ModelManager_1.ModelManager.GameModeModel.IsMulti && (this.MainAnimInstance.GetOriginStates(
                        animationStateListRef), e = (0, puerts_1.$unref)(animationStateListRef), this._wl
                    ?.GetOriginStates(specialStateListRef), t = (0, puerts_1.$unref)(specialStateListRef), e || t
                    ) && (i = [], a = [], WorldGlobal_1.WorldGlobal.ToTsArray(e, i), WorldGlobal_1.WorldGlobal
                    .ToTsArray(t, a), (e = Protocol_1.Aki.Protocol.me_.create())
                    .rWn = i, e.oWn = a, e.R4u = this.F4u, (e.rWn.length > MAX_ANIM_STATE_CHANGE_COUNT || e.oWn
                        .length > MAX_ANIM_STATE_CHANGE_COUNT) && CombatLog_1.CombatLog.Error("Animation", this
                        .Entity, "状态机增量变化数组超长", ["States", CharacterAnimationSyncComponent_1.OrderToString(e.rWn)],
                        ["SpecialStates", CharacterAnimationSyncComponent_1.OrderToString(e.oWn)]), CombatLog_1
                    .CombatLog.Info("Animation", this.Entity, "动画状态机初始化请求", ["v", CharacterAnimationSyncComponent_1
                        .OrderToString(i)
                    ]), CombatMessage_1.CombatNet.Send(15226, this.Entity, e))
        }
        static AnimationStateChangedNotify(t, i) {
            var a = t?.GetComponent(1);
            t && a && !a.IsMoveAutonomousProxy && ((a = t.GetComponent(55))
                .F4u && i.R4u !== a.F4u ? CombatLog_1.CombatLog.Info("Animation", t, "动画状态机修改通知, ModelId不匹配", [
                    "NotifyModelId", i.R4u
                ], ["CheckModelId", a.F4u]) : (WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.rWn, animationStates),
                    WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.oWn, specialAnimationStates), a && (a
                        .MainAnimInstance?.SetStateOrdersReceivePending(animationStates), a._wl
                        ?.SetStateOrdersReceivePending(specialAnimationStates))))
        }
        static PackAnimChangedNotify(t, i) {
            for (const n of i.O9d) {
                var a = MathUtils_1.MathUtils.LongToNumber(n.F4n),
                    a = ModelManager_1.ModelManager.CreatureModel.GetEntity(a),
                    e = a?.Entity?.GetComponent(1),
                    o = a?.Entity?.GetComponent(55);
                if (e && o && !e.IsMoveAutonomousProxy)
                    for (const s of n.k9d) o.F4u && s.R4u !== o.F4u ? CombatLog_1.CombatLog.Info("Animation", t,
                        "动画状态机修改通知, ModelId不匹配", ["NotifyModelId", s.R4u], ["CheckModelId", o.F4u]) : (
                        WorldGlobal_1.WorldGlobal.ToUeInt32Array(s.rWn, animationStates), WorldGlobal_1
                        .WorldGlobal.ToUeInt32Array(s.oWn, specialAnimationStates), o && (o.MainAnimInstance
                            ?.SetStateOrdersReceivePending(animationStates), o._wl
                            ?.SetStateOrdersReceivePending(specialAnimationStates)))
            }
        }
        static AnimationStateInitNotify(t, i) {
            CombatLog_1.CombatLog.Info("Animation", t, "动画状态机初始化通知", ["v", this.OrderToString(i.rWn)]);
            var a = t.GetComponent(55);
            a.F4u && i.R4u !== a.F4u ? CombatLog_1.CombatLog.Info("Animation", t, "动画状态机初始化通知, ModelId不匹配", [
                "NotifyModelId", i.R4u
            ], ["CheckModelId", a.F4u]) : (t = UE.NewArray(UE.BuiltinInt), WorldGlobal_1.WorldGlobal
                .ToUeInt32Array(i.rWn, t), a.MainAnimInstance?.SetStateOrdersReceivePending(t), a._wl && (t = UE
                    .NewArray(UE.BuiltinInt), WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.oWn, t), a._wl
                    .SetStateOrdersReceivePending(t)))
        }
        static OrderToString(t) {
            var i = new StringBuilder_1.StringBuilder;
            let a = -1;
            for (; a + 5 <= t.length;) {
                var e = t[++a],
                    o = t[++a],
                    n = a + o;
                for (i.Append("[" + e); a + 3 <= n;) {
                    var s = t[++a],
                        r = (++a, t[++a]);
                    i.Append("=>" + s), a += r
                }
                i.Append("]")
            }
            return i.ToString()
        }
        RebuildAnimationStates(t = !0) {
            var i = this.Entity.GetComponent(49)
                ?.MainAnimInstance;
            i ? (this.qwr = i, this.F4u = t ? this.EIe?.GetModelConfig()
                .ID ?? 0 : 0, this.J3r()) : this.qwr = void 0
        }
    };
CharacterAnimationSyncComponent.z3r = 600, __decorate([CombatMessage_1.CombatNet.Listen("$Fn", !0)],
        CharacterAnimationSyncComponent, "AnimationGameplayTagNotify", null), __decorate([CombatMessage_1.CombatNet
        .Listen("NFn", !0)
    ], CharacterAnimationSyncComponent, "AnimationStateChangedNotify", null), __decorate([CombatMessage_1.CombatNet
        .Listen("B9d", !1)
    ], CharacterAnimationSyncComponent, "PackAnimChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen(
        "kFn", !1)], CharacterAnimationSyncComponent, "AnimationStateInitNotify", null),
    CharacterAnimationSyncComponent = CharacterAnimationSyncComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(55)], CharacterAnimationSyncComponent), exports.CharacterAnimationSyncComponent =
    CharacterAnimationSyncComponent;
//# sourceMappingURL=CharacterAnimationSyncComponent.js.map
