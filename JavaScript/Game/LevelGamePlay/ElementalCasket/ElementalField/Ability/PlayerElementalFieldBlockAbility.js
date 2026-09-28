"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalFieldBlockAbility = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../../GlobalData");
LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
COUNT_OVERLAP_PROFILE_KEY = "PlayerElementalFieldBlockAbility.CountOverlappingTargets";
class PlayerElementalFieldBlockAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.dSy = void 0;
        this.mSy = 0;
        this.gSy = void 0;
        this.uky = new Set;
        this.CSy = void 0;
        this.pSy = void 0;
        this.cky = !1;
        this.dky = (e, i, t, a, r, s) =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(t) && ModelManager_1.ModelManager.ElementalCasketModel && t?.IsValid() && (this.uky.add(t); this.ySy())
        };
        this.mky = (e, i, t, a) =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(t) && ModelManager_1.ModelManager.ElementalCasketModel && t?.IsValid() && (this.uky.delete(t); this.ySy())
        }
    }
    OnActivated(e)
    {
        this.uky.clear();
        var i = this.MSy();
        i?.IsValid() && (this.CSy = i; this.pSy = i.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel), 1 !== this.CSy.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel)) && (this.CSy.SetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel, 1); this.TSy())
    }
    OnDeactivated(e)
    {
        this.ESy();
        this.cky && (this.cky = !1, ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock());
        this.mSy = 0;
        this.uky.clear();
        this.ISy()
    }
    OnTick(e, i)
    {
        this.gky();
        this.TSy();
        var t = ModelManager_1.ModelManager.ElementalCasketModel.FireFieldBlockRequestCount;
        a = this.MSy();
        !a?.IsValid() || t === this.mSy && a === this.CSy || (a !== this.CSy && (this.ISy(); this.CSy = a; this.pSy = a.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel)); this.mSy = t; this.ySy())
    }
    gky()
    {
        var e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent();
        e && ("关卡.Common.匣子元素.火" === e.FieldElementType ? e.FieldOpened !== this.cky && (this.cky = e.FieldOpened; this.cky ? ModelManager_1.ModelManager.ElementalCasketModel.RequestFireFieldBlock() : ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock()) : this.cky && (this.cky = !1, ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock()))
    }
    ISy()
    {
        this.CSy?.IsValid() && void 0 !== this.pSy && this.CSy.SetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel; this.pSy);
        this.CSy = void 0;
        this.pSy = void 0
    }
    MSy()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(3);
        if (e?.Valid && e.IsRoleAndCtrlByMe)
        {
            e = e.Actor?.CapsuleComponent;
            if (e?.IsValid()) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "PlayerElementalFieldBlockAbility.SetResponse: Capsule is invalid")
        }
    }
    TSy()
    {
        var e, i;
        t = this.MSy();
        t?.IsValid() && this.dSy !== t && (this.ESy(); e = ModelManager_1.ModelManager.ElementalCasketModel; 0 === (i = t.GetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel)) && (this.gSy = i; t.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel, 1)), t.OnComponentBeginOverlap.Add(this.dky), t.OnComponentEndOverlap.Add(this.mky); this.dSy = t; this.RSy(t))
    }
    ESy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        i = this.dSy;
        i?.IsValid() && (i.OnComponentBeginOverlap.Remove(this.dky), i.OnComponentEndOverlap.Remove(this.mky), void 0 !== this.gSy) && i.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel; this.gSy);
        this.dSy = void 0;
        this.uky.clear();
        this.gSy = void 0
    }
    RSy(e)
    {
        this.uky.clear();
        if (e.GetScaledCapsuleRadius())
        {
            var i = ModelManager_1.ModelManager.TraceElementModel;
            if (i)
            {
                var i = i.GetObjectTypeElement(UE.TraceCapsuleElement.StaticClass(), QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet, GlobalData_1.GlobalData.World, !1, !0);
                t = (i.ActorsToIgnore.Empty(); i.Radius = e.GetScaledCapsuleRadius(); i.HalfHeight = e.GetScaledCapsuleHalfHeight(), e.D_K2_GetComponentLocation());
                e = e.K2_GetComponentRotation();
                a = (i.SetStartLocation(t.X, t.Y, t.Z); i.SetEndLocation(t.X, t.Y, t.Z); i.SetCapsuleOrientation(e.Pitch, e.Yaw, e.Roll), TraceElementCommon_1.TraceElementCommon.CapsuleTrace(i, COUNT_OVERLAP_PROFILE_KEY), i.HitResult);
                if (a?.bBlockingHit)
                {
                    var r = a.Components.Num();
                    for (let e = 0; e < r; e++)
                    {
                        var s = a.Components.Get(e);
                        s?.IsValid() && ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(s) && this.uky.add(s)
                    }
                }
                i.ClearCacheData()
            }
        }
    }
    ySy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        i = 0 < this.mSy && 0 === this.uky.size;
        this.wSy(e, i)
    }
    wSy(e, i)
    {
        var t = this.MSy();
        t?.IsValid() && (t.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel, i ? 2 : 1), i || this.AMS())
    }
    AMS()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(3);
        e?.Valid && e.RefreshCurrentFloor()
    }
}
exports.PlayerElementalFieldBlockAbility = PlayerElementalFieldBlockAbility;
//# sourceMappingURL=PlayerElementalFieldBlockAbility.js.map
