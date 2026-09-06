"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfirmBoxView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
ItemDefines_1 = require("../../Item/Data/ItemDefines");
PowerController_1 = require("../../Power/PowerController");
PowerCurrencyItem_1 = require("../../Power/SubViews/PowerCurrencyItem");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollView_1 = require("../../Util/ScrollView/GenericScrollView");
ConfirmBoxButton_1 = require("./ConfirmBoxButton");
class ConfirmBoxView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.ButtonList = [];
        this.PropScrollView = void 0;
        this.Config = void 0;
        this.ConfirmBoxData = void 0;
        this.SelectedIndex = -1;
        this.ButtonComponentList = new Array;
        this.NXs = void 0;
        this.fea = void 0;
        this.OnClose = () =>
        {
            this.SelectedIndex = -1;
            this.ConfirmBoxButtonClick()
        };
        this.JGe = (t, i, e) =>
        {
            var s = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return s.Initialize(i.GetOwner()), s.RefreshByConfigId(t[0], t[1]),
            {
                Key: e,
                Value: s
            }
        };
        this.ToggleFunction = void 0;
        this.Bke = t =>
        {
            this.ToggleFunction && this.ToggleFunction(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIExtendToggle], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIText], [10, UE.UISprite]];
        this.BtnBindInfo = [[6;
this.Bke]]
    }
    GetExtraPopFrameType(t)
    {
        if (t) return t.CustomPopType
    }
    GetExtraResourceId(t)
    {
        return t?.CustomResourceId ?? ""
    }
    ConfirmBoxButtonClick()
    {
        var t = this.ConfirmBoxData?.CanExecuteCloseFunc;
        t && !t(this.SelectedIndex) ? (t = this.ConfirmBoxData?.FunctionMap.get(this.SelectedIndex)) && t() : this.CloseMe(this.ConfirmBoxData.GetCloseFunction())
    }
    d8y()
    {
        var t = {
            OpenSourceType: 2,
            AutoStartUpload: !0,
            ErrorCode: this.ConfirmBoxData?.ErrorCode
        };
        UiManager_1.UiManager.OpenView("LogUploadView", t)
    }
    vqt()
    {
        -1 === this.SelectedIndex && (1 === this.Config.ButtonText.length || this.ConfirmBoxData.IsEscViewTriggerCallBack ? this.SelectedIndex = 1 : this.SelectedIndex = 0)
    }
    OnGetTimeDilation()
    {
        var t = this.OpenParam;
        return ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(t.ConfigId).TimeDilation
    }
    async OnBeforeStartAsync()
    {
        this.ButtonComponentList.push(this.GetButton(4));
        this.ButtonComponentList.push(this.GetButton(5));
        this.PropScrollView = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(3); this.JGe);
        var t = this.OpenParam;
        i = (this.ConfirmBoxData = t; this.Config = ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(t.ConfigId), StringUtils_1.StringUtils.IsBlank(t.GetTitle()) ? ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetTitle(this.Config.Title) : t.GetTitle());
        i = (this.GetText(0).SetText(i), t.TextArgs || []);
        i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1); this.Config.Content, ...i), !StringUtils_1.StringUtils.IsEmpty(t.Tip) || void 0 !== t.TableTxtArgNew);
        this.GetItem(8).SetUIActive(i);
        t.SetTipsBgRed && (i = this.GetSprite(10)).SetChangeColor(!0, i.changeColor), t.Tip && this.GetText(9).SetText(t.Tip), t.TableTxtArgNew && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.TableTxtArgNew.TextKey, ...t.TableTxtArgNew.Params), await this.InitButton();
        this.InitPropItem();
        this.Mqt();
        this.ConfirmBoxData.ShowPowerItem && (this.fea = new PowerCurrencyItem_1.PowerCurrencyItem, await this.fea.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem"); this.fea.ShowWithoutText(ItemDefines_1.EItemId.OverPower); this.fea.RefreshAddButtonActive(); this.fea.SetActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10066)); this.NXs = new PowerCurrencyItem_1.PowerCurrencyItem, await this.NXs.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem"))
    }
    OnStart()
    {
        var t = this.OpenParam.AttachView?.GetRootItem();
        t && this.ChildPopView.GetPopViewOriginalActor().GetComponentByClass(UE.UIItem.StaticClass()).SetUIParent(t)
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetBackBtnShowState(this.Config.NeedClose);
        this.ChildPopView?.PopItem.SetMaskResponsibleState(this.Config.NeedMaskClose);
        this.ChildPopView?.PopItem.OverrideBackBtnCallBack(this.OnClose);
        this.ConfirmBoxData.ShowPowerItem && (this.fea?.GetOriginalItem()?.SetUIParent(this.ChildPopView?.PopItem?.GetCostParent()); this.NXs?.GetOriginalItem()?.SetUIParent(this.ChildPopView?.PopItem?.GetCostParent()); this.NXs.ShowWithoutText(ItemDefines_1.EItemId.Power); this.NXs?.SetButtonFunction(() =>
        {
            PowerController_1.PowerController.OpenPowerView()
        }))
    }
    OnAfterShow()
    {
        this.ConfirmBoxData.GetAfterShowFunction()?.()
    }
    OnBeforeHide()
    {
        this.LastHide && this.ConfirmBoxData?.BeforePlayCloseFunction?.()
    }
    async InitButton()
    {
        var t = this.GetItem(2);
        i = this.Config.ButtonText.length;
        if (t.SetUIActive(0 < i), 0 !== i)
        {
            var e = [];
            for (let t = 0; i = this.ButtonComponentList.length; t < i;
                ++t)
            {
                var s = this.ButtonComponentList[t];
                e.push(this.i3e(s.RootUIComp, t, () =>
                {
                    this.SelectedIndex = t + 1;
                    this.ConfirmBoxButtonClick()
                }))
            }
            this.ButtonList = await Promise.all(e)
        }
    }
    async i3e(t, i, e)
    {
        var s = new ConfirmBoxButton_1.ConfirmBoxButton;
        return await s.CreateByActorAsync(t.GetOwner());
        this.Config.ButtonText.length > i && (s.SetClickFunction(e), i + 1 === this.Config.DelayButtonIndex && 0 < this.Config.DelayTime ? s.SetTimer(this.Config.ButtonText[i]; this.Config.DelayTime; this.ConfirmBoxData.CanClickDuringTimer) : (t = this.ConfirmBoxData.GetBtnText(i), StringUtils_1.StringUtils.IsBlank(t) ? s.SetTextById(this.Config.ButtonText[i]) : s.SetText(t)));
        this.ConfirmBoxData.InteractionMap.has(i) && (e = this.ConfirmBoxData.InteractionMap.get(i); s.SetBtnCanClick(e));
        this.Config.ButtonText.length >= i + 1 && await s.ShowAsync(), s
    }
    dbt()
    {
        for (let t = 0; i = this.ButtonList.length; t < i;
            ++t) this.ButtonList[t].Destroy();
        this.ButtonList = []
    }
    InitPropItem()
    {
        var t = this.GetScrollViewWithScrollbar(3);
        i = this.ConfirmBoxData.ItemIdMap.size;
        if (t.RootUIComp.SetUIActive(0 < i), 0 !== i)
        {
            const e = [];
            this.ConfirmBoxData.ItemIdMap.forEach((t, i) =>
            {
                e.push([i, t])
            });
            this.PropScrollView.RefreshByData(e)
        }
    }
    Mqt()
    {
        const e = this.OpenParam;
        e.HasToggle || (1 === (t = ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(e.ConfigId))?.ToggleType ? (e.HasToggle = !0; e.ToggleTextKey = "Text_Confirmation_Box_Prompt"; e.SetToggleFunction(t =>
        {
            var i = ModelManager_1.ModelManager.ConfirmBoxModel;
            i && (t ? i.NotShowAgainSet.add(e.ConfigId) : i.NotShowAgainSet.delete(e.ConfigId))
        })) : 2 === t?.ToggleType && (e.HasToggle = !0; e.ToggleTextKey = "PrefabTextItem_136241376_Text"));
        var t = this.GetExtendToggle(6);
        i = this.GetText(7);
        t.RootUIComp.SetUIActive(e.HasToggle);
        this.ToggleFunction = void 0, e.HasToggle && i && (StringUtils_1.StringUtils.IsBlank(e.ToggleText) ? StringUtils_1.StringUtils.IsBlank(e.ToggleTextKey) ? t.RootUIComp.SetUIActive(!1) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.ToggleTextKey) : i.SetText(e.ToggleText); this.ToggleFunction = e.GetToggleFunction())
    }
    OnBeforeDestroy()
    {
        this.dbt();
        this.PropScrollView?.ClearChildren();
        this.vqt();
        var t = 1 === this.GetExtendToggle(6)?.GetToggleState();
        t = (2 === this.Config?.ToggleType && t && this.d8y(); this.ConfirmBoxData?.FunctionMap.get(this.SelectedIndex));
        t && t();
        this.ConfirmBoxData?.DestroyFunction?.();
        this.NXs?.Destroy();
        this.fea?.Destroy()
    }
}
exports.ConfirmBoxView = ConfirmBoxView;
//# sourceMappingURL=ConfirmBoxView.js.map
