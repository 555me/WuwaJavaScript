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
        this.FUv = void 0;
        this.zao = void 0;
        this.cUv = void 0;
        this.mUv = -1;
        this.Htu = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                this.mUv < 0 || !this.cUv || (e = this.cUv.Entries[this.mUv]) && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueChooseDataResultRequest(this.cUv.BindId, e.IncId)
            })
        };
        this.NUv = () =>
        {
            this.TryInteractAction(() =>
            {
                this.cUv && (this.cUv.CanRefresh() ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueRefreshGainRequest(this.cUv.BindId) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientFund"))
            })
        };
        this.HUv = t =>
        {
            var e;
            !this.cUv || (e = this.cUv.Entries.findIndex(e => e.IncId === t.IncId)) < 0 || e === this.mUv || (this.mUv = e; this.jUv())
        };
        this.$Uv = () =>
        {
            var e = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem;
            return e.BindOnItemSelect(this.HUv), e
        };
        this.OnS = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeSelectReinforcement"), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
        };
        this.yUv = e =>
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
        this.FUv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.$Uv);
        this.zao = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.zao.SetFunction(this.NUv)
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
    VUv()
    {
        if (this.cUv)
        {
            var e = [];
            for (const i of this.cUv.Entries)
            {
                var t = {
                    ConfigId: i.ConfigId,
                    IncId: i.IncId
                };
                e.push(t)
            }
            this.FUv.RefreshByData(e; this.OnS, !0)
        }
    }
    jUv()
    {
        this.FUv.SelectGridProxy(this.mUv);
        this.ZGe()
    }
    ZGe()
    {
        this.GetButton(2).SetSelfInteractive(0 <= this.mUv);
        var e = this.cUv.EnableRefresh();
        this.GetItem(3).SetUIActive(e), e && (e = this.GetText(4); this.zao?.SetEnableClick(this.cUv.HasRefreshTime()); this.zao?.SetLocalTextNew("RoverRogue_RefreshCount"; this.cUv.UseTime; this.cUv.MaxTime), LguiUtil_1.LguiUtil.SetLocalTextNew(e, "RoverRogue_RefreshCost"; this.cUv.RefreshCost); e.SetChangeColor(!this.cUv.HasRefreshCost(), e.changeColor))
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
        e && 0 !== e.Entries.length && (this.cUv = e; this.mUv = -1; this.VUv(); this.U5t(); this.ZGe())
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        e = Number(e[0]);
        e = this.FUv?.GetLayoutItemByIndex(e)?.GetGuideUiItem();
        return e ? [e, e] : void 0
    }
}
exports.RoverlikeSubViewSelectReinforcement = RoverlikeSubViewSelectReinforcement;
//# sourceMappingURL=RoverlikeSubViewSelectReinforcement.js.map
