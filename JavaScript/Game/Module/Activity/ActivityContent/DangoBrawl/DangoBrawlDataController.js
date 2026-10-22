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
        this.V6S = !1;
        this.H6S = !1;
        this.j6S = -1;
        this.$6S = 0;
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
        this.W6S = e =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
        };
        this.K6S = () =>
        {
            this.UpdateViewCost()
        };
        this.Q6S = (e, t, n, i) =>
        {
            this.UpdateViewCost()
        };
        this.TVv = e =>
        {
            this.UpdateViewCost()
        };
        this.X6S = (e, t, n, i, s, r) =>
        {
            this.UpdateViewCost()
        }
    }
    Start()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.K6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Q6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.X6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S);
        this.UpdateViewCost()
    }
    Stop()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.K6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Q6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.X6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S)
    }
    SetViewIsInThreeChoose(e)
    {
        this.V6S = e
    }
    GetViewIsInThreeChoose()
    {
        return this.V6S
    }
    SetViewLayerMode(e)
    {
        this.H6S = e
    }
    GetViewLayerMode()
    {
        return this.H6S
    }
    SetLastEventSelectIndex(e)
    {
        this.j6S = e
    }
    GetLastEventSelectIndex()
    {
        return this.j6S
    }
    GetViewCost()
    {
        return this.$6S
    }
    UpdateViewCost()
    {
        this.$6S = this.CNe?.GetBagWeight() ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
    }
    GetDisplayCost()
    {
        return this.$6S + this.Y6S()
    }
    Y6S()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        return !e || !(e = e.DraggingVisual ?? e.GetInteractionFsm()?.GetPayLoad()?.Visual) || e.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop && e.Source !== DangoBrawlDefine_1.EDragSourceKind.Bench ? 0 : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.ConfigId)?.Cost ?? 0
    }
}
exports.DangoBrawlDataController = DangoBrawlDataController;
//# sourceMappingURL=DangoBrawlDataController.js.map
