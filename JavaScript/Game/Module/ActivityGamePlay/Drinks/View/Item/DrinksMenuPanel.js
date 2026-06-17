"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksMenuPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    DrinksMenuFlavorItem_1 = require("./DrinksMenuFlavorItem"),
    DrinksMenuOrnamentItem_1 = require("./DrinksMenuOrnamentItem");
class DrinksMenuPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FlavorScroll = void 0, this.CurrentSelectedDrinks = 0, this.OrnamentScroll =
            void 0, this.CurrentSelectedBatching = new Set, this.CurrentSelectedOrnament = 0, this
            .OrnamentList = [], this.DrinksList = [], this.BatchingList = [], this.BatchingKey = "", this.EXf =
            () => {
                var e = new DrinksMenuFlavorItem_1.DrinksMenuFlavorItem;
                return e.IsSelectOnCb = this.gDf, e.IsEnableCb = this.dwg, e.OnToggleStateChangeFunction = this
                    .Yai, e
            }, this.IXf = () => {
                var e = new DrinksMenuOrnamentItem_1.DrinksMenuOrnamentItem;
                return e.IsSelectOnCb = this.gDf, e.OnToggleStateChangeFunction = this.TXf, e
            }, this.gDf = e => {
                var i = ModelManager_1.ModelManager.DrinksModel.GetCurStep();
                return 0 === i || 1 === i ? this.CurrentSelectedDrinks === e : 4 === i ? this
                    .CurrentSelectedOrnament === e : this.CurrentSelectedBatching.has(e)
            }, this.dwg = e => {
                return 2 !== ModelManager_1.ModelManager.DrinksModel.GetCurStep() || this
                    .CurrentSelectedBatching.size < 2 || this.CurrentSelectedBatching.has(e)
            }, this.Yai = (e, i, t, s) => {
                var r = ModelManager_1.ModelManager.DrinksModel.GetCurStep();
                if (0 === r || 1 === r) this.CurrentSelectedDrinks = s ? t : 0, this.GetButton(7)
                    ?.SetSelfInteractive(0 !== this.CurrentSelectedDrinks), ModelManager_1.ModelManager
                    .DrinksModel.UpdateDrinkBase(this.CurrentSelectedDrinks), this.FlavorScroll.RefreshByData(
                        this.DrinksList);
                else if (s && 2 <= this.CurrentSelectedBatching.size) e.SetToggleState(0, !1), i.RootUIComp
                    .SetUIActive(!1);
                else {
                    if (s) {
                        if (2 <= this.CurrentSelectedBatching.size) return void(Log_1.Log.CheckError() && Log_1
                            .Log.Error("Drinks", 77, "CurrentSelectedBatching Size Error"));
                        this.CurrentSelectedBatching.add(t)
                    } else {
                        if (!this.CurrentSelectedBatching.has(t)) return void(Log_1.Log.CheckError() && Log_1
                            .Log.Error("Drinks", 77, "CurrentSelectedBatching includes Error", ["id",
                                t]));
                        this.CurrentSelectedBatching.delete(t)
                    }
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.BatchingKey, this
                            .CurrentSelectedBatching.size), this.FlavorScroll.RefreshByData(this.BatchingList),
                        ModelManager_1.ModelManager.DrinksModel.UpdateBatching(this.CurrentSelectedBatching)
                }
            }, this.TXf = e => {
                this.CurrentSelectedOrnament = e, this.OrnamentScroll?.RefreshByData(this.OrnamentList),
                    ModelManager_1.ModelManager.DrinksModel.UpdateOrnament(this.CurrentSelectedOrnament)
            }, this.iGu = () => {
                var e = ModelManager_1.ModelManager.DrinksModel?.GetCurStep();
                4 === e ? ModelManager_1.ModelManager.DrinksModel.UpdateOrnament(this.CurrentSelectedOrnament, !
                        0) : 2 === e ? 2 < this.CurrentSelectedBatching.size ? Log_1.Log.CheckError() && Log_1
                    .Log.Error("Drinks", 77, "Batching Select Size Error", ["set", this
                        .CurrentSelectedBatching]) : (0 < this.CurrentSelectedBatching.size && UiLayer_1.UiLayer
                        .SetShowMaskLayer("DrinksGameplayView", !0), ModelManager_1.ModelManager.DrinksModel
                        .UpdateBatching(this.CurrentSelectedBatching, !0)) : 0 !== this.CurrentSelectedDrinks &&
                    (UiLayer_1.UiLayer.SetShowMaskLayer("DrinksGameplayView", !0), ModelManager_1.ModelManager
                        .DrinksModel.UpdateDrinkBase(this.CurrentSelectedDrinks, !0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIGridLayout],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.iGu]
        ]
    }
    OnStart() {
        this.FlavorScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1),
            this.EXf), this.OrnamentScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(4), this.IXf), this.OrnamentList.length = 0;
        for (const e of ConfigManager_1.ConfigManager.DrinksConfig.GetAllOrnament()) this.OrnamentList.push(e
            .Id);
        this.OrnamentList.sort((e, i) => e - i), this.OrnamentScroll.RefreshByData(this.OrnamentList)
    }
    SetRaycastOnStepEnd() {
        this.GetButton(7)
            ?.RootUIComp.SetRaycastTarget(!1)
    }
    UpdateOnStepStart() {
        this.GetButton(7)
            ?.RootUIComp.SetRaycastTarget(!0);
        var e = ModelManager_1.ModelManager.DrinksModel.GetCurStep(),
            i = (this.GetScrollViewWithScrollbar(1)
                ?.RootUIComp.SetUIActive(4 !== e), this.GetScrollViewWithScrollbar(4)
                ?.RootUIComp.SetUIActive(4 === e), ConfigManager_1.ConfigManager.DrinksConfig.GetStepConfig(e));
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i.MenuButtonTxt), 4 === e) this
            .CurrentSelectedOrnament = 0, this.OrnamentScroll?.RefreshByData(this.OrnamentList, () => {
                this.OrnamentScroll?.ScrollToTop(0)
            }, !0);
        else {
            if (2 === e) {
                var t = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
                if (this.CurrentSelectedBatching.clear(), t.Batching)
                    for (const s of t.Batching) this.CurrentSelectedBatching.add(s)
            } else {
                t = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
                this.CurrentSelectedDrinks = 0 === e ? t.DrinkBase[0] : t.DrinkBase[1]
            }
            this.RefreshFlavor(e)
        }
        2 === e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.MenuTitle, this
                .CurrentSelectedBatching.size), this.BatchingKey = i.MenuTitle) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(0), i.MenuTitle);
        t = 4 === e || 2 === e, i = !t && 0 !== this.CurrentSelectedDrinks;
        this.GetButton(7)
            ?.SetSelfInteractive(t || i), 2 === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnGuideTriggerEvent, "MakeDrinkBatchingShow"), 4 === e && EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.NotifyGuideBreakFocus)
    }
    RefreshFlavor(e) {
        if (2 === e) {
            if (0 === this.BatchingList.length)
                for (const i of ConfigManager_1.ConfigManager.DrinksConfig.GetAllBatching()) this.BatchingList
                    .push(i.Id);
            this.FlavorScroll.RefreshByData(this.BatchingList, () => {
                if (0 < this.CurrentSelectedBatching.size) {
                    var e = Array.from(this.CurrentSelectedBatching)[0];
                    for (const i of this.FlavorScroll.GetScrollItemList())
                        if (i.Id === e) {
                            this.FlavorScroll?.ScrollTo(i.GetRootItem());
                            break
                        }
                } else this.FlavorScroll?.ScrollToTop(0);
                ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .MarkViewHandleRefreshNavigationDirty()
            }, !0)
        } else {
            e = ConfigManager_1.ConfigManager.DrinksConfig.GetAllDrinkBase();
            if (0 === this.DrinksList.length)
                for (const t of e) 1 === t.QTENum && this.DrinksList.push(t.Id);
            this.FlavorScroll.RefreshByData(this.DrinksList, () => {
                if (0 !== this.CurrentSelectedDrinks) {
                    for (const e of this.FlavorScroll.GetScrollItemList())
                        if (e.Id === this.CurrentSelectedDrinks) {
                            this.FlavorScroll?.ScrollTo(e.GetRootItem());
                            break
                        }
                } else this.FlavorScroll?.ScrollToTop(0);
                ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .MarkViewHandleRefreshNavigationDirty()
            }, !0)
        }
    }
    GuideGetOrnamentItem(e) {
        e = this.OrnamentList.indexOf(e), e = this.OrnamentScroll?.GetItemByIndex(e);
        if (e) return this.OrnamentScroll?.LateScrollTo(e), e
    }
}
exports.DrinksMenuPanel = DrinksMenuPanel;
//# sourceMappingURL=DrinksMenuPanel.js.map
