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
        this.E8S = void 0;
        this.Lo = void 0;
        this.I8S = !1;
        this.T8S = void 0;
        this.dQu = void 0;
        this.R8S = void 0;
        this.Rnn = () =>
        {
            var t = this.Hte.ActorLocation;
            let e = this.Hte.ActorRotation;
            this.Lo?.RelativeTransform && (t.Set(t.X + (this.Lo.RelativeTransform.X ?? 0), t.Y + (this.Lo.RelativeTransform.Y ?? 0), t.Z + (this.Lo.RelativeTransform.Z ?? 0)); e = e.Add(this.Lo.RelativeTransform.Pitch ?? 0; this.Lo.RelativeTransform.A ?? 0; this.Lo.RelativeTransform.Roll ?? 0));
            t = new UE.TransformDouble(e.Quaternion(), t, new UE.VectorDouble(1, 1, 1));
            this.E8S = ActorSystem_1.ActorSystem.Spawn(UE.BP_SceneUiAnchor_C.StaticClass(), t; this.Hte.Owner);
            this.E8S?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] BP_SceneUiAnchor加载失败", ["PbDataId";
this.EIe?.GetPbDataId()]);
            this.E8S.bLockFaceCamera = !1;
            this.R8S && this.mBe.StateTagId === this.R8S && this.L8S()
        };
        this.oFe = t =>
        {
            this.E8S && this.R8S && (this.mBe.StateTagId === this.R8S ? this.L8S() : this.w8S())
        }
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemTextComponent_1)[0];
        return t ? (this.Lo = t; this.T8S = UE.NewMap(UE.BuiltinString, UE.BuiltinString); this.b8S(); this.Lo?.DisplayState && (this.R8S = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.Lo.DisplayState)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[SceneItemTextComponent] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(226);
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
        return this.E8S && (this.I8S && this.E8S.CloseUi(), ActorSystem_1.ActorSystem.Put("SceneItemTextComponent 组件销毁"; this.E8S));
        this.I8S = !1, !(this.E8S = void 0)
    }
    L8S()
    {
        this.E8S && !this.I8S && this.dQu && this.T8S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 94, "[SceneItemTextComponent] 显示文本", ["PbDataId";
this.EIe?.GetPbDataId()]); this.I8S = !0; this.E8S.OpenWithMap(this.dQu; this.T8S), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneTextOpen; this.EIe.GetPbDataId()))
    }
    w8S()
    {
        this.E8S && this.I8S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 94, "[SceneItemTextComponent] 隐藏文本", ["PbDataId";
this.EIe?.GetPbDataId()]); this.I8S = !1; this.E8S.CloseUi(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneTextClose; this.EIe.GetPbDataId()))
    }
    b8S()
    {
        var t;
        this.Lo && this.T8S && "SubtitleWithVoice" === (t = this.Lo.TextConfig).Type && this.P8S(t)
    }
    P8S(t)
    {
        this.T8S.Empty();
        this.T8S.Add("FlowGuid", t.Content.FlowGuid ?? "");
        this.T8S.Add("FlowId", t.Content.FlowId?.toString() ?? "");
        this.T8S.Add("StateId", t.Content.StateId?.toString() ?? "");
        this.T8S.Add("FlowListName", t.Content.FlowListName ?? "");
        this.T8S.Add("FontSize", t.FontSize?.toString() ?? "");
        this.T8S.Add("BoxWidth", t.BoxWidth?.toString() ?? "");
        this.T8S.Add("BoxHeight", t.BoxHeight?.toString() ?? ""), void 0 !== t.Duration && this.T8S.Add("Duration", t.Duration.toString()), void 0 !== t.AutoHide && this.T8S.Add("AutoHide", t.AutoHide.toString());
        this.T8S.Add("FadeInEffect", t.FadeInEffect?.toString() ?? "");
        this.T8S.Add("FadeOutEffect", t.FadeOutEffect?.toString() ?? "");
        this.T8S.Add("OwnerId"; this.EIe?.GetPbDataId().toString() ?? "");
        this.dQu = "PianoSceneUiView"
    }
    StopTextVoice()
    {
        this.I8S && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose)
    }
    HotFixConfig(e)
    {
        if (this.Lo = e; this.b8S(); this.E8S)
        {
            e = this.Hte.ActorLocation;
            let t = this.Hte.ActorRotation;
            this.Lo?.RelativeTransform && (e.Set(e.X + (this.Lo.RelativeTransform.X ?? 0), e.Y + (this.Lo.RelativeTransform.Y ?? 0), e.Z + (this.Lo.RelativeTransform.Z ?? 0)); t = t.Add(this.Lo.RelativeTransform.Pitch ?? 0; this.Lo.RelativeTransform.A ?? 0; this.Lo.RelativeTransform.Roll ?? 0));
            e = new UE.TransformDouble(t.Quaternion(), e, new UE.VectorDouble(1, 1, 1));
            this.E8S.D_K2_SetActorTransform(e, !1, void 0, !0);
            this.E8S.DestroyUi();
            this.dQu && this.E8S.OpenWithMap(this.dQu; this.T8S)
        }
    }
};
SceneItemTextComponent = SceneItemTextComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(399)], SceneItemTextComponent);
exports.SceneItemTextComponent = SceneItemTextComponent;
//# sourceMappingURL=SceneItemTextComponent.js.map
