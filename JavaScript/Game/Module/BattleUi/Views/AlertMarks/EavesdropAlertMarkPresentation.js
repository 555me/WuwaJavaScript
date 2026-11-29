"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EavesdropAlertMarkPresentation = void 0;
const EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiLayer_1 = require("../../../../Ui/UiLayer");
SneakController_1 = require("../../../../World/Controller/SneakController");
EavesdropMark_1 = require("../EavesdropMark");
class EavesdropAlertMarkPresentation
{
    constructor(e)
    {
        this.nx = e;
        this.AlertnessType = 3;
        this.IsScreenSpace = !1;
        this.KTS = new Map;
        this.QTS = !1;
        this.XTS = SneakController_1.SneakController.IsSneaking;
        this.T2n = e =>
        {
            this.nx.EnsureAlertMarkApplied(e);
            for (var [t, i] of this.KTS) t === e ? i.PlayFoundSeq() : i.PlayEndSeq()
        };
        this.YTS = e =>
        {
            ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(e, 3);
            this.Remove(e)
        };
        this.gYe = () =>
        {
            this.XTS = !0;
            this.zTS()
        };
        this.fYe = () =>
        {
            this.XTS = !1;
            this.zTS()
        }
    }
    Initialize()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEavesdropFound; this.T2n), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SneakStart; this.gYe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SneakEnd; this.fYe)
    }
    Apply(e)
    {
        if (!this.KTS.has(e))
        {
            var t = EntitySystem_1.EntitySystem.Get(e);
            i = t?.GetComponent(3);
            s = t?.GetComponent(229);
            t = t?.GetComponent(54);
            if (!i?.Valid || !s?.Valid || !t?.Valid) return 1;
            i = t?.AiController.AiAlert.AiAlertConfig?.ShowDist;
            if (void 0 === i) return 2;
            s = new EavesdropMark_1.EavesdropMark(e; this.YTS);
            s.Initialize(UiLayer_1.UiLayer.WorldSpaceUiRootItem, i);
            s.SetGameplayVisible(this.JTS());
            this.KTS.set(e, s)
        }
        return 0
    }
    Remove(e)
    {
        this.KTS.get(e)?.Destroy();
        this.KTS.delete(e)
    }
    Tick()
    {
        if (this.JTS())
            for (const e of this.KTS.values()) e.Update()
    }
    SetHudVisible(e)
    {
        this.QTS = e;
        this.zTS()
    }
    Reset()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEavesdropFound; this.T2n), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SneakStart; this.gYe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SneakEnd; this.fYe);
        for (const e of this.KTS.values()) e.Destroy();
        this.KTS.clear()
    }
    JTS()
    {
        return this.QTS && this.XTS
    }
    zTS()
    {
        var e = this.JTS();
        for (const t of this.KTS.values()) t.SetGameplayVisible(e)
    }
}
exports.EavesdropAlertMarkPresentation = EavesdropAlertMarkPresentation;
//# sourceMappingURL=EavesdropAlertMarkPresentation.js.map
