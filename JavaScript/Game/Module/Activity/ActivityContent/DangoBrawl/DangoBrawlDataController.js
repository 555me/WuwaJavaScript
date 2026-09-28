"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlDataController = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
class DangoBrawlDataController
{
    constructor(e)
    {
        this.CNe = e;
        this.gPS = !1;
        this.fPS = !1;
        this.CPS = -1;
        this.pPS = 0;
        this.wVv = (e, t) =>
        {
            e !== DangoBrawlDefine_1.EBagOpKind.BagToBench && e !== DangoBrawlDefine_1.EBagOpKind.BenchToBag || this.UpdateViewCost()
        };
        this.Pgt = (e, t) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
        };
        this.Kgo = () =>
        {
            this.UpdateViewCost()
        };
        this.vPS = e =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
        };
        this.yPS = () =>
        {
            this.UpdateViewCost()
        };
        this.SPS = (e, t, n, i) =>
        {
            this.UpdateViewCost()
        };
        this.TVv = e =>
        {
            this.UpdateViewCost()
        };
        this.MPS = (e, t, n, i, s, r) =>
        {
            this.UpdateViewCost()
        }
    }
    Start()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.yPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.SPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.MPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS);
        this.UpdateViewCost()
    }
    Stop()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.yPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.SPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.MPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS)
    }
    SetViewIsInThreeChoose(e)
    {
        this.gPS = e
    }
    GetViewIsInThreeChoose()
    {
        return this.gPS
    }
    SetViewLayerMode(e)
    {
        this.fPS = e
    }
    GetViewLayerMode()
    {
        return this.fPS
    }
    SetLastEventSelectIndex(e)
    {
        this.CPS = e
    }
    GetLastEventSelectIndex()
    {
        return this.CPS
    }
    GetViewCost()
    {
        return this.pPS
    }
    UpdateViewCost()
    {
        this.pPS = this.CNe?.GetBagWeight() ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
    }
    GetDisplayCost()
    {
        return this.pPS + this.EPS()
    }
    EPS()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        return !e || !(e = e.DraggingVisual ?? e.GetInteractionFsm()?.GetPayLoad()?.Visual) || e.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop && e.Source !== DangoBrawlDefine_1.EDragSourceKind.Bench ? 0 : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.ConfigId)?.Cost ?? 0
    }
}
exports.DangoBrawlDataController = DangoBrawlDataController;
//# sourceMappingURL=DangoBrawlDataController.js.map
