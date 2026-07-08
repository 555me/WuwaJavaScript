"use strict";
var __decorate = this && this.__decorate || function (t, o, i, e)
{
    var r;
    s = arguments.length;
    n = s < 3 ? o : null === e ? e = Object.getOwnPropertyDescriptor(o, i) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, o, i, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(o, i, n) : r(o, i)) || n);
    return 3 < s && n && Object.defineProperty(o, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterEmotionBubbleComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EffectContext_1 = require("../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
let CharacterEmotionBubbleComponent = class CharacterEmotionBubbleComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hte = void 0;
        this.Lie = void 0;
        this.wJ0 = void 0;
        this.AQm = Transform_1.Transform.Create();
        this.Plv = void 0;
        this.IJ0 = void 0;
        this.Alv = void 0;
        this.AJ0 = (t, o) =>
        {
            o ? this.UJ0(t) : this.DJ0(t)
        };
        this.xJ0 = void 0;
        this.BJ0 = void 0
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(3);
        this.Lie = this.Entity.GetComponent(222);
        this.AQm.SetRotation(Quat_1.Quat.IdentityProxy);
        this.AQm.SetScale3D(Vector_1.Vector.OneVectorProxy);
        var t = this.Hte?.CreatureData.GetModelConfig().蓝图.ToAssetPathName();
        return t && (this.wJ0 = t.slice(0, -2));
        this.Hte?.CreatureData.IsAnimal() && this.kJ0(), !0
    }
    OnClear()
    {
        return this.GJ0();
        this.qJ0(), !0
    }
    OJ0(t, o)
    {
        var i = o.Effect;
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] EmotionPath 为空", ["EntityId";
this.Entity.Id], ["Key", t]), 0;
        this.AQm.SetLocation(o.Offset);
        var e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.AQm.ToUeTransform(), i, "[CharacterEmotionBubbleComponent] SpawnEmotionEffect", new EffectContext_1.EffectContext(this.Entity.Id));
        return e ? (EffectSystem_1.EffectSystem.GetEffectActor(e)?.K2_AttachToComponent(this.Hte.Actor.Mesh, FNameUtil_1.FNameUtil.GetDynamicFName(o.Socket), 0, 0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] 已生成表情气泡", ["EntityId";
this.Entity.Id], ["Key", t], ["EffectId", e], ["Socket", o.Socket], ["Path", i], ["BP";
this.wJ0]), e) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] SpawnEffect 失败", ["EntityId";
this.Entity.Id], ["Key", t], ["Path", i], ["Socket", o.Socket]), 0)
    }
    PlayEmotionBubbleById(t; o = !1)
    {
        var i;
        this.Plv?.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] 表情气泡播放已注册，直接忽略本次调用", ["EntityId";
