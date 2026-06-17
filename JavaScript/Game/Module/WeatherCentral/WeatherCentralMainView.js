"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeatherCentralMainView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    WeatherCentralBottomItem_1 = require("./WeatherCentralBottomItem"),
    MAX_TOGGLE_COUNT = 8;
class WeatherCentralMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.Adf = void 0, this.Ddf = void 0, this.A4c = void 0, this
            .cpu = void 0, this.Udf = void 0, this.xdf = void 0, this.bdf = -1, this.RId = () => {
                this.Adf?.GetLayoutItemList()
                    .forEach(e => {
                        e.RefreshRedDot()
                    }), this.Ddf?.GetLayoutItemList()
                    .forEach(e => {
                        e.RefreshRedDot()
                    })
            }, this.Bdf = () => {
                const e = new WeatherToggleItem;
                return e.SetToggleClickCallback(() => {
                    this.N8e(!0, e)
                }), e.SetCanExecuteChange(e => this.Lke(!0, e)), e
            }, this.kdf = () => {
                const e = new WeatherToggleItem;
                return e.SetToggleClickCallback(() => {
                    this.N8e(!1, e)
                }), e.SetCanExecuteChange(e => this.Lke(!1, e)), e
            }, this.p5t = () => {
                if (this.bdf < 0) Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 90, "选择的天气非法或没有选择天气！");
                else {
                    var e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId();
                    const i = ConfigManager_1.ConfigManager.AreaConfig.GetLevelOneAreaId(e);
                    var e = ModelManager_1.ModelManager.WeatherModel.IsInValidArea(i),
                        t = ModelManager_1.ModelManager.WeatherModel.IsWeatherBanArea(this.bdf, i);
                    if (!e || t) {
                        const r = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(this
                                .bdf)
                            .MarkConfigId;
                        return ModelManager_1.ModelManager.MapModel.IsConfigMarkIdUnlock(r) ? ((e =
                                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(429))
                                .FunctionMap.set(2, () => {
                                    ControllerHolder_1.ControllerHolder.WorldMapController.TryTeleport(r,
                                    () => {
                                            ModelManager_1.ModelManager.WeatherModel
                                                ?.SetTargetWeatherSwitchConfigId(this.bdf)
                                        })
                                }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController
                                .ShowConfirmBoxNew(e)) : void ControllerHolder_1.ControllerHolder
                            .ScrollingTipsController.ShowTipsByTextId("WeatherControl_InvalidAreaTips")
                    }!ModelManager_1.ModelManager.WeatherModel.IsCurrentTimeInValidTime(this.bdf) &&
                        ModelManager_1.ModelManager.WeatherModel.TimeSwitchConfirmNeedShow ? ((t =
                                new ConfirmBoxDefine_1.ConfirmBoxDataNew(392))
                            .HasToggle = !0, t.ToggleText = ConfigManager_1.ConfigManager.TextConfig
                            .GetTextById("PlotSkipConfirmToggle"), t.SetToggleFunction(e => {
                                ModelManager_1.ModelManager.WeatherModel.TimeSwitchConfirmNeedShow = !e
                            }), t.FunctionMap.set(2, () => {
                                this.pgm(i)
                            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                        this.pgm(i)
                }
            }, this.c6f = () => {
                ModelManager_1.ModelManager.WeatherModel?.RecordSwitchTime();
                var e = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
                ControllerHolder_1.ControllerHolder.TimeOfDayController.AdjustTime(e, Protocol_1.Aki.Protocol
                    .C4s.Proto_PlayerOperate)
            }, this.d6f = () => {
                ControllerHolder_1.ControllerHolder.WeatherController.RequestSwitchWeather(this.bdf)
            }, this.Ga_ = e => {
                var t = this.cpu.GetLGUISpaceAbsolutePosition()
                    .Y,
                    i = this.cpu.Width / 2;
                const r = this.qdf(this.Udf, t, i),
                    s = (this.Udf.forEach((e, t) => {
                        t = r[t];
                        e.SetPivot(new UE.Vector2D(MathUtils_1.MathUtils.Lerp(.6, -.35, t), .5))
                    }), this.qdf(this.xdf, t, i));
                this.xdf.forEach((e, t) => {
                    t = s[t];
                    e.SetPivot(new UE.Vector2D(MathUtils_1.MathUtils.Lerp(.4, 1.35, t), .5))
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.A4c = new WeatherCentralBottomItem_1.WeatherCentralBottomItem, e.push(this
                .A4c.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.Adf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this
                .Bdf), this.Ddf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.kdf), e
            .push(this.Odf()), await Promise.all(e)
    }
    OnStart() {
        this.Qyi?.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.GetScrollViewWithScrollbar(7)
            ?.OnScrollValueChange.Bind(this.Ga_), this.A4c?.SetClickConfirmCallback(this.p5t), this.cpu = this
            .GetItem(5), this.Udf = this.Adf.GetLayoutItemList()
            .map(e => e.GetRootItem()), this.xdf = this.Ddf.GetLayoutItemList()
            .map(e => e.GetRootItem());
        let e = 0;
        var t = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfigAll();
        let i = this.OpenParam;
        void 0 === i && (r = ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId, i = ModelManager_1
            .ModelManager.WeatherModel.GetSwitchConfigIdByWeatherId(r));
        var r = t.findIndex(e => e.Id === i);
        0 <= r && (e = r), this.NQf(e), this.RId()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWeatherCentralRedDotUpdate, this.RId)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWeatherCentralRedDotUpdate, this.RId)
    }
    NQf(e) {
        var t;
        e % 2 == 0 ? (t = this.Adf.GetLayoutItemByIndex(e / 2)) && t.SetToggleStateForce(!0, !0, !0) : (t = this
            .Ddf.GetLayoutItemByIndex((e - 1) / 2)) && t.SetToggleStateForce(!0, !0, !0)
    }
    async Odf() {
        var i = ConfigManager_1.ConfigManager.WeatherModuleConfig?.GetWeatherSwitchConfigAll();
        if (i) {
            var r = [],
                s = [];
            let t = Math.max(MAX_TOGGLE_COUNT, i.length);
            t % 2 == 1 && t++;
            for (let e = 0; e < t; e++) {
                var o = {},
                    a = i[e];
                a && (o.ConfigId = a.Id), (e % 2 == 0 ? r : s)
                    .push(o)
            }
            await Promise.all([this.Adf?.RefreshByDataAsync(r, !0), this.Ddf?.RefreshByDataAsync(s, !0)])
        }
    }
    pgm(e) {
        UiManager_1.UiManager.ResetToBattleView(), ControllerHolder_1.ControllerHolder.AutoPilotController
            .ExitAutoPilot("WeatherSwitch");
        var t = ModelManager_1.ModelManager.WeatherModel.GetAccelerateWeatherTime(this.bdf);
        t <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 90, "无需时间加速"), this.c6f(), ModelManager_1
                .ModelManager.WeatherModel.ObservatoryModule.PlayWeatherControlSequence(this.d6f)) :
            ModelManager_1.ModelManager.WeatherModel.ObservatoryModule.AccelerateTime(e, t, this.d6f, this.c6f)
    }
    N8e(e, t) {
        (e ? (this.Ddf?.DeselectCurrentGridProxy(), this.Adf) : (this.Adf?.DeselectCurrentGridProxy(), this
            .Ddf))
        ?.SelectGridProxy(t.GridIndex), this.A4c?.RefreshByConfigId(t.ConfigId), this.bdf = t.ConfigId,
            ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(t.ConfigId) && ModelManager_1
            .ModelManager.WeatherModel.RecordWeatherClicked(t.ConfigId)
    }
    Lke(e, t) {
        return e ? this.Adf?.GetSelectedGridIndex() !== t : this.Ddf?.GetSelectedGridIndex() !== t
    }
    qdf(e, t, i) {
        const r = [];
        return e.forEach(e => {
            e = e.GetLGUISpaceAbsolutePosition()
                .Y, e = Math.abs(e - t), e = Math.min(e / i, 1), e = Math.sqrt(1 - e * e);
            r.push(e)
        }), r
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length && "WeatherNotSelected" === e[0])
            for (const i of this.Adf.GetLayoutItemList()) {
                var t = i.GetToggleState();
                if (0 === t) return (t = i.GetToggleItem()) ? [t, t] : void 0
            }
    }
}
exports.WeatherCentralMainView = WeatherCentralMainView;
class WeatherToggleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ConfigId = 0, this.NTt = void 0, this.Lke = void 0, this.Gdf = !1, this.kqe =
            e => {
                1 === e && this.NTt?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIExtendToggleSpriteTransition],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            ?.CanExecuteChange.Bind(() => !this.Gdf && (!this.Lke || this.Lke(this.GridIndex)))
    }
    SetToggleClickCallback(e) {
        this.NTt = e
    }
    SetCanExecuteChange(e) {
        this.Lke = e
    }
    GetToggleState() {
        return this.GetExtendToggle(0)
            ?.GetToggleState() ?? 0
    }
    GetToggleItem() {
        return this.GetExtendToggle(0)
            .GetRootComponent()
    }
    SetToggleStateForce(e, t, i) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, t, i, i)
    }
    Refresh(e, t, i) {
        var r = this.ConfigId === e.ConfigId;
        this.Gdf = void 0 === e.ConfigId, this.ConfigId = e.ConfigId ?? 0, r || (this.RefreshMainPerformance(),
            this.Oqe()), e.ConfigId && (this.RefreshCurrentTimeState(), this.RefreshCurrentTips(), this
            .RefreshRedDot())
    }
    Oqe() {
        let e = 0;
        var t;
        0 !== this.ConfigId && (t = ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(this
                .ConfigId), e = t ? 1 : 2), this.GetExtendToggle(0)
            ?.SetSelfInteractive(0 !== e), this.GetItem(7)
            ?.SetUIActive(0 === e), this.GetItem(6)
            ?.SetUIActive(2 === e), this.GetItem(5)
            ?.SetUIActive(1 === e), this.GetItem(3)
            ?.SetUIActive(1 === e), this.GetText(2)
            ?.SetUIActive(1 === e), this.GetItem(8)
            ?.SetUIActive(!1)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1)
    }
    RefreshMainPerformance() {
        var e;
        0 !== this.ConfigId && (e = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(
            this.ConfigId)) && (this.SetTextureShowUntilLoaded(e.Background, this.GetTexture(1)), this
            .SetExtendToggleSpriteTransitionByPath(e.Icon, this.GetUiExtendToggleSpriteTransition(4)), this
            .GetText(2)
            ?.ShowTextNew(e.Name))
    }
    RefreshCurrentTimeState() {
        var e = ModelManager_1.ModelManager.WeatherModel.IsCurrentTimeInValidTime(this.ConfigId),
            t = ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(this.ConfigId);
        this.GetItem(9)
            ?.SetUIActive(!e && t)
    }
    RefreshCurrentTips() {
        var e = ModelManager_1.ModelManager.WeatherModel?.GetCurrentWeatherSwitchConfigId() === this.ConfigId,
            t = ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(this.ConfigId);
        this.GetItem(5)
            ?.SetUIActive(t && e)
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(this.ConfigId),
            t = ModelManager_1.ModelManager.WeatherModel.IsWeatherClicked(this.ConfigId);
        this.GetItem(8)
            ?.SetUIActive(e && !t)
    }
}
//# sourceMappingURL=WeatherCentralMainView.js.map
