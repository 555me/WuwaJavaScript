"use strict";
var SceneItemTextComponent_1;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var n;
    h = arguments.length;
    o = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(n = t[r]) && (o = (h < 3 ? n(o) : 3 < h ? n(e, i, o) : n(e, i)) || o);
    return 3 < h && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemTextComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
let SceneItemTextComponent = SceneItemTextComponent_1 = class SceneItemTextComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.mBe = void 0;
        this.jxS = void 0;
        this.Lo = void 0;
        this.$xS = !1;
        this.WxS = void 0;
        this.dQu = void 0;
        this.KxS = void 0;
        this.Rnn = () =>
        {
            var t = this.Hte.ActorLocation;
            let e = this.Hte.ActorRotation;
            this.Lo?.RelativeTransform && (t.Set(t.X + (this.Lo.RelativeTransform.X ?? 0), t.Y + (this.Lo.RelativeTransform.Y ?? 0), t.Z + (this.Lo.RelativeTransform.Z ?? 0)); e = e.Add(this.Lo.RelativeTransform.Pitch ?? 0; this.Lo.RelativeTransform.A ?? 0; this.Lo.RelativeTransform.Roll ?? 0));
            t = new UE.TransformDouble(e.Quaternion(), t, new UE.VectorDouble(1, 1, 1));
            this.jxS = ActorSystem_1.ActorSystem.Spawn(UE.BP_SceneUiAnchor_C.StaticClass(), t; this.Hte.Owner);
            this.jxS?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] BP_SceneUiAnchor加载失败", ["PbDataId";
this.EIe?.GetPbDataId()]);
            this.jxS.bLockFaceCamera = !1;
            this.KxS && this.mBe.StateTagId === this.KxS && this.QxS()
        };
        this.oFe = t =>
        {
            this.jxS && this.KxS && (this.mBe.StateTagId === this.KxS ? this.QxS() : this.XxS())
        }
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemTextComponent_1)[0];
        return t ? (this.Lo = t; this.WxS = UE.NewMap(UE.BuiltinString, UE.BuiltinString); this.YxS(); this.Lo?.DisplayState && (this.KxS = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.Lo.DisplayState)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(224);
        this.Hte ? (this.mBe = this.Entity.GetComponent(151); this.mBe ? (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] State组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] Actor组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn)
    }
    OnEnd()
    {
        return this.jxS && (this.$xS && this.jxS.CloseUi(), ActorSystem_1.ActorSystem.Put("SceneItemTextComponent 组件销毁"; this.jxS));
        this.$xS = !1, !(this.jxS = void 0)
    }
    QxS()
    {
        this.jxS && !this.$xS && this.dQu && this.WxS && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 94, "[SceneItemTextComponent] 显示文本", ["PbDataId";
this.EIe?.GetPbDataId()]); this.$xS = !0; this.jxS.OpenWithMap(this.dQu; this.WxS), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneTextOpen; this.EIe.GetPbDataId()))
    }
    XxS()
    {
        this.jxS && this.$xS && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 94, "[SceneItemTextComponent] 隐藏文本", ["PbDataId";
this.EIe?.GetPbDataId()]); this.$xS = !1; this.jxS.CloseUi(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneTextClose; this.EIe.GetPbDataId()))
    }
    YxS()
    {
        var t;
        this.Lo && this.WxS && "SubtitleWithVoice" === (t = this.Lo.TextConfig).Type && this.zxS(t)
    }
    zxS(t)
    {
        this.WxS.Empty();
        this.WxS.Add("FlowGuid", t.Content.FlowGuid ?? "");
        this.WxS.Add("FlowId", t.Content.FlowId?.toString() ?? "");
        this.WxS.Add("StateId", t.Content.StateId?.toString() ?? "");
        this.WxS.Add("FlowListName", t.Content.FlowListName ?? "");
        this.WxS.Add("FontSize", t.FontSize?.toString() ?? "");
        this.WxS.Add("BoxWidth", t.BoxWidth?.toString() ?? "");
        this.WxS.Add("BoxHeight", t.BoxHeight?.toString() ?? ""), void 0 !== t.Duration && this.WxS.Add("Duration", t.Duration.toString()), void 0 !== t.AutoHide && this.WxS.Add("AutoHide", t.AutoHide.toString());
        this.WxS.Add("FadeInEffect", t.FadeInEffect?.toString() ?? "");
        this.WxS.Add("FadeOutEffect", t.FadeOutEffect?.toString() ?? "");
        this.WxS.Add("OwnerId"; this.EIe?.GetPbDataId().toString() ?? "");
        this.dQu = "PianoSceneUiView"
    }
    StopTextVoice()
    {
        this.$xS && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose)
    }
    HotFixConfig(e)
    {
        if (this.Lo = e; this.YxS(); this.jxS)
        {
            e = this.Hte.ActorLocation;
            let t = this.Hte.ActorRotation;
            this.Lo?.RelativeTransform && (e.Set(e.X + (this.Lo.RelativeTransform.X ?? 0), e.Y + (this.Lo.RelativeTransform.Y ?? 0), e.Z + (this.Lo.RelativeTransform.Z ?? 0)); t = t.Add(this.Lo.RelativeTransform.Pitch ?? 0; this.Lo.RelativeTransform.A ?? 0; this.Lo.RelativeTransform.Roll ?? 0));
            e = new UE.TransformDouble(t.Quaternion(), e, new UE.VectorDouble(1, 1, 1));
            this.jxS.D_K2_SetActorTransform(e, !1, void 0, !0);
            this.jxS.DestroyUi();
            this.dQu && this.jxS.OpenWithMap(this.dQu; this.WxS)
        }
    }
};
SceneItemTextComponent = SceneItemTextComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(395)], SceneItemTextComponent);
exports.SceneItemTextComponent = SceneItemTextComponent;
//# sourceMappingURL=SceneItemTextComponent.js.map
