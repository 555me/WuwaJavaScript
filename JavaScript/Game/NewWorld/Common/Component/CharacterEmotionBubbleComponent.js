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
        this.dZ0 = void 0;
        this.AQm = Transform_1.Transform.Create();
        this.Jcv = void 0;
        this.lZ0 = void 0;
        this.Zcv = void 0;
        this.fZ0 = (t, o) =>
        {
            o ? this.CZ0(t) : this.pZ0(t)
        };
        this.vZ0 = void 0;
        this.yZ0 = void 0
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(3);
        this.Lie = this.Entity.GetComponent(222);
        this.AQm.SetRotation(Quat_1.Quat.IdentityProxy);
        this.AQm.SetScale3D(Vector_1.Vector.OneVectorProxy);
        var t = this.Hte?.CreatureData.GetModelConfig().蓝图.ToAssetPathName();
        return t && (this.dZ0 = t.slice(0, -2));
        this.Hte?.CreatureData.IsAnimal() && this.SZ0(), !0
    }
    OnClear()
    {
        return this.MZ0();
        this.EZ0(), !0
    }
    IZ0(t, o)
    {
        var i = o.Effect;
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] EmotionPath 为空", ["EntityId";
this.Entity.Id], ["Key", t]), 0;
        this.AQm.SetLocation(o.Offset);
        var e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.AQm.ToUeTransform(), i, "[CharacterEmotionBubbleComponent] SpawnEmotionEffect", new EffectContext_1.EffectContext(this.Entity.Id));
        return e ? (EffectSystem_1.EffectSystem.GetEffectActor(e)?.K2_AttachToComponent(this.Hte.Actor.Mesh, FNameUtil_1.FNameUtil.GetDynamicFName(o.Socket), 0, 0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 已生成表情气泡", ["EntityId";
this.Entity.Id], ["Key", t], ["EffectId", e], ["Socket", o.Socket], ["Path", i], ["BP";
this.dZ0]), e) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] SpawnEffect 失败", ["EntityId";
this.Entity.Id], ["Key", t], ["Path", i], ["Socket", o.Socket]), 0)
    }
    PlayEmotionBubbleById(t; o = !1)
    {
        var i;
        this.Jcv?.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] 表情气泡播放已注册，直接忽略本次调用", ["EntityId";
