"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewSelectBlessing = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeBlessingCardItem_1 = require("../../Card/RoverlikeBlessingCardItem");
RoverlikeActionSubViewBase_1 = require("../RoverlikeActionSubViewBase");
class RoverlikeSubViewSelectBlessing extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.IRv = void 0;
        this.TRv = void 0;
        this.RRv = void 0;
        this.LRv = -1;
        this.Lry = !1;
        this.Qho = () =>
        {
            this.TryInteractAction(() =>
            {
                var e, i;
                this.LRv < 0 || !this.TRv || (e = this.TRv.Entries[this.LRv]) && ((i = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetSameSlotIdBless(e.ConfigId)) ? this.JRv(i.ConfigId, e) : ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.TRv.BindId, e.IncId))
            })
        };
        this.bRv = () =>
        {
            this.TryInteractAction(() =>
            {
                this.TRv && (this.TRv.CanRefresh() ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueRefreshGainRequest(this.TRv.BindId) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund"))
            })
        };
        this.PRv = i =>
        {
            var e;
            !this.TRv || (e = this.TRv.Entries.findIndex(e => e.IncId === i.IncId)) < 0 || e === this.LRv || (this.LRv = e; this.ARv())
        };
        this.URv = () =>
        {
            var e = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
            return e.BindOnItemSelect(this.PRv), e
        };
        this.WCy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeSelectBlessing"), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
        };
        this.DRv = e =>
        {
            e === ModelManager_1.ModelManager.RoverlikeModel.GoldItemId && this.ZGe()
        }
    }
    get SubViewType()
    {
        return 3
    }
    get ResourceId()
    {
        return "UiItem_RoverlikeBlessingSelect"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIText], [5, UE.UITexture], [6, UE.UIText]];
        this.BtnBindInfo = [[2;
this.Qho]]
    }
    OnStart()
    {
        this.IRv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.URv);
        this.RRv = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.RRv.SetFunction(this.bRv)
    }
    OnBeforeDestroy()
    {
        this.TRv = void 0
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.DRv)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.DRv)
    }
    JRv(e, i)
    {
        e = {
            CurBlessId: e,
            NewBlessId: i.ConfigId,
            Type: 0,
            OnConfirm: () =>
            {
                ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.TRv.BindId, i.IncId)
            }
        };
        UiManager_1.UiManager.OpenView("RoverlikeBlessingReplaceView", e)
    }
    xRv(e)
    {
        this.IRv.RefreshByData(e; this.WCy, !0)
    }
    ARv()
    {
        this.IRv.SelectGridProxy(this.LRv);
        this.ZGe();
        this.m$v()
    }
    m$v()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager?.GetActionTopPanel();
        if (e)
        {
            if (0 <= this.LRv && this.TRv)
            {
                var i = this.TRv.Entries[this.LRv];
                if (i) return void e.SetHighlightByBlessId(i.ConfigId)
            }
            e.ClearHighlight()
        }
    }
    U5t()
    {
        var e, i;
        this.TRv && 0 !== this.TRv.Entries.length && (e = this.TRv.Entries[0]; e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId)) && (i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(e.BlessRoleId)) && (this.SetTextureShowUntilLoaded(i.Stand; this.GetTexture(5)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.BlessSelectDesc); this.Lry || (this.Lry = !0, ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.PlayBlessRoleVoice(e.BlessRoleId)))
    }
    ZGe()
    {
        this.GetButton(2).SetSelfInteractive(0 <= this.LRv);
        var e, i;
        t = this.TRv.EnableRefresh();
        this.GetItem(3).SetUIActive(t), t && (t = this.GetText(4); e = this.TRv.HasRefreshTime(); i = this.TRv.HasRefreshCost(); this.RRv?.SetEnableClick(e); this.RRv?.SetLocalTextNew("RoverRogue_RefreshCount"; this.TRv.UseTime; this.TRv.MaxTime), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "RoverRogue_RefreshCost"; this.TRv.RefreshCost); t.SetChangeColor(!i, t.changeColor))
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e = ModelManager_1.ModelManager.RoverlikeModel.ActionData?.GetChooseDataByBindId(e);
        if (e && 0 !== e.Entries.length)
        {
            this.TRv = e;
            this.LRv = -1;
            var i = [];
            for (const s of this.TRv.Entries)
            {
                var t = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetSameSlotIdBless(s.ConfigId);
                t = {
                    BlessId: s.ConfigId,
                    IncId: s.IncId,
                    CheckSameSlot: !0,
                    ShowRecommend: !t
                };
                i.push(t)
            }
            this.xRv(i);
            this.U5t();
            this.ZGe();
            this.m$v()
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        e = Number(e[0]);
        e = this.IRv?.GetLayoutItemByIndex(e)?.GetGuideUiItem();
        return e ? [e, e] : void 0
    }
}
exports.RoverlikeSubViewSelectBlessing = RoverlikeSubViewSelectBlessing;
//# sourceMappingURL=RoverlikeSubViewSelectBlessing.js.map
