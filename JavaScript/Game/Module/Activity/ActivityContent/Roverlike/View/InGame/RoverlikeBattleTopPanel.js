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
        this.KUv = void 0;
        this.CurrencyItem = void 0;
        this.SRv = [];
        this.SPe = void 0;
        this.Kiy = !1;
        this.Qiy = !1;
        this.Xiy = 0;
        this.Yiy = new Map;
        this.ziy = e =>
        {
            "Trail" === e && (this.m50(!0); this.Qiy = !0)
        };
        this.g$v = () =>
        {
            this.CurrencyItem?.InitCurrency();
            this.f$v();
            this.xRv()
        };
        this.C$v = () =>
        {
            this.xRv()
        };
        this.$lo = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView()
        };
        this.p$v = () =>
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
this.p$v], [6;
this.plo]]
    }
    async OnBeforeStartAsync()
    {
        this.CurrencyItem = new RoverlikeTopCurrencyItem_1.RoverlikeTopCurrencyItem, await this.CurrencyItem.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.f$v()
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.SPe.BindSequenceCloseEvent(this.ziy);
        this.KUv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () => new RoverlikeBlessingSlotItem_1.RoverlikeBlessingSlotItem);
        this.xRv()
    }
    SetCurrencyEnableClick(e)
    {
        this.CurrencyItem?.SetBtnEnable(e)
    }
    SetRefreshEnabled(e)
    {
        this.Kiy = e
    }
    StartShow()
    {
        this.xRv();
        this.CurrencyItem?.BeginShow();
        this.Kiy && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeGainDataUpdate; this.C$v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityDataInitComplete; this.g$v)
    }
    EndShow()
    {
        this.CurrencyItem?.BeginHide();
        this.Kiy && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeGainDataUpdate; this.C$v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityDataInitComplete; this.g$v)
    }
    f$v()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        this.SRv = e?.GetParamConfig().SlotList ?? []
    }
    xRv()
    {
        var e = this.Jiy();
        e = 0 < e.ChangedSlots.length || e.Count > this.Xiy;
        this.Kiy && this.Qiy && e ? this.SPe?.IsPlayingSequence("Trail") || this.SPe?.PlayOrReplaySequenceByName("Trail") : (this.m50(!1); this.Qiy = !0)
    }
    m50(e)
    {
        var t = this.Jiy();
        i = (this.KUv.RefreshByData(t.DataList); this.GetText(4));
        if (0 < t.Count ? (i.SetText("+" + t.Count); i.SetUIActive(!0)) : i.SetUIActive(!1), e)
        {
            for (const r of t.ChangedSlots) this.KUv?.GetLayoutItemByKey(r)?.PlaySelectAnim();
            t.Count > this.Xiy && this.SPe?.PlayOrReplaySequenceByName("Num")
        }
        for (const s of t.DataList) this.Yiy.set(s.SlotId, s.Id);
        this.Xiy = t.Count
    }
    Jiy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetBlessList() ?? [];
        t = new Map;
        for (const a of e)
        {
            var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(a.ConfigId);
            i && this.SRv.includes(i.SlotId) && t.set(i.SlotId, a.ConfigId)
        }
        var r = [];
        s = [];
        for (const h of this.SRv)
        {
            var o = t.get(h) ?? 0;
            o !== (this.Yiy.get(h) ?? 0) && s.push(h);
            const n = {
                Id: o,
                SlotId: h
            };
            r.push(n)
        }
        const n = {
            DataList: r,
            ChangedSlots: s,
            Count: this.Ziy()
        };
        return n
    }
    Ziy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData;
        let t = 0;
        for (const r of e?.GetBlessList() ?? [])
        {
            var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(r.ConfigId);
            i && !this.SRv.includes(i.SlotId) && t++
        }
        for (const s of e?.GetItemList() ?? []) 0 < s.ItemRemainingRooms && t++;
        return t += e?.GetRoleEnhanceList().length ?? 0
    }
    SetHighlightByBlessId(e)
    {
        this.ClearHighlight();
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e);
        e && this.KUv?.GetLayoutItemByKey(e.SlotId)?.SetSelectOn(!0)
    }
    ClearHighlight()
    {
        for (const e of this.KUv?.GetLayoutItemList() ?? []) e.SetSelectOn(!1)
    }
}
exports.RoverlikeBattleTopPanel = RoverlikeBattleTopPanel;
//# sourceMappingURL=RoverlikeBattleTopPanel.js.map
