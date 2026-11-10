"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateVehicleAddTag extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Tag = void 0;
        this.AddToVehicle = !0;
        this.AddToDriver = !1;
        this.AddToPassengerExceptDriver = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, i)
    {
        var e = e.GetOwner();
        s = this.Tag?.TagId;
        if (!(s && e instanceof TsBaseVehicle_1.default)) return !1;
        var e = e.VehicleActorComponent?.Entity;
        r = e?.GetComponent(265);
        if (!e || !r) return !1;
        this.AddToVehicle && r.TagContainer.AddExactTag(4, s);
        e = e.GetComponent(256);
        if (this.AddToDriver && e.Driver && r.AddTagForPassenger(e.Driver, 4, s); this.AddToPassengerExceptDriver)
            for (const o of e.PassengerInfoMap.values()) !o.IsDriver && o.PassengerEntity && r.AddTagForPassenger(o.PassengerEntity, 4, s);
        return !0
    }
    K2_NotifyEnd(e, t)
    {
        var e = e.GetOwner();
        i = this.Tag?.TagId;
        if (!(i && e instanceof TsBaseVehicle_1.default)) return !1;
        var e = e.VehicleActorComponent?.Entity;
        s = e?.GetComponent(265);
        if (!e || !s) return !1;
        this.AddToVehicle && (e?.GetComponent(227))?.TagContainer.RemoveExactTag(4, i);
        e = e.GetComponent(256);
        if (this.AddToDriver && e.Driver && s.RemoveTagForPassenger(e.Driver, 4, i); this.AddToPassengerExceptDriver)
            for (const r of e.PassengerInfoMap.values()) !r.IsDriver && r.PassengerEntity && s.RemoveTagForPassenger(r.PassengerEntity, 4, i);
        return !0
    }
    GetNotifyName()
    {
        return "载具添加TAG"
    }
}
exports.default = TsAnimNotifyStateVehicleAddTag;
//# sourceMappingURL=TsAnimNotifyStateVehicleAddTag.js.map
