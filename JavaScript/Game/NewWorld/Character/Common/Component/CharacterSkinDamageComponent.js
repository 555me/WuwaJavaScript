"use strict";
var CharacterSkinDamageComponent_1, __decorate = this && this.__decorate || function (e, t, i, s) {
    var n, a = arguments.length,
        h = a < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (h = (a < 3 ? n(h) : 3 < a ? n(t, i, h) : n(t, i)) ||
            h);
    return 3 < a && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSkinDamageComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FormationDataController_1 = require("../../../../Module/Abilities/FormationDataController"),
    CampUtils_1 = require("../Blueprint/Utils/CampUtils"),
    CharacterNameDefines_1 = require("../CharacterNameDefines"),
    SKIN_DAMAGE_TIME = 20,
    SKIN_DAMAGE_LEVEL1_COUNT = 7,
    SKIN_DAMAGE_LEVEL2_COUNT = 14,
    newDamageIntensityName = new UE.FName("DamageIntensity"),
    newDamageOnName = new UE.FName("NewDamageOn"),
    newDamageOffName = new UE.FName("NewDamageOff"),
    skinDamageTagMap = new Map([
        [0, -723474560],
        [1, -1450058230],
        [2, 430401293]
    ]);
let CharacterSkinDamageComponent = CharacterSkinDamageComponent_1 =
    class CharacterSkinDamageComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lie = void 0, this.Yjr = void 0, this
                .tec = 0, this.wNr = 0, this.zjr = 0, this.Zjr = 0, this.n8 = "", this.eWr = void 0, this.CuePath =
                "", this.IsCueIgnoreEnableSetting = !1, this.Zpe = e => {
                    this.BCe(), e ? (this.wNr = Time_1.Time.WorldTimeSeconds, this.zjr = 0) : (this.wNr = 0, this
                        .zjr = Time_1.Time.WorldTimeSeconds, this.tWr()), this.Zjr = 0
                }, this.gne = e => {
                    if (0 !== this.wNr) {
                        e = e.Attacker.GetComponent(3);
                        if (e)
                            if (2 !== CampUtils_1.CampUtils.GetCampRelationship(e.Actor.Camp, this.Hte.Actor.Camp))
                                return;
                        this.Zjr++, this.gRu()
                    }
                }, this.UQe = () => {
                    FormationDataController_1.FormationDataController.GlobalIsInFight && this.ApplySkinDamageByType(
                        2, !1, "加载2级战损贴图（复活）")
                }, this.bpr = () => {
                    this.ApplySkinDamageByType(0, !1, "战损恢复（传送）")
                }, this.q2t = e => {
                    e === this.Entity.Id && 0 !== this.zjr && Time_1.Time.WorldTimeSeconds - this.zjr >
                        SKIN_DAMAGE_TIME && this.ApplySkinDamageByType(0, !1, "战损恢复（下场）")
                }, this.Mi_ = () => {
                    this.CuePath && this.IsCueIgnoreEnableSetting ? this.ApplySkinDamage(this.CuePath, !0,
                            "战损开关改变, 存在无视开关的Cue战损") : CharacterSkinDamageComponent_1.EnableSkinDamage ? this
                        .CuePath ? this.ApplySkinDamage(this.CuePath, !1, "战损开关设置为开启, Cue战损重新生效") : this.gRu() :
                        this.ApplySkinDamageByType(0, !0, "战损开关设置为关闭")
                }
        }
        OnStart() {
            return this.EIe = this.Entity.CheckGetComponent(0), this.Hte = this.Entity.CheckGetComponent(3), this
                .Lie = this.Entity.CheckGetComponent(221), this.SkinDamageType = 0, EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnRoleGoDown, this.q2t), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.OnResetSkinDamageMode, this.Mi_), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRevive, this.UQe), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.TeleportStartEntity, this.bpr), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleGoDown, this.q2t), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnResetSkinDamageMode, this.Mi_), EventSystem_1
                .EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRevive, this
                    .UQe), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .TeleportStartEntity, this.bpr), this.BCe(), !0
        }
        oWr() {
            this.Yjr = this.Hte.Actor.GetComponentByClass(UE.KuroChangeSkeletalMaterialsComponent.StaticClass()),
                this.Yjr?.IsValid() || (this.Yjr = this.Hte.Actor.AddComponentByClass(UE
                    .KuroChangeSkeletalMaterialsComponent.StaticClass(), !1, MathUtils_1.MathUtils
                    .DefaultTransform, !1, CharacterNameDefines_1.CharacterNameDefines
                    .CHANGE_SKELETAL_MATERIALS_COMP_NAME))
        }
        gRu() {
            var e = Time_1.Time.WorldTimeSeconds - this.wNr;
            e > SKIN_DAMAGE_TIME && (this.Zjr > SKIN_DAMAGE_LEVEL2_COUNT ? this.ApplySkinDamageByType(2, !1,
                    "加载2级战损贴图（受击）", ["battleStartDuration", e], ["BeHitCount", this.Zjr]) : this.Zjr >
                SKIN_DAMAGE_LEVEL1_COUNT && this.ApplySkinDamageByType(1, !1, "加载1级战损贴图（受击）", [
                    "battleStartDuration", e
                ], ["BeHitCount", this.Zjr]))
        }
        BCe() {
            this.eWr && (TimerSystem_1.TimerSystem.Remove(this.eWr), this.eWr = void 0)
        }
        tWr() {
            this.eWr = TimerSystem_1.TimerSystem.Delay(() => {
                this.eWr = void 0, ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id !== this
                    .Entity.Id && this.ApplySkinDamageByType(0, !1, "战损恢复（定时器）")
            }, SKIN_DAMAGE_TIME)
        }
        rWr(e) {
            e = this.EIe.GetRoleConfig()
                ?.SkinDamage[e];
            let t = void 0;
            return (t = e ? this.Hte.GetReplaceEffect(e) : t) || e
        }
        ApplySkinDamageByType(e, t, i, ...s) {
            this.SkinDamageType === e && !t || !CharacterSkinDamageComponent_1.EnableSkinDamage && !t || (this
                .SkinDamageType = e, this.CuePath && !t) || (e = this.rWr(e)) && this.ApplySkinDamage(e, t, i,
                ...s)
        }
        ApplySkinDamage(e, t, i, ...s) {
            (CharacterSkinDamageComponent_1.EnableSkinDamage || t) && this.n8 !== e && (this.n8 = e, Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 28, i, ...s), ResourceSystem_1.ResourceSystem
                .LoadAsync(e, UE.KuroChangeMaterialsTextures, (e, t) => {
                    e && this.Entity?.Valid && this.Hte.Actor?.IsValid() && t === this.n8 && (this.Yjr
                        ?.IsValid() || this.oWr(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle",
                            28, "战损贴图生效", ["EntityId", this.Entity.Id], ["path", t]), e.ParameterName
                        .op_Equality(newDamageOnName) ? this.Hte.Actor.CharRenderingComponent
                        ?.SetMaterialPropertyFloatV2(newDamageIntensityName, 1, 1, 2, 17) : e
                        .ParameterName.op_Equality(newDamageOffName) ? this.Hte.Actor
                        .CharRenderingComponent?.SetMaterialPropertyFloatV2(newDamageIntensityName, 0,
                            1, 2, 17) : this.Yjr?.ChangeMaterialsWithDataAsset(e))
                }))
        }
        ResetCueSkinDamage() {
            var e;
            this.CuePath && (this.CuePath = "", e = this.IsCueIgnoreEnableSetting, this.IsCueIgnoreEnableSetting = !
                1, CharacterSkinDamageComponent_1.EnableSkinDamage ? this.ApplySkinDamageByType(this
                    .SkinDamageType, e, "GameplayCueSkinDamage销毁") : this.ApplySkinDamageByType(0, e,
                    "GameplayCueSkinDamage销毁"))
        }
        set SkinDamageType(e) {
            this.Lie.RemoveTag(skinDamageTagMap.get(this.tec)), this.tec = e, this.Lie.AddTag(skinDamageTagMap.get(
                this.tec))
        }
        get SkinDamageType() {
            return this.tec
        }
    };
CharacterSkinDamageComponent.EnableSkinDamage = !0, CharacterSkinDamageComponent = CharacterSkinDamageComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(227)], CharacterSkinDamageComponent), exports
    .CharacterSkinDamageComponent = CharacterSkinDamageComponent;
//# sourceMappingURL=CharacterSkinDamageComponent.js.map
