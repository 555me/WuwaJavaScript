"use strict";
var RoleAudioComponent_1, __decorate = this && this.__decorate || function (e, t, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (r = (s < 3 ? n(r) : 3 < s ? n(t, i, r) : n(t, i)) ||
            r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleAudioComponent = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    SkillAudioEventById_1 = require("../../../../../Core/Define/ConfigQuery/SkillAudioEventById"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    StateRef_1 = require("../../../../../Core/Utils/Audio/StateRef"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GameAudioController_1 = require("../../../../Module/Audio/GameAudioController"),
    CharacterAttributeTypes_1 = require("../../Common/Component/Abilities/CharacterAttributeTypes"),
    CharacterUnifiedStateTypes_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateTypes"),
    CharacterAudioComponent_1 = require("../../Common/Component/CharacterAudioComponent"),
    CustomMovementDefine_1 = require("../../Common/Component/Move/CustomMovementDefine"),
    RoleAudioController_1 = require("../RoleAudioController"),
    footstepVariantMap = new Map([
        [0, "land"],
        [1, "run"],
        [2, "runstop"],
        [3, "sprint"],
        [4, "sprintstop"],
        [5, "walk"],
        [6, "walkstop"],
        [7, "turnback"]
    ]),
    foleyVariantMap = new Map([
        [0, "bodyfall"],
        [1, "fly"],
        [2, "run"],
        [3, "sprint"],
        [4, "hard"],
        [5, "hardfast"],
        [6, "weak"],
        [7, "weakfast"]
    ]),
    ROLE_GO_DOWN_FINISH_EVENT = "scene_role_switched_behind",
    ROLE_INTERACT_SHR = "play_amb_role_interact_shr",
    ROLE_MOVE = "role_move",
    TICK_INTERVAL = 250,
    LOCATION_TOLERANCE = 32,
    SPECIAL_JINXI_OPEN_BOX_ROLE_ID = 1304,
    SPECIAL_JINXI_OPEN_BOX_COUNTRY_ID = 1;
let RoleAudioComponent = RoleAudioComponent_1 = class RoleAudioComponent extends CharacterAudioComponent_1
    .CharacterAudioComponent {
        constructor() {
            super(...arguments), this.Ysl = "none", this.Lo = void 0, this.LTu = "chixia", this.ATu = "DirtSurface",
                this.PTu = "walk", this.xTu = "weak", this.UTu = "default", this.Xvl = void 0, this.mBe = void 0,
                this.$te = void 0, this.IsInAudioShrubOverride = !1, this.AudioShrubTagNameOverride = void 0, this
                .A$_ = e => {
                    e === this.CreatureData?.GetPbDataId() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio",
                        42, "[Game.Role] 更换了皮肤，刷新Config", ["roleId", e]), this.lUr())
                }, this.Hje = () => {
                    ModelManager_1.ModelManager.AreaModel.AreaInfo.CountryId === SPECIAL_JINXI_OPEN_BOX_COUNTRY_ID ?
                        "jinzhou" !== this.Xvl.State && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                            "[Game.Role] 今汐切换至今州地区"), this.Xvl.State = "jinzhou") : "none" !== this.Xvl.State && (
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[Game.Role] 今汐切换至非今州地区"), this
                            .Xvl.State = "none")
                }, this.PPr = (e, t) => {
                    this.ActorComp?.Owner && (GameAudioController_1.GameAudioController.SetRolePriority(0, this
                        .ActorComp.Owner), GameAudioController_1.GameAudioController.RoleChangeController(
                        this.Entity.Id, !0))
                }, this.xPr = (e, t) => {
                    this.ActorComp?.Owner && (GameAudioController_1.GameAudioController.SetRolePriority(1, this
                        .ActorComp.Owner), GameAudioController_1.GameAudioController.RoleChangeController(
                        this.Entity.Id, !1)), this.zsl("none")
                }, this.sk_ = e => {
                    this.ActorComp?.Owner && (this.UTu = 1 === e ? "cloud" : "default", Log_1.Log.CheckDebug() &&
                        Log_1.Log.Debug("Audio", 42, "[Game.Role] OnInteractionWaterTypeChange", ["EntityId",
                            this.Entity.Id
                        ], ["Owner", this.ActorComp?.Owner?.GetName()], ["WaterTypeState", this.UTu]),
                        AudioSystem_1.AudioSystem.SetSwitch("role_interact_water", this.UTu, this.ActorComp
                            .Owner))
                }, this.Hqr = (e, t, i, o, n) => {
                    if (this.Entity.Id === Global_1.Global.BaseCharacter?.EntityId && this.mBe) {
                        let e = "none";
                        switch (i) {
                            case 3:
                                this.mBe.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.KnockUp && this
                                    .mBe.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Captured && (e =
                                        "fall");
                                break;
                            case 5:
                                this.mBe.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Captured && (e =
                                    "hook");
                                break;
                            case 6:
                                switch (n) {
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_UP_TO_WALK_ON_WATER:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_ROLL:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SOAR:
                                        break;
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_GLIDE:
                                        e = "fly";
                                        break;
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SLIDE:
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE:
                                        e = "slide";
                                        break;
                                    case CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SKI:
                                        e = "ski";
                                        break;
                                    default:
                                        e = "fall"
                                }
                        }
                        this.zsl(e)
                    }
                }, this.Dca = (i, o, e, n, t) => {
                    if (!(i === o || n.ChangeLife <= 0) && this.$te && o.Id === Global_1.Global.BaseCharacter
                        ?.EntityId) {
                        ControllerHolder_1.ControllerHolder.RoleAudioController.ResetDodgeAudioLevel();
                        var i = this.ActorComp?.Owner,
                            o = this.GetAkComponent(),
                            s = this.Lo?.LostHealthEventMap,
                            r = this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n),
                            a = this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life);
                        if (o && s && r) {
                            var _, h, l = a / r * 100,
                                u = (a + n.ChangeLife) / r * 100;
                            let e = 100,
                                t = "";
                            for ([_, h] of s) l > _ || u < _ || e > _ && (e = _, t = h);
                            t && (AudioSystem_1.AudioSystem.PostEvent(t, o), Log_1.Log.CheckDebug()) && Log_1.Log
                                .Debug("Audio", 42, "[Game.Role] PostEvent", ["Event", t], ["Owner", i?.GetName()],
                                    ["Reason", "HealthChanged"])
                        }
                    }
                }, this.g6g = (e, t) => {
                    e === this.Entity.Id && RoleAudioController_1.RoleAudioController.CheckSkillAudioId(t) && (e =
                            SkillAudioEventById_1.configSkillAudioEventById.GetConfig(t))
                        ?.Remote && this.C6g(e)
                }, this.ero = (e, t) => {
                    e === this.Entity.Id && RoleAudioController_1.RoleAudioController.CheckSkillAudioId(t) && (e =
                        SkillAudioEventById_1.configSkillAudioEventById.GetConfig(t)) && this.C6g(e)
                }, this.M9s = () => {
                    this.uId()
                }
        }
        OnInit() {
            return super.OnInit(), this.lUr(), this.mBe = this.Entity.CheckGetComponent(189), this.$te = this.Entity
                .CheckGetComponent(186), this.Lo && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                        .OnRoleSkinChange, this.A$_), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                        EventDefine_1.EEventName.CharBeDamage, this.Dca), EventSystem_1.EventSystem.AddWithTarget(
                        this.Entity, EventDefine_1.EEventName.CharUseSkill, this.ero), EventSystem_1.EventSystem
                    .AddWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkillRemote, this.g6g),
                    EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                        .OnRoleGoDownFinish, this.M9s), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                        EventDefine_1.EEventName.CharPossessed, this.PPr), EventSystem_1.EventSystem.AddWithTarget(
                        this.Entity, EventDefine_1.EEventName.CharUnpossessed, this.xPr), EventSystem_1.EventSystem
                    .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionWaterTypeChange, this.sk_),
                    EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                        .CharMovementModeChanged, this.Hqr), this.Lo.Id === SPECIAL_JINXI_OPEN_BOX_ROLE_ID) && (this
                    .Xvl = new StateRef_1.StateRef("patch_jinxi_openbox_state", "none"), this.Hje(), EventSystem_1
                    .EventSystem.Add(EventDefine_1.EEventName.ChangeArea, this.Hje)), !0
        }
        OnEnd() {
            return super.OnEnd(), this.uId(), this.Lo && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnRoleSkinChange, this.A$_), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.CharBeDamage, this.Dca), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill, this.ero), EventSystem_1
                .EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkillRemote, this
                    .g6g), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnRoleGoDownFinish, this.M9s), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.CharPossessed, this.PPr), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUnpossessed, this.xPr),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnInteractionWaterTypeChange, this.sk_), EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharMovementModeChanged, this.Hqr), this.Lo.Id ===
                SPECIAL_JINXI_OPEN_BOX_ROLE_ID) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ChangeArea, this.Hje), this.Xvl = void 0), !0
        }
        OnStart() {
            return super.OnStart(), this.ChangeRoleName(this.Lo?.Name ? this.Lo.Name : "chixia"), this.zsl("none"),
                !0
        }
        OnTick(e) {
            this.Entity.Id === Global_1.Global.BaseCharacter?.EntityId && Time_1.Time.Now - RoleAudioComponent_1
                .IYt > TICK_INTERVAL && (RoleAudioComponent_1.IYt = Time_1.Time.Now, this.xin())
        }
        OnAkComponentCreated() {
            super.OnAkComponentCreated(), this.ActorComp?.Owner && (AudioSystem_1.AudioSystem.SetSwitch("role_name",
                this.LTu, this.ActorComp.Owner), AudioSystem_1.AudioSystem.SetSwitch("footstep_texture",
                this.ATu, this.ActorComp.Owner), AudioSystem_1.AudioSystem.SetSwitch("footstep_variant",
                this.PTu, this.ActorComp.Owner), AudioSystem_1.AudioSystem.SetSwitch("foley_variant", this
                .xTu, this.ActorComp.Owner), AudioSystem_1.AudioSystem.SetSwitch("role_interact_water", this
                .UTu, this.ActorComp.Owner))
        }
        ChangeRoleName(e) {
            this.ActorComp?.Owner && (this.LTu = e, AudioSystem_1.AudioSystem.SetSwitch("role_name", this.LTu, this
                .ActorComp.Owner))
        }
        ChangeFootstepTexture(e) {
            this.ActorComp?.Owner && (this.ATu = e, AudioSystem_1.AudioSystem.SetSwitch("footstep_texture", this
                .ATu, this.ActorComp.Owner))
        }
        ChangeFootstepVariant(e) {
            this.ActorComp?.Owner && (footstepVariantMap.has(e) ? (this.PTu = footstepVariantMap.get(e),
                    AudioSystem_1.AudioSystem.SetSwitch("footstep_variant", this.PTu, this.ActorComp.Owner)) :
                Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                    "[ChangeFootstepVariant] Map里不含指定枚举类型E_FootstepVariant项,需要更新Map", ["Variant", e]))
        }
        ChangeFoleyVariant(e) {
            this.ActorComp?.Owner && (foleyVariantMap.has(e) ? (this.xTu = foleyVariantMap.get(e), AudioSystem_1
                    .AudioSystem.SetSwitch("foley_variant", this.xTu, this.ActorComp.Owner)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Audio", 42,
                    "[ChangeFoleyVariant] Map里不含指定枚举类型E_FoleyVariant项,需要更新Map", ["Variant", e]))
        }
        lUr() {
            if (this.CreatureData?.Valid && ModelManager_1.ModelManager.RoleModel) {
                var i = this.CreatureData.GetPbDataId(),
                    e = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(i);
                let t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
                if (t && 1 !== t.RoleType && t.ParentId && (e = t.ParentId, t = ConfigManager_1.ConfigManager
                        .RoleConfig.GetRoleConfig(e)), t && 1 === t.RoleType) {
                    let e = this.CreatureData.GetSkinId();
                    e = e || t.SkinId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                            "[Game.Role] LoadConfig", ["pbDataId", i], ["SkinId", e]), this.Lo = ConfigManager_1
                        .ConfigManager.AudioConfig?.GetRoleConfig(e)
                }
            }
        }
        xin() {
            var e, t;
            !this.ActorComp?.Valid || (e = this.ActorComp.ActorLocationProxy)
                .Equals(RoleAudioComponent_1.LHo, LOCATION_TOLERANCE) || (RoleAudioComponent_1.LHo.DeepCopy(e),
                    GameAudioController_1.GameAudioController.UpdatePlayerLocation(e), e = this.ActorComp
                    .ActorLocation, this.GetInAudioShr() && ((t = this.GetAudioShrubTag()) !== FNameUtil_1.FNameUtil
                        .NONE ? AudioSystem_1.AudioSystem.PostEvent(t.toString(), new UE.TransformDouble(e)) :
                        AudioSystem_1.AudioSystem.PostEvent(ROLE_INTERACT_SHR, new UE.TransformDouble(e))))
        }
        zsl(e) {
            this.Ysl !== e && (this.Ysl = e, AudioSystem_1.AudioSystem.SetState(ROLE_MOVE, e))
        }
        C6g(e) {
            var t = this.ActorComp?.Owner,
                i = e?.EventName,
                o = this.GetAkComponent();
            o?.IsValid() && i && ModelManager_1.ModelManager.GameAudioModel.CheckAudioProbabilityInfo(this.Entity
                    .Id, i, {
                        DefaultCooldownTime: e.ActorColdTime,
                        DefaultProbability: e.PostProbability
                    }, !0, !0, !1) && (AudioSystem_1.AudioSystem.PostEvent(i, o), Log_1.Log.CheckDebug()) && Log_1
                .Log.Debug("Audio", 42, "[Game.Role] 使用了技能，播放音效", ["skillId", e.Id], ["Event", i], ["Owner", t
                    ?.GetName()
                ], ["CD", e.ActorColdTime], ["Probability", e.PostProbability])
        }
        uId() {
            var e = this.ActorComp?.Owner,
                t = this.GetAkComponent();
            this.Entity.GetComponent(17)
                ?.IsDead() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[Game.Role] PostEvent 角色死亡离场，不发离场事件", ["RoleId", this.ActorComp?.CreatureData.GetPbDataId()]) :
                t?.IsValid() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[Game.Role] PostEvent 角色完全离场语音事件", ["RoleId", this.ActorComp?.CreatureData.GetPbDataId()],
                        ["Event", ROLE_GO_DOWN_FINISH_EVENT], ["Owner", e?.GetName()]), AudioSystem_1.AudioSystem
                    .PostEvent(ROLE_GO_DOWN_FINISH_EVENT, t))
        }
        PostFootstepAudio(e) {
            this.ChangeFootstepTexture(e);
            var e = this.GetAkComponent(),
                t = this.GetFootstepEvent();
            e && t && AudioSystem_1.AudioSystem.PostEvent(t, e)
        }
        IsConfig() {
            return void 0 !== this.Lo
        }
        GetConfig() {
            return this.Lo
        }
        GetConfigName() {
            return this.Lo?.Name
        }
        GetLowStrengthEvent() {
            return this.Lo?.LowStrengthEvent
        }
        GetDeathEvent() {
            return this.Lo?.DeathEvent
        }
        GetFootstepEvent() {
            let e = this.Lo?.FootstepEvent;
            var t = this.ISe(),
                t = ConfigManager_1.ConfigManager.AudioConfig?.GetRoleInfoConfig(t)
                ?.FootstepEvent;
            return e = t ? t : e
        }
        GetFoleyEvent() {
            let e = this.Lo?.FoleyEvent;
            var t = this.ISe(),
                t = ConfigManager_1.ConfigManager.AudioConfig?.GetRoleInfoConfig(t)
                ?.FoleyEvent;
            return e = t ? t : e
        }
        ISe() {
            if (!this.CreatureData) return 0;
            var e = this.CreatureData.GetPbDataId();
            let t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(e);
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
            return t = e && 1 !== e.RoleType && e.ParentId ? e.ParentId : t
        }
        UpdateIsInAudioShrubEvent(e, t) {
            this.IsInAudioShrubOverride = e, this.AudioShrubTagNameOverride = t
        }
        GetInAudioShr() {
            let e = this.IsInAudioShrubOverride;
            var t = (this.ActorComp?.Actor)
                ?.CharRenderingComponent;
            return e = t ? e || t.GetInAudioShr() : e
        }
        GetAudioShrubTag() {
            let e = this.AudioShrubTagNameOverride;
            var t = (this.ActorComp?.Actor)
                ?.CharRenderingComponent;
            return (e = t?.GetAudioShrTag() !== FNameUtil_1.FNameUtil.NONE ? t.GetAudioShrTag() : e) || FNameUtil_1
                .FNameUtil.NONE
        }
    };
RoleAudioComponent.IYt = 0, RoleAudioComponent.LHo = Vector_1.Vector.Create(), RoleAudioComponent =
    RoleAudioComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(205)], RoleAudioComponent), exports
    .RoleAudioComponent = RoleAudioComponent;
//# sourceMappingURL=RoleAudioComponent.js.map
