"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuView = exports.MenuViewData = exports.MenuScrollItemData = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    KeySettingById_1 = require("../../../Core/Define/ConfigQuery/KeySettingById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Platform_1 = require("../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsController_1 = require("../../GameSettings/GameSettingsController"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    CloudGameManager_1 = require("../../Manager/CloudGameManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    MobileSwitchInputController_1 = require("../../Ui/Input/Moblie/MobileSwitchInputController"),
    UiManager_1 = require("../../Ui/UiManager"),
    ButtonItem_1 = require("../Common/Button/ButtonItem"),
    CommonTabComponentData_1 = require("../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../Common/TabComponent/TabItem/CommonTabItem"),
    CommonTabItemBase_1 = require("../Common/TabComponent/TabItem/CommonTabItemBase"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    DynScrollView_1 = require("../Util/ScrollView/DynScrollView"),
    PcAndGamepadKeySettingPanel_1 = require("./KeySettingsView/PcAndGamepadKeySettingPanel"),
    MenuController_1 = require("./MenuController"),
    MenuDefine_1 = require("./MenuDefine"),
    MenuScrollSettingContainerDynItem_1 = require("./Views/MenuScrollSettingContainerDynItem"),
    MenuScrollSettingContainerItem_1 = require("./Views/MenuScrollSettingContainerItem"),
    CAPACITY = 20;
class MenuScrollItemData {
    constructor() {
        this.Type = 0, this.Data = void 0
    }
}
exports.MenuScrollItemData = MenuScrollItemData;
class MenuViewData {
    constructor() {
        this.Awi = 200, this.Pwi = 100, this.xwi = 0, this.wwi = 0, this.MenuViewDataCurMainType = 0, this
            .MenuViewDataLastSubType = 0
    }
    set MenuViewDataCurMainType(e) {
        this.xwi = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectMenuMainType)
    }
    get MenuViewDataCurMainType() {
        return this.xwi
    }
    set MenuViewDataLastSubType(e) {
        this.wwi = e
    }
    get MenuViewDataLastSubType() {
        return this.wwi
    }
    get MenuViewDataMainInterval() {
        return this.Awi
    }
    get MenuViewDataSubInterval() {
        return this.Pwi
    }
}
exports.MenuViewData = MenuViewData;
class MenuView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Bwi = [], this.bwi = [], this.qwi = void 0, this.Gwi = new MenuViewData, this
            .Xpt = void 0, this.lHa = void 0, this.feh = void 0, this.Jum = void 0, this.kQ_ = !1, this.XUg =
            void 0, this.Ivt = void 0, this.xqe = void 0, this.Nwi = void 0, this.Owi = void 0, this.a0p =
            void 0, this.a7 = () => new MenuScrollItemData, this.kwi = () => {
                this.Fwi()
            }, this.JBi = e => {
                e === GameSettingsDefine_1.EFunction.IMAGEQUALITY && this.X6d()
            }, this.Lja = e => {
                e && this.GetUIDynScrollViewComponent(0)
                    .StopMovement()
            }, this.Vwi = (e = !0) => {
                var t, i, n;
                (Platform_1.Platform.IsMobilePlatform() || Platform_1.Platform.IsPcPlatform()) && (80 < (n = (
                            i = (t = ModelManager_1.ModelManager.MenuModel)
                            .GetGameQualityLoadInfo())
                        .Percentage) && e && (!t.IsOpenedImageOverloadConfirmBox || t.QualityInfoPercentage <
                        80) && (Platform_1.Platform.IsIOSPlatform() ? MenuController_1.MenuController
                        .OpenImageQualityOverloadConfirmBox() : MenuController_1.MenuController
                        .OpenImageOverloadConfirmBox(), t.IsOpenedImageOverloadConfirmBox = !0), t
                    .QualityInfoPercentage = n, this.Hwi(i.Percentage, i.BarColor), this.jwi(i.Desc))
            }, this.uWa = () => {
                Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInGamepad() && MobileSwitchInputController_1
                    .MobileSwitchInputController.SwitchToTouch()
            }, this.PCg = () => {
                const e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv();
                var t;
                void 0 !== e && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(436))
                    .FunctionMap.set(2, () => {
                        ModelManager_1.ModelManager.MenuModel.HasApplyRecommendData = !0,
                            ControllerHolder_1.ControllerHolder.MenuController.HandleFireSaveMenuChange(
                                ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(
                                    GameSettingsDefine_1.EFunction.IMAGEQUALITY), e), this.X6d()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
            }, this.X6d = () => {
                var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv();
                void 0 === e || ModelManager_1.ModelManager.MenuModel.GetDataCacheOrCurValue(
                        GameSettingsDefine_1.EFunction.IMAGEQUALITY) !== e || ModelManager_1.ModelManager
                    .MenuModel.IsImageQualityCustom ? this.YUg(!0) : this.YUg(!1)
            }, this.Rla = t => {
                if (t.length < 2) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时参数不足", [
                    "ForTabType应有2个参数，但是实际只有", t.length
                ]);
                else {
                    var i, n, r = Number(t[1]);
                    let e = 0;
                    for ([i, n] of this.Bwi.entries())
                        if (n === r) {
                            e = i;
                            break
                        } var t = this.Ivt.GetTabItemByIndex(e);
                    if (t) return this.Ivt.ScrollToToggleByIndex(e), [t = t.GetRootItem(), t];
                    Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时，未找到指定页签", [
                        "targetIndex", e
                    ])
                }
            }, this.xla = e => {
                if (e.length < 2) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时参数不足", [
                    "ForKeySetting应有2个参数，但是实际只有", e.length
                ]);
                else {
                    var e = Number(e[1]),
                        t = KeySettingById_1.configKeySettingById.GetConfig(e),
                        i = this.Owi.GetGuideItemByKeySettingId(e, !1);
                    if (t) {
                        if (i) return [i, i]
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时找不到key setting",
                        ["key setting id", e])
                }
            }, this.EYa = void 0, this.IYa = e => {
                if (e.length < 2) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时参数不足", [
                    "ForMenuConfig应有2个参数，但是实际只有", e.length
                ]);
                else {
                    const i = Number(e[1]);
                    var t, e = this.bwi.findIndex(e => e.Data?.FunctionId === i && 1 === e.Type);
                    if (!(e < 0)) return void 0 === this.EYa && (this.EYa = !0, this.xqe.ScrollToItemIndex(e, !
                            1)
                        .finally(() => {
                            this.EYa = !1
                        })), !this.EYa && (t = this.xqe.GetGrid(e)) ? (this.xqe.AddListenerOnItemClear(
                        e, () => {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 64,
                                    "当item拖出view之后，停止引导@[MenuView]"), EventSystem_1.EventSystem
                                .Emit(EventDefine_1.EEventName.FinishGuideStepByEvent, MenuDefine_1
                                    .STOP_GUIDE_TAG)
                        }), [t, t]) : void 0
                }
            }, this.Ula = new Map([
                ["TabType", this.Rla],
                ["KeySetting", this.xla],
                ["MenuConfig", this.IYa]
            ]), this.Wwi = (e, t, i) => {
                var n = new MenuScrollSettingContainerItem_1.MenuScrollSettingContainerItem;
                return n.BindOnToggleStateChangedCallback(this._Ha), n.BindOnDetailPopOpenCallback(this.MnC), n
            }, this._Ha = (e, t) => {
                var i;
                0 !== e.Type && (i = e.GetMenuData()) && (0 === t ? this.uHa(e) : (this.peh(), this.Xpt
                    ?.GetMenuData()
                    ?.GetEnable() && this.Xpt?.SetSelected(!1), this.Xpt?.SetDetailVisible(!1), e
                    .SetDetailVisible(!i.GetIsDetailTextVisible()), e.SetSelected(!0), this.Xpt = e,
                    this.lHa = i, t = e.MenuScrollItemData, i.HasDetailText() && t && this.bwi.indexOf(
                        t) >= this.bwi.length - 1 && (this.feh = TimerSystem_1.GameplayTimerSystem.Next(
                        () => {
                            this.xqe.ScrollToBottom(e.GetRootItem())
                        }))))
            }, this.MnC = e => {
                var e = e.GetMenuData();
                e && 0 < (e = e.GetDetailPopId()) && UiManager_1.UiManager.OpenView("MenuDetailPopView", e)
            }, this.R6e = (e, t) => {
                return new CommonTabItem_1.CommonTabItem
            }, this.zKd = () => {
                var t = new Array;
                for (let e = 0; e < this.Bwi.length; e++) {
                    var i = new CommonTabItemBase_1.CommonTabItemData,
                        n = (i.Index = e, i.Data = this.yqe(e), this.Bwi[e]);
                    5 === n && (i.RedDotName = "RedDotVersionCheck"), t.push(i)
                }
                return t
            }, this.Kwi = t => {
                var t = this.Bwi[t],
                    i = (this.Gwi.MenuViewDataCurMainType = t, ConfigManager_1.ConfigManager.MenuBaseConfig
                        .GetMainTypeConfigById(t)),
                    n = this.GetItem(5),
                    r = this.GetItem(4);
                if (i) {
                    let e = i.TabPanelType;
                    switch (Info_1.Info.IsPcPlatform() ? CloudGameManager_1.CloudGameManager.IsCloudGame ?
                        Info_1.Info.IsInGamepad() ? e = i.PsTabPanelType : Info_1.Info.IsMobileInputModel() ?
                        e = i.TabPanelType : Info_1.Info.IsPcInputModel() && (e = i.PcTabPanelType) : e = i
                        .PcTabPanelType : Info_1.Info.IsPs5Platform() ? e = i.PsTabPanelType : Info_1.Info
                        .IsXboxPlatform() ? e = i.XboxTabPanelType : Info_1.Info.IsMobilePlatform() && Info_1
                        .Info.IsInGamepad() && (e = i.PsTabPanelType), 2 === t ? this.XUg?.SetUiActive(!0) :
                        this.XUg?.SetUiActive(!1), e) {
                        case 1:
                            this.Qwi(), n.SetUIActive(!0), r.SetUIActive(!1);
                            break;
                        case 2:
                            this.Xwi(), n.SetUIActive(!1), r.SetUIActive(!0);
                            break;
                        default:
                            n.SetUIActive(!1), r.SetUIActive(!1)
                    }
                    this.uHa(this.Xpt), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .FinishGuideStepByEvent, MenuDefine_1.STOP_GUIDE_TAG)
                } else n.SetUIActive(!1), r.SetUIActive(!1)
            }, this.yqe = e => {
                e = this.Bwi[e], e = MenuController_1.MenuController.GetTargetMainInfo(e);
                return new CommonTabData_1.CommonTabData(e.MainIcon, new CommonTabTitleData_1
                    .CommonTabTitleData(e.MainName))
            }, this.$wi = () => {
                this.xqe.ScrollToItemIndex(0, !0, !0), this.xqe.UnBindLateUpdate()
            }, this.$Ge = () => {
                (ModelManager_1.ModelManager.MenuModel?.GetGameQualityLoadInfo())
                ?.Desc === MenuDefine_1.SEETING_LOAD_OVER && ModelManager_1.ModelManager.MenuModel
                    ?.HasDataCache() ? this.OpenConfirmBox() : this.J6d()
            }
    }
    get MenuViewDataExternal() {
        return this.Gwi
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDynScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.uWa]
        ]
    }
    OnStart() {
        Platform_1.Platform.IsCloudGame() || Info_1.Info.IsHomeConsolePlatform() ? this.GetItem(9)
            ?.SetUIActive(!1) : (this.XUg = new ButtonItem_1.ButtonItem(this.GetItem(9)), this.XUg.SetFunction(
                this.PCg), this.X6d()), this.Ivt.SelectToggleByIndex(0, !0), this.GetButton(6)
            ?.RootUIComp.SetUIActive(Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInGamepad()),
            ModelManager_1.ModelManager.MenuModel.HasApplyRecommendData = !1
    }
    OnBeforeDestroy() {
        this.Ivt && (this.Ivt.Destroy(), this.Ivt = void 0), this.Nwi && this.Nwi.Clear(), this.bwi && (this.bwi
            .length = 0), this.xqe && (this.xqe.ClearChildren(), this.xqe = void 0), this.qwi && (this.qwi =
            void 0);
        var e = ModelManager_1.ModelManager.MenuModel;
        e.IsEdited && (MenuController_1.MenuController.ReportSettingMenuLogEvent(), e.IsEdited = !1), e
            .IsImageQualityCustom = void 0, this.peh(), e.ClearMenuDataMap(), e.HasApplyRecommendData = !1
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.a0p = this.h0p(e?.OpenScene), ModelManager_1.ModelManager.MenuModel);
        e.CreateConfigByBaseConfig(), e.InitDataCache(), this.Jum = new UiSequencePlayer_1.UiSequencePlayer(this
                .GetItem(7)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), "Settings_Applied_Tips"),
            GameSettingsController_1.GameSettingsController.OnUEGameUserSettingsUpdate(), this.qwi =
            new MenuScrollSettingContainerDynItem_1.MenuScrollSettingContainerDynItem, this.xqe =
            new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(0), this.GetItem(2), this
                .qwi, this.Wwi), await this.xqe.Init(), this.Nwi = new Pool_1.Pool(CAPACITY, this.a7),
            await this.Ywi()
    }
    h0p(e) {
        if (1 === (e ?? 0)) return e => e.CanShowInLogin
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDropDownListVisibleChanged, this.Lja),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, this.kwi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshMenuSetting, this.JBi), (Platform_1.Platform
                .IsMobilePlatform() || Platform_1.Platform.IsPcPlatform()) && EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ConfigLoadChange, this.Vwi), UE.GameUserSettings.GetGameUserSettings()
            ?.OnGameUserSettingsUINeedsUpdate.Add(GameSettingsController_1.GameSettingsController
                .OnGameUserSettingsUINeedsUpdate)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDropDownListVisibleChanged, this.Lja),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, this.kwi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshMenuSetting, this.JBi), (Platform_1
                .Platform.IsMobilePlatform() || Platform_1.Platform.IsPcPlatform()) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ConfigLoadChange, this.Vwi), UE.GameUserSettings
            .GetGameUserSettings()
            ?.OnGameUserSettingsUINeedsUpdate.Remove(GameSettingsController_1.GameSettingsController
                .OnGameUserSettingsUINeedsUpdate)
    }
    YUg(e) {
        this.XUg && (this.XUg.SetEnableClick(e), this.XUg.SetLocalTextNew(e ? "ImageSetting_ApplyRec" :
            "ImageSetting_AppledRec"))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t;
        if (!(e.length < 1)) return (t = this.Ula.get(e[0])) ? t(e) : void(Log_1.Log.CheckError() && Log_1.Log
            .Error("Guide", 64, "引导配置MenuView，Extra键值与代码不匹配", ["配置中的值", e[0]]));
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "引导配置MenuView时，必须要有Extra参数")
    }
    peh() {
        this.feh && TimerSystem_1.GameplayTimerSystem.Has(this.feh) && TimerSystem_1.GameplayTimerSystem.Remove(
            this.feh), this.feh = void 0
    }
    uHa(e) {
        (e !== this.Xpt ? (e?.SetDetailVisible(!1), e) : (this.Xpt?.SetDetailVisible(!1), this.Xpt))
        ?.SetSelected(!1), this.lHa?.SetDetailTextVisible(!1), this.Xpt = void 0, this.lHa = void 0
    }
    async Ywi() {
        this.Bwi = MenuController_1.MenuController.GetMainTypeList(this.a0p);
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.Kwi, this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e, this.$Ge),
            await this.Ivt.RefreshTabItemAsync(this.zKd())
    }
    Qwi() {
        this.Fwi()
    }
    Xwi() {
        let e = 0;
        Info_1.Info.IsInKeyBoard() ? e = 1 : Info_1.Info.IsInGamepad() && (e = 2), this.Owi ? this.Owi.Refresh(
            e) : (this.Owi = new PcAndGamepadKeySettingPanel_1.PcAndGamepadKeySettingPanel, this.Owi
            .CreateThenShowByResourceIdAsync("UiItem_HandleSet", this.GetItem(4))
            .then(() => {
                this.Owi.Refresh(e)
            }, () => {}))
    }
    Fwi() {
        var e = MenuController_1.MenuController.GetTargetBaseConfigData(this.Gwi.MenuViewDataCurMainType, this
            .a0p);
        2 === this.Gwi.MenuViewDataCurMainType && (Platform_1.Platform.IsMobilePlatform() || Platform_1.Platform
                .IsPcPlatform()) ? (this.GetItem(3)
                ?.SetUIActive(!0), this.Vwi()) : this.GetItem(3)
            ?.SetUIActive(!1), this.Gwi.MenuViewDataLastSubType = 0, this.Jwi(), this.zwi(e)
    }
    jwi(e) {
        var t = this.GetItem(3)
            ?.GetAttachUIChildren()
            .Get(1);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, e)
    }
    Hwi(e, t) {
        var i = this.GetItem(3),
            n = i?.GetAttachUIChildren()
            .Get(3);
        if (n) {
            var r = n.GetAttachUIChildren(),
                n = i?.GetAttachUIChildren()
                .Get(4);
            if (n) {
                var o = n.Width,
                    s = [0, 0, 0, 0, 0];
                if (100 <= e)
                    for (let e = 0; e < r.Num(); e++) s[e] = o;
                else if (80 <= e) {
                    for (let e = 0; e < r.Num() - 1; e++) s[e] = o;
                    s[4] = o * (5 * (e - 80) / 100)
                } else if (60 <= e) {
                    for (let e = 0; e < r.Num() - 2; e++) s[e] = o;
                    s[3] = o * (5 * (e - 60) / 100)
                } else if (40 <= e) {
                    for (let e = 0; e < r.Num() - 3; e++) s[e] = o;
                    s[2] = o * (5 * (e - 40) / 100)
                } else if (20 <= e) {
                    for (let e = 0; e < r.Num() - 4; e++) s[e] = o;
                    s[1] = o * (5 * (e - 20) / 100)
                } else s[0] = o * (5 * e / 100);
                for (let e = 0; e < r.Num(); e++) {
                    var a = r.Get(e);
                    a.SetWidth(s[e]), this.SetSpriteByPath(t, a, !1)
                }
            }
        }
    }
    Jwi() {
        for (const e of this.bwi) this.Nwi.Put(e);
        this.bwi = []
    }
    Zwi(e, t) {
        let i = this.Nwi.Get();
        (i = void 0 === i ? this.Nwi.Create() : i)
        .Type = t, i.Data = e, this.bwi.push(i)
    }
    zwi(e) {
        for (const t of e) t.SubType !== this.Gwi.MenuViewDataLastSubType && (this.Gwi.MenuViewDataLastSubType =
            t.SubType, this.Zwi(t, 0)), this.Zwi(t, 1);
        this.xqe.RefreshByData(this.bwi, !1, !0), this.xqe.BindLateUpdate(this.$wi)
    }
    OpenConfirmBox() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(388);
        e.FunctionMap.set(1, () => {
                this.J6d()
            }), e.FunctionMap.set(2, () => {
                this.Ivt.SelectToggleByIndex(1)
            }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController
            .ShowConfirmBoxNew(e)
    }
    async J6d() {
        var e;
        ModelManager_1.ModelManager.MenuModel?.HasDataCache() ? (this.GetItem(7)
            ?.SetUIActive(!0), this.Ivt?.SetCloseBtnShowState(!1), this.GetButton(6)
            ?.RootUIComp.SetUIActive(!1), this.Jum?.PlaySequence("Progressing"), this.kQ_ || (this.kQ_ = !0,
                (e = await ModelManager_1.ModelManager.MenuModel.ApplyDataCache()) < 500 &&
                await TimerSystem_1.GameplayTimerSystem.Wait(500 - e), this.ZXp(), MenuController_1
                .MenuController.BeforeViewClose(), this.CloseMe())) : (this.ZXp(), MenuController_1
            .MenuController.BeforeViewClose(), this.CloseMe())
    }
    ZXp() {
        GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading || GameSettingsManager_1
            .GameSettingsManager.RefreshLoginOverrideCache()
    }
}
exports.MenuView = MenuView;
//# sourceMappingURL=MenuView.js.map
