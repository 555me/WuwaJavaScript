"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangRemoveView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
RoleLangCustomLangDeleteItem_1 = require("./Item/RoleLangCustomLangDeleteItem");
class RoleLangRemoveView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.RoleId = 0;
        this.CloseCallback = void 0;
        this.ClickedDeleteCallback = void 0;
        this.VoiceScroll = void 0;
        this.CurSelectedSet = new Set;
        this.CurrentIsPlayingInfo = void 0;
        this.PlayAudioHandle = void 0;
        this.OldAudioCode = void 0;
        this.OldCodeRoleId = void 0;
        this.IsNormalEnd = !0;
        this.Rl0 = () =>
        {
            this.CloseMe()
        };
        this.gl0 = () =>
        {
            if (0 !== this.CurSelectedSet.size)
            {
                var e = [];
                for (const i of this.CurSelectedSet) e.push(
                {
                    RoleId: this.RoleId,
                    LangIndex: i
                });
                ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().DeletePackage(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Notice_VoiceDIY_Delete_Success");
                this.CurSelectedSet.clear();
                this.RefreshVoiceList();
                this.ClickedDeleteCallback?.()
            }
        };
        this.Ml0 = () =>
        {
            var e = new RoleLangCustomLangDeleteItem_1.RoleLangCustomLangDeleteItem;
            return e.OnToggleStateChangedCallback = this.El0;
            e.OnToggleSelectedCheck = this.Il0, e
        };
        this.El0 = (e, i) =>
        {
            i ? this.CurSelectedSet.add(e.LangIndex) : this.CurSelectedSet.delete(e.LangIndex);
            for (const t of this.VoiceScroll.GetScrollItemList()) t.SetSelected(this.Il0(t.ItemData));
            this.RefreshButton()
        };
        this.Il0 = e => this.CurSelectedSet.has(e.LangIndex)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.Rl0], [5;
this.gl0], [6;
this.Rl0]]
    }
    OnStart()
    {
        var e = this.OpenParam;
        e = (this.RoleId = e.RoleId; this.CloseCallback = e.CloseCallback; this.ClickedDeleteCallback = e.RefreshCallback, ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.RoleId));
        ModelManager_1.ModelManager.RoleModel.IsMainRole(this.RoleId) ? this.GetText(1)?.SetText(ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? "") : this.GetText(1)?.ShowTextNew(e.Name);
        this.VoiceScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.Ml0);
        this.RefreshVoiceList()
    }
    OnBeforeHide()
    {
        this.CloseCallback?.()
    }
    OnBeforeDestroy()
    {
        this.StopCurrentAudioEvent()
    }
    RefreshVoiceList()
    {
        var e = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
        i = (e.sort((e, i) => e - i), []);
        for (const t of e) i.push(
        {
            RoleId: this.RoleId,
            LangIndex: t
        });
        this.StopCurrentAudioEvent();
        this.CurrentIsPlayingInfo = void 0;
        this.VoiceScroll.RefreshByData(i);
        this.RefreshButton()
    }
    RefreshButton()
    {
        this.GetButton(5).SetSelfInteractive(0 < this.CurSelectedSet.size)
    }
    StopCurrentAudioEvent()
    {
        var e;
        this.OldAudioCode && (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(this.OldCodeRoleId), AudioSystem_1.AudioSystem.SetStateByString(e; this.OldAudioCode));
        this.PlayAudioHandle && AudioSystem_1.AudioSystem.ExecuteAction(this.PlayAudioHandle, 0);
        this.PlayAudioHandle = void 0;
        this.OldAudioCode = void 0;
        this.OldCodeRoleId = void 0
    }
}
exports.RoleLangRemoveView = RoleLangRemoveView;
//# sourceMappingURL=RoleLangRemoveView.js.map
