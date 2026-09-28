"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationViewBase = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData");
TabComponentWithTitle_1 = require("../../Common/TabComponent/TabComponentWithTitle");
EditFormationTabItem_1 = require("../../Common/TabComponent/TabItem/EditFormationTabItem");
FormationViewDragController_1 = require("../Controller/FormationViewDragController");
FormationDefine_1 = require("../FormationDefine");
class FormationViewBase extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.EditFormationId = 0;
        this.EditPosition = 0;
        this.WaitingClose = !1;
        this.CanUseSpecialTrailRole = !0;
        this.CanShowSpecialTrialRole = !0;
        this.TabComponent = void 0;
        this.OnSelectBack = () =>
        {
            this.SetCloseButtonVisible(!0);
            this.OnExitRoleSelectScene()
        };
        this.OnQuickSelectCanConfirm = e => this.Validator.CanQuickSelectConfirm(e);
        this.OnQuickSelectCanSelect = (e, i) => this.Validator.CanSelectRole(e, i);
        this.OnQuickSelectHideFinishCallBack = () =>
        {
            this.OnRefreshRoleView();
            this.SetCloseButtonVisible(!0)
        };
        this.ProxyCreate = (e, i) => new EditFormationTabItem_1.EditFormationTabItem;
        this.GetCommonData = e =>
        {
            var i = FormationDefine_1.formationIndexSprites[e];
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
            e = e + 1;
            o = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("TeamText");
            o = new CommonTabTitleData_1.CommonTabTitleData(o, e);
            e = (o.RawText = ModelManager_1.ModelManager.FormationModel.GetFormationData(e)?.Name, new CommonTabData_1.CommonTabData(i, o));
            return e.SetSmallIcon(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_TeamTitle")), e
        };
        this.OnFormationButtonClicked = e =>
        {
            this.WaitingClose || (e = e + 1) !== this.EditFormationId && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, `[${this.constructor.name}] 当点击编队按钮时`, ["formationId", e]); this.RefreshAllRoleView(e); this.EditFormationId = e; this.RefreshConfirmButton())
        }
    }
    InitCommonStartContext()
    {
        var e = 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState();
        this.CanShowSpecialTrialRole = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole();
        this.CanUseSpecialTrailRole = this.CanShowSpecialTrialRole && !e
    }
    FinalizeStartViewVisibility()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.IsMulti;
        this.GetButton(this.Keys.Confirm).RootUIComp.SetUIActive(!e);
        this.GetButton(this.Keys.QuickSelect).RootUIComp.SetUIActive(!e);
        this.GetItem(this.Keys.Loading).SetUIActive(!1);
        this.SetCloseButtonVisible(!0)
    }
    OnBeforeDestroy()
    {
        this.Presenter.DestroyAll();
        this.TabComponent && (this.TabComponent.Destroy(); this.TabComponent = void 0);
        this.WaitingClose = !1
    }
    OnTick(e)
    {
        this.Presenter.OnTick(e)
    }
    OnHandleLoadScene()
    {
        this.Presenter.OnHandleLoadScene()
    }
    OnHandleReleaseScene()
    {
        this.Presenter.OnHandleReleaseScene()
    }
    SetCloseButtonVisible(e)
    {
        var i = this.GetButton(this.Keys.Close).GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
        i && i.SetUIActive(e)
    }
    OnEnterRoleSelectScene(e)
    {}
    OnExitRoleSelectScene()
    {}
    PlayJoinTeamAudio(e)
    {
        var i = `[${this.constructor.name}]`;
        o = (ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e))?.GetRoleSkinId();
        void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 110, i + " PlayJoinTeamAudio 没有皮肤ID", ["roleId", e]) : (e = ConfigManager_1.ConfigManager.AudioConfig?.GetRoleConfig(o)?.JoinTeamEvent) && (AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_team_role_choose"), AudioSystem_1.AudioSystem.PostEvent(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 110, i + " PlayJoinTeamAudio PostEvent", ["Event", e], ["skinId", o])
    }
    async CreateAllFormationButtons()
    {
        var e = this.GetItem(this.Keys.Tab);
        i = new CommonTabComponentData_1.CommonTabComponentData(this.ProxyCreate; this.OnFormationButtonClicked; this.GetCommonData);
        this.TabComponent = this.CreateFormationTabComponent(e, i), ModelManager_1.ModelManager.GameModeModel.IsMulti || (this.TabComponent.SetCanChange(() => !(0 < FormationViewDragController_1.FormationViewDragController.DraggingIndex) && (!this.IsCurrentTab(this.EditFormationId) || this.IsAllowClose())), await this.TabComponent.RefreshTabItemAsync(ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId()))
    }
    CreateFormationTabComponent(e, i)
    {
        return new TabComponentWithTitle_1.TabComponentWithTitle(e, i)
    }
}
exports.FormationViewBase = FormationViewBase;
//# sourceMappingURL=FormationViewBase.js.map
