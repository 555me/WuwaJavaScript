"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldInstanceEntranceView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
FarmGoldDropDownRoot_1 = require("./FarmGoldDropDownRoot");
FarmGoldInstanceEntranceScoreItem_1 = require("./FarmGoldInstanceEntranceScoreItem");
FarmGoldInstanceTabItem_1 = require("./FarmGoldInstanceTabItem");
FarmGoldRecommandTagItem_1 = require("./FarmGoldRecommandTagItem");
class FarmGoldInstanceEntranceView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.Ny1 = void 0;
        this.ESc = void 0;
        this.qVS = void 0;
        this.eel = void 0;
        this.CNe = void 0;
        this.FVS = -1;
        this.C5e = () =>
        {
            var t = new FarmGoldInstanceTabItem_1.FarmGoldInstanceTabItem;
            return t.SetClickCallback(this.etc), t
        };
        this.etc = (t, e) =>
        {
            this.FVS !== e && (this.FVS = e; this.Ny1.SelectGridProxy(e), t.SaveOpenState(); this.NVS(), ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.RequestSetDifficulty(this.CNe.Id; t.GetInstId(); t.GetSelectDifficult()))
        };
        this.O2m = () =>
        {
            var t = this.CNe.GetLevelDataByIndex(this.FVS);
            t && ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.HandleDoubleConfirmSoloEnterDungeon(t)
        };
        this.xli = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.IfLeaveInstanceDungeonWhenMainViewClose ? (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(); ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.IfLeaveInstanceDungeonWhenMainViewClose = !1) : this.CloseMe()
        };
        this.wNe = t =>
        {
            t === this.CNe.Id && this.Ny1.RefreshByData(this.CNe.GetAllLevelData())
        };
        this.vMl = () =>
        {
            this.VVS();
            this.qVS.RefreshLevelData(this.CNe.GetLevelDataByIndex(this.FVS))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText], [7, UE.UIText], [9, UE.UIMultiTemplateLayout], [20, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIText], [19, UE.UIButtonComponent], [18, UE.UIButtonComponent], [11, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[19;
this.O2m]]
    }
    async OnBeforeStartAsync()
    {
        this.CNe = this.OpenParam;
        this.Ny1 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(20).GetOwner(); this.C5e);
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(9), () => new FarmGoldRecommandTagItem_1.FarmGoldRecommandTagItem);
        this.qVS = new FarmGoldDropDownRoot_1.FarmGoldDropDownRoot;
        this.qVS.SetActivityData(this.CNe), await this.qVS.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
        this.eel = new FarmGoldInstanceEntranceScoreItem_1.FarmGoldInstanceEntranceScoreItem;
        this.eel.SetActivityData(this.CNe), await this.eel.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnStart()
    {
        this.U3e();
        this.wsc();
        this.eel.RefreshView();
        this.GetButton(18).GetRootComponent().SetUIActive(!1);
        this._rm()
    }
    U3e()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        var t = ConfigManager_1.ConfigManager.FarmGoldConfig.GetFarmGoldEntranceName();
        t = (this.lqe.SetCloseCallBack(this.xli); this.lqe.SetUiActive(!0); this.lqe.SetTitleByTextIdAndArgNew(t), ConfigManager_1.ConfigManager.FarmGoldConfig.GetFarmGoldEntranceSpritePath());
        this.lqe.SetTitleIconVisible(!!t), t && this.lqe.SetTitleIcon(t);
        const e = ConfigManager_1.ConfigManager.FarmGoldConfig.GetFarmGoldEntranceHelpId();
        this.lqe.SetHelpBtnActive(0 !== e);
        this.lqe.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        });
        this.lqe.SetHomeBtnShowState(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
    }
    _rm()
    {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.IfLeaveInstanceDungeonWhenMainViewClose && (ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.IfLeaveInstanceDungeonWhenMainViewClose = !1, await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon())
        })
    }
    wsc()
    {
        this.FVS = ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.InitLevelIndex;
        var t = this.CNe.GetLevelDataByIndex(this.FVS);
        t.SaveOpenState(), ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.RequestSetDifficulty(this.CNe.Id; t.GetInstId(); t.GetSelectDifficult());
        this.Ny1.RefreshByData(this.CNe.GetAllLevelData(), !1, () =>
        {
            this.FVS = ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.InitLevelIndex;
            this.Ny1.SelectGridProxy(this.FVS);
            this.NVS()
        })
    }
    NVS()
    {
        var t = this.CNe.GetLevelDataByIndex(this.FVS);
        t && (this.GetText(5).SetText(t.GetNameText()); this.GetText(7).SetText(t.GetDescText()); this.ESc.RefreshByData(t.GetRecommendTagConfigList()); this.GetText(12).SetText(t.GetMonsterTips()); this.qVS.RefreshLevelData(t); this.VVS(); this.NFe())
    }
    VVS()
    {
        var t = this.CNe.GetLevelRecommendLevelByIndex(this.FVS);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "RecommendLevel", t)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshInstancedRecommendLevel; this.vMl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshInstancedRecommendLevel; this.vMl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    NFe()
    {
        var t = this.CNe.GetLevelLockStateByIndex(this.FVS);
        this.GetItem(3).SetUIActive(t);
        this.GetItem(13).SetUIActive(!t);
        this.GetItem(11).SetUIActive(!t);
        this.GetItem(8).SetUIActive(!t), t && this.GetText(4).SetText(this.CNe.GetLevelUnlockTextByIndex(this.FVS))
    }
}
exports.FarmGoldInstanceEntranceView = FarmGoldInstanceEntranceView;
//# sourceMappingURL=FarmGoldInstanceEntranceView.js.map
