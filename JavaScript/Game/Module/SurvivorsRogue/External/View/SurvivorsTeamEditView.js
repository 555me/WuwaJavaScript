"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRoleData = exports.SurvivorsTeamEditRoleItemGird = exports.SurvivorsTeamEditView = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    RoleDataBase_1 = require("../../../RoleUi/RoleData/RoleDataBase"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    SurvivorsRogueCardBase_1 = require("../../Card/SurvivorsRogueCardBase"),
    SurvivorsRogueCardDataFactory_1 = require("../../Card/SurvivorsRogueCardDataFactory"),
    SurvivorsRoleTabDetail_1 = require("../TabView/SurvivorsRoleTabDetail");
class SurvivorsTeamEditView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dmo = void 0, this.MNd = void 0, this.Flo = void 0, this.ENd = void 0, this
            .m0o = [], this.lqe = void 0, this.eVi = void 0, this.INd = void 0, this.TNd = void 0, this.cHe =
        () => {
                var e = new SurvivorsTeamEditRoleItemGird;
                return e.BindOnExtendToggleStateChanged(this.j5e), e.BindOnCanExecuteChange(this.Vbt), e
            }, this.j5e = e => {
                var i = e.State,
                    e = e.Data;
                1 === i && (this.Flo.DeselectCurrentGridProxy(), i = this.m0o.indexOf(e), this.Flo
                    .SelectGridProxy(i), this.ENd = e, this.Og())
            }, this.Vbt = (e, i, t) => !0, this.tWt = () => {
                this.MNd.RoleId = this.ENd.SurRoleId, ControllerHolder_1.ControllerHolder
                    .SurvivorsRogueController.OpenEnterInstConfirm()
            }, this.QEu = () => {
                var e = {
                    SelectTabType: 1,
                    SelectCfgId: this.ENd?.InitWeaponID
                };
                UiManager_1.UiManager.OpenView("SurvivorsHandbookView", e)
            }, this.B6e = () => {
                UiManager_1.UiManager.CloseView("SurvivorsTeamEditView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIInturnAnimController],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.tWt],
            [10, this.QEu]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(8)), this.lqe.SetCloseCallBack(this
        .B6e);
        var e = [];
        this.INd = new SurvivorsRoleTabDetail_1.SurvivorsRoleTabDetail, e.push(this.INd
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.TNd = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, e
            .push(this.TNd.CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner())), this.eVi = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, e.push(this.eVi
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), e.push(this.Zqd()), await Promise.all(e), this.TNd.SetButtonVisible(!1), this
            .dmo = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1)
    }
    OnBeforeShow() {
        SurvivorsActivityController_1.SurvivorsActivityController.CheckIsActivityClose()
    }
    OnBeforeDestroy() {
        this.dmo && (UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.dmo), this.dmo = void 0)
    }
    async Zqd() {
        this.ANo(), 0 < this.m0o.length && (this.Flo = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(0), this.GetItem(2)
                .GetOwner(), this.cHe, !0), await this.Flo.RefreshByDataAsync(this.m0o, !1, !0), this.Flo
            .SelectGridProxy(0), this.ENd = this.m0o[0])
    }
    ANo() {
        this.MNd = ModelManager_1.ModelManager.SurvivorsRogueModel.SelectLevelInfo;
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
        if (void 0 !== e) {
            var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(this.MNd.LevelId);
            for (const o of e.GetShowRoleList()) {
                var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(o)
                    .TrialRoleId,
                    r = e.RoleMap.get(o),
                    s = i.InitRoles.includes(o),
                    t = new SurvivorsRoleData(o, t, r || s);
                t.IsSurvivorsTrial = s, this.m0o.push(t)
            }
            this.m0o.sort((e, i) => e.IsSurvivorsTrial !== i.IsSurvivorsTrial ? e.IsSurvivorsTrial ? -1 : 1 : e
                .IsUnLock !== i.IsUnLock ? e.IsUnLock ? -1 : 1 : 0)
        }
    }
    Og() {
        this.GetItem(5)
            ?.SetUIActive(this.ENd.IsUnLock), this.GetButton(6)
            ?.RootUIComp.SetUIActive(this.ENd.IsUnLock), this.TNd.SetUiActive(!this.ENd.IsUnLock), this.ENd
            .IsUnLock || (e = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.ENd
                .UnlockConditionId), this.TNd.SetTextByTextId(e)), this.INd.RefreshFourAttr(this.ENd.SurRoleId,
                !0);
        var e = SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralWeapon(this.ENd
                .InitWeaponID),
            e = (e.TagVisible = !1, this.eVi.Apply(e), ModelManager_1.ModelManager.RoleModel.GetRoleDataById(
                this.ENd.TrialRoleId));
        e && ControllerHolder_1.ControllerHolder.RoleController.OnSelectedRoleChangeByConfig(e.GetRoleConfig()
            .Id, e.GetRoleSkinId())
    }
    OnHandleLoadScene() {
        this.dmo || (this.dmo = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1)), (this.dmo.Model
                ?.CheckGetComponent(1))
            ?.SetTransformByTag("RoleCase"), ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(
                3, !1), this.Og()
    }
}
exports.SurvivorsTeamEditView = SurvivorsTeamEditView;
class SurvivorsTeamEditRoleItemGird extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnRefresh(e, i, t) {
        var r = {
            Type: 4,
            Data: e,
            ItemConfigId: e.GetRoleId(),
            BottomText: e.GetName(),
            IsNewVisible: !1,
            IsDisable: !e.IsUnLock,
            IsLockVisible: !e.IsUnLock,
            IconPath: e.IconPath,
            QualityId: e.QualityId
        };
        this.Apply(r), this.SetSelected(i), this.SetElement(e.GetRoleConfig()
            .ElementId)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
}
exports.SurvivorsTeamEditRoleItemGird = SurvivorsTeamEditRoleItemGird;
class SurvivorsRoleData extends RoleDataBase_1.RoleDataBase {
    constructor(e, i, t) {
        super(i), this.IsSurvivorsTrial = !1, this.SurRoleId = e, this.TrialRoleId = i;
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.TrialRoleId), this.Id = e.id(), this
            .IconPath = e.RoleHeadIconBig, this.QualityId = e.QualityId, this.IsUnLock = t, this
            .DefaultEvolveTxtID = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
            .GetSurvivorsRoleDefaultEvolve(this.SurRoleId)
            .Describe, i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(this.SurRoleId);
        this.UnlockConditionId = i.UnlockConditionId, this.InitWeaponID = i.InitWeapon, this.PropId = i.PropId
    }
    IsTrialRole() {
        return !0
    }
    GetRoleId() {
        return this.Id
    }
    GetName(e) {
        var i = this.GetRoleConfig();
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(i.Name)
    }
    CanChangeName() {
        return !1
    }
    IsOnlineRole() {
        return !1
    }
    GetRoleCreateTime() {
        return 0
    }
    GetIsNew() {
        return !1
    }
    GetSurRoleConfig() {
        return ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(this.SurRoleId)
    }
}
exports.SurvivorsRoleData = SurvivorsRoleData;
//# sourceMappingURL=SurvivorsTeamEditView.js.map
