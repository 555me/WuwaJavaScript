"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewSelectReinforcement = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
ButtonItem_1 = require("../../../../../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeReinforcementCardItem_1 = require("../../Card/RoverlikeReinforcementCardItem");
RoverlikeActionSubViewBase_1 = require("../RoverlikeActionSubViewBase");
class RoverlikeSubViewSelectReinforcement extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ZRv = void 0;
        this.zao = void 0;
        this.TRv = void 0;
        this.LRv = -1;
        this.Htu = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                this.LRv < 0 || !this.TRv || (e = this.TRv.Entries[this.LRv]) && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.TRv.BindId, e.IncId)
            })
        };
        this.eLv = () =>
        {
            this.TryInteractAction(() =>
            {
                this.TRv && (this.TRv.CanRefresh() ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueRefreshGainRequest(this.TRv.BindId) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund"))
            })
        };
        this.iLv = t =>
        {
            var e;
            !this.TRv || (e = this.TRv.Entries.findIndex(e => e.IncId === t.IncId)) < 0 || e === this.LRv || (this.LRv = e; this.rLv())
        };
        this.oLv = () =>
        {
            var e = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem;
            return e.BindOnItemSelect(this.iLv), e
        };
        this.KCy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeSelectReinforcement"), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
        };
        this.DRv = e =>
        {
            e === ModelManager_1.ModelManager.RoverlikeModel.GoldItemId && this.ZGe()
        }
    }
    get SubViewType()
    {
        return 4
    }
    get ResourceId()
    {
        return "UiItem_RoverlikeRoleBuffSelect"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIText], [5, UE.UITexture]];
        this.BtnBindInfo = [[2;
this.Htu]]
    }
    OnStart()
    {
        this.ZRv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.oLv);
        this.zao = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.zao.SetFunction(this.eLv)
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
    tLv()
    {
        if (this.TRv)
        {
            var e = [];
            for (const i of this.TRv.Entries)
            {
                var t = {
                    ConfigId: i.ConfigId,
                    IncId: i.IncId
                };
                e.push(t)
            }
            this.ZRv.RefreshByData(e; this.KCy, !0)
        }
    }
    rLv()
    {
        this.ZRv.SelectGridProxy(this.LRv);
        this.ZGe()
    }
    ZGe()
    {
        this.GetButton(2).SetSelfInteractive(0 <= this.LRv);
        var e = this.TRv.EnableRefresh();
        this.GetItem(3).SetUIActive(e), e && (e = this.GetText(4); this.zao?.SetEnableClick(this.TRv.HasRefreshTime()); this.zao?.SetLocalTextNew("RoverRogue_RefreshCount"; this.TRv.UseTime; this.TRv.MaxTime), LguiUtil_1.LguiUtil.SetLocalTextNew(e, "RoverRogue_RefreshCost"; this.TRv.RefreshCost); e.SetChangeColor(!this.TRv.HasRefreshCost(), e.changeColor))
    }
    U5t()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.GetRoleConfig();
        e && this.SetTextureShowUntilLoaded(e.FormationRoleCard; this.GetTexture(5))
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e = ModelManager_1.ModelManager.RoverlikeModel.ActionData?.GetChooseDataByBindId(e);
        e && 0 !== e.Entries.length && (this.TRv = e; this.LRv = -1; this.tLv(); this.U5t(); this.ZGe())
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        e = Number(e[0]);
        e = this.ZRv?.GetLayoutItemByIndex(e)?.GetGuideUiItem();
        return e ? [e, e] : void 0
    }
}
exports.RoverlikeSubViewSelectReinforcement = RoverlikeSubViewSelectReinforcement;
//# sourceMappingURL=RoverlikeSubViewSelectReinforcement.js.map
