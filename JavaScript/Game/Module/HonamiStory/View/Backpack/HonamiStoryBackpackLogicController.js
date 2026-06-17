"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryBackpackLogicController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
HonamiStoryController_1 = require("../../HonamiStoryController");
HonamiStoryUtil_1 = require("../../HonamiStoryUtil");
class HonamiStoryBackpackLogicController
{

    constructor()
    {

        this.BackpackView = void 0;
        this.ahm = void 0;
        this.hhm = void 0;
        this.adf = void 0;
        this.PanelBaseList = [];
        this._ii = 0;
        this.Bhm = void 0;
        this.khm = new Set;
        this.qhm = 0;
        this.d_m = void 0;
        this.m_m = void 0;
        this.TipsItem = void 0;
        this.vzi = void 0
    }
    Destroy()
    {

        this.BCe()
    }
    OnClickGrid(t, i, o)
    {

        return void 0 !== this.hhm && t !== this.hhm && (this.adf?.CancelToggleSelect(); this.BCe());
        this.adf = o;
        this.hhm = t;
        this.ahm && this.ahm.Valid() ? (this.BCe(); this.adf = void 0, !(this.hhm = void 0)) : (o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetDoubleClickDelay(); this.ahm = TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.ahm = void 0;
            this.adf = void 0;
            this.hhm = void 0, i()
        }, o), !1)
    }
    BCe()
    {

        this.ahm && (this.ahm.Valid() && TimerSystem_1.TimerSystem.Remove(this.ahm); this.ahm = void 0)
    }
    RegisterPanel(t)
    {

        this.PanelBaseList.push(t)
    }
    RegisterValuePanel(t)
    {

        this.Bhm = t
    }
    RegisterTipsItem(t)
    {

        this.TipsItem = t
    }
    RegisterBackpackView(t)
    {

        this.BackpackView = t
    }
    IsBackpackView()
    {

        return void 0 !== this.BackpackView
    }
    SetLogicState(t; i = void 0; o = void 0)
    {

        this.BCe();
        var e = this._ii;
        this._ii = t;
        this.d_m = i;
        this.m_m = o;
        0 === t ? (this.khm.clear(); this.InitDataSelectState(); 4 === e && this.BackpackView?.SetSellMode(!1); this.HandleGamepadLogicToNormal()) : 4 === t && (this.InitDataSelectState(); this.BackpackView?.SetSellMode(!0); this.khm.clear(); this.qhm = 0; this.Bhm.SetValue(0));
        for (const r of this.PanelBaseList) r.OnBackpackLogicStateChange(t)
    }
    GetLogicState()
    {

        return this._ii
    }
    InitDataSelectState()
    {

        var t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 2 : 1;
        for (const i of ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(t).GetItemDataList()) i.SetIsSelected(!1)
    }
    HandleGamepadLogicToNormal()
    {

        ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()?.TriggerCurItemEnterGrid()
    }
    OnUnlockSlot(t)
    {

        for (const i of this.PanelBaseList)
            if (3 === i.GetBackpackType()) return void i.RefreshUnlockSlot()
    }
    RefreshItemLockState(t, i)
    {

        for (const o of this.PanelBaseList)
            if (o.GetBackpackType() === i) return void o.RefreshSingleItem(t)
    }
    RegisterSingleSellItem(t)
    {

        var i = !t.GetIsSelected();
        t.SetIsSelected(i), i ? (this.khm.add(t); this.qhm += t.GetSellPrice()) : (this.khm.delete(t); this.qhm -= t.GetSellPrice());
        this.Bhm.SetValue(this.qhm)
    }
    DoSell()
    {

        if (0 === this.khm.size) ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("HonamiStory_Sell_NoItem_Tip");
        else
        {

            var t = [];
            for (const o of this.khm)
            {

                var i = {

                    ItemData: o,
                    BackpackType: 1
                };
                t.push(i)
            }
            UiManager_1.UiManager.OpenView("HonamiStorySellConfirmBoxView",
            {

                SellItemList: t,
                SellCallback: () =>
                {

                    this.khm.clear();
                    this.qhm = 0;
                    this.Bhm.SetValue(0);
                    this.SetLogicState(0), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetLockUseDragStateByPanelItem(this.BackpackView.GetRootItem(), !1)
                }
            })
        }
    }
    DoSellToAll(t, i; o = 0)
    {

        var e = [];
        if (t)
        {

            for (const r of ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1).GetItemDataList()) r.GetItemType() !== i || r.IsLock() || 0 !== o && o !== r.GetQuality() || (r.SetIsSelected(!0), e.push(r); this.khm.add(r));
            this.qhm = 0;
            for (const s of this.khm) this.qhm += s.GetSellPrice()
        }
        else
        {

            for (const h of this.khm) h.GetItemType() !== i || 0 !== o && o !== h.GetQuality() || (e.push(h); h.SetIsSelected(!1));
            for (const n of e) this.khm.delete(n);
            this.qhm -= n.GetSellPrice()
        }
        this.Bhm.SetValue(this.qhm);
        for (const l of this.PanelBaseList)
            if (0 === l.GetBackpackType())
            {

                for (const a of e) l.RefreshSingleItem(a);
                return
            }
    }
    async DoTipsWithPluginsInstead(i, o)
    {

        if (!this.d_m) return Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "Enter TipsWithPlugins Error"), !1;
        let e = !1;
        if (4 !== this.m_m)
        {

            let t = !1;
            (t = void 0 !== o && 1 === this.m_m ? ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1).GetCapacity() <= this.d_m.GetPosition() : t) ? (e = !0, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("HonamiStory_NoSpaceForQuickAll")) : e = await HonamiStoryController_1.HonamiStoryController.RequestSwitchItem(this.d_m, o; this.d_m.GetPosition(), i; this.m_m, 4)
        }
        else e = await HonamiStoryController_1.HonamiStoryController.RequestSwitchInSameBag(this.d_m, i, 4);
        return e && this.TipsItem.OnClickedMask(), e
    }
    GetInsteadItem()
    {

        return this.d_m
    }
    GetTipsOpen()
    {

        return 1 === this.GetLogicState() || 2 === this.GetLogicState()
    }
    CloseTips()
    {

        this.TipsItem.OnClickedMask()
    }
    SetInteractController(t)
    {

        this.vzi = t
    }
    GetInteractController()
    {

        return this.vzi
    }
    RefreshNeedQuickAll()
    {

        for (const t of this.PanelBaseList)
            if (3 === t.GetBackpackType()) return HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView(), void t.RefreshNeedQuickAll()
    }
}
exports.HonamiStoryBackpackLogicController = HonamiStoryBackpackLogicController;
//# sourceMappingURL=HonamiStoryBackpackLogicController.js.map
