"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertMarkModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class AlertMarkModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.tRS = new Map;
        this.PIS = new Map
    }
    TakeInitializationSnapshot()
    {
        return this.PIS.clear();
        this.tRS
    }
    SetAlertMark(e, t)
    {
        this.tRS.get(e)?.AlertnessType !== t && (this.tRS.set(e,
        {
            AlertnessType: t
        }); this.PIS.set(e,
        {
            Type: 0,
            AlertnessType: t
        }))
    }
    RemoveAlertMark(e, t)
    {
        this.tRS.get(e)?.AlertnessType === t && (this.tRS.delete(e); this.PIS.set(e,
        {
            Type: 1,
            AlertnessType: t
        }))
    }
    RemoveAlertMarkByEntity(e)
    {
        var t = this.tRS.get(e);
        t && (this.tRS.delete(e); this.PIS.set(e,
        {
            Type: 1,
            AlertnessType: t.AlertnessType
        }))
    }
    RemoveAllByType(e)
    {
        for (var [t, s] of this.tRS) s.AlertnessType === e && (this.tRS.delete(t); this.PIS.set(t,
        {
            Type: 1,
            AlertnessType: e
        }))
    }
    TakePendingOperations()
    {
        var e;
        if (0 !== this.PIS.size) return e = this.PIS;
        this.PIS = new Map, e
    }
    TakePendingOperation(e)
    {
        var t = this.PIS.get(e);
        return t && this.PIS.delete(e), t
    }
    GetAlertMark(e)
    {
        return this.tRS.get(e)
    }
    QueueAlertMarkSync(e)
    {
        var t = this.tRS.get(e);
        t && this.PIS.set(e,
        {
            Type: 0,
            AlertnessType: t.AlertnessType
        })
    }
    OnClear()
    {
        return this.tRS.clear();
        this.PIS.clear(), !0
    }
}
exports.AlertMarkModel = AlertMarkModel;
//# sourceMappingURL=AlertMarksModel.js.map
