"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpringManorRoleSwitchView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiLayer_1 = require("../../../../../../Ui/UiLayer");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance");
FormationDefine_1 = require("../../../../../Formation/FormationDefine");
RoleUtils_1 = require("../../../../../RoleUi/RoleUtils");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
SpringManorRoleGridItem_1 = require("./SpringManorRoleGridItem");
ROLE_LOADING_MASK_TAG = "SpringManorRoleSwitchViewLoading";
class SpringManorRoleSwitchView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.HI1 = 0;
        this.RoleScrollView = void 0;
        this.FilterSortEntrance = void 0;
        this.DelayLoadingTimer = void 0;
        this.AutoCloseTimer = void 0;
        this.LoadingSequencePlayer = void 0;
        this.ZAt = void 0;
        this.Tp = !1;
        this.qAt = () =>
        {
            var e, i;
            0 !== this.HI1 && (ModelManager_1.ModelManager.SpringManorModel.IsRoleDead(this.HI1) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_300038_Text") : void 0 === (i = ModelManager_1.ModelManager.FormationModel?.CurrentFormationData) ? Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 91, "检查试用角色时无当前编队数据！") : (e = i.RoleIdList; i = i.CurrentRolePosition - 1, RoleUtils_1.RoleUtils.HasMultiTrialRole(this.HI1, e, i) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole") : (this.E5t(), ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController?.ChangeRoleRequest(this.HI1).then(() =>
            {
                this.svi()
            }))))
        };
        this.W7t = () =>
        {
            this.svi()
        };
        this.Hlo = (e, i) =>
        {
            var t = new Array;
            r = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(this.HI1);
            r && t.push(r);
            for (const o of e) t.includes(o) || t.push(o);
            r = 0 < t.length;
            this.GetItem(11).SetUIActive(!r);
            this.ZAt?.SetUiActive(r);
            this.GetLoopScrollViewComponent(1).RootUIComp.SetUIActive(r), r && this.RoleScrollView.RefreshByData(t, !1, () =>
            {
                this.RoleScrollView?.UnsafeGetGridProxy(0)?.SetToggleState(!0, !0)
            })
        };
        this.cHe = () =>
        {
            var e = new SpringManorRoleGridItem_1.SpringManorRoleGridItem;
            return e.BindOnExtendToggleStateChanged(this.ToggleFunction), e.BindOnCanExecuteChange(this.CanExecuteChange), e
        };
        this.ToggleFunction = e =>
        {
            var i = e.Data;
            i = (this.HI1 = i.GetDataId(), e.MediumItemGrid);
            this.RoleScrollView?.SelectGridProxy(i.GridIndex);
            this.Og()
        };
        this.CanExecuteChange = (e, i, t) => 1 !== t
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[3, UE.UIItem], [4, UE.UIButtonComponent], [1, UE.UILoopScrollViewComponent], [2, UE.UIText], [5, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIText]];
        this.BtnBindInfo = [[4;
this.W7t]]
    }
    async OnBeforeStartAsync()
    {
        this.ZAt = new ButtonItem_1.ButtonItem;
        this.ZAt.SetFunction(this.qAt), await this.ZAt.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.GetItem(5)?.SetUIActive(!1);
        this.GetText(9)?.SetUIActive(!1);
        this.GetText(18)?.ShowTextNew("Spring26_RoleSwitch_Loading");
        this.ZAt?.SetShowText("Spring26_ChangeRoleBtn_Text");
        this.RoleScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(10).GetOwner(); this.cHe);
        var e = this.GetItem(8);
        this.FilterSortEntrance = new FilterSortEntrance_1.FilterSortEntrance(e; this.Hlo);
        this.FilterSortEntrance.UpdateData(5, ModelManager_1.ModelManager.RoleModel.GetRoleDataList(!0));
        this.LoadingSequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(13))
    }
    OnBeforeShow()
    {
        this.Og()
    }
    Og()
    {
        var e = ModelManager_1.ModelManager.FormationModel.CurrentFormationData?.CurrentRoleConfigId === this.HI1;
        this.ZAt?.GetBtn()?.SetSelfInteractive(0 !== this.HI1 && !e)
    }
    E5t()
    {
        this.DelayLoadingTimer || (UiLayer_1.UiLayer.SetShowMaskLayer(ROLE_LOADING_MASK_TAG, !0); this.DelayLoadingTimer = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.GetButton(4)?.RootUIComp.SetUIActive(!1);
            this.GetItem(13)?.SetUIActive(!0);
            this.LoadingSequencePlayer?.PlaySequence("Progressing")
        }, FormationDefine_1.DELAY_SHOW_LOADING_MS));
        this.AutoCloseTimer || (this.AutoCloseTimer = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.svi()
        }, FormationDefine_1.AUTO_CLOSE_FORMATION_MS))
    }
    OnBeforeDestroy()
    {
        this.DelayLoadingTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.DelayLoadingTimer) && TimerSystem_1.GameplayTimerSystem.Remove(this.DelayLoadingTimer); this.DelayLoadingTimer = void 0);
        this.AutoCloseTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.AutoCloseTimer) && TimerSystem_1.GameplayTimerSystem.Remove(this.AutoCloseTimer); this.AutoCloseTimer = void 0), UiLayer_1.UiLayer.SetShowMaskLayer(ROLE_LOADING_MASK_TAG, !1)
    }
    svi()
    {
        this.Tp || (this.Tp = !0; this.CloseMe())
    }
}
exports.SpringManorRoleSwitchView = SpringManorRoleSwitchView;
//# sourceMappingURL=SpringManorRoleSwitchView.js.map
