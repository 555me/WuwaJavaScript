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
        this.zHy = 0;
        this.O$S = Vector_1.Vector.Create();
        this.q$S = 0;
        this.F$S = 0;
        this.N$S = !1;
        this.IjM = !1
    }
    OnActivated(t)
    {
        var i;
        t = t.GetComponent(385).GetCoreFoundationEntityHandle();
        t?.IsInit && (i = (t = t.Entity).GetComponent(394); t = t.GetComponent(1); this._ae.DeepCopy(t.ActorLocationProxy); t = i.GetResetDistance(); this.zHy = t * t; this.F$S = i.GetMappingFoundationPbDataId() ?? 0; this.N$S = !1)
    }
    OnDeactivated(t)
    {
        this.zHy = 0;
        this._ae.Reset();
        this.O$S.Reset();
        this.q$S = 0;
        this.F$S = 0;
        this.N$S = !1;
        this.IjM = !1
    }
    OnTick(t, i)
    {
        var e;
        this.IjM || this.zHy <= 0 || ModelManager_1.ModelManager.TeleportModel.IsTeleport || (e = Global_1.Global.BaseCharacter)?.IsValid() && (this.cz.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(this.cz; this._ae) <= this.zHy || this.V$S() && Vector_1.Vector.DistSquared(this.cz; this.O$S) <= this.q$S || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "匣子核心出范围触发重置", ["RoleLocation";
this.cz], ["FoundationLocation";
this._ae], ["FoundationDistSquared";
this.zHy], ["MappingFoundationLocation";
this.O$S], ["MappingFoundationDistSquared";
this.q$S]); this.IjM = !0, ControllerHolder_1.ControllerHolder.ElementalCasketController.PlayerResetElementalCore(() =>
        {
            this.IjM = !1
        })))
    }
    V$S()
    {
        if (!this.N$S)
        {
            if (this.F$S <= 0) return !1;
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.F$S);
            if (!t?.IsInit) return !1;
            var t = t.Entity;
            i = t.GetComponent(394);
            t = t.GetComponent(1);
            if (!i || !t) return !1;
            this.O$S.FromUeVector(t.ActorLocationProxy);
            t = i.GetResetDistance();
            this.q$S = t * t;
            this.N$S = !0
        }
        return !0
    }
}
exports.PlayerElementalCoreResetAbility = PlayerElementalCoreResetAbility;
//# sourceMappingURL=PlayerElementalCoreResetAbility.js.map
