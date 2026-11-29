"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertMarkPresentationCoordinator = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
AlertMarkPresentationFactory_1 = require("./AlertMarkPresentationFactory");
class AlertMarkPresentationCoordinator
{
    constructor(t, e)
    {
        this.sit = t;
        this.UTS = e;
        this.xTS = new Map;
        this.BTS = new Map;
        this.zpe = (t, e) =>
        {
            e = e.Id;
            ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMarkByEntity(e);
            this.kTS();
            this.GTS(e);
            this.UTS()
        }
    }
    Initialize()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe);
        var t, e;
        r = {
            ParentItem: this.sit,
            EnsureAlertMarkApplied: t =>
            {
                this.OTS(t)
            }
        };
        for (const i of AlertMarkPresentationFactory_1.AlertMarkPresentationFactory.CreateAll(r)) this.xTS.set(i.AlertnessType, i), i.Initialize?.();
        for ([t, e] of ModelManager_1.ModelManager.AlertMarkModel.TakeInitializationSnapshot()) this.qTS(t, e);
        this.UTS()
    }
    Tick()
    {
        this.kTS() && this.UTS();
        for (const t of this.xTS.values()) t.Tick()
    }
    SetHudVisible(t)
    {
        for (const e of this.xTS.values()) e.SetHudVisible?.(t)
    }
    HasScreenMarks()
    {
        for (const t of this.xTS.values())
            if (t.IsScreenSpace && t.HasMarks?.()) return !0;
        return !1
    }
    Reset()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe);
        for (const t of this.xTS.values()) t.Reset();
        this.xTS.clear();
        this.BTS.clear()
    }
    kTS()
    {
        var t, e;
        r = ModelManager_1.ModelManager.AlertMarkModel.TakePendingOperations();
        if (!r) return !1;
        for ([t, e] of r) this.FTS(t, e);
        return !0
    }
    OTS(t)
    {
        var e = ModelManager_1.ModelManager.AlertMarkModel;
        r = e.TakePendingOperation(t);
        r ? (this.FTS(t, r); this.UTS()) : (r = e.GetAlertMark(t)) && !this.BTS.has(t) && (this.qTS(t, r); this.UTS())
    }
    FTS(t, e)
    {
        1 === e.Type ? this.NTS(t, e.AlertnessType) : (e = {
            AlertnessType: e.AlertnessType
        }; this.qTS(t, e))
    }
    qTS(t, e)
    {
        var r = this.BTS.get(t);
        r = (void 0 !== r && r !== e.AlertnessType && this.xTS.get(r)?.Remove(t), EntitySystem_1.EntitySystem.Get(t));
        r?.Valid ? (r = this.xTS.get(e.AlertnessType)) ? 1 === r.Apply(t) ? (this.GTS(t), ModelManager_1.ModelManager.AlertMarkModel.QueueAlertMarkSync(t)) : this.BTS.set(t, e.AlertnessType) : (this.GTS(t), Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 10, "[AlertMarkPresentationCoordinator] 不支持的警戒表现类型", ["EntityId", t], ["AlertnessType", e.AlertnessType])) : (ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMarkByEntity(t); this.GTS(t))
    }
    NTS(t, e)
    {
        e = this.BTS.get(t) ?? e;
        this.xTS.get(e)?.Remove(t);
        this.BTS.delete(t)
    }
    GTS(t)
    {
        var e = this.BTS.get(t);
        void 0 !== e && (this.xTS.get(e)?.Remove(t); this.BTS.delete(t))
    }
}
exports.AlertMarkPresentationCoordinator = AlertMarkPresentationCoordinator;
//# sourceMappingURL=AlertMarkPresentationCoordinator.js.map
