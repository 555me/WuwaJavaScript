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
        this.kRy = void 0;
        this.GRy = 0;
        this.qRy = void 0;
        this.c4y = new Set;
        this.FRy = void 0;
        this.NRy = void 0;
        this.d4y = !1;
        this.m4y = (e, i, t, a, r, s) =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(t) && ModelManager_1.ModelManager.ElementalCasketModel && t?.IsValid() && (this.c4y.add(t); this.HRy())
        };
        this.g4y = (e, i, t, a) =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(t) && ModelManager_1.ModelManager.ElementalCasketModel && t?.IsValid() && (this.c4y.delete(t); this.HRy())
        }
    }
    OnActivated(e)
    {
        this.c4y.clear();
        var i = this.$Ry();
        i?.IsValid() && (this.FRy = i; this.NRy = i.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel), 1 !== this.FRy.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel)) && (this.FRy.SetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel, 1); this.QRy())
    }
    OnDeactivated(e)
    {
        this.WRy();
        this.d4y && (this.d4y = !1, ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock());
        this.GRy = 0;
        this.c4y.clear();
        this.KRy()
    }
    OnTick(e, i)
    {
        this.f4y();
        this.QRy();
        var t = ModelManager_1.ModelManager.ElementalCasketModel.FireFieldBlockRequestCount;
        a = this.$Ry();
        !a?.IsValid() || t === this.GRy && a === this.FRy || (a !== this.FRy && (this.KRy(); this.FRy = a; this.NRy = a.GetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel)); this.GRy = t; this.HRy())
    }
    f4y()
    {
        var e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent();
        e && ("关卡.Common.匣子元素.火" === e.FieldElementType ? e.FieldOpened !== this.d4y && (this.d4y = e.FieldOpened; this.d4y ? ModelManager_1.ModelManager.ElementalCasketModel.RequestFireFieldBlock() : ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock()) : this.d4y && (this.d4y = !1, ModelManager_1.ModelManager.ElementalCasketModel.ReleaseFireFieldBlock()))
    }
    KRy()
    {
        this.FRy?.IsValid() && void 0 !== this.NRy && this.FRy.SetCollisionResponseToChannel(ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.TargetChannel; this.NRy);
        this.FRy = void 0;
        this.NRy = void 0
    }
    $Ry()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(3);
        if (e?.Valid && e.IsRoleAndCtrlByMe)
        {
            e = e.Actor?.CapsuleComponent;
            if (e?.IsValid()) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "PlayerElementalFieldBlockAbility.SetResponse: Capsule is invalid")
        }
    }
    QRy()
    {
        var e, i;
        t = this.$Ry();
        t?.IsValid() && this.kRy !== t && (this.WRy(); e = ModelManager_1.ModelManager.ElementalCasketModel; 0 === (i = t.GetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel)) && (this.qRy = i; t.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel, 1)), t.OnComponentBeginOverlap.Add(this.m4y), t.OnComponentEndOverlap.Add(this.g4y); this.kRy = t; this.XRy(t))
    }
    WRy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        i = this.kRy;
        i?.IsValid() && (i.OnComponentBeginOverlap.Remove(this.m4y), i.OnComponentEndOverlap.Remove(this.g4y), void 0 !== this.qRy) && i.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel; this.qRy);
        this.kRy = void 0;
        this.c4y.clear();
        this.qRy = void 0
    }
    XRy(e)
    {
        this.c4y.clear();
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
                        s?.IsValid() && ModelManager_1.ModelManager.ElementalCasketModel.FireElementalFieldBlockTarget.IsBlockTarget(s) && this.c4y.add(s)
                    }
                }
                i.ClearCacheData()
            }
        }
    }
    HRy()
    {
        var e = ModelManager_1.ModelManager.ElementalCasketModel;
        i = 0 < this.GRy && 0 === this.c4y.size;
        this.YRy(e, i)
    }
    YRy(e, i)
    {
        var t = this.$Ry();
        t?.IsValid() && (t.SetCollisionResponseToChannel(e.FireElementalFieldBlockTarget.TargetChannel, i ? 2 : 1), i || this.R7S())
    }
    R7S()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(3);
        e?.Valid && e.RefreshCurrentFloor()
    }
}
exports.PlayerElementalFieldBlockAbility = PlayerElementalFieldBlockAbility;
//# sourceMappingURL=PlayerElementalFieldBlockAbility.js.map
