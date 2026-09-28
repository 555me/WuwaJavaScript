"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreResetAbility = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../../Global");
LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
class PlayerElementalCoreResetAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this._ae = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create();
        this.WNy = 0;
        this.ZIS = Vector_1.Vector.Create();
        this.eTS = 0;
        this.tTS = 0;
        this.iTS = !1;
        this.dgM = !1
    }
    OnActivated(t)
    {
        var i;
        t = t.GetComponent(381).GetCoreFoundationEntityHandle();
        t?.IsInit && (i = (t = t.Entity).GetComponent(389); t = t.GetComponent(1); this._ae.DeepCopy(t.ActorLocationProxy); t = i.GetResetDistance(); this.WNy = t * t; this.tTS = i.GetMappingFoundationPbDataId() ?? 0; this.iTS = !1)
    }
    OnDeactivated(t)
    {
        this.WNy = 0;
        this._ae.Reset();
        this.ZIS.Reset();
        this.eTS = 0;
        this.tTS = 0;
        this.iTS = !1;
        this.dgM = !1
    }
    OnTick(t, i)
    {
        var e;
        this.dgM || this.WNy <= 0 || ModelManager_1.ModelManager.TeleportModel.IsTeleport || (e = Global_1.Global.BaseCharacter)?.IsValid() && (this.cz.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(this.cz; this._ae) <= this.WNy || this.rTS() && Vector_1.Vector.DistSquared(this.cz; this.ZIS) <= this.eTS || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "匣子核心出范围触发重置", ["RoleLocation";
this.cz], ["FoundationLocation";
this._ae], ["FoundationDistSquared";
this.WNy], ["MappingFoundationLocation";
this.ZIS], ["MappingFoundationDistSquared";
this.eTS]); this.dgM = !0, ControllerHolder_1.ControllerHolder.ElementalCasketController.PlayerResetElementalCore(() =>
        {
            this.dgM = !1
        })))
    }
    rTS()
    {
        if (!this.iTS)
        {
            if (this.tTS <= 0) return !1;
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.tTS);
            if (!t?.IsInit) return !1;
            var t = t.Entity;
            i = t.GetComponent(389);
            t = t.GetComponent(1);
            if (!i || !t) return !1;
            this.ZIS.FromUeVector(t.ActorLocationProxy);
            t = i.GetResetDistance();
            this.eTS = t * t;
            this.iTS = !0
        }
        return !0
    }
}
exports.PlayerElementalCoreResetAbility = PlayerElementalCoreResetAbility;
//# sourceMappingURL=PlayerElementalCoreResetAbility.js.map
