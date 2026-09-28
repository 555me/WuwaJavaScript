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
        this.uUv = void 0;
        this.cUv = void 0;
        this.dUv = void 0;
        this.mUv = -1;
        this.Swy = !1;
        this.Qho = () =>
        {
            this.TryInteractAction(() =>
            {
                var e, i;
                this.mUv < 0 || !this.cUv || (e = this.cUv.Entries[this.mUv]) && ((i = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetSameSlotIdBless(e.ConfigId)) ? this.OUv(i.ConfigId, e) : ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.cUv.BindId, e.IncId))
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
        this._Xy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeSelectBlessing"), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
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
    OUv(e, i)
    {
        e = {
            CurBlessId: e,
            NewBlessId: i.ConfigId,
            Type: 0,
            OnConfirm: () =>
            {
                ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.cUv.BindId, i.IncId)
            }
        };
        UiManager_1.UiManager.OpenView("RoverlikeBlessingReplaceView", e)
    }
    SUv(e)
    {
        this.uUv.RefreshByData(e; this._Xy, !0)
    }
    pUv()
    {
        this.uUv.SelectGridProxy(this.mUv);
        this.ZGe();
        this.Euy()
    }
    Euy()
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
    U5t()
    {
        var e, i;
        this.cUv && 0 !== this.cUv.Entries.length && (e = this.cUv.Entries[0]; e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId)) && (i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(e.BlessRoleId)) && (this.SetTextureShowUntilLoaded(i.Stand; this.GetTexture(5)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.BlessSelectDesc); this.Swy || (this.Swy = !0, ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.PlayBlessRoleVoice(e.BlessRoleId)))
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
                var t = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetSameSlotIdBless(s.ConfigId);
                t = {
                    BlessId: s.ConfigId,
                    IncId: s.IncId,
                    CheckSameSlot: !0,
                    ShowRecommend: !t
                };
                i.push(t)
            }
            this.SUv(i);
            this.U5t();
            this.ZGe();
            this.Euy()
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        e = Number(e[0]);
        e = this.uUv?.GetLayoutItemByIndex(e)?.GetGuideUiItem();
        return e ? [e, e] : void 0
    }
}
exports.RoverlikeSubViewSelectBlessing = RoverlikeSubViewSelectBlessing;
//# sourceMappingURL=RoverlikeSubViewSelectBlessing.js.map