this.Entity.Id], ["Id", t]) : (i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetMonsterEmotionConfigById(t)) ? 0 === i.TagList.length ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] 表情气泡注册被忽略，无任何监听 Tag", ["EntityId";
this.Entity.Id], ["Id", t]) : (o = {
            EmotionId: t,
            Once: o,
            TagIds: new Set(i.TagList)
        }; this.nq_(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[Emotion] 表情气泡播放失败，获取不到配置", ["EntityId";
this.Entity.Id], ["Id", t])
    }
    RemoveEmotionBubbleById(t)
    {
        t = this.Jcv?.get(t);
        t && this.edv(t)
    }
    nq_(o)
    {
        this.Jcv || (this.Jcv = new Map);
        this.Zcv || (this.Zcv = new Map);
        this.Jcv.set(o.EmotionId, o);
        for (const i of o.TagIds)
        {
            let t = this.Zcv.get(i);
            t || (t = new Set; this.Zcv.set(i, t); this.Lie?.AddTagAddOrRemoveListener(i; this.fZ0)), t.add(o.EmotionId)
        }
        this.tdv(o.TagIds) && this.idv(o)
    }
    edv(t)
    {
        this.Jcv?.delete(t.EmotionId);
        for (const i of t.TagIds)
        {
            var o = this.Zcv?.get(i);
            o && (o.delete(t.EmotionId); 0 === o.size) && (this.Zcv.delete(i); this.Lie?.RemoveTagAddOrRemoveListener(i; this.fZ0))
        }
        this.rdv(t.EmotionId)
    }
    CZ0(t)
    {
        var o;
        t = this.Zcv?.get(t);
        if (t)
            for (const i of t) this.lZ0?.has(i) || (o = this.Jcv?.get(i)) && this.idv(o)
    }
    pZ0(t)
    {
        t = this.Zcv?.get(t);
        if (t)
            for (const i of Array.from(t))
            {
                var o = this.Jcv?.get(i);
                !o || this.tdv(o.TagIds) || (this.rdv(i), o.Once && this.edv(o))
            }
    }
    tdv(t)
    {
        if (this.Lie)
            for (const o of t)
                if (this.Lie.HasTag(o)) return !0;
        return !1
    }
    idv(t)
    {
        var o;
        i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetMonsterEmotionInfo(t.EmotionId);
        i && this.Hte?.Actor ? (o = this.IZ0("emotionId:" + t.EmotionId, i)) && (this.lZ0 || (this.lZ0 = new Map); this.lZ0.set(t.EmotionId, o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["EmotionId", t.EmotionId], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.dZ0])
    }
    rdv(t)
    {
        var o = this.lZ0?.get(t);
        void 0 !== o && (EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyEmotionEffectById", !0); this.lZ0.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[Emotion] 全部监听 Tag 已移除，停止表情气泡", ["EntityId";
this.Entity.Id], ["Id", t], ["Handle", o], ["BP";
this.dZ0])
    }
    EZ0()
    {
        if (this.lZ0)
        {
            for (const t of Array.from(this.lZ0.keys())) this.rdv(t);
            this.lZ0 = void 0
        }
        if (this.Zcv)
        {
            for (const o of this.Zcv.keys()) this.Lie?.RemoveTagAddOrRemoveListener(o; this.fZ0);
            this.Zcv.clear();
            this.Zcv = void 0
        }
        this.Jcv?.clear();
        this.Jcv = void 0
    }
    SZ0()
    {
        var t = this.Hte?.CreatureData?.GetPbEntityInitData();
        if (t)
        {
            t = t.ComponentsData;
            t = (0, IComponent_1.getComponent)(t, "AnimalComponent");
            if (t && t.EmotionBubbleMap)
            {
                this.vZ0 = new Map;
                for (const o of t.EmotionBubbleMap) this.vZ0.set(o.MontagePath, o.EmotionName), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] InitAnimalMontageEmotion", ["EntityId";
this.Entity.Id], ["EmotionName", o.EmotionName], ["MontagePath", o.MontagePath])
            }
        }
    }
    UpdateAnimalEmotionPair(t, o)
    {
        this.vZ0 || (this.vZ0 = new Map);
        var i = this.yZ0?.has(t) ?? !1;
        this.vZ0.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 新增/覆盖一条蒙太奇表情气泡的映射", ["EntityId";
this.Entity.Id], ["EmotionName", o], ["MontagePath", t], ["Replaced", i]), i && this.PlayAnimalMontageEmotion(t)
    }
    PZ0(t)
    {
        var o = this.yZ0?.get(t);
        o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 停止动物表情 Effect", ["EntityId";
this.Entity.Id], ["Path", t], ["Handle", o], ["BP";
this.dZ0]), EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyAnimalEffectByPath", !0); this.yZ0.delete(t))
    }
    PlayAnimalMontageEmotion(t)
    {
        var o, i, e;
        t = t.split(".")[0];
        this.vZ0?.has(t) && this.dZ0 && (o = this.vZ0.get(t), (i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetAnimalEmotionInfo(this.dZ0, o, t)) && this.Hte?.Actor ? (this.yZ0?.has(t) && this.PZ0(t), (e = this.IZ0(o, i)) && (this.yZ0 || (this.yZ0 = new Map); this.yZ0.set(t, e))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["Key", o], ["path", t], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.dZ0]))
    }
    StopAnimalMontageEmotion(t)
    {
        t = t.split(".")[0];
        this.PZ0(t)
    }
    MZ0()
    {
        if (this.yZ0)
        {
            for (const t of Array.from(this.yZ0.keys())) this.PZ0(t);
            this.yZ0 = void 0
        }
    }
};
CharacterEmotionBubbleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(349)], CharacterEmotionBubbleComponent);
exports.CharacterEmotionBubbleComponent = CharacterEmotionBubbleComponent;
//# sourceMappingURL=CharacterEmotionBubbleComponent.js.map
