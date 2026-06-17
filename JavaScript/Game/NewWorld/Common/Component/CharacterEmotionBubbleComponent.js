"use strict";
var __decorate = this && this.__decorate || function (t, i, e, o) {
    var a, r = arguments.length,
        s = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, i, e, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (s = (r < 3 ? a(s) : 3 < r ? a(i, e, s) : a(i, e)) ||
            s);
    return 3 < r && s && Object.defineProperty(i, e, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterEmotionBubbleComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder");
let CharacterEmotionBubbleComponent = class CharacterEmotionBubbleComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Hte = void 0, this.Lie = void 0, this.wJ0 = void 0, this.AQm = Transform_1
            .Transform.Create(), this.bJ0 = void 0, this.PJ0 = void 0, this.AJ0 = (t, i) => {
                i ? this.UJ0(t) : this.DJ0(t)
            }, this.xJ0 = void 0, this.BJ0 = void 0
    }
    OnStart() {
        this.Hte = this.Entity.GetComponent(3), this.Lie = this.Entity.GetComponent(221), this.AQm.SetRotation(
            Quat_1.Quat.IdentityProxy), this.AQm.SetScale3D(Vector_1.Vector.OneVectorProxy);
        var t = this.Hte?.CreatureData.GetModelConfig()
            .蓝图.ToAssetPathName();
        return t && (this.wJ0 = t.substr(0, t.length - 2)), this.Hte?.CreatureData.IsAnimal() && this.kJ0(), !0
    }
    OnClear() {
        return this.GJ0(), this.qJ0(), !0
    }
    OJ0(t, i) {
        var e = i.Effect;
        if (!e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] EmotionPath 为空", [
            "EntityId", this.Entity.Id
        ], ["Key", t]), 0;
        this.AQm.SetLocation(i.Offset);
        var o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.AQm.ToUeTransform(),
            e, "[CharacterEmotionBubbleComponent] SpawnEmotionEffect", new EffectContext_1.EffectContext(
                this.Entity.Id));
        return o ? (EffectSystem_1.EffectSystem.GetEffectActor(o)
            ?.K2_AttachToComponent(this.Hte.Actor.Mesh, FNameUtil_1.FNameUtil.GetDynamicFName(i.Socket), 0,
                0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] 已生成表情气泡", [
                "EntityId", this.Entity.Id
            ], ["Key", t], ["EffectId", o], ["Socket", i.Socket], ["Path", e], ["BP", this.wJ0]), o) : (
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] SpawnEffect 失败", [
                "EntityId", this.Entity.Id
            ], ["Key", t], ["Path", e], ["Socket", i.Socket]), 0)
    }
    PlayEmotionBubbleWithTag(t, i) {
        var e = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(i)
            ?.TagId;
        e ? this.AddEmotionBubbleTagListener(t, e, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Character",
            42, "[Emotion] 表情气泡播放失败，获取不到TagId", ["EntityId", this.Entity.Id], ["Key", t], ["tag", i])
    }
    AddEmotionBubbleTagListener(t, i, e = !1) {
        var o = this.FJ0(i);
        this.bJ0 || (this.bJ0 = new Map), this.bJ0.get(o)
            ?.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                "[Emotion] 表情气泡播放已注册，直接忽略本次调用", ["EntityId", this.Entity.Id], ["Key", t], ["tag",
                    GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i)
                ]) : (this.bJ0.has(o) || (this.bJ0.set(o, new Map), this.Lie?.AddTagAddOrRemoveListener(o, this
                    .AJ0)), this.bJ0.get(o)
                .set(t, e), this.Lie?.HasTag(o) && this.NJ0(t, o))
    }
    RemoveEmotionBubbleTagListenerOnlyKey(t, i) {
        this.bJ0?.get(i)
            ?.has(t) && (this.bJ0.get(i)
                .delete(t), this.VJ0(t, i), 0 === this.bJ0.get(i)
                .size) && this.HJ0(i)
    }
    HJ0(t) {
        this.bJ0?.has(t) && (this.bJ0.delete(t), this.jJ0(t), this.Lie?.RemoveTagAddOrRemoveListener(t, this
            .AJ0))
    }
    FJ0(t) {
        var i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetEcologyStateTagMapping(
            t);
        return i || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
            "[Emotion] tagId 异常，获取不到对应的监听TagID", ["tag", GameplayTagUtils_1.GameplayTagUtils
                .GetNameByTagId(t)
            ]), t)
    }
    UJ0(t) {
        var i = this.bJ0?.get(t);
        if (i) {
            var e, o = this.PJ0?.get(t);
            for ([e] of i) o?.has(e) || this.NJ0(e, t)
        }
    }
    DJ0(t) {
        this.PJ0?.has(t) && this.jJ0(t);
        var i, e, o = this.bJ0?.get(t);
        if (o) {
            for ([i, e] of Array.from(o)) e && o.delete(i);
            0 === o.size && this.HJ0(t)
        }
    }
    NJ0(t, i) {
        var e, o;
        i ? this.wJ0 ? (e = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController
                .GetMonsterEmotionInfo(this.wJ0, t, i)) && this.Hte?.Actor ? (this.PJ0 || (this.PJ0 = new Map),
                this.PJ0.has(i) || this.PJ0.set(i, new Map), this.PJ0.get(i)
                ?.has(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                    "[Emotion] 表情气泡播放冲突，当前这个Tag对应的这个表情正在播放中", ["EntityId", this.Entity.Id], ["Key", t], ["tag",
                        GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i)
                    ], ["EffectId", this.PJ0.get(i)
                        ?.get(t)
                    ]) : (o = this.OJ0(t, e)) && (this.PJ0.get(i)
                    .set(t, o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42,
                    "[Emotion] 已生成表情气泡，关联Tag", ["EntityId", this.Entity.Id], ["Key", t], ["EffectId", o], [
                        "tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i)
                    ])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                "[Emotion] info/ActorComp 缺失", ["EntityId", this.Entity.Id], ["Key", t], ["tag",
                    GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i)
                ], ["HasInfo", !!e], ["HasActorComp", !!this.Hte], ["BP", this.wJ0]) : Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("Character", 42, "[Emotion] BlueprintPath 缺失", ["EntityId", this.Entity.Id], ["Key",
                t
            ], ["BlueprintPath", this.wJ0]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                "[Emotion] tagId 异常", ["EntityId", this.Entity.Id], ["Key", t])
    }
    VJ0(t, i) {
        var e;
        this.PJ0?.get(i)
            ?.has(t) && (e = this.PJ0.get(i)
                .get(t), EffectSystem_1.EffectSystem.StopEffectById(e,
                    "[CharacterEmotionBubbleComponent] DestroyEmotionEffectByTag", !0), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] Tag 移除，已停止对应表情气泡", ["EntityId", this
                    .Entity.Id
                ], ["Emotion", t], ["Handle", e], ["Tag", GameplayTagUtils_1.GameplayTagUtils
                    .GetNameByTagId(i)
                ], ["BP", this.wJ0]), this.PJ0.get(i)
                .delete(t))
    }
    jJ0(t) {
        if (this.PJ0?.has(t)) {
            var i = this.PJ0.get(t);
            for (const e of Array.from(i.keys())) this.VJ0(e, t);
            this.PJ0.delete(t)
        }
    }
    qJ0() {
        if (this.PJ0) {
            for (const t of Array.from(this.PJ0.keys())) this.jJ0(t);
            this.PJ0 = void 0
        }
        if (this.bJ0) {
            for (const i of this.bJ0) this.Lie?.RemoveTagAddOrRemoveListener(i[0], this.AJ0);
            this.bJ0.clear(), this.bJ0 = void 0
        }
    }
    kJ0() {
        var t = (this.Hte?.CreatureData?.GetPbEntityInitData())
            .ComponentsData,
            t = (0, IComponent_1.getComponent)(t, "AnimalComponent");
        if (t && t.EmotionBubbleMap) {
            this.xJ0 = new Map;
            for (const i of t.EmotionBubbleMap) this.xJ0.set(i.MontagePath, i.EmotionName), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitAnimalMontageEmotion", [
                    "EntityId", this.Entity.Id
                ], ["EmotionName", i.EmotionName], ["MontagePath", i.MontagePath])
        }
    }
    UpdateAnimalEmotionPair(t, i) {
        this.xJ0 || (this.xJ0 = new Map);
        var e = this.BJ0?.has(t) ?? !1;
        e && this.$J0(t), this.xJ0.set(t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
            "[Emotion] 新增/覆盖一条蒙太奇表情气泡的映射", ["EntityId", this.Entity.Id], ["EmotionName", i], ["MontagePath",
                t
            ], ["Replaced", e]), e && this.PlayAnimalMontageEmotion(t)
    }
    $J0(t) {
        var i = this.BJ0?.get(t);
        i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] 蒙太奇表情映射被覆盖，已停止旧 Effect", [
            "EntityId", this.Entity.Id
        ], ["Path", t], ["Handle", i], ["BP", this.wJ0]), EffectSystem_1.EffectSystem.StopEffectById(i,
            "[CharacterEmotionBubbleComponent] DestroyAnimalEffectByPath", !0), this.BJ0.delete(t))
    }
    PlayAnimalMontageEmotion(t) {
        var i, e, o, t = t.split(".")[0];
        this.xJ0?.has(t) && this.wJ0 && (i = this.xJ0.get(t), (e = ControllerHolder_1.ControllerHolder
                .CharacterEmotionBubbleController.GetAnimalEmotionInfo(this.wJ0, i, t)) && this.Hte?.Actor ?
            (this.BJ0?.has(t) && this.$J0(t), (o = this.OJ0(i, e)) && (this.BJ0 || (this.BJ0 = new Map),
                this.BJ0.set(t, o))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                "[Emotion] info/ActorComp 缺失", ["EntityId", this.Entity.Id], ["Key", i], ["path", t], [
                    "HasInfo", !!e
                ], ["HasActorComp", !!this.Hte], ["BP", this.wJ0]))
    }
    StopAnimalMontageEmotion(t) {
        t = t.split(".")[0];
        this.$J0(t)
    }
    GJ0() {
        if (this.BJ0) {
            for (const t of this.BJ0.values()) EffectSystem_1.EffectSystem.StopEffectById(t,
                "[CharacterEmotionBubbleComponent] ClearAnimalEmotionOnClear", !0);
            this.BJ0.clear(), this.BJ0 = void 0
        }
    }
};
CharacterEmotionBubbleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(347)],
    CharacterEmotionBubbleComponent), exports.CharacterEmotionBubbleComponent = CharacterEmotionBubbleComponent;
//# sourceMappingURL=CharacterEmotionBubbleComponent.js.map
