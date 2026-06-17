"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DeadEyeModeModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class DeadEyeModeModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.MQf = 0;
        this.bcm = void 0;
        this.Rcm = [];
        this.eYm = [];
        this.$Ym = [];
        this.RevertMaterialComponentsMaps = new Map;
        this.CharRenderingComponents = new Map;
        this.wcm = 0;
        this.WYm = .02;
        this.tig = 0;
        this.Lcm = 0;
        this.CurrentEnergy = 0;
        this.TimeScaleTransitionTime = 0;
        this.TriggerEntityCreatureDataId = 0;
        this.FilterEffectPath = void 0;
        this.TargerNotLockDaPath = void 0;
        this.TargerLockedDaPath = void 0;
        this.FinishEvent = void 0;
        this.HideFollowShooterWhenFinish = !0;
        this.LerpElapsedTime = 0;
        this.ViewStartSequenceFinish = !1;
        this.DeadEyeFollowShooterConfig = void 0;
        this.HighlightDataLockedAsset = void 0;
        this.HighlightDataNotLockAsset = void 0
    }
    get Type()
    {

        return this.MQf
    }
    get CurDeadEyeModeStage()
    {

        return this.wcm
    }
    get IsInDeadEyeMode()
    {

        return 1 === this.CurDeadEyeModeStage || 2 === this.CurDeadEyeModeStage
    }
    get MaxEnergy()
    {

        return this.tig
    }
    get BulletConsumption()
    {

        return this.bcm.BulletConsumption
    }
    get TimeConsumption()
    {

        return this.bcm.TimeConsumption
    }
    get SubCameraTag()
    {

        return this.Lcm
    }
    get TimeScale()
    {

        return this.WYm
    }
    OnLeaveLevel()
    {

        return !(this.HighlightDataLockedAsset = void 0)
    }
    StartDeadEyeMode(t, e, i, s, h, r, o, n, d)
    {

        this.MQf = t;
        this.bcm = e;
        this.WYm = r;
        this.Lcm = o ?? 0;
        this.tig = i;
        this.CurrentEnergy = this.MaxEnergy;
        this.TimeScaleTransitionTime = s;
        this.TriggerEntityCreatureDataId = h;
        this.FilterEffectPath = n?.FilterEffect;
        this.TargerNotLockDaPath = n?.TargetIdleMaterialDa;
        this.TargerLockedDaPath = n?.TargetLockedMaterialDa;
        this.FinishEvent = d;
        this.LerpElapsedTime = 0;
        this.ViewStartSequenceFinish = !1;
        this.RevertMaterialComponentsMaps.clear();
        this.CharRenderingComponents.clear()
    }
    EnterNextStage()
    {

        this.wcm++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDeadEyeModeStageChange)
    }
    EndDeadEyeMode()
    {

        this.wcm = 0;
        this.Rcm.length = 0;
        this.$Ym.length = 0;
        this.eYm.length = 0
    }
    AddFocusEntity(t)
    {

        this.Rcm.push(t)
    }
    GetFocusEntities()
    {

        return this.Rcm
    }
    AddTargetLocation(t)
    {

        this.eYm.push(t)
    }
    GetTargetLocations()
    {

        return this.eYm
    }
    CheckEnergyEnoughLockTarget()
    {

        return this.CurrentEnergy >= this.BulletConsumption
    }
    RecordLockedTarget(t)
    {

        this.$Ym.push(t)
    }
    GetLockedEntities()
    {

        return this.$Ym
    }
}
exports.DeadEyeModeModel = DeadEyeModeModel;
//# sourceMappingURL=DeadEyeModeModel.js.map
