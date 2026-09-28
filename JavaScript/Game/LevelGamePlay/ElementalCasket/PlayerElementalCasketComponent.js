"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    h = arguments.length;
    n = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (n = (h < 3 ? r(n) : 3 < h ? r(e, i, n) : r(e, i)) || n);
    return 3 < h && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCasketComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
LevelEntityAbilityContainer_1 = require("../../LevelEntityAbility/LevelEntityAbilityContainer");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
ElementalCasketDefine_1 = require("./ElementalCasketDefine");
ElementalFieldVolume_1 = require("./ElementalField/ElementalFieldVolume");
PlayerElementalCasketConfig_1 = require("./PlayerElementalCasketConfig");
playerElementalFieldAbilities = [0, 1, 2, 4, 6];
playerElementalCoreAbilities = [7, 8, 9, 10, 11, 12, 13];
waterFieldReactions = [0, 2];
woodFieldReactions = [3, 2];
defaultFieldReactions = [2];
class ElementalCoreRequest
{
    constructor(t, e, i, s, r)
    {
        this.Location = t;
        this.Rotation = e;
        this.Foundation = i;
        this.OverridePath = s;
        this.ElementalType = r
    }
}
let PlayerElementalCasketComponent = class PlayerElementalCasketComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.XSy = void 0;
        this.Config = new PlayerElementalCasketConfig_1.PlayerElementalCasketConfig;
        this.mTS = !1;
        this.VcS = !1;
        this.FieldElementType = void 0;
        this.ymy = void 0;
        this.FieldShapeComp = void 0;
        this.DetectableShapeComp = void 0;
        this.eNy = void 0;
        this.d3y = !1;
        this.m3y = void 0;
        this.IVy = void 0;
        this.nTS = void 0;
        this.ElementalCoreHandleId = 0;
        this.ZwM = 0;
        this.ElementalCoreVisible = !1;
        this.SES = void 0;
        this.MatchWell = void 0;
        this.PendingMismatch = !1;
        this.eRM = !1;
        this.tz_ = void 0;
        this.E_M = !1;
        this.gTS = !1;
        this.IsBlockElemental = !1;
        this.HcS = () =>
        {
            0 !== this.ElementalCoreState && (this.ElementalCoreVisible = !0; this.d3y ? this.SES && this.Bhi(this.SES) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心加载结束"); this.d3y = !0; this.M3y()))
        };
        this.jcS = () =>
        {
            this.ElementalCoreVisible = !1
        };
        this.ddu = t =>
        {
            t = t.PlotLevel;
            this.gTS = "LevelA" === t || "LevelB" === t || "LevelC" === t;
            this.$cS()
        };
        this.hWe = t =>
        {
            this.gTS = !1;
            this.$cS()
        };
        this.Zpe = t =>
        {
            this.$cS()
        };
        this.t$s = (t, e, i, s) =>
        {
            t && this.$cS()
        };
        this.xie = () =>
        {
            this.iz_();
            this.$cS()
        };
        this.WcS = (t, e) =>
        {
            this.$cS()
        }
    }
    get FieldOpened()
    {
        return this.VcS
    }
    set FieldOpened(t)
    {
        this.IsBlockElemental && t || (this.VcS = t)
    }
    get ElementalCoreState()
    {
        return this.ZwM
    }
    set ElementalCoreState(t)
    {
        this.ZwM = t;
        this.eRM && !this.tRM() && (this.eRM = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心延迟隐藏兑现", ["state", t]); this.XcS(!1))
    }
    get pmy()
    {
        return this.XSy || (this.XSy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity));
        this.XSy
    }
    OnInitData(t)
    {
        return this.Entity.GetComponent(0).GetPlayerId() === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && this.RefreshPlayerFieldType(), !0
    }
    OnPostActivate()
    {
        this.Entity.GetComponent(0).GetPlayerId() === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (this.TryRefreshElementalCorePassively(); this.Smy(); this.IoS(); this.g3y(); this.eNy = {
            GetElementalType: () => this.FieldElementType,
            IsEnabled: () => this.FieldOpened,
            GetVolume: () =>
            {
                var t = (0, ElementalFieldVolume_1.createElementalFieldVolumeFromShapeComp)(this.FieldShapeComp);
                if (t) return t;
                t = this.Config.FieldRadius;
                if (!(t <= 0))
                {
                    var e = this.Entity.GetComponent(3)?.ActorLocationProxy;
                    if (e) return new ElementalFieldVolume_1.SphereVolume(e.X, e.Y, e.Z, t)
                }
            }
        }, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.RegisterProvider(this.Entity.Id; this.eNy))
    }
    OnTick(t)
    {
        this.XSy?.Tick(t)
    }
    OnAfterTick(t)
    {
        this.XSy?.AfterTick(t)
    }
    OnEnd()
    {
        return this.eNy && (ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.UnregisterProvider(this.Entity.Id); this.eNy = void 0);
        this.DestroyElementalCore();
        this.QcS();
        this.XSy?.Destroy();
        this.XSy = void 0;
        this.FieldOpened = !1;
        this.Mmy(), !0
    }
    Mmy()
    {
        this.FieldShapeComp?.IsValid() && this.ymy?.K2_DestroyComponent(this.FieldShapeComp);
        this.FieldShapeComp = void 0;
        this.DetectableShapeComp?.IsValid() && this.ymy?.K2_DestroyComponent(this.DetectableShapeComp);
        this.DetectableShapeComp = void 0;
        this.ymy?.IsValid() && ActorSystem_1.ActorSystem.Put("PlayerElementalCasketComponent.OnEnd"; this.ymy);
        this.ymy = void 0
    }
    RefreshPlayerFieldType()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerFieldElementalType;
        void 0 === t ? this.Z_S() : this.euS(t)
    }
    euS(t)
    {
        this.FieldElementType = t;
        this.Config.EnsureLoaded(() =>
        {
            this.Smy()
        })
    }
    IoS()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && 0 !== t.PlayerElementalFieldBlockHolders.size && this.pmy.AddAbilities([5])
    }
    Smy()
    {
        !this.mTS && void 0 !== this.FieldElementType && this.Config.Loaded && this.Entity.IsInit && (this.mTS = !0; this.pmy.AddAbilities(playerElementalFieldAbilities); this.gTS = ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot(); this.KcS(); this.$cS())
    }
    Z_S()
    {
        void 0 !== this.FieldElementType && (this.FieldElementType = void 0; this.mTS = !1; this.FieldOpened = !1; this.XSy?.RemoveAbilities(playerElementalFieldAbilities); this.QcS(); this.IsBlockElemental = !1; this.gTS = !1)
    }
    CreateShape()
    {
        var t = this.Emy();
        if (t) return t.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)
    }
    Emy()
    {
        return this.ymy?.IsValid() || (this.ymy = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble); this.ymy?.SetActorHiddenInGame(!0));
        this.ymy
    }
    AddAbilities(t)
    {
        this.pmy.AddAbilities(t)
    }
    RemoveAbilities(t)
    {
        this.pmy.RemoveAbilities(t)
    }
    GetCurrentFieldReactions()
    {
        switch (this.FieldElementType)
        {
            case "关卡.Common.匣子元素.水":
                return waterFieldReactions;
            case "关卡.Common.匣子元素.木":
                return woodFieldReactions;
            default:
                return defaultFieldReactions
        }
    }
    IsCoreBusy()
    {
        return 1 === this.ElementalCoreState || 3 === this.ElementalCoreState || 4 === this.ElementalCoreState || 6 === this.ElementalCoreState
    }
    IsCoreDrawing()
    {
        return 1 === this.ElementalCoreState
    }
    tRM()
    {
        return 4 === this.ZwM || 5 === this.ZwM || 6 === this.ZwM
    }
    RefreshElementalCore(t)
    {
        var e, i;
        s = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        s && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s.FoundationPbDataId); i = this.y3y(e)) && ((i = i.GetCoreTransform()) ? (this.ElementalCoreState = t; this.nTS = {
            Location: Vector_1.Vector.Create(i.GetLocation()),
            Rotation: Rotator_1.Rotator.Create(i.Rotator()),
            Foundation: e,
            OverridePath: s.CoreResourcePath,
            ElementalType: s.ElementalType
        }; 1 === t && this.y3y(e)?.SetAnimating(!0); this.Config.EnsureLoaded(() =>
        {
            this.g3y()
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "底座交互物位置获取失败", ["底座", e.CreatureDataId]))
    }
    TryRefreshElementalCorePassively()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        if (t)
        {
            this.vKy();
            const i = t.FoundationPbDataId;
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
            e?.IsInit ? this.sTS(e, t.CoreResourcePath) : this.IVy = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("ElementalCasketPassiveHold", i; t =>
            {
                this.IVy = void 0;
                var e = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
                t && e ? (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i); this.sTS(t, e.CoreResourcePath)) : this.ResetElementalCore()
            }, void 0, !1)
        }
        else this.ResetElementalCore()
    }
    sTS(t, e)
    {
        var i = this.nTS;
        i && t.Id === i.Foundation.Id && e === i.OverridePath || (this.DestroyElementalCore(); this.RefreshElementalCore(2))
    }
    vKy()
    {
        this.IVy && (this.IVy.Cancel(); this.IVy = void 0)
    }
    ResetElementalCore()
    {
        var t, e;
        0 === this.ElementalCoreState ? this.vKy() : (this.IsBlockElemental || (t = this.GetElementalCoreActor()?.D_GetTransform(); e = (e = this.nTS?.ElementalType) ? this.Config.CoreConfig?.ResetCoreEffectMap.get(e) : void 0, t && e && EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, e, "SpawnResetElementalCoreEffect", new EffectContext_1.EffectContext(this.Entity.Id))); this.DestroyElementalCore())
    }
    OnDrawAnimationFinished()
    {
        this.bVy();
        this.BackToHolding()
    }
    bVy()
    {
        1 === this.ElementalCoreState ? this.y3y(this.nTS?.Foundation)?.SetAnimating(!1) : 3 === this.ElementalCoreState && this.y3y(this.m3y)?.SetAnimating(!1)
    }
    ReturnElementalCore(t)
    {
        this.m3y = t;
        this.ElementalCoreState = 3;
        this.y3y(t)?.SetAnimating(!0)
    }
    GetCoreFoundationEntityHandle()
    {
        return this.nTS?.Foundation
    }
    GetLandedFoundationCoreTransform()
    {
        return this.y3y(this.m3y)?.GetCoreTransform()
    }
    DestroyElementalCore()
    {
        this.vKy();
        this.bVy();
        this.m3y = void 0;
        this.MatchWell = void 0;
        this.PendingMismatch = !1;
        this.pmy.RemoveAbilities(playerElementalCoreAbilities), 0 < this.ElementalCoreHandleId && (SceneInteractionManager_1.SceneInteractionManager.Get().DestroySceneInteraction(this.ElementalCoreHandleId); this.ElementalCoreHandleId = 0);
        this.d3y = !1;
        this.ElementalCoreVisible = !1;
        this.nTS = void 0;
        this.ElementalCoreState = 0
    }
    y3y(t)
    {
        return t?.IsInit ? t.Entity.GetComponent(389) : void 0
    }
    GetElementalCoreActor()
    {
        return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(this.ElementalCoreHandleId)
    }
    g3y()
    {
        var t, e;
        0 !== this.ElementalCoreState && this.Entity.IsInit && this.nTS && (this.d3y ? this.M3y() : 0 < this.ElementalCoreHandleId || (e = (t = this.nTS).OverridePath; e = StringUtils_1.StringUtils.IsBlank(e) ? this.Config.CoreConfig?.ResourcePath ?? "" : e, StringUtils_1.StringUtils.IsBlank(e)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心加载开始"); this.ElementalCoreHandleId = SceneInteractionManager_1.SceneInteractionManager.Get().CreateSceneInteractionLevel(e, 0, t.Location.ToUeVector(), t.Rotation.ToUeRotator(); this.HcS, !0)))
    }
    M3y()
    {
        this.nTS && (this.IsBlockElemental && this.XcS(!1); this.y3y(this.nTS.Foundation)?.RefreshCoreVisual(); this.pmy.AddAbilities(playerElementalCoreAbilities); this.SES) && this.Bhi(this.SES)
    }
    XcS(t)
    {
        this.ElementalCoreHandleId <= 0 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心显隐更新", ["visible", t]), t ? SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(this.ElementalCoreHandleId, !0, !1; this.HcS) : SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(this.ElementalCoreHandleId, !1, !1; this.jcS))
    }
    OnEnterMatchWell(t)
    {
        this.SES = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t);
        this.MatchWell?.Id === t && (this.PendingMismatch = !1);
        this.Bhi(this.SES)
    }
    OnLeaveMatchWell(t)
    {
        this.SES?.Id === t && (this.SES = void 0);
        this.MatchWell?.Id === t && (5 === this.ElementalCoreState ? this.ElementalCoreState = 6 : 4 === this.ElementalCoreState && (this.PendingMismatch = !0))
    }
    Bhi(t)
    {
        var e;
        this.IsBlockElemental || !this.ElementalCoreVisible || 2 !== this.ElementalCoreState && 1 !== this.ElementalCoreState || (e = t?.Entity?.GetComponent(388); this.GetElementalCoreActor()?.IsValid() && e?.GetCoreBindActor()?.IsValid() && (this.bVy(); this.MatchWell = t; this.ElementalCoreState = 4))
    }
    BackToHolding()
    {
        this.ElementalCoreState = 2;
        this.SES && this.Bhi(this.SES)
    }
    KcS()
    {
        this.E_M || (this.E_M = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.iz_())
    }
    QcS()
    {
        this.E_M && (this.E_M = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.nz_())
    }
    iz_()
    {
        this.nz_();
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(225);
        if (t)
        {
            this.tz_ || (this.tz_ = []);
            for (const s of ElementalCasketDefine_1.blockElementalTagList)
            {
                var e = t.ListenForTagAddOrRemove(s; this.WcS);
                e && this.tz_.push(e)
            }
            for (const r of ElementalCasketDefine_1.inFightAllowElementalTagList)
            {
                var i = t.ListenForTagAddOrRemove(r; this.WcS);
                i && this.tz_.push(i)
            }
        }
    }
    nz_()
    {
        if (this.tz_)
        {
            for (const t of this.tz_) t.EndTask();
            this.tz_.length = 0
        }
    }
    $cS()
    {
        var t = this.YcS();
        if (t !== this.IsBlockElemental)
        {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子能力屏蔽", ["isBlock", t]); this.IsBlockElemental = t) return this.FieldOpened = !1;
            this.tRM() ? void(this.eRM = !0) : void this.XcS(!1);
            this.eRM ? this.eRM = !1 : this.XcS(!0)
        }
    }
    YcS()
    {
        var t;
        return !!this.gTS || (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(225), !(!ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight || t?.HasAnyTag(ElementalCasketDefine_1.inFightAllowElementalTagList))) || !!t?.HasAnyTag(ElementalCasketDefine_1.blockElementalTagList) || (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(); 2 === ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(t)?.GetCurrentGroup()?.GetLivingState())
    }
    GetCoreWhooshAudio()
    {
        var t = this.nTS?.ElementalType;
        if (void 0 !== t) return this.Config.CoreConfig?.CoreAudioMap?.get(t)?.WhooshEventName
    }
    GetCoreLoopAudio()
    {
        var t = this.nTS?.ElementalType;
        if (void 0 !== t) return this.Config.CoreConfig?.CoreAudioMap?.get(t)?.LoopEventName
    }
};
PlayerElementalCasketComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(381)], PlayerElementalCasketComponent);
exports.PlayerElementalCasketComponent = PlayerElementalCasketComponent;
//# sourceMappingURL=PlayerElementalCasketComponent.js.map