this.Entity.Id], ["Id", t]) : (i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetMonsterEmotionConfigById(t)) ? 0 === i.TagList.length ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] 表情气泡注册被忽略，无任何监听 Tag", ["EntityId";
this.Entity.Id], ["Id", t]) : (o = {
            EmotionId: t,
            Once: o,
            TagIds: new Set(i.TagList)
        }; this.nq_(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42, "[Emotion] 表情气泡播放失败，获取不到配置", ["EntityId";
this.Entity.Id], ["Id", t])
    }
    RemoveEmotionBubbleById(t)
    {
        t = this.Plv?.get(t);
        t && this.Ulv(t)
    }
    nq_(o)
    {
        this.Plv || (this.Plv = new Map);
        this.Alv || (this.Alv = new Map);
        this.Plv.set(o.EmotionId, o);
        for (const i of o.TagIds)
        {
            let t = this.Alv.get(i);
            t || (t = new Set; this.Alv.set(i, t); this.Lie?.AddTagAddOrRemoveListener(i; this.AJ0)), t.add(o.EmotionId)
        }
        this.Dlv(o.TagIds) && this.xlv(o)
    }
    Ulv(t)
    {
        this.Plv?.delete(t.EmotionId);
        for (const i of t.TagIds)
        {
            var o = this.Alv?.get(i);
            o && (o.delete(t.EmotionId); 0 === o.size) && (this.Alv.delete(i); this.Lie?.RemoveTagAddOrRemoveListener(i; this.AJ0))
        }
        this.Blv(t.EmotionId)
    }
    UJ0(t)
    {
        var o;
        t = this.Alv?.get(t);
        if (t)
            for (const i of t) this.IJ0?.has(i) || (o = this.Plv?.get(i)) && this.xlv(o)
    }
    DJ0(t)
    {
        t = this.Alv?.get(t);
        if (t)
            for (const i of Array.from(t))
            {
                var o = this.Plv?.get(i);
                !o || this.Dlv(o.TagIds) || (this.Blv(i), o.Once && this.Ulv(o))
            }
    }
    Dlv(t)
    {
        if (this.Lie)
            for (const o of t)
                if (this.Lie.HasTag(o)) return !0;
        return !1
    }
    xlv(t)
    {
        var o;
        i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetMonsterEmotionInfo(t.EmotionId);
        i && this.Hte?.Actor ? (o = this.OJ0("emotionId:" + t.EmotionId, i)) && (this.IJ0 || (this.IJ0 = new Map); this.IJ0.set(t.EmotionId, o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["EmotionId", t.EmotionId], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.wJ0])
    }
    Blv(t)
    {
        var o = this.IJ0?.get(t);
        void 0 !== o && (EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyEmotionEffectById", !0); this.IJ0.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42, "[Emotion] 全部监听 Tag 已移除，停止表情气泡", ["EntityId";
this.Entity.Id], ["Id", t], ["Handle", o], ["BP";
this.wJ0])
    }
    qJ0()
    {
        if (this.IJ0)
        {
            for (const t of Array.from(this.IJ0.keys())) this.Blv(t);
            this.IJ0 = void 0
        }
        if (this.Alv)
        {
            for (const o of this.Alv.keys()) this.Lie?.RemoveTagAddOrRemoveListener(o; this.AJ0);
            this.Alv.clear();
            this.Alv = void 0
        }
        this.Plv?.clear();
        this.Plv = void 0
    }
    kJ0()
    {
        var t = this.Hte?.CreatureData?.GetPbEntityInitData();
        if (t)
        {
            t = t.ComponentsData;
            t = (0, IComponent_1.getComponent)(t, "AnimalComponent");
            if (t && t.EmotionBubbleMap)
            {
                this.xJ0 = new Map;
                for (const o of t.EmotionBubbleMap) this.xJ0.set(o.MontagePath, o.EmotionName), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitAnimalMontageEmotion", ["EntityId";
this.Entity.Id], ["EmotionName", o.EmotionName], ["MontagePath", o.MontagePath])
            }
        }
    }
    UpdateAnimalEmotionPair(t, o)
    {
        this.xJ0 || (this.xJ0 = new Map);
        var i = this.BJ0?.has(t) ?? !1;
        this.xJ0.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] 新增/覆盖一条蒙太奇表情气泡的映射", ["EntityId";
this.Entity.Id], ["EmotionName", o], ["MontagePath", t], ["Replaced", i]), i && this.PlayAnimalMontageEmotion(t)
    }
    $J0(t)
    {
        var o = this.BJ0?.get(t);
        o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] 停止动物表情 Effect", ["EntityId";
this.Entity.Id], ["Path", t], ["Handle", o], ["BP";
this.wJ0]), EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyAnimalEffectByPath", !0); this.BJ0.delete(t))
    }
    PlayAnimalMontageEmotion(t)
    {
        var o, i, e;
        t = t.split(".")[0];
        this.xJ0?.has(t) && this.wJ0 && (o = this.xJ0.get(t), (i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetAnimalEmotionInfo(this.wJ0, o, t)) && this.Hte?.Actor ? (this.BJ0?.has(t) && this.$J0(t), (e = this.OJ0(o, i)) && (this.BJ0 || (this.BJ0 = new Map); this.BJ0.set(t, e))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["Key", o], ["path", t], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.wJ0]))
    }
    StopAnimalMontageEmotion(t)
    {
        t = t.split(".")[0];
        this.$J0(t)
    }
    GJ0()
    {
        if (this.BJ0)
        {
            for (const t of Array.from(this.BJ0.keys())) this.$J0(t);
            this.BJ0 = void 0
        }
    }
};
CharacterEmotionBubbleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(349)], CharacterEmotionBubbleComponent);
exports.CharacterEmotionBubbleComponent = CharacterEmotionBubbleComponent;
//# sourceMappingURL=CharacterEmotionBubbleComponent.js.map
