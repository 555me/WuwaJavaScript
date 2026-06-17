"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalOverviewView = void 0;
const UE = require("ue"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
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
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RegionalTerminalGameplayItem_1 = require("./RegionalTerminalGameplayItem"),
    RegionalTerminalGroupItem_1 = require("./RegionalTerminalGroupItem");
class RegionalTerminalOverviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.gJm = void 0, this.CJm = void 0, this.wVl = void 0, this
            .p4e = void 0, this.bOe = void 0, this.l4e = void 0, this.eBl = 0, this.pJm = void 0, this.vJm =
            CommonParamById_1.configCommonParamById.GetIntConfig("AreaTerminalPinMaxCount") ?? 0, this.Ynf = (i,
                e) => e.SortId - i.SortId, this.SJm = () => {
                var i = new RegionalTerminalGroupItem_1.RegionalTerminalGroupItem;
                return i.OnClickToggleCallBack = this.MJm, i.IsToggleSelectOnCallBack = this.EJm, i
            }, this.MJm = (i, e, t) => {
                i && (this.pJm && (i = this.gJm.GetScrollItemByKey(this.pJm.GroupId), t !== this.pJm.GroupId &&
                    i?.SetSelectOn(!1), i?.GetGameplayItem(this.pJm.Id)
                    ?.OnDeselected(!1)), this.IJm(e, t))
            }, this.EJm = i => this.pJm === i, this.E5e = i => {
                var e = this.gJm.GetGenericLayout()
                    ?.GetUiAnimController();
                e && (e.AnimName = i, e.Play())
            }, this.lJm = (i, e) => {
                this.pJm?.Id === i && this.TJm(this.pJm), this.bJm(i)
                    ?.SetPin(e)
            }, this.wJm = () => {
                if (this.pJm) {
                    var i = this.GetExtendToggle(7)
                        .GetToggleState();
                    if (0 === i)
                        if (ModelManager_1.ModelManager.RegionalTerminalModel.GetPinnedGameplayIds()
                            .length >= this.vJm) return ControllerHolder_1.ControllerHolder
                            .ScrollingTipsController.ShowTipsByTextId("Terminal_Area_PinTipMax"), !1;
                    ModelManager_1.ModelManager.RegionalTerminalModel.IsInPinCd || this.RJm(0 === i)
                }
                return !1
            }, this.nqe = () => {
                var i;
                this.pJm && (this.pJm?.TerminalFunction(), this.pJm.CloseTerminalWhenForwarding && this
                    .CloseMe(), (i = new LogReportDefine_1.AreaTerminalOpenActivityLogEvent)
                    .i_id = this.pJm.Id, i.i_type = 2, ControllerHolder_1.ControllerHolder
                    .LogReportController.LogReport(i))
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
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [12, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.gJm = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.SJm,
            void 0, !0), this.LJm();
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.CJm = new RegionalTerminalGameplayItem_1.RegionalTerminalGameplayItem, this.CJm
            .EnableRedDot = !1, this.CJm.IsToggleSelectOn = () => !0, i.push(this.CJm
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, i
            .push(this.wVl.CreateByActorAsync(this.GetItem(8)
                .GetOwner())), this.p4e = new ButtonItem_1.ButtonItem, this.p4e.SetFunction(this.nqe), i.push(
                this.p4e.CreateByActorAsync(this.GetItem(9)
                    .GetOwner())), this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(11), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid),
            await Promise.all(i), await this.PJm(), this.ryi()
    }
    OnBeforeShow() {
        this.gJm.GetScrollItemList()
            .forEach(i => {
                i.RefreshFunctional()
            }), this.AJm()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.lJm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, this.lJm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    async PJm() {
        var i = Array.from(ModelManager_1.ModelManager.RegionalTerminalModel.GroupDataMap.values())
            .filter(i => i.IsAvailableShow());
        i.sort(this.Ynf);
        let e = this.OpenParam.GameplayId;
        0 === e && (e = i[0].GameplayDataList.filter(i => i.GetShowState())
                .sort(ModelManager_1.ModelManager.RegionalTerminalModel.SortGameplayData)[0].Id), this.pJm =
            ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.get(e), await this.gJm
            .RefreshByDataAsync(i)
    }
    ryi() {
        var i = this.gJm.GetScrollItemByKey(this.pJm.GroupId)
            ?.GetGameplayItem(this.pJm.Id)
            ?.GetRootItem();
        i && this.gJm.LateScrollTo(i)
    }
    IJm(i, e) {
        this.pJm = i, this.AJm(), this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
    }
    bJm(i) {
        var e = ModelManager_1.ModelManager.RegionalTerminalModel.GameplayDataMap.get(i);
        if (e) return this.gJm.GetScrollItemByKey(e.GroupId)
            ?.GetGameplayItem(i)
    }
    LJm() {
        this.GetExtendToggle(7)
            .CanExecuteChange.Bind(this.wJm)
    }
    RJm(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 37, "[RegionalTerminal] PinGameplay", ["GameplayId", this
            .pJm.Id
        ], ["IsPin", e]);
        var i = this.pJm.Id;
        ControllerHolder_1.ControllerHolder.RegionalTerminalController.RequestTerminalPinOperation(i, e, i => {
            ModelManager_1.ModelManager.RegionalTerminalModel.StartPinCdTimer(), i && (this.QNf(!1), i =
                e ? "Terminal_Area_PinTipSuccess" : "Terminal_Area_PinTipCancel", ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(i))
        })
    }
    AJm() {
        var i, e;
        this.pJm && (this.TJm(this.pJm), this.gJm.GetScrollItemByKey(this.pJm.GroupId)
            ?.SetSelectOn(!0), i = this.pJm.GetLockState(), e = ConfigManager_1.ConfigManager
            .RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.pJm.Id), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), e.Desc), this.r7d(), this.QNf(!0), this.GetItem(5)
            .SetUIActive(!i), e = this.pJm.GetViewParams(), this.wVl.SetUiActive(e.ShowLockPanel), e
            .ShowLockPanel && (void 0 !== e.LockClickFunc ? (this.wVl.ButtonCallBack = e.LockClickFunc, this
                .wVl.SetButtonVisible(!0)) : this.wVl.SetButtonVisible(!1), e.LockTxtId) && this.wVl
            .SetTextByTextId(e.LockTxtId), e.ButtonTxtId && this.p4e.SetLocalTextNew(e.ButtonTxtId), this
            .p4e.SetUiActive(e.ShowButton), this.K8e())
    }
    QNf(i) {
        var e = ModelManager_1.ModelManager.RegionalTerminalModel.IsGameplayPin(this.pJm.Id),
            e = (this.GetExtendToggle(7)
                .SetToggleStateForce(e ? 1 : 0, !1, !1, i), i || AudioSystem_1.AudioSystem.PostEvent(
                    "play_ui_ia_com_tab_click"), ModelManager_1.ModelManager.RegionalTerminalModel
                .GetPinnedGameplayIds()
                .length);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Terminal_Area_PinText", e, this.vJm)
    }
    r7d() {
        var i, e;
        this.pJm && (e = void 0 !== (i = this.pJm.GetRewardPreviewList()) && 0 < i.length, this.GetItem(10)
            ?.SetUIActive(e), e) && this.bOe?.RefreshByData(i)
    }
    TJm(i) {
        this.CJm.RefreshAsync(i, !1, 0)
    }
    K8e() {
        this.Ovt(), this.l4e = this.pJm.GetRedDotName(), this.eBl = this.pJm.GetRedDotId(), this.l4e ? this.p4e
            .BindRedDot(this.l4e, this.eBl) : this.p4e.SetRedDotVisible(this.pJm.GetRedDotState())
    }
    Ovt() {
        this.l4e && (this.p4e.UnBindGivenUid(this.eBl), this.eBl = 0, this.l4e = void 0)
    }
}
exports.RegionalTerminalOverviewView = RegionalTerminalOverviewView;
//# sourceMappingURL=RegionalTerminalOverviewView.js.map
