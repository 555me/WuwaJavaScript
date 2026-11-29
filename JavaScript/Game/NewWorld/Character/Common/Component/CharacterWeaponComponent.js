"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    o = arguments.length;
    a = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (a = (o < 3 ? h(a) : 3 < o ? h(i, e, a) : h(i, e)) || a);
    return 3 < o && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterWeaponComponent = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
CalabashMeshByMeshId_1 = require("../../../../../Core/Define/ConfigQuery/CalabashMeshByMeshId");
SoarById_1 = require("../../../../../Core/Define/ConfigQuery/SoarById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GameSettingsDeviceRender_1 = require("../../../../GameSettings/GameSettingsDeviceRender");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../Utils/CombatLog");
CharacterUtils_1 = require("../../CharacterUtils");
CharacterNameDefines_1 = require("../CharacterNameDefines");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
CharacterWeaponMesh_1 = require("./Weapon/CharacterWeaponMesh");
ConcomitantWeaponHelper_1 = require("./Weapon/ConcomitantWeaponHelper");
KEEP_WEAPON_OUT_THREADHOLD = .1;
WEAPON_IN_DELAY = 100;
HIDE_WEAPON_AFTER_WEAPON_IN_DELAY = 1e3;
glideRelativeRotator = new UE.Rotator(0, 90, -90);
noHideEffectWeaponIds = new Set([21040063, 21050063]);
skinTag = -403067358;
class HideWeaponOrder
{
    constructor(t, i, e; s = !0; h = 0)
    {
        this.Index = 0;
        this.Hide = !1;
        this.WithEffect = !1;
        this.NormaState = !0;
        this.ExtraType = 0;
        this.Index = t;
        this.Hide = i;
        this.WithEffect = e;
        this.NormaState = s;
        this.ExtraType = h
    }
}
class WeaponEquipInfo
{
    constructor()
    {
        this.WeaponId = 0;
        this.WeaponConfig = void 0;
        this.WeaponBreachLevel = 0
    }
    SetData(t)
    {
        if (!t.zys && !t.fTs) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "[武器组件]获取武器配置失败 pb", ["weaponId", t.zys ?? void 0], ["WeaponBreachLevel", t.fTs ?? void 0]), !1;
        if (this.WeaponId !== t.zys)
        {
            this.WeaponId = t.zys;
            var i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.WeaponId);
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "[武器组件]获取武器配置失败", ["weaponId";
this.WeaponId]), !1;
            this.WeaponConfig = i
        }
        return this.WeaponBreachLevel = t.fTs, !0
    }
}
let CharacterWeaponComponent = class CharacterWeaponComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.oRe = void 0;
        this.Lie = void 0;
        this.y5r = void 0;
        this.I5r = void 0;
        this.Hulu = void 0;
        this.WKr = 0;
        this.Mba = !1;
        this.HuluHideEffect = 0;
        this.$Wf = !1;
        this.Paragliding = void 0;
        this.ParaglidingIsOpen = !1;
        this.ParaglidingIsHover = !1;
        this.ParaglidingIsAscent = !1;
        this.SoarWing = void 0;
        this.SoarWingConfig = void 0;
        this.KKr = -1;
        this.QKr = void 0;
        this.XKr = 0;
        this.$Kr = 0;
        this.YKr = void 0;
        this.JKr = void 0;
        this.Xjt = !1;
        this.zKr = !1;
        this.ZKr = new Array;
        this.AiItemMarkId = 0;
        this.AiWeaponConfigId = 0;
        this.CacheAiSocketItem = void 0;
        this.eQr = void 0;
        this.tQr = void 0;
        this.iQr = 0;
        this.oQr = 0;
        this.rQr = void 0;
        this.nQr = void 0;
        this.sQr = void 0;
        this.aQr = void 0;
        this.hQr = 0;
        this.lQr = void 0;
        this._Qr = void 0;
        this.uQr = void 0;
        this.cQr = void 0;
        this.mQr = Vector_1.Vector.Create();
        this.dQr = void 0;
        this.Jsh = !1;
        this.CQr = 10;
        this.gQr = !0;
        this.WeaponEquipInfo = void 0;
        this.fQr = (t, i) =>
        {
            this.SetWeaponVisibleByTag(i, t, !0)
        };
        this.pQr = (t, i) =>
        {
            this.SetWeaponVisibleByTag(i, t, !1)
        };
        this._Ru = () =>
        {
            for (const t of this.QKr.CharacterWeapons) t.UpdateHideEffectStateInSelfCentered()
        };
        this.I3r = (t, i) =>
        {
            var e, s;
            t?.Valid ? (e = t.GetComponent(90); this.vQr(); this.CheckAndHangWeapons(!1), (i ? (this.MQr(0), this) : (this.MQr(0); t = (i = t.GetComponent(229)).HasTag(this.oQr); s = this.Lie.HasTag(this.oQr); this.SyncParagliding(e, t || s), t && !s && (i.RemoveTag(this.oQr); this.Lie.AddTag(this.oQr)), e)).OpenParagliding(!1); this.SoarWing && e.SoarWing && (this.$gl(); this.SoarWing.GetAnimInstance()?.SyncAnimStates(e.SoarWing.GetAnimInstance()))) : this.OpenParagliding(!1)
        };
        this.EQr = (t, i) =>
        {
            !i || this.ParaglidingIsOpen || this.Entity.GetComponent(194).MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Glide || this.OpenParagliding(!0)
        };
        this.SQr = (t, i) =>
        {
            !i && this.ParaglidingIsOpen && (i = EffectSystem_1.EffectSystem.SpawnEffect(this.ActorComp.Actor; this.ActorComp.Actor.Mesh.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.GLIDEING_SOCKETNAME, 1), "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Huaxiang_End.DA_Fx_Group_Huaxiang_End", "[CharacterWeaponComponent.OnGlidingChanged]", new EffectContext_1.EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.IsValid(i) && (i = EffectSystem_1.EffectSystem.GetEffectActor(i)) && i.IsValid() && i.K2_AttachToComponent(this.Paragliding, FNameUtil_1.FNameUtil.EMPTY, 0, 0, 0, !1); this.OpenParagliding(!1); this.Lie.RemoveTag(this.oQr))
        };
        this.yQr = (t, i) =>
        {
            this.ParaglidingIsHover = i;
            var e = this.Paragliding.GetAnimInstance();
            e && e.SetHover(i)
        };
        this.P3r = (t, i) =>
        {
            t !== CharacterUnifiedStateTypes_1.ECharMoveState.Soar && i !== CharacterUnifiedStateTypes_1.ECharMoveState.Soar || this.$gl();
            this.ActorComp.IsMoveAutonomousProxy && !this.Xjt && this.AiWeaponConfigId && i === CharacterUnifiedStateTypes_1.ECharMoveState.KnockUp && t !== i && this.ReceiveCharacterKnockUpDropWeapon()
        };
        this.L3r = () =>
        {
            this.SoarWing && this.SoarWingConfig && (this.SoarWing.SetAnimClass(void 0), ResourceSystem_1.ResourceSystem.LoadAsync(this.SoarWingConfig.动画蓝图.ToAssetPathName(), UE.Class; t =>
            {
                this.SoarWing.SetAnimClass(t);
                this.SoarWing.GetAnimInstance() || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "SetNewSoarWing Error!", ["Mesh";
this.SoarWing?.SkeletalMesh?.GetName()], ["NewClass", t?.GetName()])
            }))
        };
        this.IQr = (t, i) =>
        {
            i ? EffectSystem_1.EffectSystem.IsValid(this.HuluHideEffect) || (i = ModelUtil_1.ModelUtil.GetModelConfig(this.WKr); this.MQr(0); this.HuluHideEffect = EffectSystem_1.EffectSystem.SpawnEffect(this.ActorComp.Actor; this.ActorComp.Actor.Mesh.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.HULU_EFFECT_SOCKET_NAME, 1), i.DA.AssetPathName?.toString(), "[CharacterWeaponComponent.OnHuluHandEffectShowChanged]", new EffectContext_1.EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.IsValid(this.HuluHideEffect) && (i = EffectSystem_1.EffectSystem.GetEffectActor(this.HuluHideEffect)) && i.IsValid() && i.K2_AttachToComponent(this.ActorComp.Actor.Mesh, CharacterNameDefines_1.CharacterNameDefines.HULU_EFFECT_SOCKET_NAME, 2, 2, 2, !1)) : (EffectSystem_1.EffectSystem.IsValid(this.HuluHideEffect) && (EffectSystem_1.EffectSystem.StopEffectById(this.HuluHideEffect, "[CharacterWeaponComponent.OnHuluHandEffectShowChanged]", !0); this.HuluHideEffect = 0); this.Lie.HasTag(-1775045118) || this.SetHuluHidden(!1))
        };
        this.TQr = (t, i) =>
        {
            i ? (this.MQr(1); this.SetHuluHidden(this.$Wf, !1)) : (this.MQr(0); this.SetHuluHidden(!1))
        };
        this.LQr = (t, i) =>
        {
            switch (this.hQr)
            {
                case 0:
                    this.SetHuluHidden(i, !0, !0);
                    break;
                case 1:
                    this.SetHuluHidden(i, !1)
            }
        };
        this.DQr = new Set;
        this.RQr = (t, i) =>
        {
            i ? this.DQr.add(t) : this.DQr.delete(t)
        };
        this.UQr = () =>
        {
            this.AQr()
        };
        this.rc_ = new Set;
        this.Ujy = new Set;
        this.mfu = void 0;
        this.$gl = () =>
        {
            this.mfu = TimerSystem_1.TimerSystem.Next(() =>
            {
                this.SoarWing?.SetHiddenInGame(!this.W7c());
                this.mfu = void 0
            })
        }
    }
    static get Dependencies()
    {
        return [3]
    }
    get _Pr()
    {
        return this.KKr
    }
    set _Pr(t)
    {
        this.KKr !== t && (this.KKr = t; this.Nqc(this.QKr?.CharacterWeapons[0]); this.Nqc(this.QKr?.CharacterWeapons[1]); this.Lie) && (0 === t ? this.Lie.HasTag(-2075724632) || this.Lie.AddTag(-2075724632) : this.Lie.HasTag(-2075724632) && this.Lie.RemoveTag(-2075724632))
    }
    SetParaglidingIsAscent(t)
    {
        this.ParaglidingIsAscent = t;
        var i = this.Paragliding.GetAnimInstance();
        i && i.SetDash(t)
    }
    OnInitData()
    {
        return this.dQr = new UE.TransformDouble;
        this.WeaponEquipInfo = new WeaponEquipInfo, !0
    }
    OnInit()
    {
        return !0
    }
    OnActivate()
    {
        return TimerSystem_1.TimerSystem.Next(() =>
        {
            this.Lie?.HasTag(skinTag) && (this.Lie?.RemoveTag(skinTag); this.Lie?.AddTag(skinTag))
        }), ConcomitantWeaponHelper_1.ConcomitantWeaponHelper.SyncWeaponToConcomitants(this.Entity), !0
    }
    OnStart()
    {
        if (this.ActorComp = this.Entity.CheckGetComponent(3); this.oRe = this.Entity.GetComponent(196); this.Lie = this.Entity.GetComponent(229); this.y5r = this.Entity.GetComponent(58); this.I5r = this.Entity.GetComponent(194); this.Xjt = this.ActorComp.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks.X4S; this.zKr = this.Xjt || 4 === this.ActorComp.CreatureData.GetBaseInfo()?.Category.MonsterMatchType || !!ConcomitantWeaponHelper_1.ConcomitantWeaponHelper.GetConcomitantWeaponSubMeshNames(this.Entity); this.iQr = 0; this.AiItemMarkId = 0, !this.ActorComp) return !1;
        this.Sba();
        this.PQr();
        this.xQr();
        var t = this.ActorComp.CreatureData.GetParaglidingSkinId();
        t = (0 < t ? (t = ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinConfig(t); this.wQr(t.ModelId)) : (t = ConfigManager_1.ConfigManager.SkinConfig.GetDefaultFlySkinModelId(1); this.wQr(t)); this.ActorComp.CreatureData.GetSoarWingSkinId());
        if (0 < t ? (t = ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinConfig(t); this.Xgl(t.ModelId)) : (t = ConfigManager_1.ConfigManager.SkinConfig.GetDefaultFlySkinModelId(0); this.Xgl(t)); this.Xjt)
        {
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.SoarTypeChange; this.$gl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationAdd; this._Ru), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationRemove; this._Ru);
            this.oQr = 1905601506;
            this.rQr = this.Lie.ListenForTagAddOrRemove(this.oQr; this.EQr);
            this.nQr = this.Lie.ListenForTagAddOrRemove(262865373; this.SQr);
            this.sQr = this.Lie.ListenForTagAddOrRemove(921953316; this.yQr);
            this._Qr = this.Lie.ListenForTagAddOrRemove(-1660069905; this.IQr);
            this.lQr = this.Lie.ListenForTagAddOrRemove(507209871; this.TQr);
            this.uQr = this.Lie.ListenForTagAddOrRemove(-1775045118; this.LQr);
            this.BQr();
            this.InitWeaponVisibleData();
            this.gYs();
            for (const i of this.QKr.CharacterWeapons) this.bQr(i, !0, !1, !0, 0, "OnStart-InitHide");
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.P3r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharChangeMeshAnim; this.L3r)
        }
        return !0
    }
    OnEntitySoarWingOrParaglidingSkinChangeNotify(t)
    {
        for (const e of t.cGc)
        {
            let t = 0;
            t = 0 < e.Z7n ? ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinConfig(e.Z7n).ModelId : ConfigManager_1.ConfigManager.SkinConfig.GetDefaultFlySkinModelId(e._Gc);
            var i = this.Entity.GetComponent(0);
            1 === e._Gc ? (i?.SetParaglidingSkinId(e.Z7n); this.wQr(t)) : 0 === e._Gc && (i?.SetSoarWingSkinId(e.Z7n); this.Xgl(t))
        }
    }
    OnEnd()
    {
        return this.Xjt && (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.SoarTypeChange; this.$gl), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationAdd; this._Ru), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationRemove; this._Ru), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.P3r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharChangeMeshAnim; this.L3r)), !0
    }
    OnTick(t)
    {
        this.zKr && this.CheckAndHangWeapons(!0);
        for (const e of this.ZKr)
        {
            var i;
            if (e.Index < 0)
                for (const s of this.QKr.CharacterWeapons) e.NormaState || s.VisibleHelper.EnableHiddenInGameByExtraVisibleType(e.ExtraType, !0);
            this.bQr(s, e.Hide, e.WithEffect, e.NormaState, e.ExtraType, "OnTick-AllWeapons");
            else e.Index < this.QKr.CharacterWeapons.length ? (i = this.QKr.CharacterWeapons[e.Index], e.NormaState || i.VisibleHelper.EnableHiddenInGameByExtraVisibleType(e.ExtraType, !0); this.bQr(i, e.Hide, e.WithEffect, e.NormaState, e.ExtraType, `OnTick-Weapon[${e.Index}]`)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 6, "隐藏武器选择了错误的武器序号", ["index", e.Index], ["BP";
this.ActorComp.Actor.GetName()])
        }
        if ((this.ZKr.length = 0) === this._Pr && 0 < this.DQr.size)
            for (const h of this.QKr.CharacterWeapons) this.bQr(h, !0, !0, !0, 0, "OnTick-HideTags");
        this.qQr(t);
        this.GQr();
        this.NQr()
    }
    OnClear()
    {
        this.ClearWeaponVisibleData();
        this.QKr?.Destroy();
        this.QKr = void 0, EffectSystem_1.EffectSystem.IsValid(this.HuluHideEffect) && (EffectSystem_1.EffectSystem.StopEffectById(this.HuluHideEffect, "[CharacterWeaponComponent.OnClear]", !0); this.HuluHideEffect = 0);
        this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0);
        this.JKr && (TimerSystem_1.TimerSystem.Remove(this.JKr); this.JKr = void 0);
        this.mfu && (TimerSystem_1.TimerSystem.Remove(this.mfu); this.mfu = void 0);
        this.Xjt ? (this.rQr.EndTask(); this.nQr.EndTask(); this.sQr.EndTask(); this.rQr = void 0; this.nQr = void 0; this.sQr = void 0; this._Qr.EndTask(); this._Qr = void 0; this.uQr.EndTask(); this.uQr = void 0; this.lQr.EndTask(); this.lQr = void 0; this.aQr.forEach(t =>
        {
            t.EndTask()
        }); this.aQr = []) : (this.ClearWeaponForAi(); this.AiWeaponConfigId = 0);
        var t = this.Paragliding?.GetAnimInstance();
        return t?.DebugDestructText && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 6, "Paragliding OnClear", ["DebugDestructText", t.DebugDestructText]); t.DebugDestructText = ""), !0
    }
    OnEnable()
    {
        this.GQr()
    }
    OnDisable(t)
    {
        this.GQr()
    }
    BQr()
    {
        this.Lie.HasTag(this.oQr) && this.OpenParagliding(!0)
    }
    PQr()
    {
        this.QKr = new CharacterWeaponMesh_1.CharacterWeaponMesh;
        var t;
        i = this.ActorComp.Actor.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
        e = new Array;
        for (let t = 0; t < i.Num();
            ++t)
        {
            var s = i.Get(t);
            s instanceof UE.SkeletalMeshComponent && s.GetName().startsWith("WeaponCase") && (e.push(s); s.bAbsoluteScale = !1)
        }
        this.Xjt ? (t = this.Entity.GetComponent(0).GetRoleConfig().WeaponScale; this.mQr.Set(t[0], t[1], t[2]); this.dQr.SetScale3D(this.mQr.ToUeVector())) : this.mQr.Set(1, 1, 1);
        this.QKr.Init(e; this.ActorComp.Actor.Mesh; this.ActorComp.Actor, !1), 0 < this.QKr.CharacterWeapons.length && (this.Xjt ? (this.OQr(); this.EquipWeaponForRole(); this.kQr(); this.UT1()) : this.zKr && (this.OQr(); this.kQr(); this.mQr.FromUeVector(this.QKr?.CharacterWeapons[0].Mesh.RelativeScale3D)));
        this.zKr || this.FQr()
    }
    OQr()
    {
        var t = this.Entity.GetComponent(0).GetModelConfig();
        i = t.NormalSockets;
        e = t.BattleSockets;
        i.Num() !== e.Num() && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "角色设置武器失败,两种类型槽位数量不统一", ["Id";
this.ActorComp.Actor.GetName()], ["ModelId", t.ID]), (i.Num() > this.QKr.CharacterWeapons.length || e.Num() > this.QKr.CharacterWeapons.length) && (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "角色设置武器失败,角色蓝图武器组件少于武器数量配置", ["Id";
this.ActorComp.Actor.GetName()], ["ModelId", t.ID]); this.QKr.ChangeCharacterWeapons(i.Num()));
        let s = 0;
        for (const h of this.QKr.CharacterWeapons) h.NormalSocket = FNameUtil_1.FNameUtil.GetDynamicFName(i.Get(s));
        h.BattleSocket = FNameUtil_1.FNameUtil.GetDynamicFName(e.Get(s)), ++s
    }
    kQr()
    {
        this._Pr = 0;
        for (const t of this.QKr.CharacterWeapons) this.W7o(t, t.NormalSocket; this.dQr, !1);
        this.JKr = void 0
    }
    FQr()
    {
        this.VQr();
        var t = this.ActorComp.CreatureData?.ComponentDataMap.get("fys");
        t && ((t = t.fys?.zys) ? (this.RegisterCharacterDropWeaponEvent(t); this.ChangeWeaponByWeaponByConfigId(t)) : (this._Pr = -1; this.WeaponIn(!1, 0, "CreateWeaponMeshForOther")))
    }
    wQr(t)
    {
        var i;
        this.Xjt && (this.Paragliding || ((i = this.ActorComp.Actor.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1, CharacterNameDefines_1.CharacterNameDefines.PARAGLIDING_MESH_COMP_NAME)).K2_AttachToComponent(this.ActorComp.Actor.Mesh, CharacterNameDefines_1.CharacterNameDefines.GLIDEING_SOCKETNAME, 0, 0, 0, !0); this.Paragliding = i; this.ActorComp.Actor.CharRenderingComponent.AddComponentByCase(7; this.Paragliding)); this.SetNewParagliding(t); this.Paragliding.D_K2_SetRelativeLocation(Vector_1.Vector.ZeroVectorProxy.ToUeVector(), !1, void 0, !1); this.Paragliding.K2_SetRelativeRotation(glideRelativeRotator, !1, void 0, !1); this.Paragliding.D_SetWorldScale3D(Vector_1.Vector.OneVectorProxy.ToUeVector()); this.HQr(!0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Weapon", 58, "加载滑翔伞", ["location";
this.Paragliding?.D_K2_GetComponentLocation()?.ToString()], ["characterLocation";
this.ActorComp?.ActorLocation?.ToString()], ["modelConfigId", t])
    }
    Xgl(t)
    {
        var i, e;
        this.Xjt && (i = SoarById_1.configSoarById.GetConfig(this.ActorComp.CreatureData.GetRoleConfig().RoleBody)) && (this.SoarWing || ((e = this.ActorComp.Actor.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1, CharacterNameDefines_1.CharacterNameDefines.SOAR_WING_MESH_COMP_NAME)).K2_AttachToComponent(this.ActorComp.Actor.Mesh, new UE.FName(i.HangSocket), 0, 0, 0, !0); this.SoarWing = e; this.ActorComp.Actor.CharRenderingComponent.AddComponentByCase(12, e)); this.SoarWing.K2_SetRelativeTransform(MathUtils_1.MathUtils.DefaultTransform, !1, void 0, !1); this.$gl(); this.SoarWingConfig = ModelUtil_1.ModelUtil.GetModelConfig(t), ResourceSystem_1.ResourceSystem.LoadAsync(this.SoarWingConfig.网格体.ToAssetPathName(), UE.SkeletalMesh; i =>
        {
            this.SoarWing.SetSkeletalMesh(i, !1), ResourceSystem_1.ResourceSystem.LoadAsync(this.SoarWingConfig.动画蓝图.ToAssetPathName(), UE.Class; t =>
            {
                this.SoarWing.SetAnimClass(t);
                this.SoarWing.GetAnimInstance() || Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "SetNewSoarWing Error!", ["Mesh", i?.GetName()], ["NewClass", t?.GetName()])
            })
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Weapon", 6, "加载翱翔翼", ["location";
this.SoarWing?.D_K2_GetComponentLocation()?.ToString()], ["characterLocation";
this.ActorComp?.ActorLocation?.ToString()])
    }
    HQr(t)
    {
        var i;
        e = this.Paragliding.GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.ROOT, 0);
        3 < e.GetScale3D().Z && (i = this.ActorComp?.Actor.Mesh?.GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines.GLIDEING_SOCKETNAME, 0), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "1136590 Paragliding scale error.", ["Actor";
this.ActorComp?.Actor.GetName()], ["BindSocket", i?.GetScale3D()], ["ParaglidingMesh";
this.Paragliding.K2_GetComponentScale()], ["ParaglidingRoot";
e.GetScale3D()]);
        this.ParaglidingIsOpen = !t, TimerSystem_1.TimerSystem.Next(() =>
        {
            this.Paragliding.SetHiddenInGame(!this.ParaglidingIsOpen)
        })
    }
    OpenParagliding(t)
    {
        var i, e;
        this.ParaglidingIsOpen = t, GameSettingsDeviceRender_1.GameSettingsDeviceRender.ApplyKuroFITranslucentEnhance(t);
        this.Paragliding && ((i = this.Paragliding.GetAnimInstance()) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Weapon", 58, "打开滑翔伞", ["bOpen", t], ["location";
this.Paragliding?.D_K2_GetComponentLocation()?.ToString()], ["characterLocation";
this.ActorComp?.ActorLocation?.ToString()]), t && (e = this.y5r?.GetAkComponent()) && AudioSystem_1.AudioSystem.PostEvent("play_role_com_paragliding_open", e); i.SetOpenParagliding(t), i.SyncAnimStates(void 0); this.HQr(!t), t || UE.KuroAnimLibrary.EndAnimNotifyStates(i)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Weapon", 58, "打开滑翔伞: 异步未加载完成返回"))
    }
    SetNewParagliding(t)
    {
        const i = ModelUtil_1.ModelUtil.GetModelConfig(t);
        ResourceSystem_1.ResourceSystem.LoadAsync(i.网格体.ToAssetPathName(), UE.SkeletalMesh; e =>
        {
            this.Paragliding.SetSkeletalMesh(e, !1), ResourceSystem_1.ResourceSystem.LoadAsync(i.动画蓝图.ToAssetPathName(), UE.Class; t =>
            {
                this.Paragliding.SetAnimClass(t);
                this.ParaglidingIsOpen && this.OpenParagliding(!0);
                var i = this.Paragliding.GetAnimInstance();
                i ? (i.DebugDestructText = `Owner: ${this.ActorComp?.Owner?.GetName()}, Self: ${this.Paragliding?.GetName()} entityId: ${this.Entity.Id} pbDataId: ` + this.ActorComp?.CreatureData.GetPbDataId(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, i.DebugDestructText)) : Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "SetNewParagliding Error!", ["Mesh", e?.GetName()], ["NewClass", t?.GetName()])
            })
        })
    }
    SyncParagliding(t; i = !0)
    {
        this.HQr(!t.ParaglidingIsOpen), t.HQr(!0);
        t = t.Paragliding.GetAnimInstance();
        i && this.Paragliding.GetAnimInstance()?.SyncAnim(t), t?.SyncAnim(void 0), UE.KuroAnimLibrary.EndAnimNotifyStates(t)
    }
    xQr()
    {
        this.Xjt && (this.HuluHideEffect = 0; this.cQr = void 0; this.jQr(this.TVd()))
    }
    jQr(i)
    {
        if (this.WKr !== i)
        {
            this.$Wf = !1;
            this.Hulu ? this.ActorComp.Actor.CharRenderingComponent.RemoveComponentByCase(6) : ((t = this.ActorComp.Actor.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1, CharacterNameDefines_1.CharacterNameDefines.HULU_MESH_COMP_NAME)).K2_AttachToComponent(this.ActorComp.Actor.Mesh, CharacterNameDefines_1.CharacterNameDefines.HULU_SOCKET_NAME, 0, 0, 0, !0); t.SetAnimationMode(2); this.Hulu = t; this.MQr(0));
            var t = ModelUtil_1.ModelUtil.GetModelConfig(i);
            if (t)
            {
                this.WKr = i;
                const e = CalabashMeshByMeshId_1.configCalabashMeshByMeshId.GetConfig(this.WKr);
                e?.OldEffects.forEach((t, i) =>
                {
                    i = e.NewEffects[i];
                    this.ActorComp.ReplaceEffectMap.set(t, i)
                });
                this.$Wf = !!e && 0 < e.HideParaglider, ResourceSystem_1.ResourceSystem.LoadAsync(t.网格体.ToAssetPathName(), UE.SkeletalMesh; t =>
                {
                    t ? (this.Hulu.SetSkeletalMesh(t); this.ActorComp.Actor.CharRenderingComponent.AddComponentByCase(6; this.Hulu); this.SetHuluHidden(!1, !0, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "该葫芦Id没有配置网格体", ["Id", i])
                })
            }
            else t = this.Entity.GetComponent(0), Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "该葫芦Id没有配置Config", ["Id", i], ["roleId", t?.GetRoleId()])
        }
    }
    MQr(e)
    {
        if (e !== this.hQr)
        {
            let t = void 0;
            i = FNameUtil_1.FNameUtil.EMPTY;
            switch (e)
            {
                case 0:
                    i = CharacterNameDefines_1.CharacterNameDefines.HULU_SOCKET_NAME;
                    t = this.ActorComp.Actor.Mesh;
                    break;
                case 1:
                    i = CharacterNameDefines_1.CharacterNameDefines.HULU_GLIDEING_SOCKET_NAME;
                    t = this.Paragliding
            }
            this.Hulu.K2_AttachToComponent(t, i, 0, 0, 0, !0);
            this.hQr = e
        }
    }
    GetHuluId()
    {
        return this.WKr
    }
    SetHuluHidden(t; i = !0; e = !1)
    {
        let s = t;
        h = i;
        this.Mba && 0 === this.hQr && (s = !0; h = !1), e && this.Hulu.bHiddenInGame === s || (h ? s ? (this.cQr && 0 <= this.cQr && (this.ActorComp.Actor.CharRenderingComponent.RemoveMaterialControllerData(this.cQr); this.cQr = void 0); this.Hulu.SetHiddenInGame(t)) : (this.cQr && 0 <= this.cQr && (this.ActorComp.Actor.CharRenderingComponent.RemoveMaterialControllerData(this.cQr); this.cQr = void 0); this.Hulu.SetHiddenInGame(!0), ResourceSystem_1.ResourceSystem.LoadAsync("/Game/Aki/Effect/MaterialController/Common/DA_Fx_HuluStart.DA_Fx_HuluStart", UE.PD_CharacterControllerData_C; t =>
        {
            1 !== this.hQr && (this.cQr = this.ActorComp.Actor.CharRenderingComponent.AddMaterialControllerData(t); this.Hulu.SetHiddenInGame(!1))
        })) : (this.cQr && 0 <= this.cQr && (this.ActorComp.Actor.CharRenderingComponent.RemoveMaterialControllerData(this.cQr); this.cQr = void 0); this.Hulu.SetHiddenInGame(s)))
    }
    OnEntityHuluSkinChangeNotify(t)
    {
        this.jQr(this.TVd(t))
    }
    TVd(t = 0)
    {
        let i = 0;
        var t = 0 === t ? this.Entity.GetComponent(0)?.HuluSkinId ?? 0 : t;
        return i = 0 < t ? ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfig(t).ModelId : (t = this.Entity.GetComponent(0); t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.GetRoleId()), CharacterUtils_1.CharacterUtils.GetHuluModelId(t.PartyId))
    }
    VQr()
    {
        this.AiWeaponConfigId = 0
    }
    ClearWeaponForAi()
    {
        this._Pr = 0;
        this.QKr?.ChangeCharacterWeapons(0);
        this.AiItemMarkId = 0;
        this.UnRegisterCharacterDropWeaponEvent()
    }
    ChangeWeaponByWeaponByConfigId(t)
    {
        var i = ModelManager_1.ModelManager.AiWeaponModel.GetWeaponConfigByConfigId(t; this.Entity);
        i ? this.ChangeWeaponByWeaponSocketItem(i) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "Ai改变武器失败,原因Config配置错误", ["Id";
this.ActorComp.Actor.GetName()], ["Char";
this.ActorComp.Actor.GetName()], ["Item config id", t])
    }
    ChangeWeaponByWeaponSocketItem(t)
    {
        this.OldWeaponHidden();
        this._Pr = 1;
        this.eQr = t;
        this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0);
        t = this.QKr.ChangeCharacterWeapons(this.eQr.Meshes.Num());
        this.ActorComp.Actor.CharRenderingComponent.Init(this.ActorComp.Actor.RenderType);
        let i = 0;
        for (const s of t)
        {
            var e = this.eQr.Meshes.Get(i);
            const h = s.Mesh;
            o = this.eQr.WeaponEffectPath.AssetPathName?.toString();
            a = e.AnimInstanceSoftPtr.ToAssetPathName();
            h instanceof UE.SkeletalMeshComponent && ResourceSystem_1.ResourceSystem.LoadAsync(e.MeshSoftPtr.ToAssetPathName(), UE.SkeletalMesh; t =>
            {
                h.SetSkeletalMesh(t), a && "" !== a && ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.Class; t =>
                {
                    h.SetAnimClass(t)
                }), o && ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.PD_CharacterControllerData_C; t =>
                {
                    s.BattleEffectId = this.ActorComp.Actor.CharRenderingComponent.AddMaterialControllerData(t)
                })
            });
            s.WeaponHidden = !1;
            s.BattleEffectId = void 0;
            s.BattleSocket = e.SocketName, ++i
        }
        this.WeaponOutInternal(0, "ChangeWeaponByWeaponSocketItem");
        this.eQr = void 0;
        this.tQr = void 0;
        this.tQr && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "Ai改变武器失败,Config没有被清理", ["Id";
this.tQr])
    }
    EquipWeaponForRole()
    {
        var t = this.Entity.GetComponent(0).ComponentDataMap.get("Lys")?.Lys;
        return !!t && this.EquipWeaponForRoleByWeaponComponent(t)
    }
    EquipWeaponForRoleByWeaponComponent(t)
    {
        if (!this.WeaponEquipInfo.SetData(t)) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "[武器组件]获取武器配置失败 pb", ["Character";
this.ActorComp?.Actor.GetName()], ["ConfigId";
this.ActorComp?.CreatureData.GetRoleId()], ["weaponId", t.zys ?? void 0], ["WeaponBreachLevel", t.fTs ?? void 0]), !1;
        var i = this.WeaponEquipInfo.WeaponConfig;
        if (!i) return !1;
        this.Jsh = noHideEffectWeaponIds.has(t.zys);
        this.gQr = 0 < i.HiddenTime;
        this.CQr = i.HiddenTime;
        t = this.g_l();
        return this.C_l(t.Models, t.BuffIds)
    }
    g_l()
    {
        let t = [];
        i = [];
        var e;
        s = this.ActorComp.CreatureData.GetWeaponSkinId();
        return 0 < s ? (e = ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfig(s); t = e.Models; i = e.Effect ?? []) : t = this.WeaponEquipInfo.WeaponConfig.Models, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "初始化武器皮肤", ["weaponSkinId", s], ["modelIds", t], ["buffIds", i]),
        {
            Models: t,
            BuffIds: i
        }
    }
    C_l(n; t = [])
    {
        if (n.length !== this.QKr.CharacterWeapons.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "角色配置武器失败 蓝图武器component数量与配置数量不配置", ["Id";
this.tQr], ["ModelIds", n]), !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "开始设置武器模型", ["modelIds", n]);
        let r = 1;
        for (let t = 0; t < this.iQr;
            ++t) this.ActorComp.Actor.CharRenderingComponent.RemoveComponentByCase(r), r += 1;
        let i = 0;
        this.Jsh = !1, 0 < this.rc_.size && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "设置武器模型过期，丢弃此次"); this.rc_.forEach(t =>
        {
            ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t)
        }); this.rc_.clear());
        for (const _ of n)
        {
            this.Jsh = this.Jsh || noHideEffectWeaponIds.has(_);
            const f = this.QKr.CharacterWeapons[i].Mesh;
            if (f instanceof UE.SkeletalMeshComponent)
            {
                const r = 1 + i;
                c = ModelUtil_1.ModelUtil.GetModelConfig(_);
                var e;
                c && (e = ResourceSystem_1.ResourceSystem.LoadAsync(c.网格体.ToAssetPathName(), UE.SkeletalMesh; t =>
                {
                    if (t)
                    {
                        var i = f.GetNumMaterials();
                        for (let t = 0; t < i;
                            ++t) f.SetMaterial(t, void 0);
                        var e = t.Materials;
                        s = e.Num();
                        f.SetAnimClass(void 0);
                        f.SetSkeletalMesh(t);
                        for (let t = 0; t < s;
                            ++t) f.SetMaterial(t; e.Get(t).MaterialInterface);
                        t = c.动画蓝图.ToAssetPathName();
                        t && "" !== t && ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class; t =>
                        {
                            t && f.SetAnimClass(t)
                        });
                        this.ActorComp.Actor.CharRenderingComponent.AddComponentByCase(r, f);
                        const h = c.DA.AssetPathName?.toString();
                        if (h && "" !== h)
                        {
                            const o = f.SkeletalMesh;
                            a = ControllerHolder_1.ControllerHolder.WeaponController;
                            Promise.all([a.LoadCharacterRenderingFunctionLibraryAsync(), a.LoadWeaponLevelMaterialDataAsync(h)]).then(([, t]) =>
                            {
                                t && f.SkeletalMesh === o && (a.ApplyWeaponLevelMaterial(f, t; this.WeaponEquipInfo.WeaponBreachLevel), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 26, "设置武器换色", ["materialData", h], ["level";
this.WeaponEquipInfo.WeaponBreachLevel])
                            })
                        }
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "设置武器模型完成", ["modelId", _], ["weaponCount", n.length]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharacterWeaponLoaded; f.GetName())
                    }
                }); this.rc_.add(e), ++i)
            }
        }
        return this.iQr = i, 0 < this.ActorComp.CreatureData.GetWeaponSkinId() ? this.Lie?.AddTag(skinTag) : this.Lie?.RemoveTag(skinTag);
        this.xjy(t), !0
    }
    xjy(t)
    {
        if (this.Xjt)
        {
            var i = this.Entity.GetComponent(234);
            if (i)
            {
                var e = new Set(t);
                for (const s of this.Ujy) e.has(s) || (i.RemoveBuff(s, -1, "武器皮肤buff移除", -1n); this.Ujy.delete(s));
                for (const h of e) this.Ujy.has(h) || (i.AddBuff(h,
                {
                    InstigatorId: i.CreatureDataId,
                    PreMessageId: -1n,
                    Reason: "武器皮肤buff添加"
                }); this.Ujy.add(h))
            }
        }
    }
    OnEquipWeaponForRoleNotify(t)
    {
        this.EquipWeaponForRoleByWeaponComponent(t.Lys), ConcomitantWeaponHelper_1.ConcomitantWeaponHelper.SyncWeaponToConcomitants(this.Entity)
    }
    OnEntityEquipSkinChangeNotify(t)
    {
        var i;
        t = t.lI_.yI_;
        this.ActorComp.CreatureData.SetWeaponSkinId(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 4, "服务器下发武器皮肤", ["weaponSkinId", t]);
        0 === t ? this.C_l(this.WeaponEquipInfo.WeaponConfig.Models) : (i = (t = ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfig(t)).Models; this.C_l(i, t.Effect ?? [])), ConcomitantWeaponHelper_1.ConcomitantWeaponHelper.SyncWeaponToConcomitants(this.Entity)
    }
    CheckAndHangWeapons(t)
    {
        0 === this._Pr ? this.Lie.HasTag(-1348147833) && this.WeaponOut(0, "武器切换到手") : this.oRe?.Valid && !(this.oRe.BattleIdleEndTime <= 0) || this.Lie.HasTag(-1348147833) || this.oRe.Valid && this.oRe.MainAnimInstance && !(this.oRe.MainAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.KEEP_WEAPON_OUT_NAME, 0) < KEEP_WEAPON_OUT_THREADHOLD) || this.WeaponIn(t, 0, "CheckAndHangWeapons")
    }
    HideWeaponsWhenHideBones(i, e)
    {
        if (this.ActorComp)
        {
            var s = CharacterNameDefines_1.CharacterNameDefines.ROOT;
            for (const h of this.QKr.CharacterWeapons)
            {
                let t = h.Mesh.GetAttachSocketName();
                if (!FNameUtil_1.FNameUtil.IsEmpty(t))
                {
                    for (; !s.op_Equality(t) && !e.op_Equality(t);) t = this.ActorComp.Actor.Mesh.GetParentBone(t);
                    t.op_Equality(e) && h.Mesh.SetHiddenInGame(i)
                }
            }
        }
    }
    qQr(t)
    {
        if (!(this.$Kr >= this.XKr) && this.ActorComp)
        {
            this.$Kr += t;
            var i = Math.min(this.$Kr / this.XKr, 1);
            for (const e of this.QKr.CharacterWeapons) UE.KismetMathLibrary.D_TLerp(e.LerpStartTransform, e.LerpEndTransform, i).SetScale3D(this.mQr.ToUeVector()), e.Mesh.D_K2_SetRelativeTransform(UE.KismetMathLibrary.D_TLerp(e.LerpStartTransform, e.LerpEndTransform, i), !1, void 0, !1)
        }
    }
    WeaponInInternal(t; i = 0; e = "")
    {
        if (this._Pr = 0; this.ActorComp)
            if (this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0); this.JKr && (TimerSystem_1.TimerSystem.Remove(this.JKr); this.JKr = void 0), CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CharacterWeaponComponent.WeaponInInternal", ["Reason", e], ["ShowWeaponAfterHide";
this.gQr]); this.gQr)
                if (this.JKr = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.HideWeapon(-1, !0, !0, !1, 0, "WeaponInInternal-DelayHide");
                        this.JKr = void 0
                    }; this.CQr * HIDE_WEAPON_AFTER_WEAPON_IN_DELAY); this.XKr = i, (this.$Kr = 0) < i || !t)
                    for (const s of this.QKr.CharacterWeapons) this.W7o(s, s.NormalSocket; this.dQr, 0 < i);
        this.bQr(s, !1, !0, !0, 0, "WeaponInInternal-NoEffect");
        else
        {
            for (const h of this.QKr.CharacterWeapons) h.BattleEffectId = this.ActorComp.Actor.CharRenderingComponent.AddMaterialControllerData(this.ActorComp.Actor.WeaponInEffect), h.WeaponHidden || this.bQr(h, !0, !0, !0, 0, "WeaponInInternal-WithEffect");
            this.YKr = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.YKr = void 0;
                for (const t of this.QKr.CharacterWeapons) this.W7o(t, t.NormalSocket; this.dQr, 0 < i);
                this.bQr(t, !1, !0, !0, 0, "WeaponInInternal-DelayedShow")
            }, WEAPON_IN_DELAY)
        }
        else
            for (const o of this.QKr.CharacterWeapons) this.W7o(o, o.NormalSocket; this.dQr, 0 < i);
        this.bQr(o, !0, !0, !0, 0, "WeaponInInternal-NoShow")
    }
    WeaponIn(t; i = 0; e = "")
    {
        0 !== this._Pr && this.WeaponInInternal(t, i, e)
    }
    OldWeaponHidden()
    {
        if (this.ActorComp)
        {
            this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0);
            for (const t of this.QKr.CharacterWeapons) this.bQr(t, !0, !0, !0, 0, "OldWeaponHidden")
        }
    }
    WeaponOutInternal(t = 0; i = "")
    {
        if (this._Pr = 1; this.ActorComp)
        {
            this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0);
            this.JKr && (TimerSystem_1.TimerSystem.Remove(this.JKr); this.JKr = void 0), 0 < (this.XKr = t) && (this.$Kr = 0), CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CharacterWeaponComponent.WeaponOutInternal", ["Reason", i]);
            for (const e of this.QKr.CharacterWeapons) this.W7o(e, e.BattleSocket; this.dQr, 0 < t);
            this.bQr(e, !1, !0, !0, 0, "WeaponOutInternal"), e.BattleEffectId && (this.ActorComp.Actor.CharRenderingComponent.RemoveMaterialControllerData(e.BattleEffectId); e.BattleEffectId = 0)
        }
    }
    WeaponOut(t = 0; i = "")
    {
        1 !== this._Pr && this.WeaponOutInternal(t, i)
    }
    W7o(t, i, e, s)
    {
        var h = this.ActorComp.Actor.Mesh.D_GetSocketTransform(i, 0);
        e.SetScale3D(this.mQr.ToUeVector()), s && (t.LerpStartTransform = UE.KismetMathLibrary.D_ComposeTransforms(t.Mesh.D_K2_GetComponentToWorld(), h.Inverse()), t.LerpStartTransform.SetScale3D(this.mQr.ToUeVector()); t.LerpEndTransform = e), t.Mesh.K2_AttachToComponent(this.ActorComp.Actor.Mesh, i, 0, 0, 0, !0), s ? t.Mesh.D_K2_SetRelativeTransform(t.LerpStartTransform, !1, void 0, !0) : t.Mesh.D_K2_SetRelativeTransform(e, !1, void 0, !0)
    }
    ChangeWeaponHangState(t, i, e, s, h)
    {
        if (this._Pr !== t) switch (t)
        {
            case 0:
                this.WeaponIn(!1, s, h);
                break;
            case 1:
                this.WeaponOut(s, h);
                break;
            default:
                if (this._Pr = t; this.YKr && (TimerSystem_1.TimerSystem.Remove(this.YKr); this.YKr = void 0); this.JKr && (TimerSystem_1.TimerSystem.Remove(this.JKr); this.JKr = void 0), i.Num() !== this.QKr.CharacterWeapons.length || e.Num() !== this.QKr.CharacterWeapons.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "切换武器挂载需要与本身武器部件数量一样的输入数据", ["Char";
this.ActorComp.Actor.GetName()]), !1;
                0 < (this.XKr = s) && (this.$Kr = 0);
                {
                    let t = 0;
                    for (const a of this.QKr.CharacterWeapons)
                    {
                        var o = UE.KismetMathLibrary.Conv_TransformToTransformDouble(e.Get(t));
                        this.W7o(a; i.Get(t), o, 0 < s);
                        this.bQr(a, !1, !0, !0, 0, "ChangeWeaponHangState"), a.BattleEffectId && (this.ActorComp.Actor.CharRenderingComponent.RemoveMaterialControllerData(a.BattleEffectId); a.BattleEffectId = 0), ++t
                    }
                }
        }
        return !0
    }
    HideWeapon(t, i, e; s = !1; h = 0; o = "Unknown")
    {
        CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CharacterWeaponComponent.HideWeapon", ["hide", i], ["index", t], ["source", o]);
        this.ZKr.push(new HideWeaponOrder(t, i, e, s, h))
    }
    vQr()
    {
        for (const t of this.ZKr) t.WithEffect = !1
    }
    GQr()
    {
        if (this.QKr?.CharacterWeapons)
        {
            var t = this.ActorComp?.Actor.bHidden || !this.Active;
            for (const i of this.QKr.CharacterWeapons) i.SetBuffEffectsHiddenInGame(t || i.WeaponHidden)
        }
    }
    bQr(t, i; e = !0; s = !0; h = 0; o = "Unknown")
    {
        s = 0 === this._Pr && 0 < this.DQr.size || t.VisibleHelper.RequestAndUpdateHiddenInGame(i, s, h);
        if (s === t.WeaponHidden) return !1;
        i && s && t.ReleaseHideEffect(), CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CharacterWeaponComponent.HideWeaponInternal", ["NewHide", s], ["Reason", o], ["MeshName", t.Mesh.GetName()]), t.Mesh.SetHiddenInGame(s, !0), s && t.Mesh instanceof UE.SkeletalMeshComponent && (h = t.Mesh.GetAnimInstance(), UE.KuroAnimLibrary.EndAnimNotifyStates(h));
        o = t.WeaponHidden;
        return t.WeaponHidden = s, i && s && e && !o && !this.Jsh && t.ShowHideEffect(this.ActorComp?.GetReplaceEffect(CharacterWeaponMesh_1.WEAPON_HIDDEN_EFFECT));
        t.SetBuffEffectsHiddenInGame(i && s);
        this.Nqc(t), !0
    }
    RegisterCharacterDropWeaponEvent(t)
    {
        this.AiWeaponConfigId = t;
        this.CacheAiSocketItem = ModelManager_1.ModelManager.AiWeaponModel.GetWeaponConfigByConfigId(t; this.Entity);
        this.WQr(this.CacheAiSocketItem.Tag), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.UQr)
    }
    UnRegisterCharacterDropWeaponEvent()
    {
        this.AiWeaponConfigId && 0 !== this.AiWeaponConfigId && (this.CacheAiSocketItem = ModelManager_1.ModelManager.AiWeaponModel.GetWeaponConfigByConfigId(this.AiWeaponConfigId; this.Entity); this.KQr(this.CacheAiSocketItem.Tag); this.AiWeaponConfigId = 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.UQr))
    }
    ReceiveCharacterKnockUpDropWeapon()
    {
        ModelManager_1.ModelManager.AiWeaponModel.Net.SendDiscardWeaponPush(this)
    }
    AQr()
    {
        0 !== this.AiWeaponConfigId && ModelManager_1.ModelManager.AiWeaponModel.Net.SendDiscardWeaponPush(this)
    }
    WQr(t)
    {
        t = t?.TagId;
        this.Lie || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "怪物添加Tag 的TagComponent组件为初始化完成，请检查MonsterEntity的组件start顺序"), t && !this.Lie.HasTag(t) && this.Lie.AddTag(t)
    }
    KQr(t)
    {
        this.Lie.Active && this.Lie.RemoveTag(t?.TagId)
    }
    get HasWeapon()
    {
        return 1 === this._Pr
    }
    ResetWeaponTag()
    {
        this.CacheAiSocketItem = ModelManager_1.ModelManager.AiWeaponModel.GetWeaponConfigByConfigId(this.AiWeaponConfigId; this.Entity);
        this.CacheAiSocketItem && this.WQr(this.CacheAiSocketItem.Tag)
    }
    GetWeaponBreachLevel()
    {
        return this.WeaponEquipInfo ? this.WeaponEquipInfo.WeaponBreachLevel : -1
    }
    InitWeaponVisibleData()
    {
        var i = ConfigManager_1.ConfigManager.WeaponComponentConfig.GetWeaponVisibleConfig(this.Entity);
        if (i)
        {
            let t = 0;
            for (const e of this.QKr.CharacterWeapons) e.VisibleHelper.InitBaseTable(t < i.BaseType.length ? i.BaseType[t] : 0), e.VisibleHelper.InitTagHelper(this.Lie, t < i.BaseType.length ? i.VisibleTags[t] : ""; this.fQr, t < i.BaseType.length ? i.HiddenTags[t] : ""; this.pQr), t++
        }
    }
    gYs()
    {
        var t = this.ActorComp.CreatureData;
        t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t.GetRoleId());
        t = ConfigManager_1.ConfigManager.WeaponComponentConfig.GetHideWeaponTags(t);
        this.aQr = [], t.forEach(t =>
        {
            t = this.Lie.ListenForTagAddOrRemove(t; this.RQr);
            t && this.aQr.push(t)
        })
    }
    Sba()
    {
        var t;
        this.Xjt && (t = this.ActorComp.CreatureData; this.Mba = t.GetModelConfig().隐藏葫芦; this.Mba || (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.GetRoleId()); this.Mba = t?.HideHuLu ?? !1))
    }
    InitDebugWeaponVisibleDataById(t)
    {
        var i = ConfigManager_1.ConfigManager.WeaponComponentConfig.GetWeaponVisibleConfigById(t);
        let e = 0;
        for (const s of this.QKr.CharacterWeapons) s.VisibleHelper.InitBaseTable(e < i.BaseType.length ? i.BaseType[e] : 0), s.VisibleHelper.InitTagHelper(this.Lie, e < i.BaseType.length ? i.VisibleTags[e] : ""; this.fQr, e < i.BaseType.length ? i.HiddenTags[e] : ""; this.pQr), e++;
        this.HideWeapon(-1, !0, !1, !1, 0, "InitWeaponVisibleData");
        this.JKr = void 0
    }
    ClearWeaponVisibleData()
    {
        if (this.QKr?.CharacterWeapons)
            for (const t of this.QKr.CharacterWeapons) t.VisibleHelper.ClearTagHelper()
    }
    SetWeaponVisibleByTag(t, i, e)
    {
        i ? this.HideWeapon(t.Index, !e, !0, !1, 2, "SetWeaponVisibleByTag-TagExist") : this.HideWeapon(t.Index, e, !0, !1, 2, "SetWeaponVisibleByTag-TagNotExist")
    }
    GetCurrentWeaponEquipDebugInfo()
    {
        let t = "";
        t += `[武器组件]{ weaponId: ${this.WeaponEquipInfo.WeaponId}, 'WeaponBreachLevel:' ${this.WeaponEquipInfo.WeaponBreachLevel}, models:${this.WeaponEquipInfo.WeaponConfig.Models}  }
`;
        for (const e of this.QKr.CharacterWeapons)
        {
            var i = e.Mesh;
            t += `[武器组件]{ weaponMesh: ${i.SkeletalMesh.GetName()}, AnimInstance: ${i.GetAnimInstance().GetName()},         BattleSocket: ${e.BattleSocket},NormalSocket: ${e.NormalSocket} }
`
        }
        return t
    }
    GetWeaponMesh()
    {
        return this.QKr
    }
    IsCurrentWeaponHideEffectPlaying()
    {
        return !!EffectSystem_1.EffectSystem.IsValid(this.QKr?.CharacterWeapons[0]?.WeaponHideEffect ?? 0) && EffectSystem_1.EffectSystem.IsPlaying(this.QKr?.CharacterWeapons[0]?.WeaponHideEffect ?? 0)
    }
    NQr()
    {
        if (this.zKr && this.QKr?.CharacterWeapons)
            for (const t of this.QKr.CharacterWeapons) !t.WeaponHidden && EffectSystem_1.EffectSystem.IsValid(t.WeaponHideEffect) && EffectSystem_1.EffectSystem.IsPlaying(t.WeaponHideEffect) ? this.Lie.HasTag(577301498) || this.Lie.AddTag(577301498) : this.Lie.HasTag(577301498) && this.Lie.RemoveTag(577301498)
    }
    W7c()
    {
        return this.I5r?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar && 1 !== this.Entity.GetComponent(68)?.CurrentSoarType
    }
    UT1()
    {
        var t;
        this.ActorComp?.IsAutonomousProxy && (t = this.WeaponEquipInfo?.WeaponConfig?.WeaponType) && (this.QKr?.CharacterWeapons[0].InitWeaponSceneInteract(t), 3 !== t && 4 !== t || this.QKr?.CharacterWeapons[1].InitWeaponSceneInteract(t + 100))
    }
    Nqc(t)
    {
        !t || t.SceneInteractWeaponType <= 0 || t.UpdateSceneInteractEnable(0 !== this._Pr)
    }
    SetEquipWeaponModelsLoaded(i, t)
    {
        if (t && i.length !== this.QKr.CharacterWeapons.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 68, "角色配置武器(Loaded)失败 蓝图武器component数量与资源数量不配置", ["Id";
this.tQr], ["Resources", i]), !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 68, "开始设置武器模型(Loaded)", ["ResourceCount", i.length], ["WeaponCount";
this.QKr.CharacterWeapons.length], ["Resources", i]);
        let e = 1;
        for (let t = 0; t < this.iQr;
            ++t) this.ActorComp.Actor.CharRenderingComponent.RemoveComponentByCase(e), e += 1;
        let s = 0;
        var h = Math.min(i.length; this.QKr.CharacterWeapons.length);
        this.Jsh = !1;
        for (let t = 0; t < h;
            ++t)
        {
            var o = i[t];
            a = (this.Jsh = this.Jsh || noHideEffectWeaponIds.has(o.ModelId); this.QKr.CharacterWeapons[s].Mesh);
            if (a instanceof UE.SkeletalMeshComponent)
            {
                var n = 1 + s;
                r = o.Mesh;
                _ = o.AnimClass;
                if (r)
                {
                    var f = a.GetNumMaterials();
                    for (let t = 0; t < f;
                        ++t) a.SetMaterial(t, void 0);
                    var c = r.Materials;
                    d = c.Num();
                    a.SetAnimClass(void 0);
                    a.SetSkeletalMesh(r);
                    for (let t = 0; t < d;
                        ++t) a.SetMaterial(t; c.Get(t).MaterialInterface);
                    _ && a.SetAnimClass(_);
                    this.ActorComp.Actor.CharRenderingComponent.AddComponentByCase(n, a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 68, "设置武器模型完成(Loaded)", ["modelId", o.ModelId], ["WeaponIndex", s], ["weaponCount", h]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharacterWeaponLoaded; a.GetName())
                }
            }++s
        }
        return this.iQr = s, 0 < this.ActorComp.CreatureData.GetWeaponSkinId() ? this.Lie?.AddTag(skinTag) : this.Lie?.RemoveTag(skinTag), !0
    }
    ClearEquipWeaponModels()
    {
        let i = 1;
        e = 0;
        for (let t = 0; t < this.iQr;
            ++t)
        {
            this.ActorComp.Actor.CharRenderingComponent.RemoveComponentByCase(i), i += 1;
            var s = this.QKr.CharacterWeapons[e].Mesh;
            s instanceof UE.SkeletalMeshComponent && (s.SetSkeletalMesh(void 0); s.SetAnimClass(void 0)), ++e
        }
        this.iQr = 0;
        this.Jsh = !1;
        this.gQr = !1;
        this.Lie?.RemoveTag(skinTag)
    }
};
CharacterWeaponComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(90)], CharacterWeaponComponent);
exports.CharacterWeaponComponent = CharacterWeaponComponent;
//# sourceMappingURL=CharacterWeaponComponent.js.map
