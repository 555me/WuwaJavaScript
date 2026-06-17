"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PanoramicModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class PanoramicModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.J6m = void 0;
        this.Z6m = void 0;
        this.cSa = !1;
        this.Yaf = !1;
        this.vEf = 0
    }
    get IsPanoramic()
    {

        return this.Yaf
    }
    set IsPanoramic(t)
    {

        this.Yaf = t
    }
    get PlayMoveMotorTag()
    {

        return this.vEf
    }
    set PlayMoveMotorTag(t)
    {

        this.vEf = t
    }
    OnInit()
    {

        return this.J6m = void 0;
        this.cSa = !1;
        this.Yaf = !1;
        this.Z6m = new Map, !0
    }
    OnClear()
    {

        return this.J6m = void 0;
        this.cSa = !1;
        this.Yaf = !1;
        this.ClearPoint(), !0
    }
    OnLeaveLevel()
    {

        return this.J6m = void 0;
        this.cSa = !1;
        this.Yaf = !1;
        this.ClearPoint(), !0
    }
    AddPoint(t, i)
    {

        this.Z6m || (this.Z6m = new Map);
        this.Z6m?.has(t) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45, "[环视] AddPoint but already have", ["Id", t]);
        this.Z6m?.set(t, i)
    }
    RemovePoint(t)
    {

        var i;
        this.Z6m?.has(t) && (i = this.Z6m?.get(t); this.J6m === i && (this.J6m = void 0); this.Z6m?.delete(t))
    }
    ClearPoint()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45, "[环视] ClearPoint");
        this.Z6m?.clear();
        this.Z6m = void 0
    }
    FindPoint(t)
    {

        if (this.Z6m?.has(t)) return this.Z6m?.get(t);
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Panoramic", 45, "[环视] FindPoint not find")
    }
    GetPoint()
    {

        return this.Z6m
    }
    GetPointNum()
    {

        return this.Z6m?.size ?? 0
    }
    SetCurrentPanoramic(t; i = !1)
    {

        if (!t) return i ? void(this.J6m = void 0) : (this.ChangeAllPanoramicType(0), void(this.cSa && (this.cSa = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPanoramicDisable))));
        this.cSa || (this.cSa = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPanoramicActive)), t?.GetId() !== this.J6m?.GetId() && (this.ChangeAllPanoramicTypeExecptWhich(0, t?.GetId()); this.J6m = t);
        this.J6m?.ChangeSpotType(1)
    }
    GetCurrentPanoramic()
    {

        return this.J6m
    }
    ChangeAllPanoramicType(i)
    {

        this.Z6m?.forEach(t =>
        {

            t.ChangeSpotType(i)
        })
    }
    ChangeAllPanoramicTypeExecptWhich(i, e)
    {

        this.Z6m?.forEach(t =>
        {

            t.GetId() !== e && t.ChangeSpotType(i)
        })
    }
}
exports.PanoramicModel = PanoramicModel;
//# sourceMappingURL=PanoramicModel.js.map
