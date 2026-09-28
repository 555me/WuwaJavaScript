"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletActionInitCollision = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
CombatLog_1 = require("../../../Utils/CombatLog");
ExpressionTreeController_1 = require("../../../Utils/Trigger/ExpressionTreeController");
BulletPatternComponent_1 = require("../../Character/Common/Component/Skill/BulletPatternComponent");
BulletConstant_1 = require("../BulletConstant");
BulletCollisionUtil_1 = require("../BulletStaticMethod/BulletCollisionUtil");
BulletKuroFastCollisionInfo_1 = require("../Model/BulletKuroFastCollisionInfo");
BulletActionBase_1 = require("./BulletActionBase");
class BulletActionInitCollision extends BulletActionBase_1.BulletActionBase
{
    constructor()
    {
        super(...arguments);
        this.CollisionInfo = void 0
    }
    Clear()
    {
        super.Clear();
        this.CollisionInfo = void 0
    }
    OnExecute()
    {
        this.CollisionInfo = this.BulletInfo.CollisionInfo;
        var t = this.BulletInfo.BulletDataMain;
        i = (this.CollisionInfo.StageInterval = 1; this.CollisionInfo.AllowedEnergy = !0; this.CollisionInfo.AllowedAddEnergyBuff = !0, t.Base.CollisionActiveDelay * TimeUtil_1.TimeUtil.InverseMillisecond);
        i = (this.CollisionInfo.ActiveDelayMs = 0 < i ? i : 0; this.CollisionInfo.ActiveLengthMs = t.Base.CollisionActiveDuration * TimeUtil_1.TimeUtil.InverseMillisecond; this.CollisionInfo.IsPassDelay = this.CollisionInfo.ActiveDelayMs <= 0; this.CollisionInfo.IntervalMs = t.Base.Interval * TimeUtil_1.TimeUtil.InverseMillisecond; this.BulletInfo.AdditionInfo);
        i?.Valid && (this.CollisionInfo.IntervalMs *= i.IntervalScale);
        this.CollisionInfo.IsProcessOpen = this.CollisionInfo.IsPassDelay;
        this.CollisionInfo.FinalScale.FromUeVector(t.Scale.SizeScale);
        this.sXv(t.Base.DamageId, t.Base.MultiDamageId);
        this.CollisionInfo.SetDamageIdByOriginal(t.Base.DamageId);
        this.CollisionInfo.BeHitEffect = t.Base.BeHitEffect;
        this.CollisionInfo.WeaknessBeHitEffect = t.Base.HitEffectWeakness;
        this.CollisionInfo.NeedHitObstacles = t.Logic.DestroyOnHitObstacle || this.BulletInfo.ChildInfo?.HaveSpecialChildrenBullet || t.Render.EffectOnHit.has(2) || this.BulletInfo.ActionLogicComponent.ObstaclesDetect, Info_1.Info.IsPlayInEditor && this.CollisionInfo.NeedHitObstacles && t.Base.IsOversizeForTrace && CombatLog_1.CombatLog.Error("Bullet", void 0, "子弹尺寸过大，不会开启射线检测, 请用子弹检测工具查看具体原因", ["BulletId";
this.BulletInfo.BulletRowName]);
        this.k5o(t.Base.Shape; this.BulletInfo.BaseSize);
        this.BulletInfo.CloseCollision || 4 === t.Base.Shape ? this.BulletInfo.IsCollisionRelativeLocationZero = !0 : (this.F5o(); this.BulletInfo.IsCollisionRelativeRotationModify && (this.CollisionInfo.CollisionComponent ? this.CollisionInfo.CollisionComponent.K2_SetRelativeRotation(t.Base.Rotator.ToUeRotator(), !1, void 0, !0) : this.CollisionInfo.RegionComponent && this.CollisionInfo.RegionComponent.K2_SetRelativeRotation(t.Base.Rotator.ToUeRotator(), !1, void 0, !0)); this.CollisionInfo.HasObstaclesCollision = 0 < t.Obstacle.Radius; this.V5o());
        this.CollisionInfo.LastFramePosition.FromUeVector(this.BulletInfo.GetCollisionLocation(!1)), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 21, "BulletActionInitCollision", ["Bullet";
this.BulletInfo?.BulletRowName], ["Location";
this.CollisionInfo.LastFramePosition]);
        this.CollisionInfo.ActiveDelayMs <= 0 && (this.CollisionInfo.IsStartup = !0)
    }
    sXv(t, i)
    {
        var s = this.BulletInfo.Attacker;
        if (this.aXv(t, s), i)
            for (const e of i) this.aXv(e, s)
    }
    aXv(t, i)
    {
        t <= 0 || !ExpressionTreeController_1.ExpressionTreeController.ShouldPreResolveDamageIdByExecutionTiming(t) || (i = ExpressionTreeController_1.ExpressionTreeController.GetEffectDamageId(t, i); this.CollisionInfo.RecordPreResolvedDamageId(t, i))
    }
    k5o(t, i)
    {
        switch (t)
        {
            case 0:
                this.H5o();
                break;
            case 1:
                this.j5o();
                break;
            case 2:
                this.W5o();
                break;
            case 3:
                this.K5o();
                break;
            case 4:
                this.Q5o();
                break;
            case 6:
                this.X5o(UE.KuroRegionBoxComponent.StaticClass());
                this.BulletInfo.CloseCollision = i.X <= 0 || i.Y <= 0 || i.Z <= 0;
                break;
            case 7:
                this.BulletInfo.CloseCollision = i.X <= 0;
                break;
            case 8:
                this.X5o(UE.KuroRegionSectorComponent.StaticClass());
                this.BulletInfo.CloseCollision = i.X <= 0 || i.Z <= 0;
                break;
            case 9:
                this.X5o(UE.KuroRegionCylinderComponent.StaticClass());
                this.BulletInfo.CloseCollision = i.X <= 0 || i.Z <= 0
        }
    }
    H5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.BulletInfo.Actor;
        s = this.BulletInfo.BaseSize;
        e = i.GetComponentByClass(UE.BoxComponent.StaticClass());
        l = e ?? i.AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !0);
        s = (this.BulletInfo.CloseCollision = s.X <= 0 || s.Y <= 0 || s.Z <= 0, l);
        this.CollisionInfo.CollisionComponent = s, ModelManager_1.ModelManager.BulletModel.ShowBulletCollision(this.BulletInfo.Attacker.Id) && (s.LineThickness = 5; s.ShapeColor = ColorUtils_1.ColorUtils.ColorYellow);
        s.SetCollisionProfileName(t.Logic.ProfileName);
        this.SetCollisionIgnoreChannels(s), e || (GlobalData_1.GlobalData.IsPlayInEditor && BulletConstant_1.BulletConstant.CollisionCompVisibleInEditor && (this.CollisionInfo.CollisionComponent.CreationMethod = 3), i.FinishAddComponent(s, !1, MathUtils_1.MathUtils.DefaultTransform))
    }
    j5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.BulletInfo.Actor;
        s = this.BulletInfo.BaseSize;
        e = i.GetComponentByClass(UE.SphereComponent.StaticClass());
        l = e ?? i.AddComponentByClass(UE.SphereComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !0);
        s = (this.BulletInfo.CloseCollision = s.X <= 0, l);
        (this.CollisionInfo.CollisionComponent = s).SetCollisionProfileName(t.Logic.ProfileName);
        this.SetCollisionIgnoreChannels(s), e || (GlobalData_1.GlobalData.IsPlayInEditor && BulletConstant_1.BulletConstant.CollisionCompVisibleInEditor && (this.CollisionInfo.CollisionComponent.CreationMethod = 3), i.FinishAddComponent(s, !1, MathUtils_1.MathUtils.DefaultTransform))
    }
    W5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.BulletInfo.Actor;
        s = this.BulletInfo.BaseSize;
        s = (this.BulletInfo.CloseCollision = s.X <= 0 || s.Z <= 0; i.GetComponentByClass(UE.BoxComponent.StaticClass()));
        e = s ?? i.AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !0);
        this.CollisionInfo.CollisionComponent = e, ModelManager_1.ModelManager.BulletModel.ShowBulletCollision(this.BulletInfo.Attacker.Id) && (e.LineThickness = 2; e.ShapeColor = ColorUtils_1.ColorUtils.ColorYellow);
        e.SetCollisionProfileName(t.Logic.ProfileName);
        this.SetCollisionIgnoreChannels(e), s || (GlobalData_1.GlobalData.IsPlayInEditor && BulletConstant_1.BulletConstant.CollisionCompVisibleInEditor && (this.CollisionInfo.CollisionComponent.CreationMethod = 3), i.FinishAddComponent(e, !1, MathUtils_1.MathUtils.DefaultTransform))
    }
    K5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.BulletInfo.Actor;
        s = this.BulletInfo.BaseSize;
        s = (this.BulletInfo.CloseCollision = s.X <= 0 || s.Z <= 0; i.GetComponentByClass(UE.BoxComponent.StaticClass()));
        e = s ?? i.AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !0);
        this.CollisionInfo.CollisionComponent = e, ModelManager_1.ModelManager.BulletModel.ShowBulletCollision(this.BulletInfo.Attacker.Id) && (e.LineThickness = 2; e.ShapeColor = ColorUtils_1.ColorUtils.ColorYellow);
        e.SetCollisionProfileName(t.Logic.ProfileName);
        this.SetCollisionIgnoreChannels(e), s || (GlobalData_1.GlobalData.IsPlayInEditor && BulletConstant_1.BulletConstant.CollisionCompVisibleInEditor && (this.CollisionInfo.CollisionComponent.CreationMethod = 3), i.FinishAddComponent(e, !1, MathUtils_1.MathUtils.DefaultTransform))
    }
    Q5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.BulletInfo.RayInfo;
        i.Speed = this.BulletInfo.Size.X / TimeUtil_1.TimeUtil.InverseMillisecond;
        i.BlockByCharacter = "f" !== t.Base.SpecialParams.get(1)
    }
    X5o(t)
    {
        var i = this.BulletInfo.Actor;
        s = GlobalData_1.GlobalData.IsPlayInEditor && BulletConstant_1.BulletConstant.CollisionCompVisibleInEditor;
        e = i.GetComponentByClass(UE.KuroRegionDetectComponent.StaticClass());
        l = e ?? i.AddComponentByClass(UE.KuroRegionDetectComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, s);
        o = (this.CollisionInfo.RegionDetectComponent = l; i.GetComponentByClass(t));
        t = o ?? i.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, s);
        this.CollisionInfo.RegionComponent = t, l.RegionMap.Set(BulletConstant_1.BulletConstant.RegionKey, t), s && (e || (l.CreationMethod = 3, i.FinishAddComponent(l, !1, MathUtils_1.MathUtils.DefaultTransform)), o || (t.CreationMethod = 3, i.FinishAddComponent(t, !1, MathUtils_1.MathUtils.DefaultTransform)))
    }
    F5o()
    {
        var t = this.BulletInfo.BulletDataMain;
        i = this.CollisionInfo.CollisionComponent;
        s = this.CollisionInfo.RegionComponent;
        e = this.CollisionInfo.CenterLocalLocation;
        l = (e.FromUeVector(t.Base.CenterOffset), t.Base.Shape);
        7 === l ? (e.IsZero() || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 17, "出于性能考虑，大球体的中心位置偏移不会生效"), e.Reset()); this.BulletInfo.IsCollisionRelativeLocationZero = !0) : (l = this.BulletInfo.Size, 2 !== t.Base.Shape ? e.IsZero() ? this.BulletInfo.IsCollisionRelativeLocationZero = !0 : i ? i.D_K2_SetRelativeLocation(e.ToUeVector(), !1, void 0, !0) : s && s.D_K2_SetRelativeLocation(e.ToUeVector(), !1, void 0, !0) : 360 <= l.Y ? (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "扇形子弹的角度超过360！请使用柱形", ["ID";
this.BulletInfo.BulletRowName]); l.Y = 360) : l.Y <= 0 && (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "扇形子弹的角度小于0！请检查", ["ID";
this.BulletInfo.BulletRowName]); l.Y = 90), i ? BulletCollisionUtil_1.BulletCollisionUtil.UpdateCollisionExtend(t.Base.Shape, i, l, e, t.Base.Rotator) : s && BulletCollisionUtil_1.BulletCollisionUtil.UpdateRegionExtend(t.Base.Shape, s, l))
    }
    V5o()
    {
        this.BulletInfo.Actor.SetActorHiddenInGame(!1);
        var i = this.CollisionInfo?.CollisionComponent;
        if (i)
        {
            i.bAsyncOverlap = !0;
            i.bKuroOverlapNotify = !1;
            i.bReceivedAsyncOverlapResult = !1;
            var s = this.CollisionInfo.NeedHitObstacles;
            e = this.BulletInfo.BulletDataMain.Base.IsOversizeForTrace;
            let t = !1;
            (t = !this.CollisionInfo.HasObstaclesCollision && s ? !e : !e && this.BulletInfo.ActorComponent.NeedDetach && !this.BulletInfo.ActorComponent.NeedDetachForBaseMovement) && i.SetCollisionProfileName(BulletConstant_1.BulletConstant.ProfileNameOnlyBullet);
            this.BulletInfo.Actor.SetActorEnableCollision(!0);
            this.g90()
        }
    }
    g90()
    {
        var t;
        i = BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm();
        i && this.BulletInfo.AttackerHandle?.EntityType === Protocol_1.Aki.Protocol.kks.Proto_Player && this.BulletInfo.BulletDataMain.Logic.CanCounterAttack && ((t = new BulletKuroFastCollisionInfo_1.BulletKuroFastCollisionInfo).RegisterCollision(this.BulletInfo, i), (this.BulletInfo.KuroFastCollisionInfo = t).WorldBulletComponent) && ((i = this.BulletInfo.CollisionInfo).ActiveDelayMs <= 0 && i.ActiveLengthMs <= 0 ? t.SetWorldBulletComponentEnable(!0) : ControllerHolder_1.ControllerHolder.BulletController.AddSimpleAction(this.BulletInfo, 19))
    }
    SetCollisionIgnoreChannels(t)
    {
        for (const i of this.CollisionInfo.IgnoreChannels) t.SetCollisionResponseToChannel(i, 0)
    }
}
exports.BulletActionInitCollision = BulletActionInitCollision;
//# sourceMappingURL=BulletActionInitCollision.js.map
