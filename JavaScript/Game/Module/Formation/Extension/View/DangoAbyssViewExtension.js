"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoAbyssViewExtension = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
class DangoAbyssViewExtension
{
    constructor(e)
    {
        this.Rqv = e;
        this.nYa = !1;
        this.wqv = e =>
        {
            this.Rqv()
        }
    }
    ShouldActivate()
    {
        return ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState()
    }
    OnViewStart()
    {
        this.nYa = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAbyssDangoSelect; this.wqv)
    }
    OnViewRefresh()
    {}
    OnDetach()
    {
        this.nYa && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAbyssDangoSelect; this.wqv); this.nYa = !1)
    }
    ContributeEnterGate()
    {
        return ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState() && !ModelManager_1.ModelManager.DangoAbyssModel.CheckAllDangoReady() ?
        {
            Ok: !1
        } :
        {
            Ok: !0
        }
    }
}
exports.DangoAbyssViewExtension = DangoAbyssViewExtension;
//# sourceMappingURL=DangoAbyssViewExtension.js.map
