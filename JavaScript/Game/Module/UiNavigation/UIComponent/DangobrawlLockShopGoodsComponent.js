"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlLockShopGoodsComponent = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlLockShopGoodsComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    constructor()
    {
        super(...arguments);
        this.nhM = (e, t) =>
        {
            this.RequestRefresh()
        }
    }
    ShouldShow()
    {
        var e = this.CurrentHovered;
        return !this.IsDragging && !this.IsHolding && e?.Source === DangoBrawlDefine_1.EDragSourceKind.Shop && 0 < e.Id
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopLockChangedNotify; this.nhM)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopLockChangedNotify; this.nhM), super.OnRemoveEventListener()
    }
    OnRefreshHotKeyTextId(e)
    {
        this.SetHotKeyTextId(this.shM() ? "UnlockTips" : "LockTips2");
        this.RefreshHotKeyNameText()
    }
    shM()
    {
        var e = this.CurrentHovered;
        return !(e?.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop || e.Id <= 0) && (ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData?.ShopServerData.GetSlotInfo(e.Id)?.pBs ?? !1)
    }
    OnRelease(e)
    {
        var t = this.CurrentHovered;
        t?.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop || t.Id <= 0 || (this.shM() && AudioSystem_1.AudioSystem.PostEvent(DangoBrawlDefine_1.DangoBrawlAudioEvent.BackpackShopItemUnlock), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopToggleLock, t.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangobrawlLockShopGoodsHotKeyNotify))
    }
}
exports.DangobrawlLockShopGoodsComponent = DangobrawlLockShopGoodsComponent;
//# sourceMappingURL=DangobrawlLockShopGoodsComponent.js.map
