"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomItem = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
DynamicMaskButton_1 = require("../../DynamicMask/DynamicMaskButton");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
HELP_ID = 584;
class RoleLangCustomItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollView = void 0;
        this.RoleId = 0;
        this.lLt = void 0;
        this.k8g = void 0;
        this.OnSetPlayerVoice = void 0;
        this.wl0 = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
        };
        this.bl0 = () =>
        {
            this.sO1();
            ModelManager_1.ModelManager.RoleLangCustomModel.RoleViewRoleId = this.RoleId, UiManager_1.UiManager.OpenView("RoleLangCustomView"; this.RoleId)
        };
        this.Bqe = () =>
        {
            var e = new RoleLangCustomTabItem;
            return e.OnClickedCallback = this.Pl0;
            e.CheckScrollActiveCallback = this.vxv, e
        };
        this._l0 = () =>
        {
            var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomFuncClicked);
            e = ((e.Get() ?? !1) || (e.Set(!0); this.GetItem(6)?.SetUIActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLangCustomFuncClicked; this.RoleId)), !ModelManager_1.ModelManager.RoleLangCustomModel.CheckServerVoiceDataSame(!1));
            return !e
        };
        this.sui = e =>
        {
            this.ScrollView.SetActive(1 === e);
            1 === e ? this.MLt() : this.TLt()
        };
        this.Pl0 = e =>
        {
            this.GetExtendToggle(0).SetToggleState(0, !0), ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.RoleId) === e.LangIndex ? this.Refresh(this.RoleId) : (e = {
                RoleId: this.RoleId,
                Lang: e.LangIndex,
                NeedRequest: !0,
                IsCustom: !0,
                IsCover: !1
            }, ModelManager_1.ModelManager.RoleLangCustomModel.SetPlayerVoice(e); this.Refresh(this.RoleId); this.OnSetPlayerVoice?.(), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Notice_VoiceDIY_Setting_Success"))
        };
        this.vxv = () => this.GetScrollViewWithScrollbar(4).RootUIComp.IsUIActiveSelf();
        this.J_ = () =>
        {
            for (const e of this.ScrollView.GetScrollItemList()) e.OnTick()
        };
        this.sO1 = () =>
        {
            this.GetExtendToggle(0).SetToggleState(0, !0)
        };
        this.bOv = e =>
        {
            this.Refresh(this.RoleId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.wl0], [3;
this.bl0]]
    }
    OnStart()
    {
        ControllerHolder_1.ControllerHolder.ResourceManagerController.ChangeHttpTickFrequency();
        this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4); this.Bqe);
        this.GetButton(2)?.RootUIComp.SetUIActive(!1);
        this.GetExtendToggle(0).CanExecuteChange.Bind(this._l0);
        this.GetExtendToggle(0).OnStateChange.Add(this.sui);
        this.k8g = TimerSystem_1.TimerSystem.Forever(this.J_, 500), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLangCustomRefresh; this.bOv)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.ResourceManagerController.RestoreHttpTickFrequency();
        this.lLt?.Destroy();
        this.GetExtendToggle(0).CanExecuteChange.Unbind();
        this.GetExtendToggle(0).OnStateChange.Remove(this.sui), void 0 !== this.k8g && (TimerSystem_1.TimerSystem.Remove(this.k8g); this.k8g = void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLangCustomRefresh; this.bOv)
    }
    Refresh(e)
    {
        this.RoleId = e;
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e);
        t = StringUtils_1.StringUtils.IsBlank(t);
        this.SetUiActive(!t), t || (t = this.GetRoleLangCustomInfo(); this.ScrollView.RefreshByData(t); t = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e); e = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t); t = PublicUtil_1.PublicUtil.GetConfigTextByKey(e.Text), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "VoiceDIY_Dubbing", t); e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomFuncClicked).Get() ?? !1; this.GetItem(6)?.SetUIActive(!e))
    }
    OnTabViewHide()
    {
        1 === this.GetExtendToggle(0).GetToggleState() && this.GetExtendToggle(0).SetToggleState(0, !0)
    }
    GetRoleLangCustomInfo()
    {
        var e = [];
        t = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
        t.sort((e, t) => e - t);
        for (const s of t)
        {
            var i = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(s);
            i = {
                RoleId: this.RoleId,
                LangIndex: s,
                LangCode: i.AudioCode
            };
            e.push(i)
        }
        return e
    }
    IsInBattle()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel;
        return !(e.IsPhantomTeam || !(e = e.GetCurrentEntity)?.Valid || !(e = e.Entity.GetComponent(222))?.Valid || !e.HasTag(1996802261))
    }
    async MLt()
    {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton; this.lLt.SetButtonFunction(this.sO1), await this.lLt.Init());
        this.lLt.SetAttachChildItem(this.RootItem);
        this.lLt.SetActive(!0)
    }
    TLt()
    {
        this.lLt && (this.lLt.ResetItemParent(); this.lLt.SetActive(!1))
    }
}
exports.RoleLangCustomItem = RoleLangCustomItem;
class RoleLangCustomTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickedCallback = void 0;
        this.CheckScrollActiveCallback = void 0;
        this.NeedTick = !1;
        this.ItemData = void 0;
        this._l0 = () =>
        {
            return !(!this.CheckScrollActiveCallback || this.CheckScrollActiveCallback()) || 2 === ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData)
        };
        this.sui = e =>
        {
            this.OnClickedCallback?.(this.ItemData)
        };
        this.cl0 = () =>
        {
            var e;
            ModelManager_1.ModelManager.RoleLangCustomModel.CheckPackageAudioDownloading(this.ItemData.LangIndex) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_DownloadingEntireVoice") : (e = {
                RoleId: this.ItemData.RoleId,
                LangIndex: this.ItemData.LangIndex
            }, ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(e); this.NeedTick = !0)
        };
        this.dl0 = () =>
        {
            var e = {
                RoleId: this.ItemData.RoleId,
                LangIndex: this.ItemData.LangIndex
            };
            ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(e) ? ModelManager_1.ModelManager.RoleLangCustomModel.PauseDownloading(e) : ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UISprite], [7, UE.UIButtonComponent]];
        this.BtnBindInfo = [[7;
this.cl0], [3;
this.dl0]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).CanExecuteChange.Bind(this._l0);
        this.GetExtendToggle(0).OnStateChange.Add(this.sui)
    }
    Refresh(e, t, i)
    {
        this.ItemData = e;
        var s = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(e.LangIndex);
        s = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.Text);
        s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "VoiceDIY_Dubbing", s), ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e.RoleId));
        s = s === e.LangIndex ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(s);
        this.RefreshButton()
    }
    RefreshButton()
    {
        var e = this.NeedTick;
        t = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager();
        i = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData);
        s = 2 === i;
        r = 1 === i;
        i = 0 === i;
        return this.GetItem(2).SetUIActive(s);
        this.GetButton(3).RootUIComp.SetUIActive(r);
        this.GetButton(7).RootUIComp.SetUIActive(i), r ? (this.NeedTick = !0; i = t.IsDownloading(this.ItemData), [r, t] = t.GetDownloadProgress(this.ItemData); r = 0 === t ? 1 : r / t; this.GetSprite(4).SetFillAmount(r); this.GetSprite(5).SetUIActive(i); this.GetSprite(6).SetUIActive(!i)) : s && (this.NeedTick = !1), e && !this.NeedTick
    }
    OnTick()
    {
        return !!this.NeedTick && this.RefreshButton()
    }
}
//# sourceMappingURL=RoleLangCustomItem.js.map
