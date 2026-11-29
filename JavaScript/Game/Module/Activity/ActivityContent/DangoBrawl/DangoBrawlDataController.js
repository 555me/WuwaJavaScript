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
        this.WeM = !1;
        this.KeM = !1;
        this.QeM = -1;
        this.XeM = 0;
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
        this.YeM = e =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
        };
        this.zeM = () =>
        {
            this.UpdateViewCost()
        };
        this.JeM = (e, t, n, i) =>
        {
            this.UpdateViewCost()
        };
        this.TVv = e =>
        {
            this.UpdateViewCost()
        };
        this.ZeM = (e, t, n, i, s, r) =>
        {
            this.UpdateViewCost()
        }
    }
    Start()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.zeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.JeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.ZeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM);
        this.UpdateViewCost()
    }
    Stop()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.zeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.JeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.ZeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM)
    }
    SetViewIsInThreeChoose(e)
    {
        this.WeM = e
    }
    GetViewIsInThreeChoose()
    {
        return this.WeM
    }
    SetViewLayerMode(e)
    {
        this.KeM = e
    }
    GetViewLayerMode()
    {
        return this.KeM
    }
    SetLastEventSelectIndex(e)
    {
        this.QeM = e
    }
    GetLastEventSelectIndex()
    {
        return this.QeM
    }
    GetViewCost()
    {
        return this.XeM
    }
    UpdateViewCost()
    {
        this.XeM = this.CNe?.GetBagWeight() ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCostChanged)
    }
    GetDisplayCost()
    {
        return this.XeM + this.etM()
    }
    etM()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        return !e || !(e = e.DraggingVisual ?? e.GetInteractionFsm()?.GetPayLoad()?.Visual) || e.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop && e.Source !== DangoBrawlDefine_1.EDragSourceKind.Bench ? 0 : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.ConfigId)?.Cost ?? 0
    }
}
exports.DangoBrawlDataController = DangoBrawlDataController;
//# sourceMappingURL=DangoBrawlDataController.js.map
