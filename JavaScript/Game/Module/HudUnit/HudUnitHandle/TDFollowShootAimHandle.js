"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TDFollowShootAimHandle = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TDFollowShootAimUnit_1 = require("../HudUnit/TDFollowShootAimUnit");
HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class TDFollowShootAimHandle extends HudUnitHandleBase_1.HudUnitHandleBase
{

    constructor()
    {

        super(...arguments);
        this.noi = void 0;
        this.PFa = e =>
        {

            e && !this.noi ? this.Soi() : this.noi && this.noi.SetVisible(e)
        }
    }
    OnInitialize()
    {

        super.OnInitialize()
    }
    OnDestroyed()
    {

        this.yoi()
    }
    OnAddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetTDFollowShootAimVisible; this.PFa)
    }
    OnRemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetTDFollowShootAimVisible; this.PFa)
    }
    Soi()
    {

        this.noi = this.NewHudUnitWithReturn(TDFollowShootAimUnit_1.TDFollowShootAimUnit, "TrapDefenseFollowAim", !0);
        this.noi.SetVisible(!0)
    }
    yoi()
    {

        this.noi && (this.DestroyHudUnit(this.noi); this.noi = void 0)
    }
}
exports.TDFollowShootAimHandle = TDFollowShootAimHandle;
//# sourceMappingURL=TDFollowShootAimHandle.js.map
