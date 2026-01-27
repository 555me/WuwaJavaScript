"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalOverviewView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ActivityFunctionalTypeA_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RegionalTerminalGameplayItem_1 = require("./RegionalTerminalGameplayItem"),
    RegionalTerminalGroupItem_1 = require("./RegionalTerminalGroupItem");
class RegionalTerminalOverviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.KXm = void 0, this.XXm = void 0, this.wVl = void 0, this.p4e = void 0, this.l4e = void 0, this.eBl = 0, this.YXm = void 0, this.zXm = CommonParamById_1.configCommonParamById.GetIntConfig("AreaTerminalPinMaxCount") ?? 0, this.Arf = (i, e) => e.SortId - i.SortId, this.ZXm = () => {
            var i = new RegionalTerminalGroupItem_1.RegionalTerminalGroupItem;
            return i.OnClickToggleCallBack = this.eYm, i.IsToggleSelectOnCallBack = this.tYm, i
        }, this.eYm = (i, e, t) => {
            i && (this.YXm && (i = this.KXm.GetScrollItemByKey(this.YXm.GroupId), t !== this.YXm.GroupId && i?.SetSelectOn(!1), i?.GetGameplayItem(this.YXm.Id)?.OnDeselected(!1)), this.iYm(e, t))
        }, this.tYm = i => this.YXm === i, this.E5e = i => {
            var e = this.KXm.GetGenericLayout()?.GetUiAnimController();
            e && (e.AnimName = i, e.Play())
        }, this.NXm = (i, e) => {
            this.YXm?.Id === i && this.rYm(this.YXm), this.oYm(i)?.SetPin(e)
        }, this.sYm = () => {
            if (this.YXm) {
                var i = this.GetExtendToggle(7).GetToggleState();
                if (0 === i)
                    if (ModelManager_1.ModelManager.RegionalTerminalModel.GetPinnedGameplayIds().length >= this.zXm) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Terminal_Area_PinTipMax"), !1;
                ModelManager_1.ModelManager.RegionalTerminalModel.IsInPinCd || this.nYm(0 === i)
            }
            return !1
        }, this.nqe = () => {
            var i;
            this.YXm && ((i = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.YXm.Id)).AreaForbiddenTips && !ModelManager_1.ModelManager.RegionalTerminalModel.CheckGameplayAreaAvailable(this.YXm.Id) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(i.AreaForbiddenTips) : (this.YXm?.TerminalFunction(), this.YXm.CloseTerminalWhenForwarding && this.CloseMe()))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIExtendToggle],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.KXm = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.ZXm, void 0, !0), this.aYm();
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.XXm = new RegionalTerminalGameplayItem_1.RegionalTerminalGameplayItem, this.XXm.EnableRedDot = !1, this.XXm.IsToggleSelectOn = () => !0, i.push(this.XXm.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, i.push(this.wVl.CreateByActorAsync(this.GetItem(8).GetOwner())), this.p4e = new ButtonItem_1.ButtonItem, this.p4e.SetFunction(this.nqe), i.push(this.p4e.CreateByActorAsync(this.GetItem(9).GetOwner())), await Promise.all(i), await this.hYm(), this.ryi()
    }
    OnBeforeShow() {
        this.KXm.GetScrollItemList().forEach(i => {
            i.RefreshFunctional()
        }), this.lYm()
    }
    OnBeforeHide() {
        this.YXm && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.YXm.Id, ModelManager_1.ModelManager.RegionalTerminalModel.IsGameplayPin(this.YXm.Id))
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.NXm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.NXm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    async hYm() {
        var i = Array.from(ModelManager_1.ModelManager.RegionalTerminalModel.GroupDataMap.values()).filter(i => i.IsAvailableShow());
        i.sort(this.Arf);
        let e = this.OpenParam.GameplayId;
        0 === e && (e = i[0].GameplayDataList.filter(i => i.GetShowState()).sort(ModelManager_1.ModelManager.RegionalTerminalModel.SortGameplayData)[0].Id), this.YXm = ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.get(e), await this.KXm.RefreshByDataAsync(i)
    }
    ryi() {
        var i = this.KXm.GetScrollItemByKey(this.YXm.GroupId)?.GetGameplayItem(this.YXm.Id)?.GetRootItem();
        i && this.KXm.LateScrollTo(i)
    }
    iYm(i, e) {
        this.YXm = i, this.lYm(), this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
    }
    oYm(i) {
        var e = ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.get(i);
        if (e) return this.KXm.GetScrollItemByKey(e.GroupId)?.GetGameplayItem(i)
    }
    aYm() {
        this.GetExtendToggle(7).CanExecuteChange.Bind(this.sYm)
    }
    nYm(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 37, "[RegionalTerminal] PinGameplay", ["GameplayId", this.YXm.Id], ["IsPin", e]);
        var i = this.YXm.Id;
        ControllerHolder_1.ControllerHolder.RegionalTerminalController.RequestTerminalPinOperation(i, e, i => {
            ModelManager_1.ModelManager.RegionalTerminalModel.StartPinCdTimer(), i && (this.tkf(!1), i = e ? "Terminal_Area_PinTipSuccess" : "Terminal_Area_PinTipCancel", ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(i))
        })
    }
    lYm() {
        var i, e;
        this.YXm && (this.rYm(this.YXm), this.KXm.GetScrollItemByKey(this.YXm.GroupId)?.SetSelectOn(!0), i = this.YXm.GetLockState(), e = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.YXm.Id), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Desc), this.tkf(!0), this.GetItem(5).SetUIActive(!i), e = this.YXm.GetViewParams(), this.wVl.SetUiActive(e.ShowLockPanel), e.ShowLockPanel && (void 0 !== e.LockClickFunc ? (this.wVl.ButtonCallBack = e.LockClickFunc, this.wVl.SetButtonVisible(!0)) : this.wVl.SetButtonVisible(!1), e.LockTxtId) && this.wVl.SetTextByTextId(e.LockTxtId), e.ButtonTxtId && this.p4e.SetLocalTextNew(e.ButtonTxtId), this.p4e.SetUiActive(e.ShowButton), this.K8e())
    }
    tkf(i) {
        var e = ModelManager_1.ModelManager.RegionalTerminalModel.IsGameplayPin(this.YXm.Id),
            e = (this.GetExtendToggle(7).SetToggleStateForce(e ? 1 : 0, !1, !1, i), i || AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_com_tab_click"), ModelManager_1.ModelManager.RegionalTerminalModel.GetPinnedGameplayIds().length);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Terminal_Area_PinText", e, this.zXm)
    }
    rYm(i) {
        this.XXm.RefreshAsync(i, !1, 0)
    }
    K8e() {
        this.Ovt(), this.l4e = this.YXm.GetRedDotName(), this.eBl = this.YXm.GetRedDotId(), this.l4e ? this.p4e.BindRedDot(this.l4e, this.eBl) : this.p4e.SetRedDotVisible(this.YXm.GetRedDotState())
    }
    Ovt() {
        this.l4e && (this.p4e.UnBindGivenUid(this.eBl), this.eBl = 0, this.l4e = void 0)
    }
}
exports.RegionalTerminalOverviewView = RegionalTerminalOverviewView;
//# sourceMappingURL=RegionalTerminalOverviewView.js.map