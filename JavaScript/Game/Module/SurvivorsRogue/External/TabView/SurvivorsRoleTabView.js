"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRoleTabView = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    SurvivorsRoleTabDetail_1 = require("./SurvivorsRoleTabDetail"),
    SurvivorsTabViewBase_1 = require("./SurvivorsTabViewBase"),
    SHOW_ATTRIBUTE_NUM = 6;
class SurvivorsRoleTabView extends SurvivorsTabViewBase_1.SurvivorsTabViewBase {
    constructor() {
        super(...arguments), this.zqd = void 0, this.wVl = void 0, this.CreateLoopItem = () => {
            var e = new SurvivorsRoleTabItem;
            return e.BindOnCanExecuteChange(this.OnCanClickItem), e.OnClickCallBack = this.OnItemClick, e
        }
    }
    get ItemType() {
        return 2
    }
    GetLoopItemIndex() {
        return 3
    }
    GetLoopScrollComponentIndex() {
        return 1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async InitSubComponents() {
        var e = [];
        this.zqd = new SurvivorsRoleTabDetail_1.SurvivorsRoleTabDetail, e.push(this.zqd
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, e
            .push(this.wVl.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), await Promise.all(e)
    }
    OnTriggerSequenceStartEvent() {
        this.zqd?.Refresh(this.CurrentItemId, !0, SHOW_ATTRIBUTE_NUM)
    }
    OnBeforeShow() {
        (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
            .Model?.CheckGetComponent(3))
        ?.SetLoadingOpen(!0), UiSceneManager_1.UiSceneManager.ShowRoleSystemRoleActor()
    }
    OnHideUiTabViewBase(e) {
        UiSceneManager_1.UiSceneManager.HideRoleSystemRoleActor(), UiSceneManager_1.UiSceneManager
            .HasRoleSystemRoleActor() && (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
                .Model?.CheckGetComponent(3))
            ?.SetLoadingOpen(!1)
    }
    OnStart() {
        this.wVl.SetButtonVisible(!1)
    }
    GenerateItemUiDataList() {
        const t = ModelManager_1.ModelManager.SurvivorsRogueModel;
        var e = t.ActivityData;
        return e ? e.GetShowRoleList()
            .map(e => {
                return {
                    Id: e,
                    LockState: t.GetItemIsLock(this.ItemType, e),
                    IsNew: t.GetItemIsNew(this.ItemType, e)
                }
            }) : []
    }
    OnSelectItem(e, t = !0) {
        var i, r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e.Id);
        this.wVl?.SetUiActive(e.LockState ?? !1), e.LockState && (i = LevelGeneralCommons_1.LevelGeneralCommons
                .GetConditionGroupHintText(r.UnlockConditionId), this.wVl?.SetTextByTextId(i ?? "")), this.zqd
            .Refresh(e.Id, t, SHOW_ATTRIBUTE_NUM), this.Jqd(r.TrialRoleId), t && (this.UiViewSequence
                ?.StopSequenceByKey("Switch"), this.UiViewSequence?.PlaySequence("Switch"))
    }
    Jqd(e) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        e && ControllerHolder_1.ControllerHolder.RoleController.OnSelectedRoleChangeByConfig(e.GetRoleConfig()
            .Id, e.GetRoleSkinId())
    }
}
exports.SurvivorsRoleTabView = SurvivorsRoleTabView;
class SurvivorsRoleTabItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0
    }
    OnRefresh(e, t, i) {
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e.Id),
            r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r.TrialRoleId),
            e = {
                Type: 4,
                Data: e,
                BottomTextId: r.Name,
                IconPath: r.RoleHeadIconBig,
                QualityId: r.QualityId,
                IsProhibit: e.LockState,
                IsNewVisible: e.IsNew
            };
        this.SetElement(r.ElementId), this.Apply(e)
    }
    OnSelected(e) {
        this.SetSelected(!0, !0), e && this.OnExtendToggleStateChanged(this.GetItemGridExtendToggle()
            .ToggleState)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnExtendToggleStateChanged(e) {
        this.OnClickCallBack?.(this.Data, this)
    }
}
//# sourceMappingURL=SurvivorsRoleTabView.js.map
