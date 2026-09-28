"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollCollectSmallItemGrid = exports.DollGrabDeliveryView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollSmallItemGrid_1 = require("../../../Module/Common/SmallItemGrid/LoopScrollSmallItemGrid");
GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabDeliveryView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Nbi = void 0;
        this.GAr = void 0;
        this.pct = !1;
        this.d2t = () =>
        {
            var e = new DollCollectSmallItemGrid;
            return e.BindOnExtendToggleRelease(this.Qbi), e.BindOnCanExecuteChange(() => !1), e
        };
        this.Qbi = e =>
        {
            e.MediumItemGrid.IsHover && (e = e.Data, ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.ItemInfo.Id))
        };
        this.ZWi = () =>
        {
            this.pct || (this.pct = !0; this.GetButton(4).SetSelfInteractive(!1); this.GetButton(9).SetSelfInteractive(!1), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineDelivery; this._cv), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineDeliveryFinish; this.v5v), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OnClickDelivery())
        };
        this.v5v = e =>
        {
            e ? ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.StartDollGrabShowcaseViewByDelivery() : (this.GetButton(4).SetSelfInteractive(!0); this.GetButton(9).SetSelfInteractive(!0))
        };
        this._cv = () =>
        {
            this.pct = !1;
            this.bl()
        };
        this.icv = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UITexture], [11, UE.UITexture], [12, UE.UIButtonComponent], [13, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.ZWi], [9;
this.icv]]
    }
    OnStart()
    {
        var e = this.GetItem(3);
        this.Nbi = new GenericLayout_1.GenericLayout(e.GetOwner().GetComponentByClass(UE.UILayoutBase.StaticClass()); this.d2t);
        this.GAr = this.GetSprite(0);
        this.bl()
    }
    bl()
    {
        this.K0i();
        this.jqe();
        this.M3e()
    }
    jqe()
    {
        var t = new Map;
        r = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.DeliveryRewards;
        if (r)
        {
            var i = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetCollectData();
            if (i)
            {
                let e = 0;
                var o = new Array;
                for (const h of r)
                {
                    e += h.AchievedDollCount, o.push(h.DropId);
                    var l = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(h.DropId);
                    if (l && 0 < l.size)
                        for (var [s, a] of l) t.has(s) ? t.get(s).Count += a : t.set(s,
                        {
                            ItemInfo: ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(s),
                            Count: a
                        })
                }
                r = i.CurrentCollectItemCount >= e;
                if (this.Nbi.RefreshByData(Array.from(t.values())), r)
                {
                    var n = this.Nbi.GetDisplayGridNum();
                    for (let e = 0; e < n; e++) this.Nbi.GetLayoutItemByIndex(e).SetReceivableVisible(!0)
                }
            }
        }
        else this.Nbi.SetActive(!1)
    }
    K0i()
    {
        var e = this.GetText(2);
        t = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetCollectData();
        t && (e.SetText(t.CurrentCollectItemCount + "/" + t.TotalCollectItemCount); e = t.CurrentCollectItemCount / t.TotalCollectItemCount; this.GAr.SetFillAmount(e), t.CurrentCollectItemCount >= t.TotalCollectItemCount ? this.GetItem(13).SetUIActive(!0) : this.GetItem(13).SetUIActive(!1))
    }
    M3e()
    {
        var e = this.GetButton(4);
        t = this.GetText(5);
        let r = 0;
        var i = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetCollectData();
        if (i)
        {
            if (i.CurrentCollectCount >= i.TotalCollectCount)
            {
                var i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("KClawDeliver_Btn_Complete_Text");
                t?.SetText(i ?? "");
                e.SetSelfInteractive(!1), (e?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()))?.SetUIActive(!1)
            }
            else
            {
                for (const o of ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetShowcaseBindingItemIds()) 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o) && (r += 1);
                0 < r ? (i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("KClawDeliver_Btn_Text"), t?.SetText(i ?? ""); e.SetSelfInteractive(!0)) : (i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("KClawDeliver_Btn_Lack_Text"), t?.SetText(i ?? ""); e.SetSelfInteractive(!1))
            }
            this.Jbi(r)
        }
    }
    Jbi(e)
    {
        this.GetText(7).SetText(e.toString())
    }
}
exports.DollGrabDeliveryView = DollGrabDeliveryView;
class DollCollectSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    OnRefresh(e, t, r)
    {
        e = {
            Type: 4,
            Data: e,
            ItemConfigId: e.ItemInfo.Id,
            BottomText: e.Count.toString(),
            IsReceivedVisible: !1
        };
        this.Apply(e);
        this.SetUseFixedAsync(!0)
    }
}
exports.DollCollectSmallItemGrid = DollCollectSmallItemGrid;
//# sourceMappingURL=DollShowcaseDeliveryView.js.map
