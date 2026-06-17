"use strict";
var SceneItemSunSpiritLauncherComponent_1, __decorate = this && this.__decorate || function (e, t, i, n) {
    var r, S = arguments.length,
        a = S < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, n);
    else
        for (var u = e.length - 1; 0 <= u; u--)(r = e[u]) && (a = (S < 3 ? r(a) : 3 < S ? r(t, i, a) : r(t, i)) ||
            a);
    return 3 < S && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemSunSpiritLauncherComponent = void 0;
const EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    SunSpiritFlyingToGearState_1 = require("../../LevelGamePlay/SunSpirit/SunSpiritState/SunSpiritFlyingToGearState"),
    SunSpiritFlyingToPlayerState_1 = require(
        "../../LevelGamePlay/SunSpirit/SunSpiritState/SunSpiritFlyingToPlayerState"),
    SunSpiritOccupiedByGearState_1 = require(
        "../../LevelGamePlay/SunSpirit/SunSpiritState/SunSpiritOccupiedByGearState"),
    SunSpiritOccupiedByPlayerState_1 = require(
        "../../LevelGamePlay/SunSpirit/SunSpiritState/SunSpiritOccupiedByPlayerState"),
    ModelManager_1 = require("../../Manager/ModelManager");
let SceneItemSunSpiritLauncherComponent = SceneItemSunSpiritLauncherComponent_1 =
    class SceneItemSunSpiritLauncherComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.gCf = void 0, this.Hte = void 0
        }
        OnInitData(e) {
            return this.gCf = e.GetParam(SceneItemSunSpiritLauncherComponent_1)[0], !0
        }
        OnInit() {
            return this.Hte = this.Entity.GetComponent(218), !0
        }
        GetHintViewLocation(e) {
            var t;
            return !!this.Hte && ((t = this.Hte.GetReferenceActor("HintViewAnchor")) ? e.FromUeVector(t
                .D_K2_GetActorLocation()) : e.DeepCopy(this.Hte.ActorLocationProxy), !0)
        }
        GetCanBeWatchSelect() {
            return !(this.Hte && !this.Hte?.GetIsSceneInteractionLoadCompleted() || !this.GetTargetGear())
        }
        GetNumOfNeededSunSpirit() {
            return this.gCf?.NeedsCount ?? 0
        }
        GetTargetGear() {
            if (this.gCf?.SunSpiritGearId) {
                var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.gCf.SunSpiritGearId);
                if (e?.Valid) return e.Entity?.GetComponent(349)
            }
        }
        CheckIsSunSpiritOccupiedByTargetGear(e) {
            e = e.GetSunSpiritState();
            return e instanceof SunSpiritOccupiedByGearState_1.SunSpiritOccupiedByGearState && e.GearConfigId ===
                this.gCf?.SunSpiritGearId
        }
        CheckIsSunSpiritFlyingFromPlayerToTargetGear(e) {
            e = e.GetSunSpiritState();
            return e instanceof SunSpiritFlyingToGearState_1.SunSpiritFlyingToGearState && e.GearConfigId === this
                .gCf?.SunSpiritGearId
        }
        CheckIsSunSpiritOccupiedByPlayer(e) {
            return e.GetSunSpiritState() instanceof SunSpiritOccupiedByPlayerState_1.SunSpiritOccupiedByPlayerState
        }
        CheckIsSunSpiritFlyingFromTargetGearToPlayer(e) {
            e = e.GetSunSpiritState();
            return e instanceof SunSpiritFlyingToPlayerState_1.SunSpiritFlyingToPlayerState && e.GearConfigId ===
                this.gCf?.SunSpiritGearId
        }
        GetNumOfSunSpiritRelatedToLauncher(t, i, n, r) {
            return ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritNumByPlayerIdAndAreaId(ModelManager_1
                .ModelManager.CreatureModel?.GetPlayerId(), this.gCf?.AreaId, !0, e => t && this
                .CheckIsSunSpiritOccupiedByTargetGear(e) || i && this.CheckIsSunSpiritOccupiedByPlayer(e) ||
                n && this.CheckIsSunSpiritFlyingFromPlayerToTargetGear(e) || r && this
                .CheckIsSunSpiritFlyingFromTargetGearToPlayer(e)) ?? 0
        }
    };
SceneItemSunSpiritLauncherComponent = SceneItemSunSpiritLauncherComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(350)], SceneItemSunSpiritLauncherComponent), exports.SceneItemSunSpiritLauncherComponent =
    SceneItemSunSpiritLauncherComponent;
//# sourceMappingURL=SceneItemSunSpiritLauncherComponent.js.map
