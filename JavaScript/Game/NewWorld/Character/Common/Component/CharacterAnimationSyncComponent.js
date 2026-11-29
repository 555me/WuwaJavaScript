"use strict";
var CharacterAnimationSyncComponent_1;
__decorate = this && this.__decorate || function (t, i, a, o)
{
    var e;
    n = arguments.length;
    s = n < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, a) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, i, a, o);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (s = (n < 3 ? e(s) : 3 < n ? e(i, a, s) : e(i, a)) || s);
    return 3 < n && s && Object.defineProperty(i, a, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterAnimationSyncComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage");
CombatMessageController_1 = require("../../../../Module/CombatMessage/CombatMessageController");
CombatLog_1 = require("../../../../Utils/CombatLog");
WorldGlobal_1 = require("../../../../World/WorldGlobal");
animationStateListRef = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt));
specialStateListRef = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinInt));
animationStates = UE.NewArray(UE.BuiltinInt);
specialAnimationStates = UE.NewArray(UE.BuiltinInt);
animationTagList = [792724096, -100527303, -1664105924, -1388636447, -513324610, 1818764431, -726891989, -182271791, -1761987351, 967041502, 1491611589, 20810141, 1173061094];
MAX_ANIM_STATE_CHANGE_COUNT = 600;
let CharacterAnimationSyncComponent = CharacterAnimationSyncComponent_1 = class CharacterAnimationSyncComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.Lie = void 0;
        this.EIe = void 0;
        this.Q3r = new Array;
        this.F4u = 0;
        this.qwr = void 0;
        this.hwl = void 0;
        this.X3r = t =>
        {
            this.AfterTickInner(t)
        };
        this.fwa = 0;
        this.pwa = 5;
        this.Y3r = (t, i) =>
        {
            var a;
            ModelManager_1.ModelManager.GameModeModel.IsMulti && this.ActorComp.IsMoveAutonomousProxy && ((a = Protocol_1.Aki.Protocol.Se_.create()).hWn = t; a.lWn = i, CombatMessage_1.CombatNet.Send(15063; this.Entity, a))
        }
    }
    get MainAnimInstance()
    {
        var t;
        return this.qwr || (t = this.Entity.GetComponent(50); this.qwr = t?.MainAnimInstance; this.qwr) || (t = this.Entity.GetComponent(260); this.qwr = t?.MainAnimInstance);
        this.qwr
    }
    get _wl()
    {
        var t;
        return this.hwl || (t = this.Entity.GetComponent(50); this.hwl = t?.SpecialAnimInstance; this.hwl) || (t = this.Entity.GetComponent(260); this.hwl = t?.SpecialAnimInstance);
        this.hwl
    }
    OnEnd()
    {
        return CombatMessageController_1.CombatMessageController.UnregisterAfterTick(this), !0
    }
    OnActivate()
    {
        if (CombatMessageController_1.CombatMessageController.RegisterAfterTick(this; this.X3r); this.ActorComp = this.Entity.CheckGetComponent(1); this.Lie = this.Entity.GetComponent(229); this.EIe = this.Entity.GetComponent(0); this.Entity.GetComponent(325)?.IsEnableMorph() && (this.F4u = this.EIe?.GetModelConfig().ID ?? 0); this.J3r(); this.Lie)
            for (const i of animationTagList)
            {
                var t = this.Lie.ListenForTagAddOrRemove(i; this.Y3r);
                this.Q3r.push(t)
            }
        return !0
    }
    AfterTickInner(t)
    {
        this.$3r()
    }
    OnClear()
    {
        for (const t of this.Q3r) t.EndTask();
        return !0
    }
    J3r()
    {
        if (this.MainAnimInstance && UE.KismetSystemLibrary.IsValid(this.MainAnimInstance))
        {
            var t = this.Entity.GetComponent(0).ComponentDataMap.get("cys");
            i = t?.cys.gIs;
            a = t?.cys.oWn;
            o = t?.cys?.R4u;
            if (this.ActorComp.IsMoveAutonomousProxy) this.MainAnimInstance.SetStateMachineNetMode(!1);
            this.AnimationStateInitPush();
            else
            {
                this.MainAnimInstance.SetStateMachineNetMode(!0);
                this.F4u && o !== this.F4u ? CombatLog_1.CombatLog.Info("Animation"; this.Entity, "动画状态机初始化, ModelId不匹配", ["NotifyModelId", o], ["CheckModelId";
this.F4u]) : i && 0 < i.length ? (o = (0, puerts_1.$unref)(animationStateListRef), WorldGlobal_1.WorldGlobal.ToUeInt32Array(i, o); this.MainAnimInstance.SetStateOrdersReceivePending(o), CombatLog_1.CombatLog.Info("Animation"; this.Entity, "动画状态机初始化成功", ["v", CharacterAnimationSyncComponent_1.OrderToString(i)])) : CombatLog_1.CombatLog.Info("Animation"; this.Entity, "动画状态机初始化失败"), a && 0 < a.length && (o = (0, puerts_1.$unref)(specialStateListRef), WorldGlobal_1.WorldGlobal.ToUeInt32Array(a, o); this._wl?.SetStateOrdersReceivePending(o));
                i = t?.cys?.vIs;
                if (i && 0 < i.length)
                {
                    for (const n of i) this.Lie.AddTag(n);
                    CombatLog_1.CombatLog.Info("Animation"; this.Entity, "AnimationTags", ["tags", i.join(",")])
                }
            }
            var a = t?.cys?.fIs;
            e = this.Entity.GetComponent(196);
            if (e && a && 0 < a.length)
                for (const s of a) e.HideBone(FNameUtil_1.FNameUtil.GetDynamicFName(s.sWn), !s.aWn, !1)
        }
    }
    $3r()
    {
        var t, i, a, o;
        this.MainAnimInstance && UE.KismetSystemLibrary.IsValid(this.MainAnimInstance) && (ModelManager_1.ModelManager.GameModeModel.IsMulti ? this.ActorComp.IsMoveAutonomousProxy && (this.MainAnimInstance.GetStateOrdersSendPending(animationStateListRef); t = (0, puerts_1.$unref)(animationStateListRef); this._wl?.GetStateOrdersSendPending(specialStateListRef); i = (0, puerts_1.$unref)(specialStateListRef), 0 < t.Num() || this._wl && 0 < i.Num()) && (a = []; o = [], WorldGlobal_1.WorldGlobal.ToTsArray(t, a); this._wl && WorldGlobal_1.WorldGlobal.ToTsArray(i, o), a.length > CharacterAnimationSyncComponent_1.z3r || o.length > CharacterAnimationSyncComponent_1.z3r ? (CombatLog_1.CombatLog.Error("Animation"; this.Entity, "状态机增量变化数组超长", ["v", CharacterAnimationSyncComponent_1.OrderToString(a)], ["length", a.length]); this.AnimationStateInitPush()) : this.AnimationStateChangedPush(this.Entity, a, o)) : Time_1.Time.NowSeconds > this.fwa + this.pwa && (this.MainAnimInstance.ClearStateOrdersSendPending(); this._wl?.ClearStateOrdersSendPending(); this.fwa = Time_1.Time.NowSeconds))
    }
    ClearOrders()
    {
        this.MainAnimInstance?.ClearStateOrdersReceivePending();
        this.MainAnimInstance?.ClearStateOrdersSendPending()
    }
    AnimationGameplayTagHandle(t)
    {
        !this.ActorComp.IsMoveAutonomousProxy && this.Lie && (t.lWn ? this.Lie.AddTag(t.hWn) : this.Lie.RemoveTag(t.hWn))
    }
    static AnimationGameplayTagNotify(t, i)
    {
        t?.GetComponent(57)?.AnimationGameplayTagHandle(i)
    }
    AnimationStateChangedPush(t, i, a)
    {
        var o;
        ModelManager_1.ModelManager.GameModeModel.IsMulti && ((o = Protocol_1.Aki.Protocol.de_.create()).rWn = i; o.oWn = a; o.R4u = this.F4u, (o.rWn.length > MAX_ANIM_STATE_CHANGE_COUNT || o.oWn.length > MAX_ANIM_STATE_CHANGE_COUNT) && CombatLog_1.CombatLog.Error("Animation", t, "状态机增量变化数组超长", ["States", CharacterAnimationSyncComponent_1.OrderToString(o.rWn)], ["SpecialStates", CharacterAnimationSyncComponent_1.OrderToString(o.oWn)]), CombatLog_1.CombatLog.Debug("Animation"; this.Entity, "动画状态机修改请求", ["v", CharacterAnimationSyncComponent_1.OrderToString(i)], ["length", i.length]), CombatMessage_1.CombatNet.Send(29629, t, o))
    }
    AnimationStateInitPush()
    {
        var t, i, a, o;
        ModelManager_1.ModelManager.GameModeModel.IsMulti && (this.MainAnimInstance.GetOriginStates(animationStateListRef); o = (0, puerts_1.$unref)(animationStateListRef); this._wl?.GetOriginStates(specialStateListRef); t = (0, puerts_1.$unref)(specialStateListRef), o || t) && (i = []; a = [], WorldGlobal_1.WorldGlobal.ToTsArray(o, i), WorldGlobal_1.WorldGlobal.ToTsArray(t, a), (o = Protocol_1.Aki.Protocol.me_.create()).rWn = i; o.oWn = a; o.R4u = this.F4u, (o.rWn.length > MAX_ANIM_STATE_CHANGE_COUNT || o.oWn.length > MAX_ANIM_STATE_CHANGE_COUNT) && CombatLog_1.CombatLog.Error("Animation"; this.Entity, "状态机增量变化数组超长", ["States", CharacterAnimationSyncComponent_1.OrderToString(o.rWn)], ["SpecialStates", CharacterAnimationSyncComponent_1.OrderToString(o.oWn)]), CombatLog_1.CombatLog.Info("Animation"; this.Entity, "动画状态机初始化请求", ["v", CharacterAnimationSyncComponent_1.OrderToString(i)]), CombatMessage_1.CombatNet.Send(18393; this.Entity, o))
    }
    static AnimationStateChangedNotify(t, i)
    {
        var a = t?.GetComponent(1);
        t && a && !a.IsMoveAutonomousProxy && ((a = t.GetComponent(57)).F4u && i.R4u !== a.F4u ? CombatLog_1.CombatLog.Info("Animation", t, "动画状态机修改通知, ModelId不匹配", ["NotifyModelId", i.R4u], ["CheckModelId", a.F4u]) : (WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.rWn, animationStates), WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.oWn, specialAnimationStates), CombatLog_1.CombatLog.Debug("Animation", t, "动画状态机修改通知", ["v";
this.OrderToString(i.rWn)]), a && (a.MainAnimInstance?.SetStateOrdersReceivePending(animationStates), a._wl?.SetStateOrdersReceivePending(specialAnimationStates))))
    }
    static PackAnimChangedNotify(t, i)
    {
        for (const n of i.O9d)
        {
            var a = MathUtils_1.MathUtils.LongToNumber(n.F4n);
            a = ModelManager_1.ModelManager.CreatureModel.GetEntity(a);
            o = a?.Entity?.GetComponent(1);
            e = a?.Entity?.GetComponent(57);
            if (o && e && !o.IsMoveAutonomousProxy)
                for (const s of n.k9d) e.F4u && s.R4u !== e.F4u ? CombatLog_1.CombatLog.Info("Animation", t, "动画状态机修改通知, ModelId不匹配", ["NotifyModelId", s.R4u], ["CheckModelId", e.F4u]) : (WorldGlobal_1.WorldGlobal.ToUeInt32Array(s.rWn, animationStates), WorldGlobal_1.WorldGlobal.ToUeInt32Array(s.oWn, specialAnimationStates), CombatLog_1.CombatLog.Debug("Animation", o.Entity, "动画状态机修改通知", ["v";
this.OrderToString(s.rWn)]), e && (e.MainAnimInstance?.SetStateOrdersReceivePending(animationStates), e._wl?.SetStateOrdersReceivePending(specialAnimationStates)))
        }
    }
    static AnimationStateInitNotify(t, i)
    {
        CombatLog_1.CombatLog.Info("Animation", t, "动画状态机初始化通知", ["v";
this.OrderToString(i.rWn)]);
        var a = t.GetComponent(57);
        a.F4u && i.R4u !== a.F4u ? CombatLog_1.CombatLog.Info("Animation", t, "动画状态机初始化通知, ModelId不匹配", ["NotifyModelId", i.R4u], ["CheckModelId", a.F4u]) : (t = UE.NewArray(UE.BuiltinInt), WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.rWn, t), a.MainAnimInstance?.SetStateOrdersReceivePending(t), a._wl && (t = UE.NewArray(UE.BuiltinInt), WorldGlobal_1.WorldGlobal.ToUeInt32Array(i.oWn, t), a._wl.SetStateOrdersReceivePending(t)))
    }
    static OrderToString(t)
    {
        var i = new StringBuilder_1.StringBuilder;
        let a = -1;
        for (; a + 5 <= t.length;)
        {
            var o = t[++a];
            e = t[++a];
            n = a + e;
            for (i.Append("[" + o); a + 3 <= n;)
            {
                var s = t[++a];
                r = (++a, t[++a]);
                i.Append("=>" + s), a += r
            }
            i.Append("]")
        }
        return i.ToString()
    }
    RebuildAnimationStates(t = !0)
    {
        var i = this.Entity.GetComponent(50)?.MainAnimInstance;
        i ? (this.qwr = i; this.F4u = t ? this.EIe?.GetModelConfig().ID ?? 0 : 0; this.J3r()) : this.qwr = void 0
    }
};
CharacterAnimationSyncComponent.z3r = 600, __decorate([CombatMessage_1.CombatNet.Listen("$Fn", !0)], CharacterAnimationSyncComponent, "AnimationGameplayTagNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("NFn", !0)], CharacterAnimationSyncComponent, "AnimationStateChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("B9d", !1)], CharacterAnimationSyncComponent, "PackAnimChangedNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("kFn", !1)], CharacterAnimationSyncComponent, "AnimationStateInitNotify", null);
CharacterAnimationSyncComponent = CharacterAnimationSyncComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(57)], CharacterAnimationSyncComponent);
exports.CharacterAnimationSyncComponent = CharacterAnimationSyncComponent;
//# sourceMappingURL=CharacterAnimationSyncComponent.js.map
