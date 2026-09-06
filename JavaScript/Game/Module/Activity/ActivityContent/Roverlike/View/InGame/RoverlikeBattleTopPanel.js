"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBattleTopPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeBlessingSlotItem_1 = require("./Item/RoverlikeBlessingSlotItem");
RoverlikeTopCurrencyItem_1 = require("./Item/RoverlikeTopCurrencyItem");
class RoverlikeBattleTopPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.J3v = void 0;
        this.CurrencyItem = void 0;
        this.hUv = [];
        this.SPe = void 0;
        this.sLy = !1;
        this.aLy = !1;
        this.hLy = 0;
        this.lLy = new Map;
        this._Ly = e =>
        {
            "Trail" === e && (this.f50(!0); this.aLy = !0)
        };
        this.Iuy = () =>
        {
            this.CurrencyItem?.InitCurrency();
            this.Tuy();
            this.SUv()
        };
        this.Ruy = () =>
        {
            this.SUv()
        };
        this.$lo = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView()
        };
        this.wuy = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView("RoverlikeDetailBlessTabView")
        };
        this.plo = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikePauseView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.$lo], [1;
this.wuy], [6;
this.plo]]
    }
    async OnBeforeStartAsync()
    {
        this.CurrencyItem = new RoverlikeTopCurrencyItem_1.RoverlikeTopCurrencyItem, await this.CurrencyItem.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.Tuy()
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.SPe.BindSequenceCloseEvent(this._Ly);
        this.J3v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () => new RoverlikeBlessingSlotItem_1.RoverlikeBlessingSlotItem);
        this.SUv()
    }
    SetCurrencyEnableClick(e)
    {
        this.CurrencyItem?.SetBtnEnable(e)
    }
    SetRefreshEnabled(e)
    {
        this.sLy = e
    }
    StartShow()
    {
        this.SUv();
        this.CurrencyItem?.BeginShow();
        this.sLy && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeGainDataUpdate; this.Ruy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityDataInitComplete; this.Iuy)
    }
    EndShow()
    {
        this.CurrencyItem?.BeginHide();
        this.sLy && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeGainDataUpdate; this.Ruy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityDataInitComplete; this.Iuy)
    }
    Tuy()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        this.hUv = e?.GetParamConfig().SlotList ?? []
    }
    SUv()
    {
        var e = this.uLy();
        e = 0 < e.ChangedSlots.length || e.Count > this.hLy;
        this.sLy && this.aLy && e ? this.SPe?.IsPlayingSequence("Trail") || this.SPe?.PlayOrReplaySequenceByName("Trail") : (this.f50(!1); this.aLy = !0)
    }
    f50(e)
    {
        var t = this.uLy();
        i = (this.J3v.RefreshByData(t.DataList); this.GetText(4));
        if (0 < t.Count ? (i.SetText("+" + t.Count); i.SetUIActive(!0)) : i.SetUIActive(!1), e)
        {
            for (const r of t.ChangedSlots) this.J3v?.GetLayoutItemByKey(r)?.PlaySelectAnim();
            t.Count > this.hLy && this.SPe?.PlayOrReplaySequenceByName("Num")
        }
        for (const s of t.DataList) this.lLy.set(s.SlotId, s.Id);
        this.hLy = t.Count
    }
    uLy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetBlessList() ?? [];
        t = new Map;
        for (const a of e)
        {
            var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(a.ConfigId);
            i && this.hUv.includes(i.SlotId) && t.set(i.SlotId, a.ConfigId)
        }
        var r = [];
        s = [];
        for (const h of this.hUv)
        {
            var o = t.get(h) ?? 0;
            o !== (this.lLy.get(h) ?? 0) && s.push(h);
            const n = {
                Id: o,
                SlotId: h
            };
            r.push(n)
        }
        const n = {
            DataList: r,
            ChangedSlots: s,
            Count: this.cLy()
        };
        return n
    }
    cLy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData;
        let t = 0;
        for (const r of e?.GetBlessList() ?? [])
        {
            var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(r.ConfigId);
            i && !this.hUv.includes(i.SlotId) && t++
        }
        for (const s of e?.GetItemList() ?? []) 0 < s.ItemRemainingRooms && t++;
        return t += e?.GetRoleEnhanceList().length ?? 0
    }
    SetHighlightByBlessId(e)
    {
        this.ClearHighlight();
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e);
        e && this.J3v?.GetLayoutItemByKey(e.SlotId)?.SetSelectOn(!0)
    }
    ClearHighlight()
    {
        for (const e of this.J3v?.GetLayoutItemList() ?? []) e.SetSelectOn(!1)
    }
}
exports.RoverlikeBattleTopPanel = RoverlikeBattleTopPanel;
//# sourceMappingURL=RoverlikeBattleTopPanel.js.map
