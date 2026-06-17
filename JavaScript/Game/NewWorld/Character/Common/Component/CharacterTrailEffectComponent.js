"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i) {
    var o, s = arguments.length,
        n = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, r, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (n = (s < 3 ? o(n) : 3 < s ? o(e, r, n) : o(e, r)) ||
            n);
    return 3 < s && n && Object.defineProperty(e, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterTrailEffectComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
let CharacterTrailEffectComponent = class CharacterTrailEffectComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.TrailComp = void 0, this.DisableKey = void 0
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(2), this.ActorComp?.Actor.Mesh?.SetRenderKuroTrail(!0),
            this.EnableTrailEffect(this.ShouldUseTrailEffect(), "CharacterTrailEffectComp.OnStart"), !0
    }
    OnTick(t) {
        this.TrailComp?.IsValid() && this.TrailComp.KuroTickComponentOutside(t * MathUtils_1.MathUtils
            .MillisecondToSecond)
    }
    ShouldUseTrailEffect() {
        var t, e, r;
        return !Info_1.Info.IsMobilePlatform() && !!this.ActorComp?.CreatureData && (r = (t = this.ActorComp
                .CreatureData)
            .IsNpc() && 2 === t.GetSubEntityType(), e = t.GetEntityConfigType() !== Protocol_1.Aki.Protocol
            .rLs.F6n, r ? !!(r = t.ComponentDataMap.get("Gys")
                ?.Gys) && this.CheckIsAreaEnableTrailEffectByPbDataId(r.Ejn) : !e && this
            .CheckIsAreaEnableTrailEffectByPbDataId(t.GetPbDataId()))
    }
    CheckIsAreaEnableTrailEffectByPbDataId(t) {
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(t);
        return !!t?.AreaId && !!ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId)
            ?.IsEnableSceneInteractionEffects
    }
    EnableTrailEffect(t, e) {
        t ? (this.TryInitTrailComponent(), this.TrailComp?.IsValid() ? (this.DisableKey && (this.Enable(this
                .DisableKey, e), this.DisableKey = void 0, this.ActorComp?.Actor.Mesh
            ?.SetRenderKuroTrail(!0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 50,
            "启用足迹效果", ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], ["CreatureId", this
                .ActorComp?.CreatureData.GetCreatureDataId()
            ])) : this.DisableKey || (this.DisableKey = this.Disable(e), this.ActorComp?.Actor.Mesh
            ?.SetRenderKuroTrail(!1))) : this.DisableKey || (this.DisableKey = this.Disable(e), this
            .ActorComp?.Actor.Mesh?.SetRenderKuroTrail(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Test", 50, "关闭足迹效果", ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], [
                    "CreatureId", this.ActorComp?.CreatureData.GetCreatureDataId()
                ]))
    }
    TryInitTrailComponent() {
        this.TrailComp?.IsValid() || (this.TrailComp = this.FindOrAddTrailComponent(), this.TrailComp
            ?.SetComponentTickEnabled(!1))
    }
    FindOrAddTrailComponent() {
        if (this.ActorComp?.Owner?.IsValid()) {
            let t = this.ActorComp.Owner.GetComponentByClass(UE.BP_SnowTrailComponent_C.StaticClass());
            var e;
            return t?.IsValid() || (MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, -this.ActorComp
                .HalfHeight), (e = Transform_1.Transform.Create())
                .SetLocation(MathUtils_1.MathUtils.CommonTempVector), t = this.ActorComp.Owner
                .AddComponentByClass(UE.BP_SnowTrailComponent_NPC_C.StaticClass(), !1, e.ToUeTransformOld(),
                    !1)), t
        }
    }
};
CharacterTrailEffectComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(361)],
    CharacterTrailEffectComponent), exports.CharacterTrailEffectComponent = CharacterTrailEffectComponent;
//# sourceMappingURL=CharacterTrailEffectComponent.js.map
