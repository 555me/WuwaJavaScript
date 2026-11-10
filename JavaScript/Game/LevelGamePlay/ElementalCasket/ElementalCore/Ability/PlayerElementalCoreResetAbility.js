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
        this.sqS = Vector_1.Vector.Create();
        this.aqS = 0;
        this.hqS = 0;
        this.lqS = !1;
        this.CBM = !1
    }
    OnActivated(t)
    {
        var i;
        t = t.GetComponent(383).GetCoreFoundationEntityHandle();
        t?.IsInit && (i = (t = t.Entity).GetComponent(391); t = t.GetComponent(1); this._ae.DeepCopy(t.ActorLocationProxy); t = i.GetResetDistance(); this.zHy = t * t; this.hqS = i.GetMappingFoundationPbDataId() ?? 0; this.lqS = !1)
    }
    OnDeactivated(t)
    {
        this.zHy = 0;
        this._ae.Reset();
        this.sqS.Reset();
        this.aqS = 0;
        this.hqS = 0;
        this.lqS = !1;
        this.CBM = !1
    }
    OnTick(t, i)
    {
        var e;
        this.CBM || this.zHy <= 0 || ModelManager_1.ModelManager.TeleportModel.IsTeleport || (e = Global_1.Global.BaseCharacter)?.IsValid() && (this.cz.FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(this.cz; this._ae) <= this.zHy || this._qS() && Vector_1.Vector.DistSquared(this.cz; this.sqS) <= this.aqS || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "匣子核心出范围触发重置", ["RoleLocation";
this.cz], ["FoundationLocation";
this._ae], ["FoundationDistSquared";
this.zHy], ["MappingFoundationLocation";
this.sqS], ["MappingFoundationDistSquared";
this.aqS]); this.CBM = !0, ControllerHolder_1.ControllerHolder.ElementalCasketController.PlayerResetElementalCore(() =>
        {
            this.CBM = !1
        })))
    }
    _qS()
    {
        if (!this.lqS)
        {
            if (this.hqS <= 0) return !1;
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.hqS);
            if (!t?.IsInit) return !1;
            var t = t.Entity;
            i = t.GetComponent(391);
            t = t.GetComponent(1);
            if (!i || !t) return !1;
            this.sqS.FromUeVector(t.ActorLocationProxy);
            t = i.GetResetDistance();
            this.aqS = t * t;
            this.lqS = !0
        }
        return !0
    }
}
exports.PlayerElementalCoreResetAbility = PlayerElementalCoreResetAbility;
//# sourceMappingURL=PlayerElementalCoreResetAbility.js.map
