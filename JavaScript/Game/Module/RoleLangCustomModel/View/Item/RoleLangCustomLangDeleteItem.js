"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomLangDeleteItem = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleLangCustomLangDeleteItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnToggleStateChangedCallback = void 0;
        this.OnToggleSelectedCheck = void 0;
        this.ItemData = void 0;
        this._l0 = () => !0;
        this.sui = e =>
        {
            this.OnToggleStateChangedCallback?.(this.ItemData; 1 === e)
        };
        this.yMa = () =>
        {
            var e = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.ItemData.RoleId) === this.ItemData.LangIndex;
            t = this.IsSameAsGlobalLang();
            i = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData);
            let s = "";
            e ? s = "VoiceDIY_Tips_CannotDelete_Inuse" : t ? s = "VoiceDIY_Tips_CannotDelete_DefaultVoice" : 0 === i && (s = "VoiceDIY_Tips_CannotDelete_NotDownloaded"), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(s)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UISprite], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UISprite], [12, UE.UISprite], [13, UE.UISprite], [14, UE.UISprite], [15, UE.UISprite], [16, UE.UISprite], [17, UE.UISprite]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).CanExecuteChange.Bind(this._l0);
        this.GetExtendToggle(0).OnStateChange.Add(this.sui);
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.yMa)
    }
    Refresh(t, e, i)
    {
        this.ItemData = t;
        var s = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t.LangIndex);
        s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Text), ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(t.RoleId));
        if (s)
        {
            let e = "";
            0 === t.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameCn) : 1 === t.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameEn) : 2 === t.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameJp) : 3 === t.LangIndex && (e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameKo)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Role_VoiceDIY_CV", e)
        }
        this.RefreshStateTag();
        this.GetExtendToggle(0).SetSelfInteractive(this.ToggleIsEnable());
        this.ToggleIsEnable() ? this.OnToggleSelectedCheck && this.SetSelected(this.OnToggleSelectedCheck(t)) : this.GetExtendToggle(0).SetToggleState(2)
    }
    RefreshStateTag()
    {
        var i = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.ItemData.RoleId) === this.ItemData.LangIndex;
        s = this.IsSameAsGlobalLang();
        a = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData);
        o = 0 === a;
        a = 1 === a;
        e = i || o || a || s;
        if (this.GetItem(3).SetUIActive(e), e)
        {
            let e = "";
            t = (e = i ? "Label_VoiceDIY_Use" : s ? "VoiceDIY_DefaultVoice" : a ? "Label_VoiceDIY_Downloading" : "Label_VoiceDIY_Not_Downloaded"; this.GetText(5).ShowTextNew(e); this.GetSprite(14).SetUIActive(o || s), !1);
            a && (t = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(this.ItemData));
            this.GetSprite(15).SetUIActive(a && t);
            this.GetSprite(16).SetUIActive(a && !t);
            this.GetSprite(17).SetUIActive(i), i ? this.GetSprite(4)?.SetColor(RoleLangCustomLangDeleteItem.xB0) : o || s ? this.GetSprite(4)?.SetColor(RoleLangCustomLangDeleteItem.BB0) : a && this.GetSprite(4)?.SetColor(RoleLangCustomLangDeleteItem.kB0)
        }
    }
    IsSameAsGlobalLang()
    {
        var e = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
        return this.ItemData.LangIndex === e
    }
    ToggleIsEnable()
    {
        return !!UE.KuroLauncherLibrary.NeedHotPatch() && !this.IsSameAsGlobalLang() && ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.ItemData.RoleId) !== this.ItemData.LangIndex && 2 === ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData)
    }
    SetSelected(e; t = !1)
    {
        this.ToggleIsEnable() && this.GetExtendToggle(0).SetToggleState(e ? 1 : 0, t)
    }
}(exports.RoleLangCustomLangDeleteItem = RoleLangCustomLangDeleteItem).BB0 = UE.Color.FromHex("#99a4ad");
RoleLangCustomLangDeleteItem.kB0 = UE.Color.FromHex("#dae4e5");
RoleLangCustomLangDeleteItem.xB0 = UE.Color.FromHex("#79e4b5");
//# sourceMappingURL=RoleLangCustomLangDeleteItem.js.map
