"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritOccupiedByGearState = void 0;
const Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritCrowdPerform_1 = require("../SunSpiritPerform/SunSpiritCrowdPerform"),
    SunSpiritNonePerform_1 = require("../SunSpiritPerform/SunSpiritNonePerform"),
    SunSpiritBaseState_1 = require("./SunSpiritBaseState");
class SunSpiritOccupiedByGearState extends SunSpiritBaseState_1.SunSpiritBaseState {
    constructor(e, r, t) {
        super(3, e), this.GearConfigId = r, this.GearSocketIndex = t
    }
    IsSameState(e) {
        return super.IsSameState(e) && e instanceof SunSpiritOccupiedByGearState && this.GearConfigId === e
            .GearConfigId && this.GearSocketIndex === e.GearSocketIndex
    }
    OnEnter() {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.GearConfigId)
            ?.Entity,
            r = e?.GetComponent(349),
            t = Transform_1.Transform.Create(),
            i = (r?.GetSunSpiritSocketTransform(this.GearSocketIndex, t), this.SunSpiritData
                .GetSunSpiritPerform());
        return "ToGearRelativePos" === r?.GetSunSpiritPerformType() ? i instanceof SunSpiritCrowdPerform_1
            .SunSpiritCrowdPerform ? (i.UpdateCtrlByCrowdAi(!1), i.UpdateForceSpawn(!0)) : this.SunSpiritData
            .ChangeSunSpiritPerform(new SunSpiritCrowdPerform_1.SunSpiritCrowdPerform(this.SunSpiritData, t, !1,
                !0)) : i instanceof SunSpiritNonePerform_1.SunSpiritNonePerform || this.SunSpiritData
            .ChangeSunSpiritPerform(new SunSpiritNonePerform_1.SunSpiritNonePerform(this.SunSpiritData, t)),
            e && r && (r.OnSunSpiritTakeUp(this.SunSpiritData, this.GearSocketIndex), EventSystem_1.EventSystem
                .EmitWithTarget(e, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged)), !0
    }
    OnExit() {
        var e, r = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.GearConfigId)
            ?.Entity,
            t = r?.GetComponent(349);
        r && t && ("ScaleUp" === t.GetSunSpiritPerformType() && (e = Transform_1.Transform.Create(), t
                .GetSunSpiritSocketTransform(this.GearSocketIndex, e), this.SunSpiritData.SetTransform(e)),
            t?.OnSunSpiritRelease(this.SunSpiritData, this.GearSocketIndex), EventSystem_1.EventSystem
            .EmitWithTarget(r, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged))
    }
}
exports.SunSpiritOccupiedByGearState = SunSpiritOccupiedByGearState;
//# sourceMappingURL=SunSpiritOccupiedByGearState.js.map
