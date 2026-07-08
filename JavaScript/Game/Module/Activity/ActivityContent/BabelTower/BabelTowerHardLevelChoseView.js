"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerHardLevelChoseView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotController_1 = require("../../../../RedDot/RedDotController");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
BabelTowerController_1 = require("./BabelTowerController");
BabelTowerHardLevelChoseItem_1 = require("./BabelTowerHardLevelChoseItem");
class BabelTowerHardLevelChoseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.lqe = void 0;
        this.rfc = [];
        this.vVt = void 0;
        this.u6c = void 0;
        this.AMo = () =>
        {
            var e;
            this.Pe?.IfReturnToBabelTowerMainView ? (e = {
                IfLeaveInstanceDungeonWhenClose: this.Pe.IfLeaveInstanceDungeonWhenMainViewClose
            }, UiManager_1.UiManager.OpenView("BabelTowerMainView", e, () =>
            {
                this.CloseMe()
            })) : this.CloseMe()
        };
        this.Y50 = () =>
        {
            UiManager_1.UiManager.OpenView("BabelTowerRankView", BabelTowerController_1.BabelTowerController.ActivityId)
        };
        this.Ud_ = () =>
        {
            BabelTowerController_1.BabelTowerController.GetBabelTowerData().CheckIfInOpenTime() ? UiManager_1.UiManager.OpenView("BabelTowerQuestView") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BabelTowerIsNotOpen")
        };
        this.Voc = e =>
        {
            BabelTowerController_1.BabelTowerController.SaveNewLevelClickData(e, 1), UiManager_1.UiManager.OpenView("BabelTowerDeTermSelectViewNew", e)
        };
        this.sGe = () =>
        {
            var e = new BabelTowerHardLevelChoseItem_1.BabelTowerHardLevelChoseItem;
            return e.OnClickButtonCallBack = this.Voc, e
        };
        this.ovc = () =>
        {
            this.Og()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [8, UE.UILoopScrollViewComponent], [9, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [1, UE.UIArtText], [10, UE.UIText], [11, UE.UIText]];
        this.BtnBindInfo = [[2;
this.Y50], [4;
this.Ud_]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.ovc)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.ovc)
    }
    async OnBeforeStartAsync()
    {
        this.Pe = this.OpenParam;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHomeBtnShowState(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance());
        this.lqe.SetCloseCallBack(this.AMo);
        this.vVt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(8); this.GetItem(9).GetOwner(); this.sGe), await BabelTowerController_1.BabelTowerController.RequestRankDataList(BabelTowerController_1.BabelTowerController.GetBabelTowerData())
    }
    OnStart()
    {
        RedDotController_1.RedDotController.BindRedDot("BabelTowerQuestRedDot"; this.GetItem(5));
        this.GetItem(3)?.SetUIActive(!1);
        this.Og()
    }
    OnBeforeDestroy()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("BabelTowerQuestRedDot"; this.GetItem(5))
    }
    OnBeforeShow()
    {
        var t = ModelManager_1.ModelManager.BabelTowerModel.LevelChoseHandle;
        if (t)
        {
            for (let e = 0; e < this.rfc.length; e++)
                if (this.rfc[e].ELl === t)
                {
                    this.vVt?.ScrollToGridIndex(e);
                    const r = this.vVt.UnsafeGetGridProxy(e);
                    this.vVt?.BindLateUpdate(() =>
                    {
                        r && (ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(r.GetRootItem(), !0); this.u6c !== r ? (this.u6c?.StopLoopSequence(), r.PlayLoopSequence()) : this.u6c.IsPlayingSequence() || r.PlayLoopSequence(); this.u6c = r);
                        this.vVt?.UnBindLateUpdate()
                    })
                }
        }
        else this.Og()
    }
    Og()
    {
        var e;
        t = BabelTowerController_1.BabelTowerController.GetBabelTowerData();
        this.rfc = [];
        for ([, e] of t.HardLevelDataMap) this.rfc.push(e);
        this.vVt?.RefreshByData(this.rfc);
        this.GetArtText(1).SetText(t.GetHardLevelStarText()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "BabelTower_paiming"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "BabelTowerTaskType_3");
        var [t, r] = t.GetNormalQuestCount();
        this.GetText(6).SetText("/" + r);
        this.GetText(7).SetText("" + t);
        this.GetLoopScrollViewComponent(8).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    OnBeforeHide()
    {
        ModelManager_1.ModelManager.BabelTowerModel.LevelChoseHandle = 0
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return e && !(e.length <= 0) && "FirstEntry" === e[0] && (e = this.vVt?.GetGridByDisplayIndex(0)) ? [e, e] : void 0
    }
}
exports.BabelTowerHardLevelChoseView = BabelTowerHardLevelChoseView;
//# sourceMappingURL=BabelTowerHardLevelChoseView.js.map
