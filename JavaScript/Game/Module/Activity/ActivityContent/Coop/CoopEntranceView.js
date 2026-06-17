"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopRewardButton = exports.CoopEntranceView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CoopDefines_1 = require("./CoopDefines"),
    CoopEntryRoleItem_1 = require("./CoopEntryRoleItem");
class CoopEntranceView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.S2m = void 0, this.CNe = void 0, this.lqe = void 0, this.uuf = void 0, this
            .vJC = 0, this.M2m = e => {
                e = this.CNe.GetRoleIndexByRoleId(e.RoleId); - 1 !== e && UiManager_1.UiManager.OpenView(
                    "CoopRoleSelectView", {
                        ActivityData: this.CNe,
                        Index: e,
                        Level: 0,
                        LevelId: 0,
                        IsOpenByUpGradeView: !1
                    })
            }, this.Ake = () => {
                var t = this.CNe.CoopRoleDataList;
                if (t)
                    for (let e = 0; e < this.S2m.length; e++) {
                        var i = this.S2m[e],
                            s = t[e];
                        s && i.Refresh(s, !1, e)
                    }
            }, this.Kwn = () => {
                var e = this.CNe.GetClaimedRewardCount();
                this.uuf?.RefreshRewardCount(e), this.uuf?.SetRedDotShow(this.CNe.IsHasCoopSpRewardRedDot())
            }, this.YDo = () => {
                UiManager_1.UiManager.OpenView("CoopSpRewardView", this.CNe)
            }, this.wNe = e => {
                e === this.CNe?.Id && this.Ake()
            }, this.epC = e => {
                var t, i = ConfigManager_1.ConfigManager.CoopConfig.GetCoopRoleConfigByRoleId(e.RoleId);
                i && ((t = this.GetText(13)) && i.RoleName && LguiUtil_1.LguiUtil.SetLocalTextNew(t, i
                    .RoleName), t = this.CNe.GetRoleCurCoopLevelIdFinalZero(e.RoleId), (i = this.GetText(
                        14))
                    ?.SetUIActive(0 < t), i && 0 < t && (e = ConfigManager_1.ConfigManager.CoopConfig
                        ?.GetCoopConfigById(t)) && LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.LevelUpText),
                    this.GetItem(12)
                    ?.SetUIActive(!0))
            }, this.tpC = () => {
                this.GetItem(12)
                    ?.SetUIActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        this.CNe = this.OpenParam
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCoopLevelUpdate, this.Ake), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnCoopLevelUpdate, this.Kwn), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnCoopSpUpdate, this.Kwn), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCoopLevelUpdate, this.Ake), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnCoopLevelUpdate, this.Kwn), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnCoopSpUpdate, this.Kwn), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    async OnBeforeStartAsync() {
        var t = [],
            e = (this.S2m = [], this.lqe = new PopupCaptionItem_1.PopupCaptionItem, t.push(this.lqe
                    .CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), this.uuf = new CoopRewardButton, this.uuf.ClickCallback = this.YDo, t
                .push(this.uuf.CreateThenShowByActorAsync(this.GetItem(11)
                    .GetOwner())), this.CNe.CoopRoleDataList);
        if (e) {
            for (let e = 5; e <= 10; e++) {
                var i = new CoopEntryRoleItem_1.CoopEntryRoleItem(this.CNe);
                i.SelectCallback = this.M2m, i.PointerEnterCallback = this.epC, i.PointerExitCallback = this
                    .tpC, t.push(i.CreateThenShowByActorAsync(this.GetItem(e)
                        .GetOwner())), this.S2m.push(i)
            }
            await Promise.all(t), this.lqe.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(CoopDefines_1
                    .COOP_HELP_ID)
            }), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetTitleLocalText(CoopDefines_1.COOP_TITLE);
            e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            this.GetItem(1)
                ?.SetUIActive(e), this.GetItem(2)
                ?.SetUIActive(e), this.GetItem(3)
                ?.SetUIActive(!e), this.GetItem(4)
                ?.SetUIActive(!e)
        }
    }
    OnBeforeShow() {
        this.Ake(), this.Kwn(), this.GetItem(12)
            ?.SetUIActive(!1), GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsVulkanRHI() && (this.vJC =
                UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.LGUI.CreateMeshSectionOptVis"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.LGUI.CreateMeshSectionOptVis 0"))
    }
    OnBeforeHide() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
            "r.LGUI.CreateMeshSectionOptVis " + this.vJC)
    }
}
exports.CoopEntranceView = CoopEntranceView;
class CoopRewardButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCallback = void 0, this.YP = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    SetRedDotShow(e) {
        var t = this.GetItem(3);
        t && t.SetUIActive(e)
    }
    RefreshRewardCount(e) {
        var t = this.GetText(1);
        t && t.SetText("" + e)
    }
}
exports.CoopRewardButton = CoopRewardButton;
//# sourceMappingURL=CoopEntranceView.js.map
