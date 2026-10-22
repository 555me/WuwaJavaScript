"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemManipulableDrawState = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
GravityUtils_1 = require("../../../Utils/GravityUtils");
PortalUtils_1 = require("../../../Utils/PortalUtils");
ManipulateSkillConfig_1 = require("../../Character/Common/Component/ManipulateSkillConfig");
SceneItemManipulableBaseState_1 = require("./SceneItemManipulableBaseState");
class SceneItemManipulableDrawState extends SceneItemManipulableBaseState_1.SceneItemManipulableBaseState
{
    constructor(t, e, i, r)
    {
        super(t);
        this.pYi = void 0;
        this.ZCg = void 0;
        this.esr = void 0;
        this.tsr = void 0;
        this.Znr = void 0;
        this.bga = !1;
        this.pYi = e;
        this.ZCg = i;
        this.Znr = r
    }
    SetEnterCallback(t)
    {
        this.EnterCallback = t
    }
    OnEnter()
    {
        this.SceneItem.NeedRemoveControllerId = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 32, "[CharacterManipulateComp] DrawState OnEnter", ["PbDataId";
this.SceneItem?.ActorComp?.CreatureData.GetPbDataId()], ["ActivatedOutlet";
this.SceneItem.ActivatedOutlet?.Valid]);
        this.SceneItem.ActivatedOutlet?.Valid && this.SceneItem.MatchSequence && (this.SceneItem.PlayingMatchSequence = !0; this.SceneItem.PlayMatchSequence(() =>
        {
            this.isr();
            this.SceneItem.PlayingMatchSequence = !1;
            this.SceneItem.MatchSequence = void 0
        }, !0)), void 0 === this.SceneItem.MatchSequence && this.isr(), FNameUtil_1.FNameUtil.IsNothing(this.SceneItem.ManipulateBaseConfig.吸取状态碰撞预设) || this.SceneItem.ActorComp.GetPrimitiveComponent().SetCollisionProfileName(this.SceneItem.ManipulateBaseConfig.吸取状态碰撞预设)
    }
    isr()
    {
        this.SceneItem.ActivatedOutlet?.Valid && this.SceneItem.ClearAttachOutletInfo();
        this.StartCameraShake(this.pYi);
        this.StartGamepadShake(this.ZCg), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddSubCameraTag; this.Znr);
        this.SceneItem.ActorComp.PhysicsMode = 0;
        this.Timer = 0;
        this.esr = this.SceneItem.GetDrawStartLocation().ToUeVector();
        this.tsr = this.SceneItem.ActorComp.ActorRotation;
        this.bga = !1;
        this.EnterCallback && this.EnterCallback()
    }
    OnTick(t)
    {
        return this.SceneItem.PlayingMatchSequence || (this.Timer += t; t = this.osr(); this.SceneItem.ActorComp.SetActorLocationAndRotation(t.Loc, t.Rot, "[ManipulableDrawState.Tick]", !0)), !0
    }
    OnExit()
    {
        this.StopCameraShake();
        this.StopGamepadShake(this.ZCg), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveSubCameraTag; this.Znr)
    }
    osr()
    {
        var t = this.SceneItem.ManipulateBaseConfig;
        let e = 1;
        i = 1;
        this.Timer < t.对齐时间 && (e = MathUtils_1.MathUtils.Clamp(this.Timer / t.对齐时间, 0, 1); e = UE.KismetMathLibrary.Ease(0, 1, e, 5));
        this.Timer < t.吸取时间 && (i = MathUtils_1.MathUtils.Clamp((this.Timer - t.吸取延迟) / (t.吸取时间 - t.吸取延迟), 0, 1); i = UE.KismetMathLibrary.Ease(0, 1, i, 7));
        var t = Vector_1.Vector.Create(0, 0, t.牵引高度 * e);
        t = (GravityUtils_1.GravityUtils.RotatedVectorByActorInitGravity(this.SceneItem.ActorComp, t), new UE.VectorDouble(this.esr.X + t.X; this.esr.Y + t.Y; this.esr.Z + t.Z));
        r = this.tsr,
        {
            Loc: s,
            Rot: a
        } = this._pv();
        let o = s;
        h = a;
        var n;
        l = 0 !== this.SceneItem.GetPassThroughPortalType();
        let _ = 0;
        c = [];
        if (l)
        {
            if (4 !== (c = this.Bga(this.esr, s)).length) return {
                Loc: o,
                Rot: h
            };
            n = Vector_1.Vector.Dist(c[0], c[1]), n += Vector_1.Vector.Dist(c[2], c[3]);
            _ = Vector_1.Vector.Dist(c[0], c[1]) / n
        }
        return i < 1 && (l ? i < _ ? o = UE.KismetMathLibrary.D_VLerp(c[0].ToUeVector(), c[1].ToUeVector(), i / _) : (o = UE.KismetMathLibrary.D_VLerp(c[2].ToUeVector(), c[3].ToUeVector(), (i - _) / (1 - _)); this.bga || (this.bga = !0; this.SceneItem.ActorComp.SetActorLocation(o, "[ManipulableDrawState.PassThroughPortal]", !1))) : o = UE.KismetMathLibrary.D_VLerp(t, s, i); h = UE.KismetMathLibrary.RLerp(r, a, i, !0)),
        {
            Loc: o,
            Rot: h
        }
    }
    _pv()
    {
        var t;
        e = this.upv();
        return e || (e = this.SceneItem.UsingAssistantHoldOffset ? this.SceneItem.ConfigAssistantHoldOffset : this.SceneItem.ConfigHoldOffset; e = (t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorTransform).TransformPositionNoScale(e); t = UE.KismetMathLibrary.ComposeRotators(this.SceneItem.ConfigHoldRotator, t.Rotator()),
        {
            Loc: e,
            Rot: this.cpv(t)
        })
    }
    upv()
    {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (t?.Valid && t.Actor?.Mesh)
        {
            var e = t.Entity.GetComponent(0)?.GetRoleId() ?? 0;
            if (ManipulateSkillConfig_1.ManipulateSkillConfig.IsMechascoutRole(e)) return e = t.Actor.Mesh.D_GetSocketTransform(SceneItemManipulableDrawState.dpv, 0).GetTranslation();
            t = t.ActorTransform;
            t = UE.KismetMathLibrary.ComposeRotators(this.SceneItem.ConfigHoldRotator, t.Rotator()),
            {
                Loc: e,
                Rot: this.cpv(t)
            }
        }
    }
    cpv(t)
    {
        var e = this.SceneItem.Entity.GetComponent(156);
        return e?.Valid ? (e = new UE.Rotator(0, -e.Rotation, 0), UE.KismetMathLibrary.ComposeRotators(e, t)) : t
    }
    Bga(t, e)
    {
        var i = [];
        r = 1 === this.SceneItem.GetPassThroughPortalType();
        s = Vector_1.Vector.Create(e);
        a = Vector_1.Vector.Create();
        o = (PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(s; this.SceneItem.GetPassThroughPortalId(), r, a), ModelManager_1.ModelManager.PortalModel?.GetPortal(this.SceneItem.GetPassThroughPortalId()));
        h = Vector_1.Vector.Create();
        n = Vector_1.Vector.Create((r ? o?.PortalWorldTransform2 : o?.PortalWorldTransform1).GetLocation());
        l = Vector_1.Vector.Create((r ? o?.PortalWorldTransform2 : o?.PortalWorldTransform1).GetRotation().GetForwardVector());
        return MathUtils_1.MathUtils.LinePlaneIntersectionOriginNormal(a, Vector_1.Vector.Create(t), n, l, h), h.IsZero() || (i.push(Vector_1.Vector.Create(t)), i.push(Vector_1.Vector.Create(h))), s.DeepCopy(t), PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(s; this.SceneItem.GetPassThroughPortalId(), !r, a);
        n = Vector_1.Vector.Create((r ? o?.PortalWorldTransform1 : o?.PortalWorldTransform2).GetLocation());
        l = Vector_1.Vector.Create((r ? o?.PortalWorldTransform1 : o?.PortalWorldTransform2).GetRotation().GetForwardVector()), MathUtils_1.MathUtils.LinePlaneIntersectionOriginNormal(a, Vector_1.Vector.Create(e), n, l, h), h.IsZero() || (i.push(h), i.push(Vector_1.Vector.Create(e))), i
    }
}(exports.SceneItemManipulableDrawState = SceneItemManipulableDrawState).dpv = FNameUtil_1.FNameUtil.GetDynamicFName("WeaponProp05");
//# sourceMappingURL=SceneItemManipulableDrawState.js.map
