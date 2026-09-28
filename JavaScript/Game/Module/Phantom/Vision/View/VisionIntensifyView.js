"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionIntensifyViewPassData = exports.VisionIntensifyView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem");
VisionTabItem_1 = require("../../../Common/TabComponent/TabItem/VisionTabItem");
TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent");
HelpController_1 = require("../../../Help/HelpController");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
UiSceneManager_1 = require("../../../UiComponent/UiSceneManager");
VisionDefine_1 = require("../VisionDefine");
VISION_INTENSIFY_HELPID = 32;
class VisionIntensifyView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.TabComponent = void 0;
        this.TabViewComponent = void 0;
        this.yvt = [];
        this.aji = 0;
        this.ko_ = 0;
        this.PTt = [];
        this.I6e = 0;
        this.wXS = (e, i) =>
        {
            this.aji === e && void 0 !== ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i) && (this.aji = i; e = this.OpenParam) && (e.UniqueId = i)
        };
        this.lji = e =>
        {
            this.TabComponent.SetCloseBtnShowState(e)
        };
        this._ji = () =>
        {
            this.TabComponent.SelectToggleByIndex(1)
        };
        this.uji = () =>
        {
            ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.aji).GetQuality() <= VisionDefine_1.CANNOTLEVELSUBQUALITY || this.ovm()
        };
        this.CanToggleChange = e =>
        {
            var e = this.yvt[e];
            return !VisionDefine_1.tabViewWithLock.has(e.ChildViewName) || (!(e = this.cji(e)).IsUnlocked && e.Message && ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(e.Message), e.IsUnlocked)
        };
        this.R6e = (e, i) =>
        {
            return new VisionTabItem_1.VisionTabItem
        };
        this.pqe = e =>
        {
            var i = this.yvt[e];
            t = i.ChildViewName;
            n = this.TabComponent.GetTabItemByIndex(e);
            s = this.TabViewComponent.GetCurrentTabView();
            s = (s && s.HideUiTabView(!1); this.SetCurrencyItemList(t); this.CreateExtraParams(t));
            this.TabViewComponent.ToggleCallBack(i, t, n, s);
            this.TabComponent.SetHelpButtonCallBack(this.mji);
            this.iId(t);
            this.I6e = e
        };
        this.mji = () =>
        {
            HelpController_1.HelpController.OpenHelpById(VISION_INTENSIFY_HELPID)
        };
        this.yqe = e =>
        {
            e = this.yvt[e];
            return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.CloseClick = () =>
        {
            this.CloseMe()
        };
        this.rId = () =>
        {
            this.ovm();
            this.TabComponent.SelectToggleByIndex(this.I6e, !0);
            this.TabViewComponent.SetCurrentTabViewState(!0);
            this.K8e(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshVisionIdentifyRedPoint; this.aji)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e; this.pqe; this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e; this.CloseClick);
        this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(1));
        this.TabComponent.SetHelpButtonShowState(!0);
        this.TabComponent.SetCanChange(this.CanToggleChange);
        this.GetItem(2).SetUIActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionIntensifyViewShow, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshVisionIntensifyViewBackBtnState; this.lji), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhantomLevelUp; this.uji), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomStackMerge; this.wXS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnClickVisionIntensifyItemJump; this._ji)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshVisionIntensifyViewBackBtnState; this.lji), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhantomLevelUp; this.uji), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomStackMerge; this.wXS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnClickVisionIntensifyItemJump; this._ji)
    }
    cji(e)
    {
        switch (e.ChildViewName)
        {
            case "VisionIdentifyView":
                var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.aji);
                t = i.GetSubPropUnlockLevel(0);
                i = i.GetPhantomLevel() >= t;
                return i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VisionIntensifyTabOpen),
                {
                    IsUnlocked: i,
                    Message: i ? void 0 : "VisionIdentifyLock"
                };
            case "VisionRefineTabView":
                return ModelManager_1.ModelManager.FunctionModel.IsOpen(e.FunctionId) ?
                {
                    IsUnlocked: !0,
                    Message: void 0
                } :
                {
                    IsUnlocked: !1,
                    Message: "Text_PhantomRefineNotOpen_Text"
                };
            default:
                return {
                    IsUnlocked: !0, Message: void 0
                }
        }
    }
    OnBeforePlayCloseSequence()
    {
        var e = this.TabViewComponent.GetCurrentTabView();
        e && new UiSequencePlayer_1.UiSequencePlayer(e.GetRootItem()).PlaySequence("Close")
    }
    iId(e)
    {
        "VisionRefineTabView" === e ? this.oId() : this.nId()
    }
    nId()
    {
        var e;
        i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this.aji);
        i && (UiSceneManager_1.UiSceneManager.HasVisionSkeletalHandle() || UiSceneManager_1.UiSceneManager.InitVisionSkeletalHandle(); e = UiSceneManager_1.UiSceneManager.GetVisionSkeletalHandle()) && ControllerHolder_1.ControllerHolder.PhantomBattleController.SetMeshShow(i.GetConfigId(!0), void 0, e)
    }
    oId()
    {
        UiSceneManager_1.UiSceneManager.DestroyVisionSkeletalHandle()
    }
    CreateExtraParams(e)
    {
        let i = void 0;
        switch (e)
        {
            case "VisionRefineTabView":
            {
                var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.aji);
                let e = 0;
                t && !t.GetVisionIfCanRefine(1) || (e = 1);
                t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(this.ko_, t?.GetCost() ?? 0)?.GetSubAttrRecommendInfo();
                t = {
                    ViewState: 2,
                    RefineType: e,
                    UniqueId: this.aji,
                    ActiveCaptionItem: !1,
                    SlotInteractive: !1,
                    ResultShowTips: !1,
                    IsSingleMode: !0,
                    CurrencyChangeCallback: e =>
                    {
                        this.TabComponent.SetCurrencyItemList(e)
                    },
                    RecommendRefineSubList: t
                };
                i = t;
                break
            }
            default:
                i = this.aji
        }
        return i
    }
    SetCurrencyItemList(e)
    {
        this.PTt.length = 0, "VisionRefineTabView" !== e && (this.PTt.push(ItemDefines_1.EItemId.Gold); this.TabComponent.SetCurrencyItemList(this.PTt))
    }
    OnHandleLoadScene()
    {
        var e = this.TabViewComponent.GetCurrentTabViewName();
        e && this.iId(e)
    }
    OnHandleReleaseScene()
    {
        this.oId()
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.PhantomBattleModel?.AddNeedCameraFocusMethodDisableViewCount();
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(this.Info.Name);
        i = (e.forEach(e =>
        {
            this.yvt.push(e)
        }), ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.aji));
        t = ModelManager_1.ModelManager.FunctionModel.IsOpen(10001004);
        let n = 0;
        (n = i.GetQuality() <= VisionDefine_1.CANNOTLEVELSUBQUALITY || !t ? 1 : e.length) !== this.TabComponent?.GetTabItemMap().size && (this.I6e = 0);
        this.TabComponent?.RefreshTabItemByLength(n; this.rId)
    }
    ovm()
    {
        var e = this.TabComponent?.GetTabItemMap();
        if (e)
            for (var [i, t] of e)
            {
                i = this.yvt[i];
                if (VisionDefine_1.tabViewWithLock.has(i.ChildViewName))
                {
                    const n = this.cji(i);
                    n.IsUnlocked ? t.SetToggleStateForce(0, !1) : (t.SetToggleStateForce(2, !1); t.SetCanClickWhenDisable(!0); t.SetOnUndeterminedClick(() =>
                    {
                        n.Message && ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(n.Message)
                    }))
                }
            }
    }
    K8e()
    {
        var e = this.yvt.findIndex(e => "VisionIdentifyView" === e.ChildViewName);
        0 < e && (e = this.TabComponent.GetTabItemByIndex(e)) && e.BindRedDot("IdentifyTab"; this.aji)
    }
    Ovt()
    {
        var e = this.yvt.findIndex(e => "VisionIdentifyView" === e.ChildViewName);
        0 < e && (e = this.TabComponent.GetTabItemByIndex(e)) && e.UnBindRedDot()
    }
    OnBeforeHide()
    {
        this.Ovt(), ModelManager_1.ModelManager.PhantomBattleModel?.ReduceNeedCameraFocusMethodDisableViewCount()
    }
    OnAfterHide()
    {
        var e = this.TabViewComponent.GetCurrentTabView();
        e && e.HideUiTabView(!1)
    }
    OnBeforeCreate()
    {
        var e = this.OpenParam;
        this.aji = e.UniqueId;
        this.ko_ = e.RoleId
    }
    OnBeforeDestroy()
    {
        this.TabViewComponent.DestroyTabViewComponent();
        this.TabComponent.Destroy(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionIntensifyViewShow, !1)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        const i = Number(e[0]);
        var t = this.TabComponent.GetTabItemByIndex(this.yvt.findIndex(e => e.Id === i)).GetRootItem();
        if (t) return [t, t];
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 54, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
    GetCurrentUniqueId()
    {
        return this.aji
    }
}
exports.VisionIntensifyView = VisionIntensifyView;
class VisionIntensifyViewPassData
{
    constructor()
    {
        this.UniqueId = 0;
        this.Cost = 0;
        this.RoleId = 0
    }
}
exports.VisionIntensifyViewPassData = VisionIntensifyViewPassData;
//# sourceMappingURL=VisionIntensifyView.js.map
