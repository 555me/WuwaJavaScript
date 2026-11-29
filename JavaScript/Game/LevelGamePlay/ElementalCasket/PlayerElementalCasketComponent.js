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
        this.pwy = void 0;
        this.Config = new PlayerElementalCasketConfig_1.PlayerElementalCasketConfig;
        this.wWS = !1;
        this.KPS = !1;
        this.FieldElementType = void 0;
        this.mCy = void 0;
        this.FieldShapeComp = void 0;
        this.DetectableShapeComp = void 0;
        this.H9y = void 0;
        this.pjy = !1;
        this.vjy = void 0;
        this.zWy = void 0;
        this.j$S = void 0;
        this.ElementalCoreHandleId = 0;
        this.tuE = 0;
        this.ElementalCoreVisible = !1;
        this.rHS = void 0;
        this.MatchWell = void 0;
        this.PendingMismatch = !1;
        this.iuE = !1;
        this.tz_ = void 0;
        this.I8M = !1;
        this.bWS = !1;
        this.IsBlockElemental = !1;
        this.QPS = () =>
        {
            0 !== this.ElementalCoreState && (this.ElementalCoreVisible = !0; this.pjy ? this.rHS && this.Bhi(this.rHS) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心加载结束"); this.pjy = !0; this.wjy()))
        };
        this.XPS = () =>
        {
            this.ElementalCoreVisible = !1
        };
        this.ddu = t =>
        {
            t = t.PlotLevel;
            this.bWS = "LevelA" === t || "LevelB" === t || "LevelC" === t;
            this.YPS()
        };
        this.hWe = t =>
        {
            this.bWS = !1;
            this.YPS()
        };
        this.Zpe = t =>
        {
            this.YPS()
        };
        this.t$s = (t, e, i, s) =>
        {
            t && this.YPS()
        };
        this.xie = () =>
        {
            this.iz_();
            this.YPS()
        };
        this.zPS = (t, e) =>
        {
            this.YPS()
        }
    }
    get FieldOpened()
    {
        return this.KPS
    }
    set FieldOpened(t)
    {
        this.IsBlockElemental && t || (this.KPS = t)
    }
    get ElementalCoreState()
    {
        return this.tuE
    }
    set ElementalCoreState(t)
    {
        this.tuE = t;
        this.iuE && !this.ruE() && (this.iuE = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心延迟隐藏兑现", ["state", t]); this.eDS(!1))
    }
    get cCy()
    {
        return this.pwy || (this.pwy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity));
        this.pwy
    }
    OnInitData(t)
    {
        return this.Entity.GetComponent(0).GetPlayerId() === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && this.RefreshPlayerFieldType(), !0
    }
    OnPostActivate()
    {
        this.Entity.GetComponent(0).GetPlayerId() === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (this.TryRefreshElementalCorePassively(); this.gCy(); this.D0S(); this.yjy(); this.H9y = {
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
        }, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.RegisterProvider(this.Entity.Id; this.H9y))
    }
    OnTick(t)
    {
        this.pwy?.Tick(t)
    }
    OnAfterTick(t)
    {
        this.pwy?.AfterTick(t)
    }
    OnEnd()
    {
        return this.H9y && (ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.UnregisterProvider(this.Entity.Id); this.H9y = void 0);
        this.DestroyElementalCore();
        this.ZPS();
        this.pwy?.Destroy();
        this.pwy = void 0;
        this.FieldOpened = !1;
        this.fCy(), !0
    }
    fCy()
    {
        this.FieldShapeComp?.IsValid() && this.mCy?.K2_DestroyComponent(this.FieldShapeComp);
        this.FieldShapeComp = void 0;
        this.DetectableShapeComp?.IsValid() && this.mCy?.K2_DestroyComponent(this.DetectableShapeComp);
        this.DetectableShapeComp = void 0;
        this.mCy?.IsValid() && ActorSystem_1.ActorSystem.Put("PlayerElementalCasketComponent.OnEnd"; this.mCy);
        this.mCy = void 0
    }
    RefreshPlayerFieldType()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerFieldElementalType;
        void 0 === t ? this.cLS() : this.dLS(t)
    }
    dLS(t)
    {
        this.FieldElementType = t;
        this.Config.EnsureLoaded(() =>
        {
            this.gCy()
        })
    }
    D0S()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && 0 !== t.PlayerElementalFieldBlockHolders.size && this.cCy.AddAbilities([5])
    }
    gCy()
    {
        !this.wWS && void 0 !== this.FieldElementType && this.Config.Loaded && this.Entity.IsInit && (this.wWS = !0; this.cCy.AddAbilities(playerElementalFieldAbilities); this.bWS = ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot(); this.JPS(); this.YPS())
    }
    cLS()
    {
        void 0 !== this.FieldElementType && (this.FieldElementType = void 0; this.wWS = !1; this.FieldOpened = !1; this.pwy?.RemoveAbilities(playerElementalFieldAbilities); this.ZPS(); this.IsBlockElemental = !1; this.bWS = !1)
    }
    CreateShape()
    {
        var t = this.CCy();
        if (t) return t.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)
    }
    CCy()
    {
        return this.mCy?.IsValid() || (this.mCy = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble); this.mCy?.SetActorHiddenInGame(!0));
        this.mCy
    }
    AddAbilities(t)
    {
        this.cCy.AddAbilities(t)
    }
    RemoveAbilities(t)
    {
        this.cCy.RemoveAbilities(t)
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
    ruE()
    {
        return 4 === this.tuE || 5 === this.tuE || 6 === this.tuE
    }
    RefreshElementalCore(t)
    {
        var e, i;
        s = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        s && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s.FoundationPbDataId); i = this.Tjy(e)) && ((i = i.GetCoreTransform()) ? (this.ElementalCoreState = t; this.j$S = {
            Location: Vector_1.Vector.Create(i.GetLocation()),
            Rotation: Rotator_1.Rotator.Create(i.Rotator()),
            Foundation: e,
            OverridePath: s.CoreResourcePath,
            ElementalType: s.ElementalType
        }; 1 === t && this.Tjy(e)?.SetAnimating(!0); this.Config.EnsureLoaded(() =>
        {
            this.yjy()
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "底座交互物位置获取失败", ["底座", e.CreatureDataId]))
    }
    TryRefreshElementalCorePassively()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        if (t)
        {
            this.zsS();
            const i = t.FoundationPbDataId;
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
            e?.IsInit ? this.$$S(e, t.CoreResourcePath) : this.zWy = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("ElementalCasketPassiveHold", i; t =>
            {
                this.zWy = void 0;
                var e = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
                t && e ? (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i); this.$$S(t, e.CoreResourcePath)) : this.ResetElementalCore()
            }, void 0, !1)
        }
        else this.ResetElementalCore()
    }
    $$S(t, e)
    {
        var i = this.j$S;
        i && t.Id === i.Foundation.Id && e === i.OverridePath || (this.DestroyElementalCore(); this.RefreshElementalCore(2))
    }
    zsS()
    {
        this.zWy && (this.zWy.Cancel(); this.zWy = void 0)
    }
    ResetElementalCore()
    {
        var t, e;
        0 === this.ElementalCoreState ? this.zsS() : (this.IsBlockElemental || (t = this.GetElementalCoreActor()?.D_GetTransform(); e = (e = this.j$S?.ElementalType) ? this.Config.CoreConfig?.ResetCoreEffectMap.get(e) : void 0, t && e && EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, e, "SpawnResetElementalCoreEffect", new EffectContext_1.EffectContext(this.Entity.Id))); this.DestroyElementalCore())
    }
    OnDrawAnimationFinished()
    {
        this.iKy();
        this.BackToHolding()
    }
    iKy()
    {
        1 === this.ElementalCoreState ? this.Tjy(this.j$S?.Foundation)?.SetAnimating(!1) : 3 === this.ElementalCoreState && this.Tjy(this.vjy)?.SetAnimating(!1)
    }
    ReturnElementalCore(t)
    {
        this.vjy = t;
        this.ElementalCoreState = 3;
        this.Tjy(t)?.SetAnimating(!0)
    }
    GetCoreFoundationEntityHandle()
    {
        return this.j$S?.Foundation
    }
    GetLandedFoundationCoreTransform()
    {
        return this.Tjy(this.vjy)?.GetCoreTransform()
    }
    DestroyElementalCore()
    {
        this.zsS();
        this.iKy();
        this.vjy = void 0;
        this.MatchWell = void 0;
        this.PendingMismatch = !1;
        this.cCy.RemoveAbilities(playerElementalCoreAbilities), 0 < this.ElementalCoreHandleId && (SceneInteractionManager_1.SceneInteractionManager.Get().DestroySceneInteraction(this.ElementalCoreHandleId); this.ElementalCoreHandleId = 0);
        this.pjy = !1;
        this.ElementalCoreVisible = !1;
        this.j$S = void 0;
        this.ElementalCoreState = 0
    }
    Tjy(t)
    {
        return t?.IsInit ? t.Entity.GetComponent(394) : void 0
    }
    GetElementalCoreActor()
    {
        return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(this.ElementalCoreHandleId)
    }
    yjy()
    {
        var t, e;
        0 !== this.ElementalCoreState && this.Entity.IsInit && this.j$S && (this.pjy ? this.wjy() : 0 < this.ElementalCoreHandleId || (e = (t = this.j$S).OverridePath; e = StringUtils_1.StringUtils.IsBlank(e) ? this.Config.CoreConfig?.ResourcePath ?? "" : e, StringUtils_1.StringUtils.IsBlank(e)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心加载开始"); this.ElementalCoreHandleId = SceneInteractionManager_1.SceneInteractionManager.Get().CreateSceneInteractionLevel(e, 0, t.Location.ToUeVector(), t.Rotation.ToUeRotator(); this.QPS, !0)))
    }
    wjy()
    {
        this.j$S && (this.IsBlockElemental && this.eDS(!1); this.Tjy(this.j$S.Foundation)?.RefreshCoreVisual(); this.cCy.AddAbilities(playerElementalCoreAbilities); this.rHS) && this.Bhi(this.rHS)
    }
    eDS(t)
    {
        this.ElementalCoreHandleId <= 0 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子核心显隐更新", ["visible", t]), t ? SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(this.ElementalCoreHandleId, !0, !1; this.QPS) : SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(this.ElementalCoreHandleId, !1, !1; this.XPS))
    }
    OnEnterMatchWell(t)
    {
        this.rHS = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t);
        this.MatchWell?.Id === t && (this.PendingMismatch = !1);
        this.Bhi(this.rHS)
    }
    OnLeaveMatchWell(t)
    {
        this.rHS?.Id === t && (this.rHS = void 0);
        this.MatchWell?.Id === t && (5 === this.ElementalCoreState ? this.ElementalCoreState = 6 : 4 === this.ElementalCoreState && (this.PendingMismatch = !0))
    }
    Bhi(t)
    {
        var e;
        this.IsBlockElemental || !this.ElementalCoreVisible || 2 !== this.ElementalCoreState && 1 !== this.ElementalCoreState || (e = t?.Entity?.GetComponent(393); this.GetElementalCoreActor()?.IsValid() && e?.GetCoreBindActor()?.IsValid() && (this.iKy(); this.MatchWell = t; this.ElementalCoreState = 4))
    }
    BackToHolding()
    {
        this.ElementalCoreState = 2;
        this.rHS && this.Bhi(this.rHS)
    }
    JPS()
    {
        this.I8M || (this.I8M = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.iz_())
    }
    ZPS()
    {
        this.I8M && (this.I8M = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.nz_())
    }
    iz_()
    {
        this.nz_();
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(229);
        if (t)
        {
            this.tz_ || (this.tz_ = []);
            for (const s of ElementalCasketDefine_1.blockElementalTagList)
            {
                var e = t.ListenForTagAddOrRemove(s; this.zPS);
                e && this.tz_.push(e)
            }
            for (const r of ElementalCasketDefine_1.inFightAllowElementalTagList)
            {
                var i = t.ListenForTagAddOrRemove(r; this.zPS);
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
    YPS()
    {
        var t = this.tDS();
        if (t !== this.IsBlockElemental)
        {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "匣子能力屏蔽", ["isBlock", t]); this.IsBlockElemental = t) return this.FieldOpened = !1;
            this.ruE() ? void(this.iuE = !0) : void this.eDS(!1);
            this.iuE ? this.iuE = !1 : this.eDS(!0)
        }
    }
    tDS()
    {
        var t;
        return !!this.bWS || (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(229), !(!ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight || t?.HasAnyTag(ElementalCasketDefine_1.inFightAllowElementalTagList))) || !!t?.HasAnyTag(ElementalCasketDefine_1.blockElementalTagList) || (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(); 2 === ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(t)?.GetCurrentGroup()?.GetLivingState())
    }
    GetCoreWhooshAudio()
    {
        var t = this.j$S?.ElementalType;
        if (void 0 !== t) return this.Config.CoreConfig?.CoreAudioMap?.get(t)?.WhooshEventName
    }
    GetCoreLoopAudio()
    {
        var t = this.j$S?.ElementalType;
        if (void 0 !== t) return this.Config.CoreConfig?.CoreAudioMap?.get(t)?.LoopEventName
    }
};
PlayerElementalCasketComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(385)], PlayerElementalCasketComponent);
exports.PlayerElementalCasketComponent = PlayerElementalCasketComponent;
//# sourceMappingURL=PlayerElementalCasketComponent.js.map
