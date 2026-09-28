"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymThird5BossSelectView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController");
PayShopDefine_1 = require("../../PayShop/PayShopDefine");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
LordGymLordEntranceSelectView_1 = require("./LordGymLordEntranceSelectView");
LordGymThirdBossItem_1 = require("./LordGymThirdBossItem");
class LordGymThird5BossSelectView extends LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView
{
    constructor()
    {
        super(...arguments);
        this.Jzf = !1;
        this.ShopTextId = "GymShopNew3.5_Text";
        this.ConfirmTextId = "BossChanllengeStart";
        this.ShopTabIndex = PayShopDefine_1.LORD_GYM_THIRD5_TAB_INDEX;
        this.I5t = () =>
        {
            var e;
            ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(536)).FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
                {
                    this.CloseMe()
                })
            }); e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([6, UE.UIItem]);
        this.ComponentRegisterInfos.push([7, UE.UIVerticalLayout])
    }
    OpenSelectView()
    {
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = this.SelectedEntranceId;
        var e = {
            LordEntranceSetId: this.EntranceSetId,
            LordEntranceId: this.SelectedEntranceId,
            IsPlaySpecialSequence: !1
        };
        UiManager_1.UiManager.OpenView("LordGymThird5DifficultySelectView", e, () =>
        {
            UiManager_1.UiManager.CloseView("LordGymThird5BossSelectView")
        })
    }
    OnStart()
    {
        this.LordEntranceList && 7 < this.LordEntranceList.length && (this.GetVerticalLayout(7).SetAlign(0); this.GetVerticalLayout(7).SetHeightFitToChildren(!0));
        this.CaptionItem?.SetHomeBtnShowState(!0);
        this.CaptionItem?.SetCloseCallBack(this.I5t);
        this.GetItem(6)?.SetUIActive(!1);
        this.CMv();
        this.OpenParam?.IsPlaySpecialSequence ? this.UiViewSequence.StartSequenceName = "StartZ" : this.UiViewSequence.StartSequenceName = "Start01"
    }
    GetBlackScreenTypeOnOpenViewLoadScene()
    {
        return this.OpenParam?.NeedBlackScreenAnim ? "Start" : "None"
    }
    InitSelect()
    {}
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync(), UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() || UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), await this.InitSelectAsync()
    }
    async InitSelectAsync()
    {
        let e = 0;
        r = 0;
        0 < ModelManager_1.ModelManager.LordGymModel.EntranceEntityId && UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ? (r = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId; e = this.LordEntranceList.indexOf(r)) : 0 < (r = ModelManager_1.ModelManager.LordGymModel.LastChallengeLordEntranceId) && (e = this.LordEntranceList.indexOf(r));
        e = e < 0 ? 0 : e, await this.SelectLordEntranceByIndexAsync(e);
        this.RefreshLordGymCurrency();
        var t = ModelManager_1.ModelManager.LordGymModel;
        for (const n of this.LordEntranceList) t.RecordNewLordGymEntrance(n)
    }
    CreateItem()
    {
        var e = new LordGymThirdBossItem_1.LordGymThirdBossItem;
        return e.OnToggleClick = this.OnLordEntranceToggleClick;
        e.CanExecuteChangeCallBack = this.CanLordEntranceToggleChange, e
    }
    ReBuildLordEntranceList()
    {
        this.LordEntranceList && this.LordEntranceList.length < 2 && this.LordEntranceList.push(0)
    }
    OnHandleLoadScene()
    {
        UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ? ControllerHolder_1.ControllerHolder.LordGymController.CreateLordModelByEntranceId() : (UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), ControllerHolder_1.ControllerHolder.LordGymController.CreateLordModelByEntranceId(), ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceIdThird5(this.SelectedEntranceId, !0, !0)), ControllerHolder_1.ControllerHolder.LordGymController.PlayLordModelMaterialAnimationByEntranceIdThird5(this.SelectedEntranceId, void 0, void 0; this.Jzf, !this.Jzf);
        this.Jzf = !0
    }
    async OnHandlePostLoadSceneAsync(e)
    {
        this.OpenParam?.IsPlaySpecialSequence && !e || e && await ModelManager_1.ModelManager.LordGymModel.EnterLordGymThird5BossScene()
    }
    async OnHandlePreReleaseSceneAsync(e)
    {
        return e && ModelManager_1.ModelManager.LordGymModel.ExitLordGymThird5BossScene(), Promise.resolve()
    }
    OnHandleReleaseScene()
    {
        UiSceneManager_1.UiSceneManager.DestroyLordSkeletalHandle()
    }
    SelectLordEntranceByIndex(e)
    {
        var r = this.LordEntranceList[e];
        0 !== r && (this.LordEntranceScrollView?.GetGenericLayout()?.SelectGridProxy(e); this.SelectedEntranceId = r, ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceIdThird5(this.SelectedEntranceId, !0, !0); this.PlaySequence("Switch"))
    }
    async SelectLordEntranceByIndexAsync(e)
    {
        0 !== this.LordEntranceList[e] && (this.LordEntranceScrollView?.GetGenericLayout()?.SelectGridProxy(e); this.SelectedEntranceId = this.LordEntranceList[e], await ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceIdThird5(this.SelectedEntranceId, !1); this.PlaySequence("Switch"))
    }
    OnBeforeDestroy()
    {
        InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RestoreDungeonEntranceEntity()
    }
    CMv()
    {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {
            ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        })
    }
}
exports.LordGymThird5BossSelectView = LordGymThird5BossSelectView;
//# sourceMappingURL=LordGymThird5BossSelectView.js.map
