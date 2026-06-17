"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeeklyRogueHandle = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
WeeklyRogueUnit_1 = require("../HudUnit/WeeklyRogueUnit");
HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class WeeklyRogueHandle extends HudUnitHandleBase_1.HudUnitHandleBase
{

    constructor()
    {

        super(...arguments);
        this.ENu = void 0;
        this.INu = e =>
        {

            e && !this.ENu ? this.TNu() : this.ENu && this.ENu.SetVisible(e)
        }
    }
    OnDestroyed()
    {

        this.bNu()
    }
    OnAddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueBurstEnableChange; this.INu)
    }
    OnRemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueBurstEnableChange; this.INu)
    }
    TNu()
    {

        this.ENu = this.NewHudUnitWithReturn(WeeklyRogueUnit_1.WeeklyRogueUnit, "UiView_WeeklyRogueLink", !0, () =>
        {});
        this.ENu.SetVisible(!0)
    }
    bNu()
    {

        this.ENu && (this.DestroyHudUnit(this.ENu); this.ENu = void 0)
    }
}
exports.WeeklyRogueHandle = WeeklyRogueHandle;
//# sourceMappingURL=WeeklyRogueHandle.js.map
