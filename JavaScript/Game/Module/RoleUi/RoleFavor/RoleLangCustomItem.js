"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomItem = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    DynamicMaskButton_1 = require("../../DynamicMask/DynamicMaskButton"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HELP_ID = 584;
class RoleLangCustomItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollView = void 0, this.RoleId = 0, this.lLt = void 0, this.Sl0 = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
        }, this.Ml0 = () => {
            ModelManager_1.ModelManager.RoleLangCustomModel.RoleViewRoleId = this.RoleId, UiManager_1
                .UiManager.OpenView("RoleLangCustomView", this.RoleId)
        }, this.Bqe = () => {
            var e = new RoleLangCustomTabItem;
            return e.OnClickedCallback = this.El0, e
        }, this.rl0 = () => !0, this.sui = e => {
            this.ScrollView.SetActive(1 === e), 1 === e ? this.MLt() : this.TLt(), 1 === e && ModelManager_1
                .ModelManager.RoleLangCustomModel.CheckServerVoiceDataSame()
        }, this.El0 = e => {
            ModelManager_1.ModelManager.RoleLangCustomModel.SetPlayerVoice(this.RoleId, e.LangIndex), this
                .Refresh(this.RoleId), this.GetExtendToggle(0)
                .SetToggleState(0, !0)
        }, this.sO1 = () => {
            this.GetExtendToggle(0)
                .SetToggleState(0, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Sl0],
            [3, this.Ml0]
        ]
    }
    OnStart() {
        this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4),
                this.Bqe), this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.rl0), this.GetExtendToggle(0)
            .OnStateChange.Add(this.sui)
    }
    OnBeforeDestroy() {
        this.lLt?.Destroy(), this.GetExtendToggle(0)
            .CanExecuteChange.Unbind(), this.GetExtendToggle(0)
            .OnStateChange.Remove(this.sui)
    }
    Refresh(e) {
        this.RoleId = e;
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e),
            t = StringUtils_1.StringUtils.IsBlank(t);
        this.SetUiActive(!t), t || (t = this.GetRoleLangCustomInfo(), this.ScrollView.RefreshByData(t), t =
            ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e), e = ConfigManager_1
            .ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), e.Text))
    }
    GetRoleLangCustomInfo() {
        var e = [],
            t = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
        t.sort((e, t) => e - t);
        for (const s of t) {
            var i = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(s),
                i = {
                    RoleId: this.RoleId,
                    LangIndex: s,
                    LangCode: i.AudioCode
                };
            e.push(i)
        }
        return e
    }
    IsInBattle() {
        var e = ModelManager_1.ModelManager.SceneTeamModel;
        return !(e.IsPhantomTeam || !(e = e.GetCurrentEntity)
            ?.Valid || !(e = e.Entity.GetComponent(221))
            ?.Valid || !e.HasTag(1996802261))
    }
    async MLt() {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton, this.lLt.SetButtonFunction(this.sO1),
            await this.lLt.Init()), this.lLt.SetAttachChildItem(this.RootItem), this.lLt.SetActive(!0)
    }
    TLt() {
        this.lLt && (this.lLt.ResetItemParent(), this.lLt.SetActive(!1))
    }
}
exports.RoleLangCustomItem = RoleLangCustomItem;
class RoleLangCustomTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickedCallback = void 0, this.ItemData = void 0, this.rl0 = () => !0, this
            .sui = e => {
                this.OnClickedCallback?.(this.ItemData)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIButtonComponent]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.rl0), this.GetExtendToggle(0)
            .OnStateChange.Add(this.sui)
    }
    Refresh(e, t, i) {
        this.ItemData = e;
        var s = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(e.LangIndex),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Text), ModelManager_1.ModelManager
                .RoleLangCustomModel.GetRoleLangType(e.RoleId)),
            s = (this.GetItem(2)
                .SetActive(s === e.LangIndex), s === e.LangIndex ? 1 : 0);
        this.GetExtendToggle(0)
            ?.SetToggleState(s)
    }
}
//# sourceMappingURL=RoleLangCustomItem.js.map
