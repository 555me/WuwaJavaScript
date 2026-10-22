"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewBlessingReinforcement = void 0;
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
class RoverlikeSubViewBlessingReinforcement extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.uUv = void 0;
        this.cUv = void 0;
        this.dUv = void 0;
        this.mUv = -1;
        this.Qho = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                this.mUv < 0 || !this.cUv || (e = this.cUv.Entries[this.mUv]) && this.gUv(e)
            })
        };
        this.fUv = () =>
        {
            this.TryInteractAction(() =>
            {
                this.cUv && (this.cUv.CanRefresh() ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueRefreshGainRequest(this.cUv.BindId) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund"))
            })
        };
        this.CUv = i =>
        {
            var e;
            !this.cUv || (e = this.cUv.Entries.findIndex(e => e.IncId === i.IncId)) < 0 || e === this.mUv || (this.mUv = e; this.pUv())
        };
        this.vUv = () =>
        {
            var e = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
            return e.BindOnItemSelect(this.CUv), e
        };
        this.qnS = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeBlessingReinforcement"), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
        };
        this.yUv = e =>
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
        return "UiItem_RogueBlessingEnhance"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIText]];
        this.BtnBindInfo = [[2;
this.Qho]]
    }
    OnStart()
    {
        this.uUv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.vUv);
        this.dUv = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.dUv.SetFunction(this.fUv)
    }
    OnBeforeDestroy()
    {
        this.cUv = void 0
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange; this.yUv)
    }
    gUv(e)
    {
        var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId);
        i = {
            CurBlessId: e.ConfigId,
            NewBlessId: i?.NextBlessId ?? 0,
            Type: 1,
            OnConfirm: () =>
            {
                ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.cUv.BindId, e.IncId)
            }
        };
        UiManager_1.UiManager.OpenView("RoverlikeBlessingReplaceView", i)
    }
    SUv(e)
    {
        this.uUv.RefreshByData(e; this.qnS, !0)
    }
    pUv()
    {
        this.uUv.SelectGridProxy(this.mUv);
        this.ZGe();
        this.ymy()
    }
    ymy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager?.GetActionTopPanel();
        if (e)
        {
            if (0 <= this.mUv && this.cUv)
            {
                var i = this.cUv.Entries[this.mUv];
                if (i) return void e.SetHighlightByBlessId(i.ConfigId)
            }
            e.ClearHighlight()
        }
    }
    ZGe()
    {
        this.GetButton(2).SetSelfInteractive(0 <= this.mUv);
        var e, i;
        t = this.cUv.EnableRefresh();
        this.GetItem(3).SetUIActive(t), t && (t = this.GetText(4); e = this.cUv.HasRefreshTime(); i = this.cUv.HasRefreshCost(); this.dUv?.SetEnableClick(e); this.dUv?.SetLocalTextNew("RoverRogue_RefreshCount"; this.cUv.UseTime; this.cUv.MaxTime), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "RoverRogue_RefreshCost"; this.cUv.RefreshCost); t.SetChangeColor(!i, t.changeColor))
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e = ModelManager_1.ModelManager.RoverlikeModel.ActionData?.GetChooseDataByBindId(e);
        if (e && 0 !== e.Entries.length)
        {
            this.cUv = e;
            this.mUv = -1;
            var i = [];
            for (const s of this.cUv.Entries)
            {
                var t = {
                    BlessId: s.ConfigId,
                    IncId: s.IncId,
                    IsUp: !0
                };
                i.push(t)
            }
            this.SUv(i);
            this.ZGe();
            this.ymy()
        }
    }
}
exports.RoverlikeSubViewBlessingReinforcement = RoverlikeSubViewBlessingReinforcement;
//# sourceMappingURL=RoverlikeSubViewBlessingReinforcement.js.map
