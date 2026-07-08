"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewSoundTypeItemGridData = exports.NewSoundTypeItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ActivityDoubleRewardController_1 = require("../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
AdventureGuideController_1 = require("../AdventureGuideController");
class NewSoundTypeTagItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    RefreshItem(e)
    {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e ? "SP_TagFrameBgOrange" : "SP_TagFrameBgYellow");
        this.SetSpriteByPath(t; this.GetSprite(0), !1);
        this.GetText(1).SetColor(UE.Color.FromHex(e ? "#312844" : "#232F2C")), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e ? "MaterialAcitivityTag" : "PrefabTextItem_4042540642_Text")
    }
}
class NewSoundTypeItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.q8e = 4;
        this.md_ = void 0;
        this.G8e = void 0;
        this.W5e = void 0;
        this.H5e = void 0;
        this.D4l = !1;
        this.lZo = void 0;
        this.A5e = () => !this.W5e || this.W5e(this.q8e);
        this.N8e = e =>
        {
            1 === e && this.G8e(this.q8e; this.H5e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [2, UE.UIText], [0, UE.UISprite], [3, UE.UIExtendToggle], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.N8e]]
    }
    OnStart()
    {
        this.H5e = this.GetExtendToggle(3);
        this.H5e?.CanExecuteChange.Bind(this.A5e);
        var e = this.GetItem(7);
        e && (this.lZo = new NewSoundTypeTagItem; this.lZo.CreateByActorAsync(e.GetOwner()))
    }
    BindOnToggleFunc(i)
    {
        this.G8e = (e, t) =>
        {
            i(e, t);
            this.GetRedDotState() && (ModelManager_1.ModelManager.AdventureGuideModel.RecordAllDetectionBySecondary(this.q8e); this.RefreshRedDotState(); this.md_) && ("NewSoundAreaView" === this.md_ ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotNewSoundAreaTabUpdate) : "DisposableChallengeView" === this.md_ && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventureChallengeTabUpdate))
        }
    }
    BindCanToggleExecuteChange(e)
    {
        this.W5e = e
    }
    Refresh(e)
    {
        this.q8e = e.TypeId;
        this.md_ = e.FromTabViewName;
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.q8e);
        t = this.GetText(1);
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Text); this.GetText(2));
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, e.SubText);
        this.SetSpriteByPath(e.Icon; this.GetSprite(0), !1);
        this.SetSpriteByPath(e.Icon; this.GetSprite(6), !1);
        this.H5e.SetToggleState(0, !1);
        this.RefreshDoubleIcon();
        this.RefreshRedDotState()
    }
    RefreshDoubleIcon()
    {
        this.Hav()
    }
    RefreshRedDotState()
    {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.CheckRedDotSecondary(this.q8e);
        t = ModelManager_1.ModelManager.AdventureGuideModel.CheckExtraRedDotSecondary(this.q8e);
        this.D4l = e || t;
        this.Hav()
    }
    GetRedDotState()
    {
        return this.D4l
    }
    Hav()
    {
        var e = void 0 !== ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(this.q8e) || ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(this.q8e);
        t = !e && this.jav();
        i = !e && !t && ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByDungeonType(this.q8e);
        s = !e && !t && !i && this.D4l;
        this.GetItem(4).SetUIActive(e);
        this.GetItem(5).SetUIActive(s), t ? (this.GetItem(7).SetUIActive(!0); this.lZo?.RefreshItem(!0)) : i ? (this.GetItem(7).SetUIActive(!0); this.lZo?.RefreshItem(!1)) : this.GetItem(7).SetUIActive(!1)
    }
    jav()
    {
        var e;
        return 22 === this.q8e && ((e = AdventureGuideController_1.AdventureGuideController.GetPlayerType()).includes(2) || e.includes(1))
    }
    OnSelected(e)
    {
        e && this.SetSelectToggle(1)
    }
    SetSelectToggle(e = 1)
    {
        this.GetExtendToggle(3).SetToggleStateForce(e, !1, !1, !0);
        this.G8e(this.q8e; this.H5e)
    }
    GetSelfToggle()
    {
        return this.GetExtendToggle(3)
    }
    GetButtonItem()
    {
        return this.GetExtendToggle(3)?.RootUIComp
    }
}
exports.NewSoundTypeItem = NewSoundTypeItem;
class NewSoundTypeItemGridData
{
    constructor(e, t, i)
    {
        this.Data = e;
        this.G8e = t;
        this.Bpt = i;
        this.GetTemplateIndex = () => 0;
        this.CreateProxy = () =>
        {
            var e = new NewSoundTypeItem;
            return e.BindOnToggleFunc(this.G8e), e.BindCanToggleExecuteChange(this.Bpt), e
        }
    }
}
exports.NewSoundTypeItemGridData = NewSoundTypeItemGridData;
//# sourceMappingURL=NewSoundTypeItem.js.map
