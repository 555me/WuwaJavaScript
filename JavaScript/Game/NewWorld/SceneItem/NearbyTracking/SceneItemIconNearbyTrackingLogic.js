"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemIconNearbyTrackingLogic = void 0;
const CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
SceneItemNearbyTrackingLogic_1 = require("./SceneItemNearbyTrackingLogic");
class SceneItemIconNearbyTrackingLogic
{
    constructor(e, t, i, s)
    {
        this.Jh = e;
        this.Lo = t;
        this.uPS = i;
        this.lPS = s;
        this.TrackConfigType = "Icon";
        this.TrackType = 0;
        this.ShowRange = 0;
        this.HideRange = 0;
        this.IconPath = void 0;
        this.IconOffset = Vector_1.Vector.Create(0, 0, 0);
        this.Dvn = void 0;
        this.Avn = () =>
        {
            var e = this.Lo.Duration;
            e && (this.lPS(!0); this.cPS(); this.Dvn = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.Dvn = void 0;
                this.lPS(!1)
            }, e * CommonDefine_1.MILLIONSECOND_PER_SECOND))
        };
        this.ShowRange = t.ShowRange;
        this.HideRange = t.HideRange, t.TexturePath && (this.IconPath = (0, SceneItemNearbyTrackingLogic_1.getNearbyTrackingTexturePath)(t.TexturePath)), t.UiOffset && this.IconOffset.FromConfigVector(t.UiOffset)
    }
    OnStart()
    {
        this.uPS && EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.OnManipulatedItemPosReset; this.Avn)
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName.OnManipulatedItemPosReset; this.Avn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.OnManipulatedItemPosReset; this.Avn);
        this.cPS()
    }
    cPS()
    {
        this.Dvn && TimerSystem_1.TimerSystem.Has(this.Dvn) && TimerSystem_1.TimerSystem.Remove(this.Dvn);
        this.Dvn = void 0
    }
}
exports.SceneItemIconNearbyTrackingLogic = SceneItemIconNearbyTrackingLogic;
//# sourceMappingURL=SceneItemIconNearbyTrackingLogic.js.map
