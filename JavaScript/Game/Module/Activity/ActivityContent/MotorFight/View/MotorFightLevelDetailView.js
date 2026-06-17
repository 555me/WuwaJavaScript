"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightLevelDetailView = exports.MotorFightLevelDetailViewModel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    MotorcycleUiModelUtil_1 = require("../../../../Motorcycle/Model/MotorcycleUiModelUtil"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class MotorFightLevelDetailViewModel {
    constructor(i, t) {
        this.ActivityData = i, this.LevelData = t, this.SelectedRoleId = 0, this.SelectedRoleId = this.ActivityData
            .GetLevelUsedRole(this.LevelData.Id)
    }
}
exports.MotorFightLevelDetailViewModel = MotorFightLevelDetailViewModel;
class MotorFightLevelDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.m_i = void 0, this.yil = void 0, this.lqe = void 0, this.H3e = void 0, this
            .Bqe = () => {
                var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return i.ShowReceivedCallBack = () => this.m_i.IsFinished, i
            }, this.AMo = () => {
                this.CloseMe()
            }, this.Icg = () => {
                UiManager_1.UiManager.OpenView("MotorFightRoleSelectView", this.yil)
            }, this.dxl = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
                    .EnterMotorFightDungeonDirectly(this.m_i.Id, this.yil.SelectedRoleId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [19, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIArtText],
            [11, UE.UISprite],
            [12, UE.UISprite],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIHorizontalLayout],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UIButtonComponent],
            [1, UE.UIText],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.Icg],
            [18, this.dxl]
        ]
    }
    async OnBeforeStartAsync() {
        this.yil = this.OpenParam, this.m_i = this.yil.LevelData, this.lqe = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo);
        var i = [],
            t = 0 !== this.m_i.RewardId;
        this.GetItem(13)
            ?.SetUIActive(t), t && (this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(15),
                this.Bqe), t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this
                .m_i.RewardId), i.push(this.H3e.RefreshByDataAsync(t, !0))), await Promise.all(i)
    }
    OnHandleLoadScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(20);
        var i = this.yil.ActivityData.GetMotorFightRoleData(this.yil.SelectedRoleId)
            .TrialRoleId,
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i);
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadEquippedMotorAndRole(i.GetRoleId(), i.GetRoleSkinId())
    }
    OnBeforeShow() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(8), this.m_i.LevelName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), this.m_i
            .LevelDesc);
        var i = 1 === this.m_i.Type,
            t = 2 === this.m_i.Type,
            e = this.GetArtText(10),
            e = (e.SetUIActive(!t), e.SetText(this.m_i.Number), e.SetChangeColor(i, e.changeColor),
                ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightLevelType(this.m_i.Type)),
            e = (this.SetTextureByPath(e.SelectLevelStateBg, this.GetTexture(4)), this.SetTextureByPath(this.m_i
                .LevelBg, this.GetTexture(5)), this.GetTexture(6)),
            e = (e.SetChangeColor(i, e.changeColor), this.GetSprite(7)),
            e = (e.SetChangeColor(i, e.changeColor), this.GetSprite(11)),
            i = (e.SetChangeColor(i, e.changeColor), this.GetSprite(12)
                ?.SetUIActive(t), this.GetText(17));
        0 !== this.m_i.BestScore && i.SetText(this.m_i.BestScore.toString()), this.U5t(), this.GetItem(20)
            ?.SetUIActive(this.yil.ActivityData.IsRoleHasRedDot())
    }
    U5t() {
        var i = this.yil.SelectedRoleId,
            i = this.yil.ActivityData.GetMotorFightRoleData(i),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.RoleName), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(19), i.BuffName), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(2), i.BuffDesc, ...i.BuffDescParams), ModelManager_1.ModelManager.RoleModel
                .GetRoleDataById(i.TrialRoleId));
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.RefreshRoleInMotor(t.GetRoleId(), t.GetRoleSkinId(), i
            .AnimPath)
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
}
exports.MotorFightLevelDetailView = MotorFightLevelDetailView;
//# sourceMappingURL=MotorFightLevelDetailView.js.map
