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
        this.Gtv = void 0;
        this.AQm = Transform_1.Transform.Create();
        this.QCv = void 0;
        this.Dtv = void 0;
        this.XCv = void 0;
        this.Ftv = (t, o) =>
        {
            o ? this.Ntv(t) : this.Vtv(t)
        };
        this.Htv = void 0;
        this.jtv = void 0
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(3);
        this.Lie = this.Entity.GetComponent(229);
        this.AQm.SetRotation(Quat_1.Quat.IdentityProxy);
        this.AQm.SetScale3D(Vector_1.Vector.OneVectorProxy);
        var t = this.Hte?.CreatureData.GetModelConfig().蓝图.ToAssetPathName();
        return t && (this.Gtv = t.slice(0, -2));
        this.Hte?.CreatureData.IsAnimal() && this.$tv(), !0
    }
    OnClear()
    {
        return this.Wtv();
        this.Ktv(), !0
    }
    Qtv(t, o)
    {
        var i = o.Effect;
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] EmotionPath 为空", ["EntityId";
this.Entity.Id], ["Key", t]), 0;
        this.AQm.SetLocation(o.Offset);
        var e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.AQm.ToUeTransform(), i, "[CharacterEmotionBubbleComponent] SpawnEmotionEffect", new EffectContext_1.EffectContext(this.Entity.Id));
        return e ? (EffectSystem_1.EffectSystem.GetEffectActor(e)?.K2_AttachToComponent(this.Hte.Actor.Mesh, FNameUtil_1.FNameUtil.GetDynamicFName(o.Socket), 0, 0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 已生成表情气泡", ["EntityId";
this.Entity.Id], ["Key", t], ["EffectId", e], ["Socket", o.Socket], ["Path", i], ["BP";
this.Gtv]), e) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] SpawnEffect 失败", ["EntityId";
this.Entity.Id], ["Key", t], ["Path", i], ["Socket", o.Socket]), 0)
    }
    PlayEmotionBubbleById(t; o = !1)
    {
        var i;
        this.QCv?.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] 表情气泡播放已注册，直接忽略本次调用", ["EntityId";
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
        t = this.QCv?.get(t);
        t && this.YCv(t)
    }
    nq_(o)
    {
        this.QCv || (this.QCv = new Map);
        this.XCv || (this.XCv = new Map);
        this.QCv.set(o.EmotionId, o);
        for (const i of o.TagIds)
        {
            let t = this.XCv.get(i);
            t || (t = new Set; this.XCv.set(i, t); this.Lie?.AddTagAddOrRemoveListener(i; this.Ftv)), t.add(o.EmotionId)
        }
        this.zCv(o.TagIds) && this.JCv(o)
    }
    YCv(t)
    {
        this.QCv?.delete(t.EmotionId);
        for (const i of t.TagIds)
        {
            var o = this.XCv?.get(i);
            o && (o.delete(t.EmotionId); 0 === o.size) && (this.XCv.delete(i); this.Lie?.RemoveTagAddOrRemoveListener(i; this.Ftv))
        }
        this.ZCv(t.EmotionId)
    }
    Ntv(t)
    {
        var o;
        t = this.XCv?.get(t);
        if (t)
            for (const i of t) this.Dtv?.has(i) || (o = this.QCv?.get(i)) && this.JCv(o)
    }
    Vtv(t)
    {
        t = this.XCv?.get(t);
        if (t)
            for (const i of Array.from(t))
            {
                var o = this.QCv?.get(i);
                !o || this.zCv(o.TagIds) || (this.ZCv(i), o.Once && this.YCv(o))
            }
    }
    zCv(t)
    {
        if (this.Lie)
            for (const o of t)
                if (this.Lie.HasTag(o)) return !0;
        return !1
    }
    JCv(t)
    {
        var o;
        i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetMonsterEmotionInfo(t.EmotionId);
        i && this.Hte?.Actor ? (o = this.Qtv("emotionId:" + t.EmotionId, i)) && (this.Dtv || (this.Dtv = new Map); this.Dtv.set(t.EmotionId, o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["EmotionId", t.EmotionId], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.Gtv])
    }
    ZCv(t)
    {
        var o = this.Dtv?.get(t);
        void 0 !== o && (EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyEmotionEffectById", !0); this.Dtv.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[Emotion] 全部监听 Tag 已移除，停止表情气泡", ["EntityId";
this.Entity.Id], ["Id", t], ["Handle", o], ["BP";
this.Gtv])
    }
    Ktv()
    {
        if (this.Dtv)
        {
            for (const t of Array.from(this.Dtv.keys())) this.ZCv(t);
            this.Dtv = void 0
        }
        if (this.XCv)
        {
            for (const o of this.XCv.keys()) this.Lie?.RemoveTagAddOrRemoveListener(o; this.Ftv);
            this.XCv.clear();
            this.XCv = void 0
        }
        this.QCv?.clear();
        this.QCv = void 0
    }
    $tv()
    {
        var t = this.Hte?.CreatureData?.GetPbEntityInitData();
        if (t)
        {
            t = t.ComponentsData;
            t = (0, IComponent_1.getComponent)(t, "AnimalComponent");
            if (t && t.EmotionBubbleMap)
            {
                this.Htv = new Map;
                for (const o of t.EmotionBubbleMap) this.Htv.set(o.MontagePath, o.EmotionName), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] InitAnimalMontageEmotion", ["EntityId";
this.Entity.Id], ["EmotionName", o.EmotionName], ["MontagePath", o.MontagePath])
            }
        }
    }
    UpdateAnimalEmotionPair(t, o)
    {
        this.Htv || (this.Htv = new Map);
        var i = this.jtv?.has(t) ?? !1;
        this.Htv.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 新增/覆盖一条蒙太奇表情气泡的映射", ["EntityId";
this.Entity.Id], ["EmotionName", o], ["MontagePath", t], ["Replaced", i]), i && this.PlayAnimalMontageEmotion(t)
    }
    eiv(t)
    {
        var o = this.jtv?.get(t);
        o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[Emotion] 停止动物表情 Effect", ["EntityId";
this.Entity.Id], ["Path", t], ["Handle", o], ["BP";
this.Gtv]), EffectSystem_1.EffectSystem.StopEffectById(o, "[CharacterEmotionBubbleComponent] DestroyAnimalEffectByPath", !0); this.jtv.delete(t))
    }
    PlayAnimalMontageEmotion(t)
    {
        var o, i, e;
        t = t.split(".")[0];
        this.Htv?.has(t) && this.Gtv && (o = this.Htv.get(t), (i = ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController.GetAnimalEmotionInfo(this.Gtv, o, t)) && this.Hte?.Actor ? (this.jtv?.has(t) && this.eiv(t), (e = this.Qtv(o, i)) && (this.jtv || (this.jtv = new Map); this.jtv.set(t, e))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[Emotion] info/ActorComp 缺失", ["EntityId";
this.Entity.Id], ["Key", o], ["path", t], ["HasInfo", !!i], ["HasActorComp", !!this.Hte], ["BP";
this.Gtv]))
    }
    StopAnimalMontageEmotion(t)
    {
        t = t.split(".")[0];
        this.eiv(t)
    }
    Wtv()
    {
        if (this.jtv)
        {
            for (const t of Array.from(this.jtv.keys())) this.eiv(t);
            this.jtv = void 0
        }
    }
};
CharacterEmotionBubbleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(357)], CharacterEmotionBubbleComponent);
exports.CharacterEmotionBubbleComponent = CharacterEmotionBubbleComponent;
//# sourceMappingURL=CharacterEmotionBubbleComponent.js.map
